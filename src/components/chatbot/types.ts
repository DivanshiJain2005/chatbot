export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  quickReplies?: QuickReply[];
}

export interface QuickReply {
  id: string;
  label: string;
  value: string;
}

export interface UserInfo {
  name?: string;
  email?: string;
  phone?: string;
}

export type ConversationState = 
  | 'greeting'
  | 'collect_name'
  | 'collect_email'
  | 'collect_phone'
  | 'general'
  | 'faq';
