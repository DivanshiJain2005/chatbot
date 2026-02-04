import { motion } from 'framer-motion';
import { Message } from './types';
import { cn } from '@/lib/utils';

interface ChatBubbleProps {
  message: Message;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.sender === 'user';
  
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  // Simple markdown-like formatting
  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      // Bold text
      const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return (
        <span key={i} dangerouslySetInnerHTML={{ __html: formattedLine }} />
      );
    }).reduce((acc: React.ReactNode[], curr, i, arr) => {
      acc.push(curr);
      if (i < arr.length - 1) acc.push(<br key={`br-${i}`} />);
      return acc;
    }, []);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn(
        'flex flex-col gap-1 max-w-[85%]',
        isUser ? 'ml-auto items-end' : 'mr-auto items-start'
      )}
    >
      <div
        className={cn(
          'px-4 py-2.5 rounded-2xl text-sm leading-relaxed',
          isUser
            ? 'bg-chat-bubble-user text-chat-bubble-user-foreground rounded-br-md'
            : 'bg-chat-bubble-bot text-chat-bubble-bot-foreground rounded-bl-md'
        )}
      >
        {formatContent(message.content)}
      </div>
      <span className="text-[10px] text-muted-foreground px-2">
        {formatTime(message.timestamp)}
      </span>
    </motion.div>
  );
}
