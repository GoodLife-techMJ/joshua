// 約書亞記第十四章：三幕。九個半支派 → 八十五歲 → 這山地
import { Actor, DUSK2, age, bg, enter, fade, glint, later, look, people, petals, plant, play, presence, release, rig, setMood, tally, title, toMarker, tweenEnv, until } from './kit.js';
import { tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, nameTag, shiftEveryone, showName, skyHeight, vision, walkTo } from './troupe.js';
import { CLEAR_NIGHT, EARLY, LATE_DAY, eleazarAt, heads, joshuaAt, lotJar, plain, tents } from './camp.js';

// ═════════ 一　九個半支派 ═════════
async function nineAndAHalf() {
  plain(EARLY, { hill: 0.4, grass: 240, sun: [0.28, 0.12] }); setMood('hold'); tents([-7, 0, 25, 31]); plant([[-12, -5.8, 'palm'], [19.4, -6, 'palm', 1.1]]); const eleazar = eleazarAt(8.4), joshua = joshuaAt(9.9, -0.7, { old: true }), jar = lotJar(9.2, 0.3), leaders = heads(9, 11.4, { spacing: 0.98 }), light = presence(9.2, -3, 0.48, 9); faceEveryone([eleazar], 'side'); joshua.face('down'); faceEveryone(leaders, 'side', true);
  enter(-3, 2, -8, 30, 3.4); await title(1); await toMarker(4.6, 2, '走到拈鬮的地方', { color: '#ffe2a0' }); look(10.6, [6.2, 10.2, 8.6], { turn: 'side' });
  await tellAll(1, 5, { 1: { '以利亞撒': () => { showName(nameTag(eleazar, '祭司以利亞撒'), 2.6); play('chime'); }, '各支派的族長': () => faceEveryone(leaders, 'down') }, 2: { '起': () => faceEveryone(leaders, 'side', true), '拈鬮': () => { bg(light.to(1, 1.2)); jar.draw(); } }, 3: { '兩個半支派': () => jar.draw('#ffb8d8') }, 4: { '兩個支派': () => { jar.draw('#9adf7a'); later(0.8, () => jar.draw('#ffb8d8')); }, '牧養': () => play('sheep') }, 5: { '照樣行': () => { play('harp'); play('light'); } } }, { last: 1.8 }); await fade(1, 1.5);
}
// ═════════ 二　八十五歲 ═════════
async function eightyFive() {
  plain(LATE_DAY, { hill: 0.4, grass: 240, sun: [-0.18, 0.16] }); setMood('rest'); tents([-7, 23, 30]); plant([[-12, -5.8, 'palm'], [18.4, -6, 'palm', 1.1]]); const joshua = joshuaAt(13, -0.8, { old: true }), caleb = people([['caleb', 5, -0.7, 'ochre']], { sp: 2.2 })[0], judah = heads(4, 0.2, { spacing: 1.1, from: 2 }); joshua.face('side', true); faceEveryone([caleb, ...judah], 'side');
  enter(-3, 2, -8, 28, 3.4); await title(2); await toMarker(4, 2, '跟著猶大人走', { color: '#ffd05c' }); look(9, [6, 10, 8.4], { turn: 'side' }); const height = skyHeight(6, 5), land = vision([['vine:1', -2.4, 0.9], ['hilltown', 2, 0.34]], 9, height);
  await tellAll(6, 11, {
    6: { '來到吉甲': () => { shiftEveryone([caleb, ...judah], 3); play('step'); }, '迦勒': () => { showName(nameTag(caleb, '迦勒'), 3); play('star'); }, '加低斯‧巴尼亞': () => play('wind') }, 7: { '四十歲': () => { age('迦勒', 40); play('chime'); }, '窺探這地': () => land.show() }, 8: { '起': () => land.hide(), '消化': () => play('low'), '專心跟從': () => { caleb.face('up'); play('light'); } }, 9: { '腳所踏之地': () => { play('step'); [7.4, 8, 8.6].forEach((x, index) => later(index * 0.4, () => glint(x, 0.8, -0.3, '#ffd05c', 6))); } },
    10: { '四十五年': () => { tally('迦勒', 40, 85, '歲', 3); play('wind'); bg((async () => { await tweenEnv({ ...CLEAR_NIGHT }, 1); await tweenEnv({ ...LATE_DAY, stars: 0 }, 1.2); })()); }, '八十五歲': () => { age('迦勒', 85); play('chime'); } }, 11: { '還是強壯': () => { caleb.face('side'); play('rise'); glint(caleb.p.x, 2, -0.5, '#ffd05c', 24); }, '爭戰': () => play('clang') },
  }, { last: 2 }); age(); await fade(1, 1.5);
}
// ═════════ 三　這山地 ═════════
async function thisHillCountry() {
  const hill = (x, z) => 0.75 + Math.round(Math.max(0, Math.min(1, (x - 8) / 14)) * 2.6 * 4) / 4 + (z < -6 ? Math.min(2.4, (-6 - z) * 0.3) : 0); plain(LATE_DAY, { hill: 1.8, grass: 260, h: hill, sun: [0.14, 0.16] }); setMood('light'); new Actor('hilltown', 27, -5.8, { scale: 1.5, sink: 0.3 }); plant([[-8, -5.4, 'olive'], [4, -5.4, 'olive'], [15, -5, 'rock:1', 0.9]]); const joshua = joshuaAt(5.8, -0.8, { old: true }), caleb = people([['caleb', 7.6, -0.6, 'ochre']], { sp: 1.8 })[0], family = israelites(6, -1, { spacing: 1.1, z: -0.6, spread: 1.1 }); joshua.face('side'); faceEveryone(family, 'side'); caleb.face('side', true); const light = presence(8.4, -3, 0.46, 8);
  enter(-4, 1.9, -9, 30, 3.4); await title(3); await toMarker(3, 1.9, '走到迦勒旁邊', { color: '#ffd05c' }); look(9, [6.4, 10.6, 9], { turn: 'side' });
  await tellAll(12, 13, { 12: { '這山地': () => { caleb.face('side'); bg(rig.target.pan(17, 3)); play('rise'); }, '堅固的城': () => play('low'), '與我同在': () => { bg(rig.target.pan(9, 3)); bg(light.to(1.2, 1.4)); play('light'); } }, 13: { '祝福': () => { caleb.face('bow'); joshua.face('pray'); glint(7.6, 2, -0.5, '#ffe2a0', 26); play('harp'); }, '希伯崙': () => { showName(labelAt('希伯崙', 27, 9.4, -5), 5); play('star'); } } }, { last: 0.8 });
  caleb.face('side'); bg(walkTo(caleb, 21)); family.forEach((person, index) => bg(walkTo(person, 12 + index * 1.2))); play('step'); release(1.4, [6, 9.4, 8]); let done = false; bg(tellAll(14, 15, { 14: { '專心跟從': () => { play('light'); play('harp'); } }, 15: { '基列‧亞巴': () => play('chime'), '國中太平': () => { petals(40, 20, 24, ['#ffe2a0', '#fff6d8']); play('harp'); bg(tweenEnv({ ...DUSK2 }, 4)); } } }, { last: 2.6 }).then(() => { done = true; })); await toMarker(17, 1.9, '往山地走上去', { color: '#ffd05c' }); await until(() => done); await fade(1, 1.9);
}
export const SCENES = [nineAndAHalf, eightyFive, thisHillCountry];
