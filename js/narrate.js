// 念經文：畫面上的事用「經文裡的字」來觸發，例如 tell(15, { '腳一入水': () => … })，念到那一句就發生
// 特別的寫法：'起' 是這一節開頭，'末' 是最後一句，'#12' 是第 12 個字
import { S, say } from './story.js';

const plain = text => text.replaceAll('\u3000', '');
export const isMerged = number => S.ch.verses[number - 1] === ''; // 信望愛站併入上一節的，不另外念

export function cueHooks(number, cues) {
  const phrases = S.ch.verses[number - 1].split('|').map(plain), starts = [], hooks = {}; let whole = ''; phrases.forEach(phrase => { starts.push(whole.length); whole += phrase; });
  for (const [clue, action] of Object.entries(cues)) {
    const position = clue[0] === '#' ? +clue.slice(1) : clue === '起' ? 0 : clue === '末' ? whole.length - 1 : whole.indexOf(clue); if (position < 0) { console.error(`第 ${S.ch.num} 章 ${number} 節裡沒有「${clue}」`); continue; }
    let index = starts.length - 1; while (starts[index] > position) index--; const earlier = hooks[index]; hooks[index] = earlier ? () => { earlier(); return action(); } : action;
  }
  return hooks;
}
export const tell = (number, cues = {}, { hold = 1, ...options } = {}) => say(number, { hold, ...options, hooks: cueHooks(number, cues) });
// 連著念好幾節。cuesByVerse 是 { 節: { 字: 動作 } }；每一節都會跑的動作放在 every
export async function tellAll(from, to, cuesByVerse = {}, { hold = 1, last = 1.8, every } = {}) {
  for (let number = from; number <= to; number++) { if (isMerged(number)) continue; await tell(number, { ...every?.(number), ...cuesByVerse[number] }, { hold: number === to ? last : hold }); }
}
