// 約書亞記第八章：四幕。城後的伏兵 → 山谷 → 短槍 → 兩座山
import { Actor, P2, age, bg, camTo, carry, dustUp, enter, fade, fire, glint, later, look, people, petals, plant, play, presence, rig, setMood, sunTo, tally, title, toMarker, tween, tweenEnv, wind } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, labelAt, shiftEveryone, showName, walkTo } from './troupe.js';
import { smoke } from './cities.js';
import { CLEAR_NIGHT, DRY_DAY, EARLY, SMOKY, VALLEY_DAY, arkBearers, joshuaAt, plain, soldiers, tents } from './camp.js';

// 艾城：在右邊的高地上；左邊是山谷
const highGround = (x, z) => 0.75 + Math.round(Math.max(0, Math.min(1, (x - 12) / 10)) * 1.8 * 4) / 4 + (z < -7 ? Math.min(1.4, (-7 - z) * 0.2) : 0);
const aiCity = (sky, { burnt = false, ...options } = {}) => { plain(sky, { hill: 1.2, grass: 180, h: highGround, ...options }); plant([[-9, -5.6, 'olive'], [6, -5.6, 'rock:1', 0.9], [42, -5.6, 'olive']]); return new Actor(burnt ? 'hilltown:burnt' : 'hilltown', 27, -6.2, { scale: 1.35, sink: 0.3 }); };

// ═════════ 一　城後的伏兵 ═════════
async function ambush() {
  plain(EARLY, { hill: 0.5, grass: 220, sun: [0.28, 0.12] }); setMood('hold'); tents([-7, 0, 25, 31]); plant([[-12, -5.8, 'palm'], [20, -6, 'palm', 1.1]]); const joshua = joshuaAt(8.4, -0.8), men = soldiers(9, 11.4, { spacing: 1, z: -0.6, spread: 1.4, speed: 2.6 }), light = presence(9.8, -3, 0.46, 9); joshua.face('up'); faceEveryone(men, 'side', true); enter(-3, 2, -8, 32, 3.4); await title(1); await toMarker(4.4, 2, '走到約書亞那裡', { color: '#ffe2a0' }); look(10.4, [6.2, 10.2, 8.8], { turn: 'side' });
  await tellAll(1, 8, {
    1: { '不要懼怕': () => { bg(light.to(1.4, 1.2)); play('light'); }, '你起來': () => play('rise') }, 2: { '財物和牲畜': () => play('chime'), '伏兵': () => play('low') }, 3: { '三萬': () => { bg(light.to(0.2, 1.6)); joshua.face('side'); tally('大能的勇士', 0, 30000, '人', 1.6); play('clang'); }, '夜間': () => { bg(tweenEnv({ ...CLEAR_NIGHT }, 2.4)); bg(sunTo(0.28, -0.1, 2, 0)); } },
    4: { '起': () => age(), '城後埋伏': () => play('low') }, 5: { '向城前往': () => play('step'), '逃跑': () => play('wind') }, 6: { '引誘': () => play('breath') }, 7: { '奪取那城': () => { men.forEach(person => { person.spear.dy = 0.6; }); play('clang'); } }, 8: { '放火燒城': () => play('fire') },
  }, { hold: 0.7 });
  await tell(9, { '打發他們前往': () => { men.forEach((person, index) => later(index * 0.12, () => bg(walkTo(person, 30 + index)))); play('step'); }, '艾城的西邊': () => play('low'), '在民中住宿': () => { bg(walkTo(joshua, 5.4, -0.8, true)); play('fire'); } }, { hold: 1.8 }); await fade(1, 1.6);
}

