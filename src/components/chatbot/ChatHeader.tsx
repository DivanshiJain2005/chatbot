import { motion } from 'framer-motion';
import { X, Minus } from 'lucide-react';

interface ChatHeaderProps {
  onClose: () => void;
  onMinimize: () => void;
}

export function ChatHeader({ onClose, onMinimize }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground rounded-t-xl">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <span className="text-lg">🤖</span>
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-accent-foreground rounded-full border-2 border-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-sm">Support Bot</h3>
          <p className="text-xs opacity-80">Always here to help</p>
        </div>
      </div>
      
      <div className="flex items-center gap-1">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onMinimize}
          className="p-1.5 rounded-full hover:bg-primary-foreground/20 transition-colors"
          aria-label="Minimize"
        >
          <Minus className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-primary-foreground/20 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}
