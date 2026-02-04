import { QuickReply, ConversationState, Message } from './types';

interface BotResponse {
  content: string;
  quickReplies?: QuickReply[];
  nextState?: ConversationState;
}

const greetingReplies: QuickReply[] = [
  { id: '1', label: '💬 Ask a question', value: 'ask_question' },
  { id: '2', label: '💰 Pricing info', value: 'pricing' },
  { id: '3', label: '📞 Talk to support', value: 'support' },
  { id: '4', label: '🚀 Get started', value: 'get_started' },
];

const faqReplies: QuickReply[] = [
  { id: '1', label: '⏰ Business hours', value: 'hours' },
  { id: '2', label: '🚚 Shipping info', value: 'shipping' },
  { id: '3', label: '↩️ Return policy', value: 'returns' },
  { id: '4', label: '🏠 Back to menu', value: 'menu' },
];

const supportReplies: QuickReply[] = [
  { id: '1', label: '📧 Leave email', value: 'leave_email' },
  { id: '2', label: '📱 Leave phone', value: 'leave_phone' },
  { id: '3', label: '🏠 Back to menu', value: 'menu' },
];

export function getInitialMessage(): Message {
  return {
    id: 'initial',
    content: "Hey there! 👋 I'm your friendly assistant. How can I help you today?",
    sender: 'bot',
    timestamp: new Date(),
    quickReplies: greetingReplies,
  };
}

export function generateResponse(
  userMessage: string,
  currentState: ConversationState,
  userName?: string
): BotResponse {
  const lowerMessage = userMessage.toLowerCase();
  
  // Handle quick reply values
  switch (lowerMessage) {
    case 'ask_question':
      return {
        content: "I'd be happy to help! Here are some common topics, or feel free to type your question:",
        quickReplies: faqReplies,
        nextState: 'faq',
      };
    
    case 'pricing':
      return {
        content: "Great question! 💰 We offer flexible plans:\n\n• **Starter**: Free - Perfect for trying us out\n• **Pro**: $29/mo - For growing businesses\n• **Enterprise**: Custom - For large teams\n\nWould you like more details on any plan?",
        quickReplies: [
          { id: '1', label: '🆓 Starter details', value: 'starter_details' },
          { id: '2', label: '⭐ Pro details', value: 'pro_details' },
          { id: '3', label: '🏠 Back to menu', value: 'menu' },
        ],
      };
    
    case 'support':
      return {
        content: "I'll connect you with our support team! First, may I have your name?",
        nextState: 'collect_name',
      };
    
    case 'get_started':
      return {
        content: "Awesome! Let's get you set up. 🚀 What's your name?",
        nextState: 'collect_name',
      };
    
    case 'hours':
      return {
        content: "We're available:\n\n🕐 **Monday - Friday**: 9 AM - 6 PM EST\n🕐 **Saturday**: 10 AM - 4 PM EST\n🚫 **Sunday**: Closed\n\nOur chat is available 24/7!",
        quickReplies: faqReplies,
      };
    
    case 'shipping':
      return {
        content: "📦 **Shipping Options:**\n\n• Standard (5-7 days): Free over $50\n• Express (2-3 days): $9.99\n• Next Day: $19.99\n\nAll orders include tracking!",
        quickReplies: faqReplies,
      };
    
    case 'returns':
      return {
        content: "↩️ **Easy Returns!**\n\n• 30-day return window\n• Free return shipping\n• Full refund or exchange\n\nJust email returns@example.com with your order number.",
        quickReplies: faqReplies,
      };
    
    case 'menu':
      return {
        content: "Sure! What would you like to know?",
        quickReplies: greetingReplies,
        nextState: 'greeting',
      };
    
    case 'leave_email':
      return {
        content: "Please enter your email address and we'll get back to you within 24 hours:",
        nextState: 'collect_email',
      };
    
    case 'leave_phone':
      return {
        content: "Please enter your phone number and we'll call you back:",
        nextState: 'collect_phone',
      };
    
    case 'starter_details':
      return {
        content: "🆓 **Starter Plan (Free)**\n\n✓ Up to 100 conversations/month\n✓ Basic analytics\n✓ Email support\n✓ 1 team member\n\nPerfect for testing the waters!",
        quickReplies: [
          { id: '1', label: '🚀 Sign up free', value: 'get_started' },
          { id: '2', label: '🏠 Back to menu', value: 'menu' },
        ],
      };
    
    case 'pro_details':
      return {
        content: "⭐ **Pro Plan ($29/mo)**\n\n✓ Unlimited conversations\n✓ Advanced analytics\n✓ Priority support\n✓ 5 team members\n✓ Custom branding\n\nMost popular choice!",
        quickReplies: [
          { id: '1', label: '🚀 Start free trial', value: 'get_started' },
          { id: '2', label: '🏠 Back to menu', value: 'menu' },
        ],
      };
  }
  
  // Handle conversation states
  switch (currentState) {
    case 'collect_name':
      const name = userMessage.trim();
      return {
        content: `Nice to meet you, ${name}! 😊 What's your email address so we can follow up?`,
        nextState: 'collect_email',
      };
    
    case 'collect_email':
      if (isValidEmail(userMessage)) {
        return {
          content: `Perfect! I've noted your email. Our team will reach out within 24 hours. Is there anything else I can help with?`,
          quickReplies: greetingReplies,
          nextState: 'greeting',
        };
      } else {
        return {
          content: "Hmm, that doesn't look like a valid email. Could you try again?",
        };
      }
    
    case 'collect_phone':
      return {
        content: `Got it! We'll call you at ${userMessage}. Is there anything else I can help with?`,
        quickReplies: greetingReplies,
        nextState: 'greeting',
      };
  }
  
  // General responses based on keywords
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return {
      content: userName 
        ? `Hey ${userName}! Great to see you again. How can I help?`
        : "Hello there! 👋 How can I assist you today?",
      quickReplies: greetingReplies,
    };
  }
  
  if (lowerMessage.includes('thank')) {
    return {
      content: "You're welcome! 😊 Is there anything else I can help you with?",
      quickReplies: greetingReplies,
    };
  }
  
  if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
    return {
      content: "Goodbye! Have a wonderful day! 🌟 Feel free to come back anytime.",
    };
  }
  
  if (lowerMessage.includes('help')) {
    return {
      content: "I'm here to help! Here's what I can assist you with:",
      quickReplies: greetingReplies,
    };
  }
  
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('plan')) {
    return generateResponse('pricing', currentState, userName);
  }
  
  if (lowerMessage.includes('contact') || lowerMessage.includes('human') || lowerMessage.includes('agent')) {
    return generateResponse('support', currentState, userName);
  }
  
  // Default response
  return {
    content: "I'm not quite sure about that, but I'm happy to help! Here are some options:",
    quickReplies: greetingReplies,
  };
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}
