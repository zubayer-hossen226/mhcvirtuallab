import { useState, useEffect, useRef } from 'react';

interface CodeEditorProps {
  topic: any;
}

export function CodeEditor({ topic }: CodeEditorProps) {
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Execute C code
  const executeCCode = (code: string): string => {
    try {
      let output = '';
      const mem: Record<string, any> = {};

      // Handle #define first
      const defines = code.matchAll(/#define\s+(\w+)\s+([\d.]+)/g);
      for (const def of defines) {
        const key = def[1];
        const val = def[2];
        if (key && val) mem[key] = parseFloat(val);
      }

      // Extract main function body
      const mainMatch = code.match(/int\s+main\s*\(\s*\)\s*\{([\s\S]*)\}/);

      if (!mainMatch) {
        // Try to execute even partial code with printf
        const printfMatches = code.matchAll(/printf\s*\(\s*"([^"]*)"\s*(,\s*(.+?))?\s*\);?/g);
        for (const match of printfMatches) {
          let format = match[1];
          output += format.replace(/\\n/g, '\n');
        }
        return output;
      }

      const body = mainMatch[1];
      const lines = body.split(';').map(l => l.trim()).filter(l => l);

      for (let line of lines) {
        // Handle printf
        if (line.includes('printf')) {
          const match = line.match(/printf\s*\(\s*"([^"]*)"\s*(,\s*(.+))?\s*\)/);
          if (!match) continue;

          let format = match[1];
          const argsStr = match[3];

          if (argsStr) {
            const args = argsStr.split(',').map(a => a.trim());
            const evaluatedArgs = args.map(arg => {
              // Check if it's a number
              if (/^\d+(\.\d+)?$/.test(arg)) return parseFloat(arg);
              // Check if it's in memory
              if (mem[arg] !== undefined) return mem[arg];
              // Try to evaluate expression
              try {
                // Replace variables with their values
                let expr = arg;
                for (const [key, val] of Object.entries(mem)) {
                  expr = expr.replace(new RegExp(`\\b${key}\\b`, 'g'), String(val));
                }
                return eval(expr);
              } catch {
                return 0;
              }
            });

            // Replace format specifiers with actual values
            let formatted = format;
            let argIndex = 0;

            // Handle %.2f, %d, %f in order
            formatted = formatted.replace(/%\.(\d+)f|%d|%f/g, (match) => {
              if (argIndex >= evaluatedArgs.length) return match;
              const val = evaluatedArgs[argIndex++];

              if (match === '%d') {
                return String(Math.floor(val));
              } else if (match.startsWith('%.')) {
                const decimals = parseInt(match.match(/\.(\d+)/)?.[1] || '2');
                return val.toFixed(decimals);
              } else if (match === '%f') {
                return String(val);
              }
              return match;
            });

            output += formatted.replace(/\\n/g, '\n');
          } else {
            output += format.replace(/\\n/g, '\n');
          }
        }
        // Handle variable declarations and assignments
        else if (line.includes('=')) {
          // Handle multiple declarations in one line (e.g., int a = 10, b = 20)
          const declarations = line.split(',');

          for (const decl of declarations) {
            const parts = decl.split('=');
            if (parts.length >= 2) {
              let lhs = parts[0].trim();
              const rhs = parts[1].trim();

              // Remove type declarations
              lhs = lhs.replace(/^(int|float|char|double|long)\s+/, '');

              try {
                // Replace variables in expression
                let expr = rhs;
                for (const [key, val] of Object.entries(mem)) {
                  expr = expr.replace(new RegExp(`\\b${key}\\b`, 'g'), String(val));
                }
                mem[lhs] = eval(expr);
              } catch (e) {
                mem[lhs] = 0;
              }
            }
          }
        }
        // Handle if-else statements
        else if (line.includes('if')) {
          const ifMatch = line.match(/if\s*\((.+?)\)/);
          if (ifMatch) {
            const condition = ifMatch[1];
            try {
              let expr = condition;
              for (const [key, val] of Object.entries(mem)) {
                expr = expr.replace(new RegExp(`\\b${key}\\b`, 'g'), String(val));
              }
              const result = eval(expr);

              // Find the printf in the if block
              const restOfCode = body.substring(body.indexOf(line));
              if (result) {
                const thenMatch = restOfCode.match(/if[^{]*\{?\s*printf\s*\([^)]+\)/);
                if (thenMatch) {
                  const printMatch = thenMatch[0].match(/printf\s*\(\s*"([^"]*)"\s*,\s*(.+?)\)/);
                  if (printMatch) {
                    let format = printMatch[1];
                    const arg = printMatch[2].trim();
                    const val = mem[arg] || arg;
                    output += format.replace('%d', String(val)).replace(/\\n/g, '\n');
                  }
                }
              } else {
                const elseMatch = restOfCode.match(/else\s*\{?\s*printf\s*\([^)]+\)/);
                if (elseMatch) {
                  const printMatch = elseMatch[0].match(/printf\s*\(\s*"([^"]*)"\s*,\s*(.+?)\)/);
                  if (printMatch) {
                    let format = printMatch[1];
                    const arg = printMatch[2].trim();
                    const val = mem[arg] || arg;
                    output += format.replace('%d', String(val)).replace(/\\n/g, '\n');
                  }
                }
              }
            } catch (e) {}
          }
        }
        // Handle for loops
        else if (line.includes('for')) {
          const forMatch = line.match(/for\s*\(\s*int\s+(\w+)\s*=\s*(\d+)\s*;\s*\w+\s*<=\s*(\w+|\d+)\s*;\s*\w+\+\+\s*\)/);
          if (forMatch) {
            const [, varName, start, end] = forMatch;
            const startNum = parseInt(start);
            const endNum = mem[end] || parseInt(end);

            // Find what's inside the loop
            const loopBody = body.substring(body.indexOf(line) + line.length);
            const sumMatch = loopBody.match(/(\w+)\s*\+=\s*\w+/);

            if (sumMatch) {
              const sumVar = sumMatch[1];
              if (!mem[sumVar]) mem[sumVar] = 0;
              for (let i = startNum; i <= endNum; i++) {
                mem[varName] = i;
                mem[sumVar] += i;
              }
            }
          }
        }
      }

      return output;
    } catch (e) {
      return '';
    }
  };

  // Execute SQL code
  const executeSQLCode = (code: string): string => {
    try {
      const tables: Record<string, { columns: string[]; rows: string[][] }> = {};
      const lines = code.split(';').map(l => l.trim()).filter(l => l);
      let output = '';

      for (const line of lines) {
        if (/CREATE\s+TABLE/i.test(line)) {
          const tableMatch = line.match(/CREATE\s+TABLE\s+(\w+)/i);
          if (tableMatch) {
            const tableName = tableMatch[1];
            tables[tableName] = { columns: [], rows: [] };

            const colsMatch = line.match(/\(([^)]+)\)/);
            if (colsMatch) {
              const cols = colsMatch[1];
              cols.split(',').forEach(col => {
                const name = col.trim().split(/\s+/)[0];
                tables[tableName].columns.push(name);
              });
            }
          }
        } else if (/INSERT\s+INTO/i.test(line)) {
          const tableMatch = line.match(/INSERT\s+INTO\s+(\w+)/i);
          const valuesMatch = line.match(/VALUES\s*\(([^)]+)\)/i);

          if (tableMatch && valuesMatch) {
            const tableName = tableMatch[1];
            const values = valuesMatch[1];
            const vals = values.split(',').map(v => v.trim().replace(/'/g, ''));

            if (tables[tableName]) {
              tables[tableName].rows.push(vals);
            }
          }
        } else if (/SELECT\s+\*/i.test(line)) {
          const tableMatch = line.match(/FROM\s+(\w+)/i);
          if (tableMatch) {
            const tableName = tableMatch[1];
            const table = tables[tableName];

            if (table) {
              output = table.columns.join('\t') + '\n';
              table.rows.forEach(row => {
                output += row.join('\t') + '\n';
              });
            }
          }
        }
      }

      return output;
    } catch (e) {
      return '';
    }
  };

  // Update output whenever code changes
  useEffect(() => {
    if (topic.language === 'html') {
      // For HTML, check if it has basic structure
      if (code.trim()) {
        if (iframeRef.current) {
          iframeRef.current.srcdoc = code;
        }
      }
    } else if (topic.language === 'c') {
      // Execute C code
      const result = executeCCode(code);
      setOutput(result);
    } else if (topic.language === 'sql') {
      // Execute SQL code
      const result = executeSQLCode(code);
      setOutput(result);
    }
  }, [code, topic.language]);

  const handleRunCode = () => {
    if (topic.language === 'c') {
      const result = executeCCode(code);
      setOutput(result);
    } else if (topic.language === 'sql') {
      const result = executeSQLCode(code);
      setOutput(result);
    }
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunCode();
    }
  };

  return (
    <div className="flex flex-col h-[600px] md:h-[700px] rounded-[20px] md:rounded-[30px] border border-black overflow-hidden" style={{ boxShadow: '3px 3px 0px #191A23' }}>
      <div className="flex flex-col md:flex-row h-full">
        {/* Code Input */}
        <div className="w-full md:w-1/2 flex flex-col bg-[#191A23]">
          <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
            <span className="text-white text-sm md:text-base">Code Editor</span>
            {(topic.language === 'c' || topic.language === 'sql') && (
              <button
                onClick={handleRunCode}
                className="px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-sm md:text-base"
                style={{ backgroundColor: '#B9FF66', color: '#000' }}
              >
                ▶ Run
              </button>
            )}
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write your code here..."
            className="flex-1 bg-[#191A23] text-white p-4 font-mono text-sm md:text-base resize-none outline-none"
            style={{ fontFamily: 'Courier New, monospace' }}
          />
          <div className="px-4 py-2 bg-[#0e0e1a] text-gray-400 text-xs md:text-sm">
            {topic.language === 'html' ? 'Auto-updates on typing' : 'Press Run or Ctrl+Enter'}
          </div>
        </div>

        {/* Output */}
        <div className="w-full md:w-1/2 flex flex-col bg-white">
          <div className="px-4 py-2 bg-gray-200 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#B9FF66' }}></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-xs md:text-sm text-gray-600">Output</span>
          </div>

          <div className="flex-1 overflow-auto">
            {topic.language === 'html' ? (
              <iframe
                ref={iframeRef}
                className="w-full h-full border-none"
                title="HTML Output"
              />
            ) : (
              <pre className="p-4 font-mono text-sm md:text-base whitespace-pre-wrap break-words text-gray-800 h-full bg-gray-50">
                {output || 'Output will appear here...'}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
