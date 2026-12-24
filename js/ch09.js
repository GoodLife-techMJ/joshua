// 約書亞記第九章：四幕。舊鞋和乾餅 → 極遠之地 → 第三天 → 劈柴挑水
import { Actor, Beast, DAY, DUSK2, age, bg, carry, enter, fade, glint, look, pail, people, plant, play, presence, release, rig, setMood, tally, title, toMarker, tweenEnv } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, shiftEveryone, showName, tremble, walkTo } from './troupe.js';
import { EARLY, LATE_DAY, campfire, joshuaAt, plain, tents } from './camp.js';

const envoys = (x, z = -0.7) => people([['gibeona', x, z, 'dim'], ['gibeonb', x - 1.3, z + 0.4, 'ash'], ['gibeonc', x - 2.6, z, 'dim'], ['gibeonb', x - 3.8, z + 0.4, 'ash']], { sp: 1.8 });
const worn = x => [['oldskin', x, 0.9], ['oldbread', x + 1.1, 1], ['sandals', x + 2.2, 0.9], ['cloak', x + 3.4, 0.7]].map(([art, at, scale]) => new Actor(art, at, 0.6, { scale, birth: 0.001 }));

// ═════════ 一　舊鞋和乾餅 ═════════
async function oldShoesAndBread() {
  plain(DAY, { hill: 1, grass: 240, sun: [0.1, 0.32] }); setMood('city'); new Actor('hilltown', 15, -7, { scale: 1.2, sink: 0.2 }); plant([[-7, -5.6, 'olive'], [27, -5.6, 'olive']]); const kings = people([['kingA', 1.6, -0.8, 'plum'], ['kingB', 3, -0.5, 'teal'], ['kingC', 4.4, -0.9, 'clay'], ['kingD', 5.8, -0.5, 'moss']], { sp: 2 }), men = envoys(16, -0.6), donkeys = [new Beast('donkey', 18.4, -0.2), new Beast('donkey', 20.6, -0.6)]; faceEveryone(kings, 'down'); faceEveryone(men, 'side'); donkeys.forEach(donkey => carry('oldskin', donkey, 0, 1.1, { scale: 0.66, sink: 0 }));
  enter(-3, 2, -8, 32, 3.6); await title(1); await toMarker(0.4, 2, '走到諸王那裡', { color: '#ffd8a0' }); look(4.4, [6, 10, 8.4], { turn: 'side' });
  await tellAll(1, 2, { 1: { '大海': () => play('wind'), '聽見這事': () => play('low') }, 2: { '都聚集': () => { kings.forEach((person, index) => bg(walkTo(person, 3.2 + index * 0.9, person.p.z, index > 1))); play('step'); }, '爭戰': () => play('clang') } });
  release(); await toMarker(11, 2, '走到基遍人那裡', { color: '#ffd8a0' }); look(15.4, [6, 10, 8.4], { turn: 'side' }); const things = worn(12);
  await tellAll(3, 5, { 3: { '基遍': () => { showName(labelAt('基遍', 15, 6.8, -6), 3); play('star'); } }, 4: { '設詭計': () => play('low'), '舊皮酒袋': () => { bg(things[0].birth(0.5)); play('thud'); } }, 5: { '舊鞋': () => { bg(things[2].birth(0.5)); play('thud'); }, '舊衣服': () => bg(things[3].birth(0.5)), '長了霉': () => { bg(things[1].birth(0.5)); play('pop'); } } }, { last: 1 });
  await fade(1, 1.2); plain(LATE_DAY, { hill: 0.4, grass: 260, sun: [-0.16, 0.18] }); tents([-6, 1, 24, 31]); plant([[-11, -5.8, 'palm'], [20, -6, 'palm', 1.1]]); const joshua = joshuaAt(13, -0.8), leaders = people([['elder', 14.4, -0.4, 'wool'], ['caleb', 15.4, -0.9, 'ochre']], { sp: 2 }), visitors = envoys(5.6); faceEveryone([joshua, ...leaders], 'side', true); faceEveryone(visitors, 'side'); enter(-0.6, 2, -8, 32, 3.4); look(9.4, [6, 10, 8.4], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tell(6, { '吉甲營中': () => { shiftEveryone(visitors, 4.4); play('step'); }, '從遠方來': () => play('chime'), '立約': () => faceEveryone(visitors, 'bow') }, { hold: 1.8 }); await fade(1, 1.5);
}

// ═════════ 二　極遠之地 ═════════
async function farCountry() {
  plain(LATE_DAY, { hill: 0.4, grass: 260, sun: [-0.18, 0.16] }); setMood('hold'); tents([-6, 24, 31]); plant([[-11, -5.8, 'palm'], [20, -6, 'palm', 1.1], [2, -5.8, 'palm']]); const joshua = joshuaAt(12.6, -0.8), leaders = people([['elder', 14, -0.4, 'wool'], ['caleb', 15, -0.9, 'ochre'], ['levi', 16, -0.4, 'sky']], { sp: 2 }), men = envoys(9.4); faceEveryone([joshua, ...leaders], 'side', true); faceEveryone(men, 'side'); const things = worn(5.4);
  enter(-3, 2, -8, 30, 3.4); await title(2); await toMarker(3, 2, '走近一點聽', { color: '#ffd8a0' }); look(9.6, [6, 10, 8.4], { turn: 'side' });
  await tellAll(7, 13, {
    7: { '只怕': () => { leaders[1].face('down'); play('low'); }, '怎能': () => leaders[1].face('side', true) }, 8: { '你的僕人': () => faceEveryone(men, 'bow'), '你們是甚麼人': () => play('breath') }, 9: { '極遠之地': () => { faceEveryone(men, 'side'); play('wind'); }, '名聲': () => play('chime') }, 10: { '西宏': () => play('low') }, 11: { '迎接以色列人': () => play('step') },
    12: { '這餅還是熱的': () => { bg(things[1].birth(0.6)); play('pop'); }, '長了霉了': () => { glint(6.5, 1.2, 0.6, '#a8c0a0', 8); } }, 13: { '這皮酒袋': () => { bg(things[0].birth(0.6)); play('thud'); }, '衣服和鞋': () => { bg(things[2].birth(0.6)); bg(things[3].birth(0.6)); play('thud'); }, '穿舊了': () => play('breath') },
  }, { last: 1.8 }); await fade(1, 1.5);
}

// ═════════ 三　第三天 ═════════
async function theThirdDay() {
  plain(DUSK2, { hill: 0.4, grass: 240, sun: [-0.22, 0.07] }); setMood('hold'); tents([-6, 23, 30]); plant([[-11, -5.8, 'palm']]); campfire(9.6, -1.4); const joshua = joshuaAt(12.4, -0.7), leaders = people([['elder', 13.6, -0.3, 'wool'], ['caleb', 14.6, -0.8, 'ochre']], { sp: 2 }), men = envoys(7.4); faceEveryone([joshua, ...leaders], 'side', true); faceEveryone(men, 'side'); const light = presence(18, -3, 0.42, 7); bg(light.to(0.5, 0.1));
  enter(-3, 2, -8, 30, 3.4); await title(3); await toMarker(4, 2, '走到火旁邊', { color: '#ffb870' }); look(10.6, [6.2, 10.2, 8.6], { turn: 'side' });
  await tellAll(14, 15, { 14: { '受了': () => play('pop'), '沒有求問': () => { bg(light.to(0.1, 3)); play('low'); play('breath'); } }, 15: { '立約': () => { shiftEveryone(men, 1); play('chime'); }, '起誓': () => { leaders.forEach(person => person.face('up')); play('low'); } } }, { last: 1.2 }); await fade(1, 1.2);
  plain(DAY, { hill: 1, grass: 240, sun: [0.12, 0.32] }); new Actor('hilltown', 20, -6.4, { scale: 1.3, sink: 0.2 }); plant([[-7, -5.6, 'olive'], [31, -5.6, 'olive']]); const congregation = israelites(9, -0.4, { spacing: 1.02, z: -0.6, spread: 1.3, adultsOnly: true }), heads = people([['elder', 11.4, -0.4, 'wool'], ['levi', 12.4, -0.9, 'sky']], { sp: 2 }); faceEveryone(congregation, 'side'); faceEveryone(heads, 'side'); enter(-1, 2, -8, 30, 3.4); look(9, [6.4, 10.6, 9], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tellAll(16, 21, { 16: { '過了三天': () => { tally('過了', 1, 3, '天', 1.2); play('chime'); }, '近鄰': () => { play('thud'); tremble(congregation, 0.06); } }, 17: { '起': () => age(), '基遍': () => { bg(rig.target.pan(16, 3)); showName(labelAt('基遍', 20, 7.4, -5.6), 4); play('star'); } }, 18: { '指著耶和華': () => { bg(rig.target.pan(8, 3)); play('light'); }, '發怨言': () => { faceEveryone(congregation, 'glum'); tremble(congregation, 0.08); play('low'); } }, 19: { '首領對全會眾說': () => { faceEveryone(heads, 'side', true); }, '不能害他們': () => play('thud') }, 20: { '容他們活著': () => play('breath') }, 21: { '劈柴挑水': () => { faceEveryone(congregation, 'side'); play('splash'); play('crack'); } } }, { last: 1.8 }); await fade(1, 1.5);
}

// ═════════ 四　劈柴挑水 ═════════
async function woodAndWater() {
  plain(EARLY, { hill: 1, grass: 240, sun: [0.26, 0.12] }); setMood('rest'); new Actor('hilltown', 27, -7, { scale: 1.1, sink: 0.2 }); plant([[-8, -5.6, 'olive'], [16.4, -5.8, 'olive']]); const joshua = joshuaAt(11.6, -0.8), men = envoys(8.8); joshua.face('side', true); faceEveryone(men, 'glum'); enter(-3, 2, -8, 32, 3.4); await title(4); await toMarker(3, 2, '走到約書亞那裡', { color: '#ffe2a0' }); look(9, [6, 10, 8.4], { turn: 'side' });
  await tellAll(22, 25, { 22: { '為甚麼': () => { tremble(men, 0.05); play('low'); } }, 23: { '被咒詛': () => play('low'), '神的殿': () => { play('light'); faceEveryone(men, 'bow'); } }, 24: { '起': () => faceEveryone(men, 'side'), '甚怕喪命': () => { tremble(men, 0.05); play('breath'); } }, 25: { '在你手中': () => { faceEveryone(men, 'bow'); play('chime'); } } }, { last: 0.9 });
  const wood = new Actor('firewood', 15.4, -1.4, { scale: 1, birth: 0.001 }), altar = new Actor('altar:2', 19.6, -2.8, { scale: 1, birth: 0.001 });
  await tellAll(26, 27, { 26: { '沒有殺他們': () => { faceEveryone(men, 'up'); joshua.face('up'); play('harp'); bg(tweenEnv({ ...DAY }, 4)); } }, 27: { '起': () => bg(rig.target.pan(14.6, 3)), '所要選擇的地方': () => { bg(altar.birth(1.2)); play('light'); }, '劈柴挑水': () => { bg(wood.birth(0.8)); men.forEach((person, index) => { person.face('side'); bg(walkTo(person, 13 + index * 1.4 + (index > 1 ? 1.4 : 0), person.p.z)); if (index % 2) pail(person, 0.5); else carry('firewood', person, 0, 1.3, { scale: 0.5, sink: 0 }); }); play('crack'); play('splash'); } } }, { last: 3 }); await fade(1, 1.9);
}
export const SCENES = [oldShoesAndBread, farCountry, theThirdDay, woodAndWater];