// ═════════ 二　山谷 ═════════
async function inTheValley() {
  aiCity(EARLY, { sun: [0.3, 0.12] }); setMood('dust'); const joshua = joshuaAt(3.4, -0.7), elders = people([['elder', 2.2, -0.4, 'wool'], ['caleb', 1.2, -0.9, 'ochre']], { sp: 2.4 }), army = soldiers(8, -7.6, { spacing: 1, z: -0.5, spread: 1.3, speed: 2.6 }), chasers = people(Array.from({ length: 8 }, (_, index) => [index % 2 ? 'guard' : 'man', 25 + index * 0.9, -4.4 + (index % 2) * 0.4, ['ash', 'dim', 'clay'][index % 3]]), { sp: 3.1, birth: 0.001 }); faceEveryone([joshua, ...elders, ...army], 'side');
  enter(-4, 1.9, -20, 34, 3.6); await title(2); await toMarker(0, 1.9, '跟著百姓上艾城去', { color: '#ffd8a0' }); look(4.4, [6.4, 10.6, 9.2], { turn: 'side' });
  await tellAll(10, 13, { 10: { '點齊百姓': () => play('chime'), '上艾城去': () => { shiftEveryone([joshua, ...elders, ...army], 1.4); play('step'); } }, 11: { '北邊安營': () => { bg(rig.target.pan(14, 3)); showName(labelAt('艾城', 27, 8, -5), 3.4); }, '一山谷': () => { bg(rig.target.pan(8, 2.6)); play('wind'); } }, 12: { '五千人': () => { tally('埋伏', 0, 5000, '人', 1.4); play('low'); } }, 13: { '起': () => age(), '這夜': () => { bg(tweenEnv({ ...CLEAR_NIGHT }, 1.8)); bg(sunTo(0.3, -0.1, 1.6, 0)); }, '山谷之中': () => { bg(walkTo(joshua, 7)); play('step'); } } }, { last: 1 });
  bg(tweenEnv({ ...DRY_DAY, stars: 0 }, 3)); bg(sunTo(0.2, 0.26, 3, 1)); await tellAll(14, 17, { 14: { '艾城的王': () => { bg(rig.target.pan(20, 2.6)); play('horn'); }, '急忙起來': () => { chasers.forEach((person, index) => later(index * 0.15, () => { bg(person.a.birth(0.4)); bg(walkTo(person, 15 + index * 1.1, -0.4 - (index % 2) * 0.6, true)); })); play('step'); }, '伏兵': () => play('low') }, 15: { '裝敗': () => { bg(rig.target.pan(4, 3)); [joshua, ...elders, ...army].forEach((person, index) => bg(walkTo(person, -9 - index * 0.8, person.p.z, true))); dustUp(2, 10, 50); play('rumble'); } }, 16: { '追趕他們': () => { chasers.forEach((person, index) => bg(walkTo(person, -2 + index * 1.1, person.p.z, true))); play('step'); dustUp(8, 8, 30); } }, 17: { '敞開的城門': () => { bg(rig.target.pan(23, 3)); play('creak'); } } }, { last: 1.8 }); await fade(1, 1.5);
}

// ═════════ 三　短槍 ═════════
async function theJavelin() {
  const city = aiCity(DRY_DAY, { sun: [-0.1, 0.3] }); setMood('hold'); const joshua = joshuaAt(6, -0.6), light = presence(7.6, -3, 0.46, 9), army = soldiers(6, -1, { spacing: 1, z: -0.6, spread: 1.2 }); joshua.spear = carry('spear', joshua, 0.42, 0.2, { scale: 0.9, sink: 0 }); joshua.face('side'); faceEveryone(army, 'side', true); enter(-4, 1.9, -9, 26, 3.4); await title(3); await toMarker(2.4, 1.9, '走到約書亞旁邊', { color: '#ffe2a0' }); look(10, [6.6, 11, 9.4], { turn: 'side', up: [3.9, 3.3] }); const plumes = [24, 28, 31].map((x, index) => { const plume = smoke(x, 5.4 + index * 0.3, -6.4, { strength: 0 }); return plume; });
  await tellAll(18, 23, {
    18: { '耶和華吩咐': () => { bg(light.to(1.3, 1)); play('light'); }, '伸出手裡的短槍': () => bg(tween(0.6, t => { joshua.spear.dy = 0.2 + 0.75 * t; })), '約書亞就向城': () => { glint(6.4, 3, -0.4, '#ffe2a0', 18); play('horn'); } }, 19: { '伏兵': () => { play('step'); play('rumble'); }, '放火焚燒': () => { plumes.forEach(plume => { plume.k = 1; }); play('fire'); } },
    20: { '煙氣沖天': () => { bg(rig.target.pan(17, 3)); bg(tweenEnv({ ...SMOKY }, 4)); }, '轉身': () => { faceEveryone(army, 'side'); play('clang'); } }, 21: { '轉身回去': () => { bg(rig.target.pan(9, 3)); shiftEveryone(army, 1.6); play('step'); } }, 22: { '以色列人中間': () => { play('low'); dustUp(16, 10, 50); } }, 23: { '艾城的王': () => play('low') },
  }, { hold: 0.7 });
  // 爭戰和刑罰不畫出來：天色暗下來，只看得見煙和舉著的短槍
  await tellAll(24, 27, { 24: { '起': () => { bg(tweenEnv({ ...SMOKY, top: '#1c1828', mid: '#54343c', bot: '#a05c40', hemiI: 0.75, keyI: 0.7 }, 3)); play('low'); } }, 25: { '一萬二千': () => play('low') }, 26: { '沒有收回': () => { glint(6.4, 3, -0.4, '#ffe2a0', 12); play('wind'); } }, 27: { '牲畜和財物': () => play('sheep') } }, { hold: 0.8, last: 1 }); city.setArt('hilltown:burnt');
  await tellAll(28, 29, { 28: { '荒場': () => { bg(rig.target.pan(19, 3)); play('wind'); wind(50); bg(tween(1, t => { joshua.spear.dy = 0.95 - 0.75 * t; })); } }, 29: { '日落的時候': () => { bg(tweenEnv({ ...CLEAR_NIGHT }, 3)); plumes.forEach(plume => { plume.k = 0.2; }); }, '一大堆石頭': () => { const heap = new Actor('heap:4', 22, -2.6, { scale: 1.1, birth: 0.001 }); bg(heap.birth(1.4)); play('thud'); } } }, { last: 2.2 }); await fade(1, 1.8);
}

