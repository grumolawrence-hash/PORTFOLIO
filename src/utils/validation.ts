import type { SkillCategory, SkillItem } from '../data/portfolioData';
import type { ContactMessage, MessageStats } from '../types/contact';

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address (for example, name@domain.com).';
  }

  if (!subject) {
    errors.subject = 'Please enter a subject for your message.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters so there is enough context to reply.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildMailtoHref(recipientEmail: string, values: ContactFormValues): string {
  const cleanSubject = values.subject.trim();
  const bodyLines = [
    `From: ${values.fullName.trim()} (${values.email.trim()})`,
    '',
    values.message.trim(),
  ].join('\n');

  const params = new URLSearchParams({
    subject: cleanSubject,
    body: bodyLines,
  });

  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}

export function filterSkillsByCategory(
  skills: SkillItem[],
  category: SkillCategory
): SkillItem[] {
  if (category === 'all') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function buildReplyMailtoHref(msg: Pick<ContactMessage, 'email' | 'full_name' | 'subject' | 'message' | 'created_at'>): string {
  const normalizedSubject = msg.subject.trim().toLowerCase().startsWith('re:')
    ? msg.subject.trim()
    : `Re: ${msg.subject.trim()}`;

  const bodyLines = [
    `Hi ${msg.full_name},`,
    '',
    '',
    '--- Original Message ---',
    `From: ${msg.full_name} <${msg.email}>`,
    `Date: ${formatMessageDate(msg.created_at)}`,
    `Subject: ${msg.subject}`,
    '',
    msg.message,
  ].join('\n');

  const params = new URLSearchParams({
    subject: normalizedSubject,
    body: bodyLines,
  });

  return `mailto:${msg.email.trim()}?${params.toString().replace(/\+/g, '%20')}`;
}

export function computeMessageStats(messages: ContactMessage[]): MessageStats {
  const stats: MessageStats = {
    total: messages.length,
    unread: 0,
    read: 0,
    replied: 0,
  };

  for (const msg of messages) {
    if (msg.status === 'Unread') {
      stats.unread += 1;
    } else if (msg.status === 'Read') {
      stats.read += 1;
    } else if (msg.status === 'Replied') {
      stats.replied += 1;
    }
  }

  return stats;
}

export function formatMessageDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
