import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { ContactMessage, MessageStatus } from '../types/contact';
import {
  hasValidationErrors,
  validateContactForm,
  type ContactFormValues,
} from '../utils/validation';

function requireSupabaseClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Database is not configured yet. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local.'
    );
  }
  return supabase;
}

export async function submitContactMessage(
  values: ContactFormValues
): Promise<{ submittedAt: string }> {
  const validationErrors = validateContactForm(values);
  if (hasValidationErrors(validationErrors)) {
    const firstError = Object.values(validationErrors).find(Boolean);
    throw new Error(firstError ?? 'Please complete all required fields.');
  }

  const client = requireSupabaseClient();
  const submittedAt = new Date().toISOString();

  const { error } = await client.from('contact_messages').insert([
    {
      full_name: values.fullName.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      status: 'Unread',
    },
  ]);

  if (error) {
    throw new Error(error.message || 'Unable to send your message right now. Please try again.');
  }

  return { submittedAt };
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const client = requireSupabaseClient();

  const { data, error } = await client
    .from('contact_messages')
    .select('id, full_name, email, subject, message, created_at, status')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Failed to load messages from the database.');
  }

  return (data ?? []) as ContactMessage[];
}

export async function updateContactMessageStatus(
  id: string,
  status: MessageStatus
): Promise<ContactMessage> {
  const client = requireSupabaseClient();

  const { data, error } = await client
    .from('contact_messages')
    .update({ status })
    .eq('id', id)
    .select('id, full_name, email, subject, message, created_at, status')
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to update message status.');
  }

  return data as ContactMessage;
}

export async function deleteContactMessage(id: string): Promise<void> {
  const client = requireSupabaseClient();

  const { error } = await client.from('contact_messages').delete().eq('id', id);

  if (error) {
    throw new Error(error.message || 'Failed to delete message.');
  }
}
