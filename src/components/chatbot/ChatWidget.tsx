import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { ChatHeader } from './ChatHeader';
import { ChatBubble } from './ChatBubble';
import { ChatInput } from './ChatInput';
import { QuickReplies } from './QuickReplies';
import { TypingIndicator } from './TypingIndicator';
import { Message, QuickReply, ConversationState, UserInfo } from './types';
import { getInitialMessage, generateResponse } from './chatResponses';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([getInitialMessage()]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationState, setConversationState] = useState<ConversationState>('greeting');
  const [userInfo, setUserInfo] = useState<UserInfo>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const addBotMessage = (content: string, quickReplies?: QuickReply[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'bot',
      timestamp: new Date(),
      quickReplies,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleSendMessage = (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    // Update user info based on conversation state
    if (conversationState === 'collect_name') {
      setUserInfo((prev) => ({ ...prev, name: content }));
    } else if (conversationState === 'collect_email') {
      setUserInfo((prev) => ({ ...prev, email: content }));
    } else if (conversationState === 'collect_phone') {
      setUserInfo((prev) => ({ ...prev, phone: content }));
    }

    // Show typing indicator
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      setIsTyping(false);
      const response = generateResponse(content, conversationState, userInfo.name);
      addBotMessage(response.content, response.quickReplies);
      if (response.nextState) {
        setConversationState(response.nextState);
      }
    }, 800 + Math.random() * 500);
  };

  const handleQuickReply = (reply: QuickReply) => {
    handleSendMessage(reply.value);
  };

  const lastMessage = messages[messages.length - 1];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute bottom-20 right-0 w-[380px] h-[550px] bg-card rounded-xl shadow-widget overflow-hidden flex flex-col border border-border"
          >
            <ChatHeader
              onClose={() => setIsOpen(false)}
              onMinimize={() => setIsOpen(false)}
            />
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar bg-gradient-to-b from-background to-muted/30">
              {messages.map((message) => (
                <div key={message.id}>
                  <ChatBubble message={message} />
                  {message.quickReplies && message === lastMessage && !isTyping && (
                    <QuickReplies
                      replies={message.quickReplies}
                      onSelect={handleQuickReply}
                    />
                  )}
                </div>
              ))}
              
              <AnimatePresence>
                {isTyping && <TypingIndicator />}
              </AnimatePresence>
              
              <div ref={messagesEndRef} />
            </div>
            
            <ChatInput
              onSend={handleSendMessage}
              disabled={isTyping}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-button flex items-center justify-center"
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Pulse animation when closed */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-primary animate-pulse-ring" />
        )}
      </motion.button>
    </div>
  );
}

// Need to import X icon
import { X } from 'lucide-react';
