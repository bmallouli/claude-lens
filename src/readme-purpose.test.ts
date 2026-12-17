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

describe('README startup instructions', () => {
  it('has one How to run it sentence naming the documented server command after the build', () => {
    const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');
    expect(readme.match(/^## How to run it$/gm)).toHaveLength(1);
    const afterLabel = readme.split(/^## How to run it\n/gm)[1] ?? '';
    const paragraph = afterLabel.trimStart().split(/\n\s*\n/)[0] ?? '';
    const prose = paragraph.replace(/`[^`]*`/g, 'COMMAND');
    expect(prose.match(/[.!?](?:\s|$)/g)).toHaveLength(1);
    expect(prose).toMatch(/[.!?]$/);
    expect(readme.split(paragraph)).toHaveLength(2);
    expect([...paragraph.matchAll(/`([^`]+)`/g)].map((match) => match[1])).toEqual([
      'pnpm build',
      'node dist/cli.js serve <dir>',
    ]);
    expect(paragraph).toMatch(/run `pnpm build`.*then.*start.*`node dist\/cli\.js serve <dir>`/);
    const browse = readme.split('## Browse sessions locally\n')[1] ?? '';
    const documentedCommand = browse.match(/Run `([^`]+)` to start a local web page/);
    expect(documentedCommand?.[1]).toBe('node dist/cli.js serve <dir>');
    expect(paragraph).toContain(`\`${documentedCommand?.[1]}\``);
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
