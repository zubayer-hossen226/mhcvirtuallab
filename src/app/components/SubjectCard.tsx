import { motion } from 'motion/react';
import type { Subject } from '../data/subjects';

interface SubjectCardProps {
  subject: Subject;
  isExpanded: boolean;
  onToggle: () => void;
}

export function SubjectCard({ subject, isExpanded, onToggle }: SubjectCardProps) {
  const getBgColor = () => {
    switch (subject.bgColor) {
      case 'green':
        return '#B9FF66';
      case 'dark':
        return '#191A23';
      case 'white':
      default:
        return '#ffffff';
    }
  };

  const getTextColor = () => {
    return subject.bgColor === 'dark' ? '#ffffff' : '#000000';
  };

  const getBorderColor = () => {
    return subject.bgColor === 'dark' ? '#ffffff' : '#000000';
  };

  const getShadowColor = () => {
    return subject.bgColor === 'dark' ? 'rgba(255, 255, 255, 0.3)' : '#191A23';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full cursor-pointer rounded-[20px] md:rounded-[30px] border p-5 md:p-8 transition-all duration-300"
      style={{
        backgroundColor: getBgColor(),
        borderColor: getBorderColor(),
        borderWidth: '1px',
        boxShadow: `3px 3px 0px ${getShadowColor()}`
      }}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between">
        <h3
          className="font-black text-2xl md:text-3xl"
          style={{ color: getTextColor() }}
        >
          {subject.name}
        </h3>
        <motion.span
          className="text-2xl md:text-3xl"
          style={{ color: getTextColor() }}
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▾
        </motion.span>
      </div>
      {subject.topics.length === 0 && (
        <p
          className="mt-2 text-sm opacity-60"
          style={{ color: getTextColor() }}
        >
          Coming soon
        </p>
      )}
    </motion.div>
  );
}
