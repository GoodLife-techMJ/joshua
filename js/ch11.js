// 約書亞記第十一章：四幕。北方的諸王 → 明日這時 → 夏瑣 → 那全地（地圖）
import { Actor, Beast, DAY, DUSK2, bg, carry, cart, dustUp, enter, fade, field, fire, later, look, people, plant, play, presence, rig, setMood, title, toMarker, tween, tweenEnv, vanish } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, labelAt, nameTag, shiftEveryone, showName, walkTo } from './troupe.js';
import { smoke } from './cities.js';
import { MAP_DAY, MAP_EVENING, MAP_NIGHT, fillTribe, leadTo, openMap, readPlaces, walkToPlace } from './land.js';
import { CLEAR_NIGHT, EARLY, LATE_DAY, SMOKY, joshuaAt, plain, soldiers, tents } from './camp.js';

// 米倫水邊：一片山間的水
const meromWaters = (sky, options = {}) => { const shore = x => -3.6 + Math.sin(x * 0.5) * 0.5 + Math.sin(x * 1.3) * 0.2; field({ ...sky, deep: '#1c5c8c', shallow: '#74c4d4' }, { x0: -34, w: 120, n: 320, fl: 0.14, cr: 0.02, hill: 1.2, sun: [0.12, 0.3], water: true, h: (x, z) => { const inland = z - shore(x); return inland < 0 && inland > -14 ? -1.4 : 0.75; }, cam: { pitch: 12, up: 2.6 }, ...options }); };

