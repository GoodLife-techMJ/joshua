// 約書亞記第二十章：兩幕。城門口 → 六座城（地圖）
import { Actor, G, P2, age, bg, camTo, enter, fade, look, people, plant, play, presence, release, setMood, title, toMarker, tweenEnv, until, vanish } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, walkTo } from './troupe.js';
import { MAP_EVENING, leadTo, openMap, readPlaces, spot, walkToPlace } from './land.js';
import { PLACES } from './gazetteer.js';
import { CLEAR_NIGHT, EARLY, LATE_DAY, joshuaAt, plain } from './camp.js';

// ═════════ 一　城門口 ═════════
async function atTheGate() {
  plain(LATE_DAY, { hill: 1.2, grass: 260, sun: [-0.2, 0.14] }); setMood('hold'); new Actor('jgate:open', 17, -4.6, { sink: 0.2 }); [[10.6, 1], [23.4, 2], [30, 3], [4, 4]].forEach(([x, seed]) => new Actor('jwall:' + seed, x + (x < 17 ? -0.2 : 0.2), -4.8, { sink: 0.2 })); plant([[-10, -5.4, 'olive']]); const joshua = joshuaAt(-0.6, -0.8, { old: true }), light = presence(1, -3, 0.46, 9), elders = people([['elder', 14.8, -1.4, 'wool'], ['elder', 19.2, -1.4, 'plum'], ['levi', 20.4, -1, 'sky']], { sp: 2 }); joshua.face('up'); faceEveryone(elders, 'down');
  enter(-6, 2, -10, 32, 3.6); await title(1); await toMarker(-3, 2, '走到約書亞那裡', { color: '#ffe2a0' }); look(0.6, [6, 10, 8.4], { turn: 'side' });
  await tellAll(1, 2, { 1: { '耶和華曉諭': () => { bg(light.to(1.3, 1.4)); play('light'); } }, 2: { '逃城': () => play('chime') } }, { last: 0.8 }); bg(light.to(0, 1.4));
  // 一個無心誤殺人的，跑向城門
  const runner = people([['slayer', 2, 0.2, 'dim']], { sp: 3.6, birth: 0.001 })[0], avenger = people([['man', -4, -0.2, 'ash']], { sp: 3, birth: 0.001 })[0]; bg(runner.a.birth(0.6)); runner.face('side'); release(1.4, [6, 9.6, 8], { sp: 4.4 }); bg(walkTo(runner, 14.6, 0.1)); play('step'); let told = false; bg(tell(3, { '無心': () => play('low'), '逃到那裡': () => play('step') }, { hold: 0.8 }).then(() => { told = true; })); await toMarker(12, 2, '跟著他跑到城門口', { color: '#ffd070' }); await until(() => told); look(16, [6.2, 10.2, 8.8], { turn: 'side', up: [3.7, 3.2] });
  await tellAll(4, 6, { 4: { '城門口': () => { bg(runner.go(16.4, -0.6)); play('step'); }, '長老們聽': () => { faceEveryone([elders[0]], 'side'); faceEveryone(elders.slice(1), 'side', true); play('breath'); }, '收進城裡': () => { runner.rest = ['up', false]; bg(runner.go(17, -3).then(() => vanish(runner, 0.8))); play('light'); play('harp'); } }, 5: { '追了他來': () => { bg(avenger.a.birth(0.5)); bg(walkTo(avenger, 13)); play('step'); play('low'); }, '不可將他交': () => { bg(elders[0].go(15.4, -1)); play('thud'); }, '素無仇恨': () => { avenger.face('glum'); play('breath'); } }, 6: { '聽審判': () => play('chime'), '大祭司死了': () => { bg(tweenEnv({ ...CLEAR_NIGHT }, 1.6)); play('low'); }, '回到本城': () => { bg(tweenEnv({ ...EARLY, stars: 0 }, 2.4)); bg(vanish(avenger, 1)); runner.a.mesh.visible = true; bg(runner.a.birth(0.6)); runner.rest = ['side', true]; bg(runner.go(16.4, -0.4).then(() => walkTo(runner, 4, 0, true))); play('harp'); } } }, { last: 2.4 }); await fade(1, 1.7);
}
// ═════════ 二　六座城 ═════════
async function sixCities() {
  const map = openMap(MAP_EVENING, { from: '夏瑣' }); setMood('light'); await title(2); await walkToPlace('基低斯', '走到加利利的基低斯', '#ffd070'); let cities = 0; const refuge = name => { if (['基低斯', '示劍', '基列‧亞巴', '比悉', '拉末', '哥蘭'].includes(name)) { cities++; age('第', cities, '座'); play('light'); map.glows.light(...spot(...PLACES[name]), '#ffd070', G.time, 3.4); } };
  await readPlaces(map, 7, 8, { colour: '#ffd070', art: name => ['基低斯', '示劍', '基列‧亞巴', '比悉', '拉末', '哥蘭'].includes(name) ? 'town:refuge' : null, seconds: 6, except: ['耶利哥', '基列', '拿弗他利山地', '以法蓮山地', '猶大山地', '希伯崙', '巴珊'], onCity: refuge }); age();
  await readPlaces(map, 9, 9, { last: 3, cues: { 9: { '寄居的外人': () => { leadTo('示羅'); bg(camTo({ half: P2() ? 9 : 15 }, 3)); play('harp'); }, '都可以逃到那裡': () => { [...map.lit.values()].forEach(label => { label.on = true; }); play('light'); } } } }); await fade(1, 1.9);
}
export const SCENES = [atTheGate, sixCities];
