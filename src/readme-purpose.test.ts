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
