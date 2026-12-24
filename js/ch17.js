// 約書亞記第十七章：三幕。五個女兒 → 瑪拿西的境界 → 樹林
import { Actor, age, bg, dustUp, enter, fade, glint, later, look, oaks, people, petals, plant, play, rig, setMood, tally, title, toMarker, tween } from './kit.js';
import { tellAll } from './narrate.js';
import { faceEveryone, nameTag, shiftEveryone, showName, skyHeight, vision, walkTo } from './troupe.js';
import { MAP_DAY, fillTribe, nameTribe, openMap, readPlaces, walkToPlace } from './land.js';
import { EARLY, VALLEY_DAY, eleazarAt, heads, joshuaAt, lotJar, meetingTent, plain } from './camp.js';

const PINK = '#ffb8d8';
// ═════════ 一　五個女兒 ═════════
async function fiveDaughters() {
  plain(EARLY, { hill: 1, grass: 280, sun: [0.26, 0.12] }); setMood('rest'); meetingTent(15, -6.4); plant([[-9, -5.6, 'olive'], [29, -5.6, 'olive']]); const eleazar = eleazarAt(14), joshua = joshuaAt(15.4, -0.6, { old: true }), leaders = heads(5, 17, { spacing: 1.05 }), sisters = people([['mahlah', 7.2, -0.7, 'rose'], ['noah2', 6.1, -0.3, 'sun'], ['hoglah', 5, -0.7, 'moss'], ['milcah2', 3.9, -0.3, 'sky'], ['tirzah', 2.8, -0.7, 'plum']], { sp: 2 }), jar = lotJar(16.2, 0.4); faceEveryone([eleazar, joshua, ...leaders], 'side', true); faceEveryone(sisters, 'side');
  enter(-4, 2, -9, 32, 3.4); await title(1); await toMarker(4.6, 2, '走到五個姊妹旁邊', { color: PINK }); look(10, [6.4, 10.6, 9], { turn: 'side' });
  await tellAll(1, 4, { 1: { '拈鬮': () => { bg(rig.target.pan(14, 2.4)); jar.draw(PINK); }, '勇士': () => play('clang') }, 2: { '按著宗族': () => { [0, 1, 2, 3, 4, 5].forEach(index => later(index * 0.7, () => jar.draw(PINK))); } }, 3: { '起': () => bg(rig.target.pan(7, 2.4)), '他的女兒': () => { ['瑪拉', '挪阿', '曷拉', '密迦', '得撒'].forEach((name, index) => later(0.9 + index * 0.8, () => { showName(nameTag(sisters[index], name), 2.6); play('star'); })); } }, 4: { '來到': () => { shiftEveryone(sisters, 4.4); play('step'); bg(rig.target.pan(11.6, 3)); }, '分給我們產業': () => { sisters[0].face('up'); play('light'); }, '照耶和華所吩咐': () => { jar.draw('#ffe2a0'); play('harp'); glint(9.6, 2, -0.5, '#ffe2a0', 30); } } }, { hold: 0.9, last: 1 });
  await tellAll(5, 6, { 5: { '十分地': () => { tally('瑪拿西', 0, 10, '分地', 1.4); play('chime'); } }, 6: { '起': () => age(), '得了產業': () => { faceEveryone(sisters, 'pray'); petals(24, 9.6, 12, ['#ffc6c4', '#fff0f0', '#ffe3a0']); play('harp'); } } }, { last: 2.4 }); await fade(1, 1.6);
}
// ═════════ 二　瑪拿西的境界 ═════════
async function manasseh() {
  const map = openMap(MAP_DAY, { from: '示羅' }); setMood('sky'); await title(2); await walkToPlace('示劍', '走到示劍', PINK); await readPlaces(map, 7, 10, { colour: PINK, border: true, except: ['基列'], cues: { 7: { '瑪拿西的境界': () => fillTribe(map, '瑪拿西', { lead: false }) }, 10: { '南歸以法蓮': () => fillTribe(map, '以法蓮', { seconds: 2 }), '北歸瑪拿西': () => nameTribe(map, '瑪拿西'), '亞設': () => fillTribe(map, '亞設', { seconds: 2, lead: false }), '以薩迦': () => fillTribe(map, '以薩迦', { seconds: 2, lead: false }) } } });
  await readPlaces(map, 11, 13, { colour: PINK, last: 2.4, cues: { 12: { '不能趕出': () => play('low') }, 13: { '強盛了': () => play('rise') } } }); await fade(1, 1.5);
}
// ═════════ 三　樹林 ═════════
async function theForest() {
  plain(VALLEY_DAY, { hill: 1.4, grass: 320, sun: [0.12, 0.32] }); setMood('life'); const trees = [[10, -3.2, 2], [12.4, -2.6, 1], [14.8, -3.4, 3], [17.2, -2.7, 1], [19.6, -3.3, 2], [22, -2.6, 3]].map(([x, z, kind]) => new Actor('veg:oak:' + kind, x, z, { scale: 1.05, sway: 0.03 })); oaks([[-9, -6, 1.1, 2], [-2.6, -7, 1.2, 1], [6.4, -6.6, 1.3, 3], [13.4, -7.4, 1.3, 2], [23.4, -6.6, 1.3, 1], [30, -6.4, 1.2, 3]]); const joshua = joshuaAt(7.6, -0.6, { old: true }), sons = heads(6, 0.8, { spacing: 0.98, from: 9 }); joshua.face('side', true); faceEveryone(sons, 'side');
  enter(-4, 2, -9, 30, 3.4); await title(3); await toMarker(0, 2, '走到約瑟的子孫那裡', { color: '#b8f08c' }); look(5, [6.2, 10.2, 8.8], { turn: 'side' }); const iron = vision([['chariot', -1.8, 0.8], ['chariot', 1.8, 0.8]], 5.4, skyHeight(5.8, 4.8), '#c8d4e0');
  await tellAll(14, 16, { 14: { '族大人多': () => { faceEveryone(sons, 'glum'); play('low'); } }, 15: { '樹林中': () => { joshua.face('side'); bg(rig.target.pan(12, 2.4)); play('wind'); }, '砍伐樹木': () => play('crack') }, 16: { '起': () => { bg(rig.target.pan(5, 2.4)); joshua.face('side', true); }, '鐵車': () => { iron.show(0.3); play('clang'); } } }, { hold: 0.9 });
  await tellAll(17, 18, { 17: { '起': () => iron.hide(), '並且強盛': () => { faceEveryone(sons, 'side'); play('rise'); } }, 18: { '山地也要歸你': () => { bg(rig.target.pan(14.6, 3)); sons.forEach((person, index) => bg(walkTo(person, 9.8 + index * 2, -1.4))); play('step'); }, '砍伐': () => trees.forEach((tree, index) => later(index * 0.5, () => { play('crack'); bg(tween(1, t => { tree.mesh.rotation.z = -t * t * 1.4; }).then(() => { tree.mesh.visible = false; play('thud'); dustUp(tree.p.x + 1.4, 3, 12); })); new Actor('stump', tree.p.x, tree.p.z + 0.05, { scale: 1 }); })), '鐵車': () => play('clang'), '趕出去': () => { [10.6, 15.4, 20.4].forEach((x, index) => { const home = new Actor('tent:' + (1 + index), x, -4.4, { scale: 0.9, birth: 0.001 }); later(index * 0.4, () => bg(home.birth(1))); }); play('harp'); faceEveryone(sons, 'down'); } } }, { hold: 0.9, last: 3 }); await fade(1, 1.8);
}
export const SCENES = [fiveDaughters, manasseh, theForest];