// ═════════ 四　兩座山 ═════════
async function twoMountains() {
  // 左邊基利心山，右邊以巴路山，約櫃在中間的山谷裡
  const mountains = (x, z) => { const left = Math.max(0, 1 - Math.hypot((x + 1) / 9, (z + 8) / 5.4)), right = Math.max(0, 1 - Math.hypot((x - 25) / 9, (z + 8) / 5.4)); return 0.75 + Math.round(Math.max(left, right) * 6.4 * 4) / 4; };
  plain(VALLEY_DAY, { hill: 0.9, grass: 420, h: mountains, sun: [0.02, 0.36], cam: { pitch: 13, up: 2.8 } }); setMood('light'); const altar = new Actor('altar:2', 25, -4.9, { scale: 1.05 }), joshua = joshuaAt(22.4, -1.2), smokeUp = smoke(25, 6.4, -4.8, { strength: 0, wide: 0.6, pale: true }); joshua.face('up'); const ark = arkBearers(12, -2.2); ark.bearers.forEach(person => person.face('down')); const slopes = side => Array.from({ length: 12 }, (_, index) => [index % 6, side + (index % 6) * 1.05 - 2.6, -3.2 - Math.floor(index / 6) * 1.3]), half = side => people(slopes(side).map(([kind, x, z], index) => [['man', 'woman', 'elder', 'youth', 'girl', 'crone'][kind], x, z, ['ochre', 'rose', 'wool', 'moss', 'sun', 'plum'][(kind + (index > 5 ? 2 : 0)) % 6], kind === 4 ? 0.7 : 1]), { sp: 2 }), left = half(0.6), right = half(23.6); left.forEach(person => person.face('side')); right.forEach(person => person.face('side', true));
  enter(9, 1.9, -7, 34, 4); await title(4); await toMarker(20, 1.9, '走到以巴路山下', { color: '#ffe2a0' }); look(23, [6.4, 10.6, 9.2], { turn: 'up', up: [3.7, 3.1] });
  await tellAll(30, 32, { 30: { '以巴路山': () => { showName(labelAt('以巴路山', 25, 8.4, -7), 3.6); play('chime'); }, '築一座壇': () => { glint(25, 5, -4.7, '#ffe2a0', 20); play('thud'); } }, 31: { '整石頭': () => play('thud'), '燔祭和平安祭': () => { smokeUp.k = 0.5; const flame = fire(25, -4.75, altar.p.y + 1.8, 0.9, 0.001); bg(tween(1.2, t => { flame.k = t; })); play('fire'); play('light'); } }, 32: { '抄寫在石頭上': () => { [20.6, 21.6].forEach((x, index) => later(index * 0.5, () => { const stone = new Actor('lawstone', x - 0.6, -2.8, { scale: 0.86, birth: 0.001 }); bg(stone.birth(0.9)); play('crack'); })); } } }, { last: 1 });
  bg(rig.target.pan(12, 4)); bg(camTo({ half: P2() ? 7.4 : 15.6 }, 4)); await tellAll(33, 35, { 33: { '以色列眾人': () => play('step'), '約櫃兩旁': () => { showName(labelAt('耶和華的約櫃', 12, 3.4, -2), 4); play('light'); }, '基利心山': () => { showName(labelAt('基利心山', P2() ? 7 : 0, 6.4, -6), 4); play('star'); }, '以巴路山': () => { showName(labelAt('以巴路山', P2() ? 17 : 24, 6.4, -6), 4); play('star'); }, '祝福': () => play('harp') }, 34: { '祝福': () => { glint(0.6, 4, -3, '#ffe2a0', 26); play('harp'); }, '咒詛': () => { glint(24, 4, -3, '#c0b0d8', 26); play('low'); }, '宣讀': () => play('rise') }, 35: { '婦女': () => [...left, ...right].forEach(person => person.face('up')), '沒有一句': () => { play('light'); play('harp'); petals(40, 12, 26, ['#ffe2a0', '#fff6d8']); } } }, { last: 3 }); await fade(1, 2);
}
export const SCENES = [ambush, inTheValley, theJavelin, twoMountains];
