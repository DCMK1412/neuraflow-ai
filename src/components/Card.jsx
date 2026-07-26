import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
      className={`bg-white dark:bg-dark-surface rounded-xl border border-gray-200 dark:border-dark-border shadow-sm ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
