import { motion } from 'motion/react';

interface TopicCardProps {
  topic: any;
  index: number;
  onClick: () => void;
}

export function TopicCard({ topic, index, onClick }: TopicCardProps) {
  const colorVariants = ['white', 'green', 'dark'];
  const colorType = colorVariants[index % 3];

  const getBgColor = () => {
    switch (colorType) {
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
    return colorType === 'dark' ? '#ffffff' : '#000000';
  };

  const getBorderColor = () => {
    return colorType === 'dark' ? '#ffffff' : '#000000';
  };

  const getShadowColor = () => {
    return colorType === 'dark' ? 'rgba(255, 255, 255, 0.3)' : '#191A23';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer rounded-[18px] md:rounded-[25px] border p-4 md:p-6 transition-all duration-300"
      style={{
        backgroundColor: getBgColor(),
        borderColor: getBorderColor(),
        borderWidth: '1px',
        boxShadow: `3px 3px 0px ${getShadowColor()}`
      }}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4
            className="font-black text-lg md:text-xl mb-1 md:mb-2"
            style={{ color: getTextColor() }}
          >
            {topic.metadata.title_en}
          </h4>
          <p
            className="text-xs md:text-sm opacity-70 break-words"
            style={{ color: getTextColor() }}
          >
            {topic.metadata.title_bn}
          </p>
        </div>
        <div
          className="w-8 h-8 md:w-10 md:h-10 rounded-full border flex items-center justify-center flex-shrink-0"
          style={{
            borderColor: getBorderColor(),
            color: getTextColor()
          }}
        >
          →
        </div>
      </div>
    </motion.div>
  );
}
