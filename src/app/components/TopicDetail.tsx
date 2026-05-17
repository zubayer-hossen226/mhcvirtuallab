import { motion } from 'motion/react';
import { CodeEditor } from './CodeEditor';

interface TopicDetailProps {
  topic: any;
  onBack: () => void;
}

export function TopicDetail({ topic, onBack }: TopicDetailProps) {

  return (
    <div className="min-h-screen bg-[#fafafa] pt-24 pb-20 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 md:mb-8 px-4 md:px-6 py-2 md:py-3 border-2 border-black rounded-full bg-white text-black hover:bg-black hover:text-white transition-all duration-300 text-sm md:text-base"
        >
          ← Back to Subjects
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[20px] md:rounded-[30px] border border-black p-5 md:p-8 mb-6 md:mb-8"
          style={{ boxShadow: '3px 3px 0px #191A23' }}
        >
          <h1 className="font-black text-2xl md:text-4xl mb-2">{topic.metadata.title_en}</h1>
          <p className="text-base md:text-xl text-gray-600 mb-4 md:mb-6 break-words">{topic.metadata.title_bn}</p>

          <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="bg-[#fafafa] rounded-xl md:rounded-2xl p-3 md:p-4">
              <p className="text-xs md:text-sm opacity-60 mb-1">Difficulty</p>
              <p className="capitalize text-sm md:text-base">{topic.metadata.difficulty}</p>
            </div>
            <div className="bg-[#fafafa] rounded-xl md:rounded-2xl p-3 md:p-4">
              <p className="text-xs md:text-sm opacity-60 mb-1">Language</p>
              <p className="uppercase text-sm md:text-base">{topic.language}</p>
            </div>
          </div>

          <div className="bg-[#fafafa] rounded-xl md:rounded-2xl p-4 md:p-6">
            <h3 className="font-black text-lg md:text-xl mb-2 md:mb-3">Learning Objective</h3>
            <p className="mb-2 text-sm md:text-base">{topic.learning_objective.en}</p>
            <p className="text-gray-600 text-sm md:text-base break-words">{topic.learning_objective.bn}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[20px] md:rounded-[30px] border border-black p-5 md:p-8 mb-6 md:mb-8"
          style={{ boxShadow: '3px 3px 0px #191A23' }}
        >
          <h2 className="font-black text-xl md:text-2xl mb-3 md:mb-4">Code Template</h2>
          <pre className="bg-[#191A23] text-white p-4 md:p-6 rounded-xl md:rounded-2xl overflow-x-auto text-xs md:text-sm">
            <code>{topic.template_code}</code>
          </pre>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="font-black text-xl md:text-2xl mb-4 md:mb-6">Practice Area - Live Code Editor</h2>
          <CodeEditor topic={topic} />
        </motion.div>

        {topic.viva_questions && topic.viva_questions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 md:mt-8 bg-white rounded-[20px] md:rounded-[30px] border border-black p-5 md:p-8"
            style={{ boxShadow: '3px 3px 0px #191A23' }}
          >
            <h2 className="font-black text-xl md:text-2xl mb-3 md:mb-4">Viva Questions</h2>
            {topic.viva_questions.map((vq: any, idx: number) => (
              <div key={idx} className="mb-3 md:mb-4 bg-[#fafafa] rounded-xl md:rounded-2xl p-3 md:p-4">
                <p className="mb-2 text-sm md:text-base break-words">
                  <span className="font-black">Q:</span> {vq.question_bn}
                </p>
                <p className="text-gray-600 text-sm md:text-base break-words">
                  <span className="font-black">A:</span> {vq.answer_bn}
                </p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
