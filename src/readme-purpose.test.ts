import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('README project purpose', () => {
  it('states the owner-chosen purpose once, directly under the title as its own paragraph', () => {
    const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');
    const purpose = 'A small canary project used to check that the pipeline works end to end.';
    expect(readme.split(purpose)).toHaveLength(2);
    expect(readme.split('\n').slice(0, 4)).toEqual([
      '# claude-lens',
      purpose,
      '',
      'Explore your Claude Code sessions in the browser: cost, tokens, tools and time per session, and search across transcripts. Nothing leaves your machine.',
    ]);
    expect(readme.endsWith('\n')).toBe(true);
    expect(readme.endsWith('\n\n')).toBe(false);
  });
});

describe('README team channel', () => {
  it('names a placeholder channel in one sentence under one Where to ask label, after startup instructions', () => {
    const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');
    expect(readme.match(/^## Where to ask$/gm)).toHaveLength(1);
    const section = ((readme.split(/^## Where to ask\n/gm)[1] ?? '').split(/^#{1,6} /m)[0] ?? '').trim();
    const sentence = 'Ask questions in the team chat channel `#claude-lens`, a placeholder name until the team chooses its real channel.';
    expect(section).toBe(sentence);
    expect(readme.split(sentence)).toHaveLength(2);
    expect(section.replace(/`[^`]*`/g, 'CHANNEL').match(/[.!?](?:\s|$)/g)).toHaveLength(1);
    expect(readme.indexOf('## How to run it\n')).toBeGreaterThanOrEqual(0);
    expect(readme.indexOf('## Where to ask\n')).toBeGreaterThan(readme.indexOf('## How to run it\n'));
  });
});
