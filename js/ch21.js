// 約書亞記第二十一章：五幕。眾族長 → 亞倫的子孫 → 哥轄和革順 → 米拉利 → 都應驗了
import { Actor, Beast, G, P2, age, bg, camTo, enter, fade, later, look, people, petals, plant, play, presence, setMood, tally, title, toMarker } from './kit.js';
import { tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, shiftEveryone, showName } from './troupe.js';
import { MAP_DAY, MAP_EVENING, leadTo, openMap, readPlaces, spot, walkToPlace } from './land.js';
import { PLACES } from './gazetteer.js';
import { EARLY, LATE_DAY, eleazarAt, heads, joshuaAt, lotJar, meetingTent, plain } from './camp.js';

const SKY = '#a8d8ff', total = (name, amount) => () => { tally(name, 0, amount, '座城', 1.2); play('chime'); }, clear = () => age();
// ═════════ 一　眾族長 ═════════
async function headsOfTheLevites() {
  plain(EARLY, { hill: 1, grass: 300, sun: [0.28, 0.12] }); setMood('rest'); meetingTent(15, -6.2, 1.2); plant([[-9, -5.6, 'olive'], [30, -5.6, 'olive']]); const eleazar = eleazarAt(13.6), joshua = joshuaAt(15.2, -0.7, { old: true }), jar = lotJar(14.4, 0.3), men = heads(6, 16.8, { spacing: 1.02 }), levites = people([['levi', 6, -0.5, 'linen'], ['elder', 4.8, -0.9, 'linen'], ['priest', 3.6, -0.5, 'linen'], ['priestb', 2.4, -0.9, 'linen']], { sp: 2.2 }); faceEveryone([eleazar, joshua, ...men], 'side', true); faceEveryone(levites, 'side'); enter(-4, 2, -9, 32, 3.4); await title(1); await toMarker(4, 2, '跟著利未人走', { color: SKY }); look(11, [6.6, 11, 9.4], { turn: 'side' });
  await tellAll(1, 8, { 1: { '利未人': () => { shiftEveryone(levites, 4.8); play('step'); showName(labelAt('利未人的眾族長', 9, 3.4, -0.4), 3); } }, 2: { '城邑居住': () => play('chime'), '牧養': () => play('sheep') }, 3: { '從自己的地業中': () => { faceEveryone(men, 'down'); play('harp'); } }, 4: { '十三座城': () => { jar.draw('#ffe2a0'); total('哥轄族', 13)(); } }, 5: { '十座城': () => { jar.draw('#ffd070'); total('哥轄其餘', 10)(); } }, 6: { '十三座城': () => { jar.draw('#a8d8ff'); total('革順', 13)(); } }, 7: { '十二座城': () => { jar.draw('#b8f08c'); total('米拉利', 12)(); } }, 8: { '起': clear, '分給利未人': () => { faceEveryone(levites, 'bow'); play('light'); play('harp'); } } }, { hold: 0.7, last: 2 }); await fade(1, 1.5);
}
// ═════════ 二　亞倫的子孫 ═════════
async function sonsOfAaron() {
  const map = openMap(MAP_DAY, { from: '拉吉' }); setMood('land'); await title(2); await walkToPlace('希伯崙', '走到希伯崙', '#ffe2a0'); await readPlaces(map, 9, 16, { hold: 0.5, art: name => name === '希伯崙' ? 'town:refuge' : 'town', cues: { 13: { '逃城': () => { play('light'); map.glows.light(...spot(...PLACES['希伯崙']), '#ffd070', G.time, 3.2); } }, 16: { '九座城': total('共', 9) } } });
  await readPlaces(map, 17, 19, { last: 2.2, cues: { 17: { '起': clear }, 18: { '四座城': total('共', 4) }, 19: { '十三座城': total('亞倫的子孫', 13) } } }); age(); await fade(1, 1.4);
}
// ═════════ 三　哥轄和革順 ═════════
async function kohathAndGershon() {
  const map = openMap(MAP_DAY, { from: '伯特利' }); setMood('land'); await title(3); await walkToPlace('示劍', '走到以法蓮山地的示劍', '#ffd070'); await readPlaces(map, 20, 26, { colour: '#ffd070', hold: 0.5, moves: { 以法蓮山地: null }, art: name => name === '示劍' ? 'town:refuge' : 'town', cues: { 21: { '逃城': () => play('light') }, 22: { '四座城': total('共', 4) }, 23: { '起': clear }, 24: { '四座城': total('共', 4) }, 25: { '起': clear, '兩座城': total('共', 2) }, 26: { '十座城': total('哥轄其餘', 10) } } });
  await readPlaces(map, 27, 33, { colour: SKY, hold: 0.5, last: 2, moves: { 耶末: null, 巴珊: null }, art: name => ['哥蘭', '基低斯'].includes(name) ? 'town:refuge' : 'town', cues: { 27: { '起': clear, '逃城': () => play('light') }, 29: { '四座城': total('共', 4) }, 31: { '四座城': total('共', 4) }, 32: { '起': clear, '逃城': () => play('light'), '三座城': total('共', 3) }, 33: { '十三座': total('革順', 13) } } }); age(); await fade(1, 1.4);
}
// ═════════ 四　米拉利 ═════════
async function merari() {
  const map = openMap(MAP_EVENING, { from: '他泊' }); setMood('rest'); await title(4); await walkToPlace('約念', '走到西布倫的約念', '#b8f08c'); await readPlaces(map, 34, 40, { colour: '#b8f08c', hold: 0.5, except: ['基列'], art: name => ['比悉', '拉末'].includes(name) ? 'town:refuge' : 'town', cues: { 35: { '四座城': total('共', 4) }, 36: { '起': clear }, 37: { '四座城': total('共', 4) }, 38: { '起': clear, '逃城': () => play('light') }, 39: { '四座城': total('共', 4) }, 40: { '十二座城': total('米拉利', 12) } } });
  // 四十八座城一起亮
  await readPlaces(map, 41, 42, { last: 2.8, cues: { 41: { '四十八座': () => { leadTo('示羅'); bg(camTo({ half: P2() ? 10 : 17 }, 3)); tally('共', 0, 48, '座城', 2.4); ['希伯崙', '立拿', '雅提珥', '以實提莫', '底璧', '淤他', '伯‧示麥', '基遍', '迦巴', '亞拿突', '示劍', '基色', '基伯先', '伯‧和崙', '亞雅崙', '他納', '哥蘭', '大比拉', '隱‧干寧', '基低斯', '約念', '比悉', '雅雜', '拉末', '瑪哈念', '希實本', '雅謝'].forEach((name, index) => later(index * 0.09, () => map.glows.light(...spot(...PLACES[name]), index % 3 ? '#ffe2a0' : SKY, G.time, 2))); play('light'); } }, 42: { '城城都是如此': () => play('harp') } } }); age(); await fade(1, 1.6);
}
// ═════════ 五　都應驗了 ═════════
async function notOneWordFailed() {
  plain(LATE_DAY, { hill: 0.9, grass: 420, fl: 0.4, sun: [-0.2, 0.16] }); setMood('eden'); plant([[-9, -5.4, 'olive'], [2, -5.6, 'olive'], [11, -5.8, 'olive', 1.1], [22, -5.4, 'olive'], [31, -5.6, 'olive']]); [[-3, 1], [6.6, 2], [16.4, 1]].forEach(([x, kind]) => new Actor('house:' + kind, x, -4.2, { scale: 0.9 })); for (let x = -8; x < 26; x += 1.1) if (Math.sin(x * 0.8) > 0.1) new Actor('wheat:' + (1 + (Math.round(x) & 1)), x, -2.7, { scale: 0.74, sway: 0.05 }); const families = israelites(9, 3.6, { spacing: 1.5, z: -0.6, spread: 0.9 }); [['sheep', 1, 0.4], ['sheep', 2.2, 0.1], ['goat', 14, 0.3], ['ox', 18, -0.4]].forEach(([kind, x, z]) => new Beast(kind, x, z)); faceEveryone(families, 'down');
  enter(-5, 2, -10, 30, 3.4); await title(5); await toMarker(4.6, 2, '在應許之地走一走', { color: '#ffe2a0' }); look(9.6, [6.4, 10.6, 9], { turn: 'side' }); const light = presence(9.6, -3, 0.5, 9);
  await tellAll(43, 45, { 43: { '全地賜給': () => { bg(light.to(1.1, 2)); play('light'); }, '住在其中': () => { play('bird'); families.forEach((person, index) => { if (index % 2) person.face('side', index % 4 === 1); }); } }, 44: { '四境平安': () => { petals(40, 10, 24, ['#ffe2a0', '#ffc6c4', '#fff6d8']); play('harp'); }, '站立得住': () => play('chime') }, 45: { '一句也沒有落空': () => { bg(light.to(1.9, 1.4)); play('light'); play('rise'); }, '都應驗了': () => { faceEveryone(families, 'pray'); play('harp'); } } }, { hold: 1.2, last: 3.4 }); await fade(1, 2);
}
export const SCENES = [headsOfTheLevites, sonsOfAaron, kohathAndGershon, merari, notOneWordFailed];