// ═════════ 一　北方的諸王 ═════════
async function kingsOfTheNorth() {
  plain(DAY, { hill: 1.6, grass: 260, sun: [0.1, 0.32] }); setMood('city'); new Actor('hilltown', 10, -7, { scale: 1.6, sink: 0.2 }); plant([[-8, -5.6, 'olive'], [24, -5.6, 'olive']]); const jabin = people([['kingB', 8.4, -0.8, 'royal']], { sp: 2 })[0], runners = people([['youth', 10, -0.4, 'dim'], ['youth', 7, -0.4, 'moss'], ['youth', 11, -1, 'ochre']], { sp: 4 }); jabin.face('down');
  enter(-3, 2, -8, 30, 3.6); await title(1); await toMarker(4.4, 2, '走到夏瑣王那裡', { color: '#ffd8a0' }); look(9.4, [6, 10, 8.4], { turn: 'side' });
  await tellAll(1, 3, { 1: { '夏瑣王耶賓': () => { showName(nameTag(jabin, '夏瑣王耶賓', 2.7), 3); play('low'); }, '打發人': () => { runners.forEach((person, index) => bg(walkTo(person, index === 1 ? -16 : 34, person.p.z, index === 1))); play('step'); } }, 2: { '北方山地': () => play('wind') }, 3: { '黑門山': () => { bg(skyPan()); play('chime'); } } }, { last: 1 }); await fade(1, 1.2);
  meromWaters(LATE_DAY); plant([[-9, -2.6, 'bush:1'], [30, -2.6, 'olive']]); tents([18.6, 24.6, 30.6], { z: -1.8, scale: 0.8 }); const host = people(Array.from({ length: 14 }, (_, index) => [['guard', 'man', 'youth'][index % 3], -9 + index * 1.05, -0.8 - (index * 0.618 % 1) * 1.2, ['ash', 'teal', 'plum', 'dim', 'clay'][index % 5]]), { sp: 2.2 }).map(person => { person.spear = carry('spear', person, 0.42, 0.25, { scale: 0.84, sink: 0 }); return person; }), chariots = [-14, -20].map(x => cart('chariot', x, 0.5, { beast: 'horse', sp: 3.4, riders: [['guard', 'plum', 0.2, 0.9]] })); faceEveryone(host, 'side');
  enter(3, 2, -8, 34, 3.4); look(7.6, [6.6, 11, 9.4], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tellAll(4, 5, { 4: { '多如海邊的沙': () => { shiftEveryone(host, 6); play('step'); dustUp(4, 14, 50); }, '馬匹車輛': () => { chariots.forEach((chariot, index) => bg(chariot.go(9 - index * 6))); play('rumble'); } }, 5: { '米倫水邊': () => { showName(labelAt('米倫水邊', 9, 3.6, -4), 3.6); play('splash'); }, '爭戰': () => { host.forEach(person => { person.spear.dy = 0.6; }); play('horn'); } } }, { last: 1.8 }); await fade(1, 1.5);
}
const skyPan = () => tween(3, t => { rig.shiftX = Math.sin(t * Math.PI) * 1.2; });

// ═════════ 二　明日這時 ═════════
async function tomorrow() {
  plain(CLEAR_NIGHT, { hill: 1.2, grass: 240, sun: null }); setMood('night'); plant([[-8, -5.6, 'olive'], [20, -5.6, 'olive'], [6, -5.8, 'rock:1', 0.8]]); const joshua = joshuaAt(8.6, -0.8), army = soldiers(7, 10.6, { spacing: 1.02, z: -0.5, spread: 1.3, speed: 3 }), light = presence(9.8, -3, 0.48, 9); joshua.face('up'); faceEveryone(army, 'down'); enter(-3, 2, -8, 28, 3.4); await title(2); await toMarker(4.6, 2, '走到約書亞那裡', { color: '#ffe2a0' }); look(9.8, [6, 10, 8.4], { turn: 'side' });
  await tell(6, { '不要因他們懼怕': () => { bg(light.to(1.5, 1.2)); play('light'); }, '明日這時': () => { play('rise'); joshua.face('side'); }, '車輛': () => play('low') }, { hold: 1.2 }); await fade(1, 1.1);
  meromWaters(EARLY, { sun: [0.3, 0.1] }); setMood('dust'); plant([[-9, -2.6, 'bush:1'], [30, -2.6, 'olive']]); const chariots = [14, 20.6].map(x => new Actor('chariot', x, 0.1)), attack = soldiers(9, -8, { spacing: 1.02, z: -0.4, spread: 1.2, speed: 3.6 }), horses = [new Beast('horse', 17, -1.4, { sp: 4 }), new Beast('horse', 23, -1, { sp: 4 })]; enter(2, 2, -8, 32, 3.4); look(9, [6.6, 11, 9.4], { d: 0.1, turn: 'side' }); await fade(0, 1);
  await tellAll(7, 9, { 7: { '突然': () => { attack.forEach((person, index) => bg(walkTo(person, 5 + index * 0.9))); play('horn'); play('rumble'); dustUp(8, 12, 60); } }, 8: { '追趕他們': () => { attack.forEach((person, index) => bg(walkTo(person, 34 + index))); horses.forEach((horse, index) => bg(horse.go(44 + index * 2, -0.6))); play('step'); bg(rig.target.pan(16, 4)); } }, 9: { '焚燒': () => { bg(tweenEnv({ ...SMOKY }, 4)); chariots.forEach((chariot, index) => { const flame = fire(chariot.p.x, 0.2, 1.4, 1, 0.001); flame.smoke = true; bg(tween(1.4, t => { flame.k = t; })); later(3 + index * 0.4, () => bg(vanish({ a: chariot }, 2))); }); play('fire'); } } }, { last: 2.4 }); await fade(1, 1.6);
}

// ═════════ 三　夏瑣 ═════════
async function hazor() {
  plain(SMOKY, { hill: 1.6, grass: 160, sun: null }); setMood('grief'); new Actor('hilltown:burnt', 15, -7, { scale: 1.7, sink: 0.2 }); plant([[-8, -5.6, 'olive'], [30, -5.6, 'olive']]); [10, 15, 20].forEach((x, index) => smoke(x, 5.4 + index * 0.3, -7.2)); const joshua = joshuaAt(7.6, -0.8), scroll = new Actor('scroll', 9.2, -0.5, { y: 1.5, scale: 1, shadow: false, birth: 0.001 }), light = presence(9.4, -3, 0.42, 7); new Beast('ox', 21, -0.4); new Beast('sheep', 23, 0); new Beast('goat', 24.6, -0.6); joshua.face('side');
  enter(-3, 2, -8, 30, 3.4); await title(3); await toMarker(3.4, 2, '走到夏瑣城外', { color: '#ffb090' }); look(10.4, [6.4, 10.6, 9], { turn: 'side' });
  await tellAll(10, 14, { 10: { '夏瑣': () => { showName(labelAt('夏瑣', 15, 8.6, -6), 3.4); play('low'); }, '為首': () => play('low') }, 11: { '焚燒夏瑣': () => play('fire') }, 12: { '摩西所吩咐': () => play('low') }, 13: { '山岡上的城': () => play('wind') }, 14: { '財物和牲畜': () => { bg(rig.target.pan(15, 2.6)); play('sheep'); } } }, { hold: 0.8, last: 0.9 }); bg(tweenEnv({ ...DUSK2 }, 4)); bg(rig.target.pan(8.6, 3));
  await tell(15, { '吩咐他僕人摩西': () => { bg(light.to(1, 1.4)); play('light'); }, '吩咐約書亞': () => { bg(scroll.birth(0.8)); play('star'); }, '沒有一件': () => { joshua.face('up'); play('harp'); } }, { hold: 2.4 }); await fade(1, 1.7);
}

// ═════════ 四　那全地（地圖） ═════════
async function theWholeLand() {
  const map = openMap(MAP_DAY, { from: '夏瑣' }); setMood('sky'); await title(4); await walkToPlace('黎巴嫩平原', '往北走到黑門山下', '#ffe2a0');
  await readPlaces(map, 16, 20, { seconds: 4.4, cues: { 16: { '山地': () => leadTo('示羅'), '南地': () => leadTo('別是巴'), '亞拉巴': () => leadTo('耶利哥') }, 18: { '許多年日': () => { bg((async () => { await tweenEnv({ ...MAP_NIGHT }, 1.2); await tweenEnv({ ...MAP_DAY }, 1.4); })()); play('low'); } } } });
  await readPlaces(map, 21, 23, { colour: '#ffb870', last: 3, seconds: 4.6, cues: { 23: { '分給他們為業': () => { leadTo('示羅'); ['猶大', '以法蓮', '瑪拿西', '便雅憫', '但', '以薩迦', '西布倫', '亞設', '拿弗他利'].forEach((name, index) => later(index * 0.25, () => fillTribe(map, name, { lead: false, label: false, seconds: 2, quiet: index > 0 }))); }, '國中太平': () => { play('harp'); play('light'); bg(tweenEnv({ ...MAP_EVENING }, 4)); } } } }); await fade(1, 1.9);
}
export const SCENES = [kingsOfTheNorth, tomorrow, hazor, theWholeLand];
