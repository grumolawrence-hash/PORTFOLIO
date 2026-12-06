export type MessageStatus = 'Unread' | 'Read' | 'Replied';

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
  status: MessageStatus;
}

export interface MessageStats {
  total: number;
  unread: number;
  read: number;
  replied: number;
}
