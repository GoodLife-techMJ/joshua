// 約書亞記第四章：四幕。十二個人 → 急速過去 → 水流回來 → 吉甲
import { Actor, DUSK2, P, age, bg, carry, enter, fade, glint, later, look, people, plant, play, presence, release, rig, setMood, tally, title, toMarker, until } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, nameTag, procession, shiftEveryone, showName, walkTo } from './troupe.js';
import { jordan } from './crossing.js';
import { DRY_DAY, LATE_DAY, VALLEY_DAY, arkBearers, joshuaAt, plain, soldiers, tents } from './camp.js';

const TWELVE = [['reubenm', 'ochre'], ['simeon', 'clay'], ['judah', 'plum'], ['dan', 'moss'], ['naph', 'rose'], ['gad', 'ash'], ['asher', 'sun'], ['issa', 'teal'], ['zebu', 'wool'], ['ephraim', 'sky'], ['manasseh', 'clay'], ['benjamin', 'ochre']];
const twelveMen = (startX, { spacing = 0.9, z = 0.4 } = {}) => people(TWELVE.map(([kind, garb], index) => [kind, startX + index * spacing, z + (index % 2) * 0.55, garb]), { sp: 2.4 });
const lift = person => { person.stone = carry('riverstone', person, -0.06, 1.32, { scale: 0.7, sink: 0, birth: 0.001 }); bg(person.stone.birth(0.5)); };

// ═════════ 一　十二個人 ═════════
async function twelve() {
  const river = jordan(VALLEY_DAY, { dry: true }); setMood('sea'); arkBearers(river.middle, -1.2); const joshua = joshuaAt(24, -0.8), men = twelveMen(25.4, { spacing: 0.84 }), light = presence(23, -3, 0.44, 8); joshua.face('up'); faceEveryone(men, 'side', true);
  enter(15, 2, 4, 40, 3.6); await title(1); await toMarker(21.4, 1.9, '走上對岸', { color: '#ffe2a0' }); look(24.8, [6.2, 10.4, 8.8], { turn: 'side', up: [3.4, 2.9] });
  await tellAll(1, 7, {
    1: { '耶和華就對約書亞說': () => { bg(light.to(1.2, 1.4)); play('light'); showName(nameTag(joshua, '約書亞'), 2.4); } }, 2: { '十二個人': () => { tally('每支派一人', 0, 12, '人', 1.6); play('chime'); } },
    3: { '起': () => age(), '從約旦河中': () => { bg(rig.target.pan(18, 2.4)); glint(river.middle, 1.6, -0.8, '#ffe2a0', 20); }, '十二塊石頭': () => play('thud'), '住宿的地方': () => { bg(rig.target.pan(24.8, 2.4)); bg(light.to(0.2, 2)); } }, 4: { '都召了來': () => { joshua.face('side'); play('step'); men.forEach((person, index) => later(index * 0.05, () => bg(walkTo(person, person.p.x - 0.6, person.p.z, true)))); } },
    5: { '下約旦河中': () => { men.forEach((person, index) => later(index * 0.12, () => bg(walkTo(person, river.left + 2.4 + index * 0.76, 0.9 + (index % 2) * 0.6, true)))); play('step'); bg(rig.target.pan(16.4, 4)); }, '扛在肩上': () => play('thud') }, 6: { '日後': () => play('breath'), '這些石頭': () => play('chime') }, 7: { '斷絕': () => play('bigsplash'), '永遠的紀念': () => play('harp') },
  }, { last: 0.8 });
  await tell(8, { '取了十二塊石頭': () => { men.forEach((person, index) => later(index * 0.14, () => { lift(person); play('thud'); })); }, '帶過去': () => { men.forEach((person, index) => later(index * 0.1, () => bg(walkTo(person, 25 + index * 0.9)))); play('step'); bg(rig.target.pan(24, 4)); }, '放在那裡': () => play('thud') }, { hold: 2 }); await fade(1, 1.6);
}

