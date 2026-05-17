export const ictTopics = [
  {
    "metadata": { "title_bn": "HTML: টেক্সট ফরম্যাটিং ও প্যারাগ্রাফ", "title_en": "HTML Text Formatting and Paragraphs", "subject": "ICT", "topic_id": "ICT_01", "board": "All", "difficulty": "easy" },
    "learning_objective": { "bn": "HTML ট্যাগ ব্যবহার করে বোল্ড, ইটালিক, আন্ডারলাইন ও প্যারাগ্রাফ তৈরি করা।", "en": "Create bold, italic, underline, and paragraphs using HTML." },
    "template_code": "<!DOCTYPE html>\n<html>\n<body>\n  <p>এটি একটি <b>বোল্ড</b> এবং <i>ইটালিক</i> টেক্সট।</p>\n</body>\n</html>",
    "language": "html",
    "viva_questions": [
      { "question_bn": "HTML-এ প্যারাগ্রাফ ট্যাগ কী?", "answer_bn": "<p>" }
    ],
    "fun_enhancements": ["লাইভ প্রিভিউ রামধনু রঙের ফ্রেমে দেখাবে।"]
  },
  {
    "metadata": { "title_bn": "HTML: ছবি যোগ করা", "title_en": "HTML Adding Images", "subject": "ICT", "topic_id": "ICT_02", "board": "All", "difficulty": "easy" },
    "learning_objective": { "bn": "<img> ট্যাগ ব্যবহার করে ওয়েবপেজে ছবি যুক্ত করা।", "en": "Add images using <img> tag." },
    "template_code": "<!DOCTYPE html>\n<html>\n<body>\n  <img src=\"https://via.placeholder.com/150\" alt=\"নমুনা ছবি\">\n</body>\n</html>",
    "language": "html",
    "viva_questions": [{ "question_bn": "img ট্যাগের src attribute কী করে?", "answer_bn": "ছবির উৎস নির্ধারণ করে।" }],
    "fun_enhancements": ["ছবি আপলোডের মতো ড্র্যাগ অ্যান্ড ড্রপ (শুধু ভিজুয়াল ইফেক্ট)"]
  },
  {
    "metadata": { "title_bn": "HTML: হাইপারলিংক", "title_en": "HTML Hyperlinks", "subject": "ICT", "topic_id": "ICT_03", "board": "All", "difficulty": "easy" },
    "learning_objective": { "bn": "<a> ট্যাগ দিয়ে লিংক তৈরি করা।", "en": "Create hyperlinks using <a> tag." },
    "template_code": "<!DOCTYPE html>\n<html>\n<body>\n  <a href=\"https://www.google.com\">গুগলে যাও</a>\n</body>\n</html>",
    "language": "html",
    "viva_questions": [{ "question_bn": "href এর পূর্ণরূপ কী?", "answer_bn": "Hypertext Reference" }],
    "fun_enhancements": ["লিংকটি ক্লিক করলে ছোট্ট রকেট অ্যানিমেশন।"]
  },
  {
    "metadata": { "title_bn": "HTML: ডেটা টেবিল", "title_en": "HTML Data Table", "subject": "ICT", "topic_id": "ICT_04", "board": "All", "difficulty": "easy" },
    "learning_objective": { "bn": "<table>, <tr>, <td> ট্যাগ ব্যবহার করে আকর্ষণীয় টেবিল তৈরি।", "en": "Create a table with <table>, <tr>, <td>." },
    "template_code": "<!DOCTYPE html>\n<html>\n<head><style>table, th, td { border:1px solid black; }</style></head>\n<body>\n<table>\n  <tr><th>নাম</th><th>রোল</th></tr>\n  <tr><td>রাহিম</td><td>101</td></tr>\n</table>\n</body>\n</html>",
    "language": "html",
    "viva_questions": [{ "question_bn": "টেবিলের সারি তৈরির ট্যাগ কী?", "answer_bn": "<tr>" }],
    "fun_enhancements": ["টেবিলে জেব্রা স্ট্রাইপিং অ্যানিমেশন।"]
  },
  {
    "metadata": { "title_bn": "HTML: অর্ডারড ও আনঅর্ডারড লিস্ট", "title_en": "HTML Ordered & Unordered Lists", "subject": "ICT", "topic_id": "ICT_05", "board": "All", "difficulty": "easy" },
    "learning_objective": { "bn": "<ol> ও <ul> ট্যাগ দিয়ে তালিকা তৈরি।", "en": "Create ordered and unordered lists." },
    "template_code": "<!DOCTYPE html>\n<html>\n<body>\n  <h3>ফল</h3>\n  <ul>\n    <li>আম</li>\n    <li>জাম</li>\n  </ul>\n  <h3>ধাপ</h3>\n  <ol>\n    <li>প্রথম</li>\n    <li>দ্বিতীয়</li>\n  </ol>\n</body>\n</html>",
    "language": "html",
    "viva_questions": [{ "question_bn": "ul মানে কী?", "answer_bn": "Unordered List" }],
    "fun_enhancements": ["লিস্ট আইটেমগুলো একে একে স্লাইড ইন করবে।"]
  },
  {
    "metadata": { "title_bn": "C: দুটি/তিনটি সংখ্যার যোগ, বিয়োগ ও গড়", "title_en": "C: Sum, Subtraction, Average", "subject": "ICT", "topic_id": "ICT_06", "board": "All", "difficulty": "medium" },
    "learning_objective": { "bn": "সি প্রোগ্রাম লিখে মৌলিক গাণিতিক কাজ করা।", "en": "Write C program for sum, subtraction, average." },
    "template_code": "#include <stdio.h>\nint main() {\n  int a = 10, b = 20, c = 30;\n  int sum = a + b + c;\n  int sub = a - b;\n  float avg = sum / 3.0;\n  printf(\"যোগফল: %d\\n\", sum);\n  printf(\"বিয়োগফল: %d\\n\", sub);\n  printf(\"গড়: %.2f\", avg);\n  return 0;\n}",
    "language": "c",
    "viva_questions": [{ "question_bn": "printf() এর কাজ কী?", "answer_bn": "আউটপুট প্রদর্শন করা।" }],
    "fun_enhancements": ["কনসোলে পুরনো ডস-স্টাইলের টেক্সট এফেক্ট।"]
  },
  {
    "metadata": { "title_bn": "C: বৃত্ত, ত্রিভুজ ও আয়তক্ষেত্রের ক্ষেত্রফল", "title_en": "C: Area of Circle, Triangle, Rectangle", "subject": "ICT", "topic_id": "ICT_07", "board": "All", "difficulty": "medium" },
    "learning_objective": { "bn": "সূত্র প্রয়োগ করে ক্ষেত্রফল নির্ণয়ের প্রোগ্রাম লেখা।", "en": "Write C program to compute areas." },
    "template_code": "#include <stdio.h>\n#define PI 3.1416\nint main() {\n  float r = 5.0;\n  float circle_area = PI * r * r;\n  float base = 6.0, height = 4.0;\n  float tri_area = 0.5 * base * height;\n  float length = 8.0, width = 3.0;\n  float rect_area = length * width;\n  printf(\"বৃত্তের ক্ষেত্রফল: %.2f\\n\", circle_area);\n  printf(\"ত্রিভুজের ক্ষেত্রফল: %.2f\\n\", tri_area);\n  printf(\"আয়তক্ষেত্রের ক্ষেত্রফল: %.2f\\n\", rect_area);\n  return 0;\n}",
    "language": "c",
    "viva_questions": [{ "question_bn": "PI-এর মান কত?", "answer_bn": "3.1416" }],
    "fun_enhancements": ["আকৃতি এঁকে দেওয়া।"]
  },
  {
    "metadata": { "title_bn": "C: লিপইয়ার পরীক্ষা", "title_en": "C: Leap Year Check", "subject": "ICT", "topic_id": "ICT_08", "board": "All", "difficulty": "medium" },
    "learning_objective": { "bn": "ইনপুট নিয়ে সাল লিপইয়ার কিনা নির্ণয় করা।", "en": "Check if a given year is leap year." },
    "template_code": "#include <stdio.h>\nint main() {\n  int year = 2024;\n  if((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)\n    printf(\"%d লিপইয়ার\\n\", year);\n  else\n    printf(\"%d লিপইয়ার নয়\\n\", year);\n  return 0;\n}",
    "language": "c",
    "viva_questions": [{ "question_bn": "লিপইয়ার কেন হয়?", "answer_bn": "পৃথিবীর কক্ষপথে সময় সমন্বয়ের জন্য।" }],
    "fun_enhancements": ["ক্যালেন্ডার অ্যানিমেশন।"]
  },
  {
    "metadata": { "title_bn": "C: লুপ দিয়ে সিরিজ যোগফল", "title_en": "C: Loop-based Sum of Series", "subject": "ICT", "topic_id": "ICT_09", "board": "All", "difficulty": "hard" },
    "learning_objective": { "bn": "লুপ ব্যবহার করে 1+2+3+... যোগফল নির্ণয়।", "en": "Compute sum of series using loop." },
    "template_code": "#include <stdio.h>\nint main() {\n  int n = 10, sum = 0;\n  for(int i=1; i<=n; i++) sum += i;\n  printf(\"1 থেকে %d পর্যন্ত যোগফল: %d\", n, sum);\n  return 0;\n}",
    "language": "c",
    "viva_questions": [{ "question_bn": "for লুপের তিনটি অংশ কী?", "answer_bn": "প্রারম্ভিককরণ, শর্ত, বৃদ্ধি/হ্রাস।" }],
    "fun_enhancements": ["পর্দায় সংখ্যা উড়ে আসছে।"]
  },
  {
    "metadata": { "title_bn": "SQL: টেবিল তৈরি ও কোয়েরি", "title_en": "SQL: Create Table & Query", "subject": "ICT", "topic_id": "ICT_10", "board": "All", "difficulty": "hard" },
    "learning_objective": { "bn": "CREATE TABLE ও SELECT কোয়েরি লেখা এবং চালানো।", "en": "Write CREATE TABLE and SELECT queries." },
    "template_code": "CREATE TABLE students (\n  id INT,\n  name VARCHAR(50),\n  roll INT\n);\nINSERT INTO students VALUES (1, 'রাহিম', 101);\nINSERT INTO students VALUES (2, 'করিম', 102);\nSELECT * FROM students;",
    "language": "sql",
    "viva_questions": [{ "question_bn": "SQL-এর পূর্ণরূপ কী?", "answer_bn": "Structured Query Language" }],
    "fun_enhancements": ["টেবিল ডাটা গ্রিডে দেখাবে।"]
  }
];

export interface Subject {
  id: string;
  name: string;
  topics: any[];
  bgColor: 'white' | 'green' | 'dark';
}

export const subjects: Subject[] = [
  {
    id: 'physics',
    name: 'Physics',
    topics: [],
    bgColor: 'white'
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    topics: [],
    bgColor: 'green'
  },
  {
    id: 'higher-math',
    name: 'Higher Math',
    topics: [],
    bgColor: 'dark'
  },
  {
    id: 'biology',
    name: 'Biology',
    topics: [],
    bgColor: 'white'
  },
  {
    id: 'ict',
    name: 'ICT',
    topics: ictTopics,
    bgColor: 'green'
  }
];
