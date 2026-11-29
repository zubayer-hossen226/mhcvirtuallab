import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { AuthProvider } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { LoginModal } from './components/LoginModal';
import { Hero } from './components/Hero';
import { SubjectCard } from './components/SubjectCard';
import { TopicCard } from './components/TopicCard';
import { TopicDetail } from './components/TopicDetail';
import { CommentSection } from './components/CommentSection';
import { subjects } from './data/subjects';

function MainApp() {
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<any>(null);

  const handleSubjectToggle = (subjectId: string) => {
    setExpandedSubject(expandedSubject === subjectId ? null : subjectId);
  };

  const handleTopicClick = (topic: any) => setSelectedTopic(topic);
  const handleBackToHome = () => setSelectedTopic(null);

  if (selectedTopic) {
    return <TopicDetail topic={selectedTopic} onBack={handleBackToHome} />;
  }

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navigation />
      <LoginModal />
      <Hero />

      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-12 md:pb-20">
        <div className="mb-8 md:mb-12">
          <div className="inline-block bg-black text-white px-4 md:px-6 py-2 rounded-lg md:rounded-xl mb-4">
            <h2 className="font-black text-2xl md:text-3xl">Subjects</h2>
          </div>
        </div>

        <div className="space-y-4 md:space-y-6">
          {subjects.map((subject) => (
            <div key={subject.id}>
              <SubjectCard
                subject={subject}
                isExpanded={expandedSubject === subject.id}
                onToggle={() => handleSubjectToggle(subject.id)}
              />
              <AnimatePresence>
                {expandedSubject === subject.id && subject.topics.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
                      {subject.topics.map((topic, index) => (
                        <TopicCard
                          key={topic.metadata.topic_id}
                          topic={topic}
                          index={index}
                          onClick={() => handleTopicClick(topic)}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 mb-12">
        <div className="h-1 bg-black rounded-full"></div>
      </div>

      {/* Comment Section */}
      <CommentSection />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
      <Analytics />
    </AuthProvider>
  );
}