// ═════════ 二　急速過去 ═════════
async function inHaste() {
  const river = jordan(DRY_DAY, { dry: true }); setMood('land'); const ark = arkBearers(river.middle, -1.6), joshua = joshuaAt(river.middle - 3.6, -2.2), pile = new Actor('stones:12', river.middle + 0.2, -3.8, { scale: 0.8, birth: 0.001 }); joshua.face('up'); enter(3, 0.6, -8, 46, 3.8); await title(2); await toMarker(10.4, 0.3, '走到河中間', { color: '#ffe2a0' }); look(14, [6, 10.2, 8.6], { turn: 'up', up: [3.2, 2.7] });
  await tell(9, { '十二塊石頭': () => { bg(pile.birth(1.6)); play('thud'); later(0.5, () => play('thud')); joshua.face('side'); }, '直到今日': () => { showName(labelAt('河中的十二塊石頭', river.middle, 3.6, -3.4), 3.4); play('chime'); } }, { hold: 1 });
  const passing = procession(13, { speed: 2.7, z: 0.6, spread: 0.6, animals: ['sheep', 'ox', 'donkey', 'goat'], loads: [{ art: 'sack:1' }, null, null] }); release(1, [6, 9.4, 8], { up: 2.9 }); let done = false;
  bg((async () => { await tell(10, { '站在約旦河中': () => play('light'), '急速過去': () => play('step') }); await tell(11, { '約櫃和祭司': () => { bg(ark.go(27)); play('light'); } }); passing.walking = false; done = true; })()); await toMarker(25, 2, '急速過去', { color: '#ffd8a0' }); await until(() => done);
  const east = soldiers(10, 24.4, { spacing: 1.05, z: -0.4, spread: 1.4 }); ark.ark.mesh.visible = false; ark.bearers.forEach(person => { person.a.mesh.visible = false; }); passing.crowd.forEach(person => { person.a.mesh.visible = false; }); passing.herd.forEach(animal => { animal.a.mesh.visible = false; }); east.forEach(person => { person.a.u.uBirth.value = 0.001; bg(person.a.birth(1)); }); faceEveryone(east, 'side'); look(28.6, [6.2, 10.4, 8.6], { turn: 'side' });
  await tellAll(12, 14, { 12: { '流便人': () => { showName(labelAt('流便、迦得、瑪拿西半支派', 28.8, 3.7, -1), 4); play('star'); }, '帶著兵器': () => { east.forEach(person => { person.spear.dy = 0.6; }); play('clang'); } }, 13: { '四萬人': () => { tally('約有', 0, 40000, '人', 1.6); play('rise'); }, '耶利哥的平原': () => { age(); shiftEveryone(east, 2.4); play('step'); } }, 14: { '尊大': () => { play('light'); play('harp'); }, '敬畏摩西': () => { faceEveryone(east, 'bow'); play('chime'); } } }, { last: 2 }); await fade(1, 1.6);
}

// ═════════ 三　水流回來 ═════════
async function theWaterReturns() {
  const river = jordan(LATE_DAY, { dry: true }); setMood('sea'); const ark = arkBearers(river.middle, -1.1, { speed: 1.5 }), joshua = joshuaAt(24.6, -0.8), light = presence(25.8, -3, 0.44, 8), crowd = israelites(8, 27, { spacing: 1.05, z: -0.4, spread: 1.4 }); joshua.face('up'); faceEveryone(crowd, 'side', true);
  enter(29, 1.9, 14, 42, 3.4); await title(3); await toMarker(26.4, 1.9, '回頭看約旦河', { color: '#ffe2a0' }); look(20.6, [6.4, 10.6, 9], { turn: 'side', flip: true, up: [3.7, 3.2] });
  await tellAll(15, 18, {
    15: { '曉諭約書亞': () => { bg(light.to(1.2, 1.2)); play('light'); } }, 16: { '約旦河裡上來': () => play('chime') }, 17: { '吩咐祭司': () => { joshua.face('side', true); bg(light.to(0.2, 1.6)); }, '上來': () => { bg(ark.go(20.4)); play('step'); } },
    18: { '從約旦河裡上來': () => bg(ark.go(22.8)), '腳掌剛落旱地': () => { play('thud'); glint(22, 1, -0.4, '#ffe2a0', 12); }, '流到原處': () => { bg(river.restore(4)); faceEveryone(crowd, 'up'); }, '漲過兩岸': () => { play('bigsplash'); faceEveryone(crowd, 'side', true); } },
  }, { last: 3 }); await fade(1, 1.7);
}

