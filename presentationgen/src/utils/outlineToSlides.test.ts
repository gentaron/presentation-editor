import assert from 'node:assert/strict';
import test from 'node:test';
import { outlineToSlides } from './outlineToSlides.ts';

test('converts heading and bullet lines into slides', () => {
  const input = [
    '# はじめに',
    '- 背景を説明する',
    '- 目的を共有する',
    '# まとめ',
    '- 次のアクションを決める',
  ].join('\n');

  assert.deepEqual(outlineToSlides(input), [
    { title: 'はじめに', items: ['背景を説明する', '目的を共有する'] },
    { title: 'まとめ', items: ['次のアクションを決める'] },
  ]);
  assert.deepEqual(outlineToSlides(''), []);
});
