// 約書亞記第十九章：七幕。第二鬮到第七鬮，一鬮一個支派；最後是約書亞自己的城
import { Actor, DUSK2, age, bg, carry, enter, fade, look, petals, plant, play, presence, setMood, tally, title } from './kit.js';
import { tell } from './narrate.js';
import { faceEveryone, israelites, labelAt, showName } from './troupe.js';
import { MAP_DAY, MAP_EVENING, castLot, fillTribe, leadTo, nameTribe, openMap, readPlaces, spot, walkToPlace } from './land.js';
import { PLACES, TRIBES } from './gazetteer.js';
import { LATE_DAY, eleazarAt, heads, joshuaAt, lotJar, meetingTent, plain } from './camp.js';

// 每一鬮都一樣：走到那裡 → 拈出鬮來 → 念到哪裡亮到哪裡 → 整片地亮起來
async function allotment(part, { tribe, order, from, start, goal, verses: [first, last], cities, closing = '按著宗族', ...options }) {
  const colour = TRIBES[tribe].colour, map = openMap(options.sky || MAP_DAY, { from }); setMood(options.mood || 'land'); await title(part); await walkToPlace(start, goal, colour); const cues = { ...options.cues };
  cues[first] = { '拈出': () => castLot(map, tribe, order), ...cues[first] }; cues[first + 1] = { '起': () => { age(); fillTribe(map, tribe, { lead: false, seconds: 2.4 }); }, ...cues[first + 1] }; if (cities) cues[cities[0]] = { [cities[1]]: () => { tally('共', 0, cities[2], '座城', 1); play('chime'); }, ...cues[cities[0]] }; cues[last] = { ...cues[last], [closing]: () => { nameTribe(map, tribe); leadTo(TRIBES[tribe].heart); play('harp'); } };
  await readPlaces(map, first, last, { colour, hold: 0.4, last: 2.2, seconds: 4, moves: options.moves, border: options.border, cues }); age(); await options.after?.(map); await fade(1, 1.5);
}
const simeon = () => allotment(1, { tribe: '西緬', order: 2, closing: '在他們的地業中', from: '希伯崙', start: '洗革拉', goal: '走到南地', verses: [1, 9], cities: [6, '十三座城', 13], moves: { 拉瑪: null }, cues: { 7: { '四座城': () => tally('共', 0, 4, '座城', 1) }, 8: { '起': () => age() }, 9: { '過多': () => play('chime') } } });
const zebulun = () => allotment(2, { tribe: '西布倫', order: 3, from: '米吉多', start: '撒立', goal: '往北走到撒立', verses: [10, 16], cities: [15, '十二座城', 12], border: true });
const issachar = () => allotment(3, { tribe: '以薩迦', order: 4, from: '伯‧善', start: '耶斯列', goal: '走到耶斯列', verses: [17, 23], cities: [22, '十六座城', 16], moves: { '伯‧示麥': null }, cues: { 22: { '約旦河為止': () => { leadTo([35.52, 32.62]); play('splash'); } } } });
const asher = () => allotment(4, { tribe: '亞設', order: 5, from: '多珥', start: '迦密', goal: '沿著海邊走到迦密', verses: [24, 31], cities: [30, '二十二座城', 22], moves: { 拉瑪: null, 亞弗: [35.11, 32.84] }, cues: { 29: { '直通到海': () => play('splash') } } });
const naphtali = () => allotment(5, { tribe: '拿弗他利', order: 6, from: '他泊', start: '基尼烈', goal: '走到基尼烈湖邊', verses: [32, 39], cities: [38, '十九座城', 19], moves: { 拉瑪: [35.37, 32.94], 以得來: null, 雅比聶: null, '伯‧示麥': null }, sky: MAP_EVENING });
const dan = () => allotment(6, { tribe: '但', order: 7, from: '耶路撒冷', start: '亞雅崙', goal: '走到亞雅崙', verses: [40, 48], cues: { 47: { '越過': () => { leadTo('約帕'); play('step'); }, '改名為但': () => { showName(labelAt('但', spot(...PLACES['利善'])[0], 3.4, spot(...PLACES['利善'])[1]), 5); play('horn'); } } } });

// ═════════ 七　亭拿‧西拉 ═════════
async function joshuasCity() {
  const map = openMap(MAP_EVENING, { from: '示羅' }); setMood('rest'); Object.keys(TRIBES).forEach(name => fillTribe(map, name, { lead: false, label: false, seconds: 0.6, quiet: true })); await title(7); await walkToPlace('以法蓮山地', '走到以法蓮山地', '#ffe2a0'); await readPlaces(map, 49, 49, { hold: 1, cues: { 49: { '分完了': () => { play('light'); play('harp'); } } } }); await fade(1, 1.2);
  plain(LATE_DAY, { hill: 1.8, grass: 320, sun: [-0.18, 0.14] }); const town = new Actor('hilltown', 14, -6.4, { scale: 1.2, sink: 0.2, birth: 0.001 }); plant([[-8, -5.4, 'olive'], [4, -5.6, 'olive'], [26, -5.4, 'olive']]); const joshua = joshuaAt(9.4, -0.7, { old: true }), builders = israelites(5, 12.4, { spacing: 1.4, z: -1, spread: 0.8, adultsOnly: true }); joshua.staff = carry('staff', joshua, 0.42, 0.1, { scale: 0.8, sink: 0 }); joshua.face('up'); enter(3, 2, -8, 28, 3.4); look(12, [6.2, 10.2, 8.8], { d: 0.1, turn: 'up', up: [3.8, 3.3] }); await fade(0, 1.2);
  await tell(50, { '亭拿‧西拉': () => { bg(town.birth(3)); showName(labelAt('亭拿‧西拉', 14, 7.4, -5), 4); play('thud'); }, '住在其中': () => { faceEveryone(builders, 'side', true); joshua.face('down'); play('harp'); } }, { hold: 1.4 }); await fade(1, 1.2);
  plain(DUSK2, { hill: 1, grass: 280, sun: [0.24, 0.07] }); meetingTent(12, -6.2, 1.2); plant([[-9, -5.6, 'olive'], [28, -5.6, 'olive']]); eleazarAt(11); const leader = joshuaAt(12.8, -0.7, { old: true }), jar = lotJar(12, 0.3), left = heads(6, 4.4, { spacing: 1 }), right = heads(6, 14.8, { spacing: 1, from: 6 }), light = presence(12, -5, 0.6, 9); faceEveryone(left, 'side'); faceEveryone(right, 'side', true); leader.face('down'); enter(0, 2, -8, 28, 3.4); look(12, [6.6, 11, 9.4], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tell(51, { '示羅會幕門口': () => { bg(light.to(1.4, 1.4)); play('light'); }, '拈鬮': () => jar.draw(), '分完了': () => { faceEveryone([...left, ...right], 'bow'); play('harp'); petals(30, 12, 20, ['#ffe2a0', '#fff6d8']); } }, { hold: 3 }); await fade(1, 1.9);
}
export const SCENES = [simeon, zebulun, issachar, asher, naphtali, dan, joshuasCity];
