import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  buildReplyMailtoHref,
  computeMessageStats,
  filterSkillsByCategory,
  hasValidationErrors,
  validateContactForm,
} from './validation';
import { TECHNICAL_SKILLS } from '../data/portfolioData';

test('validateContactForm rejects empty fields with explicit messages', () => {
  const errors = validateContactForm({
    fullName: '',
    email: '   ',
    subject: '',
    message: '',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm rejects malformed email and short message', () => {
  const errors = validateContactForm({
    fullName: 'Maria Santos',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });

  assert.equal(errors.fullName, undefined);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm accepts complete valid contact inquiry', () => {
  const errors = validateContactForm({
    fullName: 'Maria Santos',
    email: 'maria.santos@example.com',
    subject: 'Internship Opportunity',
    message: 'Hello Jan Lawrence, we would like to discuss a software project.',
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('buildMailtoHref encodes subject and sender details cleanly', () => {
  const href = buildMailtoHref('grumolawrence@gmail.com', {
    fullName: 'Maria Santos',
    email: 'maria@example.com',
    subject: 'Project Collaboration',
    message: 'Let us collaborate on a Java project.',
  });

  assert.ok(href.startsWith('mailto:grumolawrence@gmail.com?'));
  assert.ok(href.includes('subject=Project%20Collaboration'));
  assert.ok(href.includes('Maria%20Santos'));
});

test('filterSkillsByCategory returns exact subset for each category', () => {
  const all = filterSkillsByCategory(TECHNICAL_SKILLS, 'all');
  const programming = filterSkillsByCategory(TECHNICAL_SKILLS, 'programming');
  const frontend = filterSkillsByCategory(TECHNICAL_SKILLS, 'frontend');
  const dbTools = filterSkillsByCategory(TECHNICAL_SKILLS, 'database-tools');

  assert.equal(all.length, TECHNICAL_SKILLS.length);
  assert.deepEqual(
    programming.map((s) => s.name),
    ['Java', 'Python']
  );
  assert.deepEqual(
    frontend.map((s) => s.name),
    ['HTML', 'CSS', 'JavaScript']
  );
  assert.deepEqual(
    dbTools.map((s) => s.name),
    ['MySQL', 'Visual Studio Code', 'GitHub', 'Figma']
  );
});

test('buildReplyMailtoHref populates recipient email and Re: subject', () => {
  const href = buildReplyMailtoHref({
    full_name: 'Maria Santos',
    email: 'maria@example.com',
    subject: 'Portfolio Inquiry',
    message: 'Hello, I would like to discuss a project.',
    created_at: '2026-12-06T03:00:00.000Z',
  });

  assert.ok(href.startsWith('mailto:maria@example.com?'));
  assert.ok(href.includes('subject=Re%3A%20Portfolio%20Inquiry'));
  assert.ok(href.includes('Maria%20Santos'));
});

test('computeMessageStats counts total, unread, read, and replied accurately', () => {
  const stats = computeMessageStats([
    {
      id: '1',
      full_name: 'A',
      email: 'a@example.com',
      subject: 'Sub 1',
      message: 'Message one content here',
      created_at: '2026-12-06T01:00:00Z',
      status: 'Unread',
    },
    {
      id: '2',
      full_name: 'B',
      email: 'b@example.com',
      subject: 'Sub 2',
      message: 'Message two content here',
      created_at: '2026-12-06T02:00:00Z',
      status: 'Read',
    },
    {
      id: '3',
      full_name: 'C',
      email: 'c@example.com',
      subject: 'Sub 3',
      message: 'Message three content here',
      created_at: '2026-12-06T03:00:00Z',
      status: 'Replied',
    },
    {
      id: '4',
      full_name: 'D',
      email: 'd@example.com',
      subject: 'Sub 4',
      message: 'Message four content here',
      created_at: '2026-12-06T04:00:00Z',
      status: 'Unread',
    },
  ]);

  assert.deepEqual(stats, {
    total: 4,
    unread: 2,
    read: 1,
    replied: 1,
  });
});