// ═════════ 四　吉甲 ═════════
async function atGilgal() {
  plain(DUSK2, { hill: 0.5, grass: 240, sun: [-0.24, 0.08] }); setMood('rest'); tents([-7, 1.4, 24.4, 31]); plant([[-12, -5.8, 'palm'], [19.4, -6, 'palm', 1.1], [36, -5.8, 'palm']]); const joshua = joshuaAt(10.4, -0.9), men = twelveMen(15.4, { spacing: 0.74, z: 0 }), children = people([['boy', 6.8, -0.2, 'sky', 0.64], ['girl', 7.7, 0.1, 'sun', 0.68], ['boy', 5.9, 0.2, 'moss', 0.56]], { sp: 2 }), fathers = people([['man', 5, -0.6, 'ochre'], ['woman', 8.6, -0.6, 'rose']], { sp: 2 }); men.forEach(lift); faceEveryone(men, 'side', true); faceEveryone(children, 'side'); faceEveryone(fathers, 'side'); joshua.face('side');
  enter(-3, 2.2, -8, 34, 3.4); await title(4); await toMarker(4, 2.2, '走進吉甲', { color: '#ffc890' }); look(10.6, [6.2, 10.2, 8.6], { turn: 'side', up: [3.5, 3.1] }); const memorial = [0, 1, 2, 3, 4, 5].map(index => new Actor('stones:2', 12.8 + (index % 3) * 1.6, index < 3 ? -3.4 : -2.7, { scale: 0.62, birth: 0.001 }));
  await tellAll(19, 24, {
    19: { '正月初十日': () => play('chime'), '吉甲': () => { showName(labelAt('吉甲', 14, 4.6, -3), 3); play('star'); }, '安營': () => play('fire') },
    20: { '十二塊石頭': () => { memorial.forEach((stone, index) => later(index * 0.35, () => { bg(stone.birth(0.7)); play('thud'); const pair = men.slice(index * 2, index * 2 + 2); pair.forEach(person => { person.stone.drop(); person.face('down'); }); })); } },
    21: { '日後': () => { children.forEach((child, index) => bg(walkTo(child, 9 + index * 0.9, 0.6))); play('pop'); }, '這些石頭': () => { faceEveryone(children, 'up'); play('chime'); } }, 22: { '走乾地': () => { play('step'); play('splash'); } },
    23: { '水乾了': () => play('bigsplash'), '紅海': () => { play('rumble'); P().burst(50, (index, random) => ({ x: 10.8, y: 3 + random() * 5, z: -3, vx: (index % 2 ? 1 : -1) * (2 + random() * 2.4), drag: 1.1, life: 2.4, size: 0.09, color: index % 3 ? '#8cd0f0' : '#e8f8ff', bright: 1.4 })); } },
    24: { '大有能力': () => { play('light'); play('rise'); glint(14.4, 2.6, -2.6, '#ffe2a0', 30); }, '敬畏': () => { faceEveryone([...fathers, ...men], 'bow'); play('harp'); } },
  }, { last: 2.8 }); await fade(1, 2);
}
export const SCENES = [twelve, inHaste, theWaterReturns, atGilgal];
