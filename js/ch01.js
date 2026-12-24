// 約書亞記第一章：四幕。起來 → 律法書 → 三日之內 → 我們都必去
import { Actor, bg, carry, enter, fade, glint, later, look, people, petals, plant, play, presence, release, rig, setMood, sunTo, title, toMarker, tweenEnv } from './kit.js';
import { tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, nameTag, shiftEveryone, showName, skyHeight, vision, walkTo } from './troupe.js';
import { CLEAR_NIGHT, DRY_DAY, EARLY, LATE_DAY, VALLEY_DAY, campfire, joshuaAt, plain, soldiers, tents } from './camp.js';

// ═════════ 一　起來 ═════════
async function arise() {
  plain(CLEAR_NIGHT, { sun: null, hill: 0.8, grass: 120 }); setMood('night'); tents([-7, 2, 21, 28]); plant([[-12, -5.8, 'olive'], [33, -5.8, 'olive'], [17.6, -5.4, 'rock:1', 0.8]]); campfire(4.4, -2.2);
  const joshua = joshuaAt(13, -0.9), sleepers = israelites(4, -3.4, { spacing: 1.4, z: -1.6, spread: 0.8 }), light = presence(14.2, -2.8, 0.46, 9); joshua.face('glum'); faceEveryone(sleepers, 'down');
  enter(-4, 2, -8, 34, 3.6); await title(1); await toMarker(9.4, 2, '走到約書亞那裡', { color: '#ffe2a0' }); look(12.8, [5.8, 9.8, 8.2], { turn: 'side', up: [3.5, 3.1] });
  const signs = vision([['veg:cedar:1', -1, 0.72], ['veg:cedar:2', 1.4, 0.6]], 13, skyHeight(5.6, 4.6), '#bfe0ff');
  await tellAll(1, 4, {
    1: { '摩西死了': () => { play('low'); play('wind'); }, '耶和華曉諭': () => { bg(light.to(1.1, 1.8)); play('light'); joshua.face('up'); }, '嫩的兒子': () => showName(nameTag(joshua, '約書亞'), 2.8) },
    2: { '摩西死了': () => play('low'), '現在你要起來': () => { bg(light.to(1.5, 1)); glint(joshua.p.x, 2, -0.6, '#ffe2a0', 18); play('rise'); }, '過這約旦河': () => play('splash'), '賜給以色列人的地': () => faceEveryone(sleepers, 'side') },
    3: { '腳掌所踏': () => { bg(walkTo(joshua, 14.4)); play('step'); [13.2, 13.8, 14.4].forEach((x, index) => later(index * 0.5, () => glint(x, 0.8, -0.3, '#ffe2a0', 6))); } },
    4: { '黎巴嫩': () => { signs.show(); play('chime'); }, '大河': () => play('splash'), '大海日落之處': () => { signs.hide(); bg(tweenEnv({ ...EARLY, stars: 0.3, hemiI: 1, keyI: 1.2 }, 5)); }, '境界': () => play('harp') },
  }); await fade(1, 1.6);
}

// ═════════ 二　律法書 ═════════
async function bookOfTheLaw() {
  plain(EARLY, { hill: 0.8, grass: 160, sun: [0.3, 0.12] }); setMood('light'); tents([-9, 24, 31]); plant([[-3, -5.8, 'olive'], [18.6, -5.8, 'olive'], [21, -5.4, 'rock:1', 0.7]]); const joshua = joshuaAt(10.6, -0.9), light = presence(12, -2.8, 0.46, 9), scroll = new Actor('scroll', 12, -0.6, { y: 1.5, scale: 1, shadow: false, birth: 0.001 }); bg(light.to(1, 0.1)); joshua.face('up');
  enter(-2, 2, -7, 28, 3.6); await title(2); await toMarker(7, 2, '走近一點聽', { color: '#ffe2a0' }); look(10.8, [5.6, 9.6, 8], { turn: 'side', up: [3.4, 3] });
  await tellAll(5, 9, {
    5: { '你平生的日子': () => bg(light.to(1.4, 1.4)), '與摩西同在': () => { play('light'); }, '不撇下你': () => { glint(joshua.p.x, 2.2, -0.6, '#ffe2a0', 16); play('chime'); } },
    6: { '剛強壯膽': () => { play('rise'); joshua.face('side'); bg(light.to(1.8, 0.8)); } },
    7: { '剛強': () => play('rise'), '律法': () => { bg(scroll.birth(0.9)); play('star'); }, '不可偏離左右': () => { joshua.face('up'); play('step'); } },
    8: { '律法書': () => { joshua.face('side'); glint(12, 2.2, -0.4, '#fff0c0', 16); }, '晝夜思想': () => { bg((async () => { bg(sunTo(0.3, -0.1, 1.4, 0)); await tweenEnv({ ...CLEAR_NIGHT }, 1.6); bg(sunTo(0.3, 0.14, 1.6, 1)); await tweenEnv({ ...EARLY, stars: 0 }, 1.8); })()); play('star'); }, '亨通': () => play('harp') },
    9: { '你當剛強壯膽': () => { bg(light.to(2, 0.8)); play('light'); play('rise'); }, '不要懼怕': () => joshua.face('up'), '與你同在': () => { play('harp'); petals(18, 11, 12, ['#ffe2a0', '#fff6d8']); bg(tweenEnv({ ...VALLEY_DAY }, 3)); } },
  }, { last: 2.4 }); await fade(1, 1.6);
}

// ═════════ 三　三日之內 ═════════
async function withinThreeDays() {
  plain(DRY_DAY, { hill: 0.9, grass: 160 }); setMood('dust'); tents([-6, 3, 12.4, 22, 31]); plant([[-11, -5.8, 'olive'], [36, -5.8, 'olive']]); campfire(7.6, -2.4);
  const joshua = joshuaAt(5.6, -0.8), officers = people([['elder', 7.4, -0.5, 'sky'], ['man', 8.5, -1, 'plum'], ['levi', 9.6, -0.5, 'wool']], { sp: 3 }), crowd = israelites(8, 12.4, { spacing: 1.2, z: -1.2, spread: 1.2 }), eastern = soldiers(6, 25.4, { spacing: 1.05, z: -0.7 }); faceEveryone(officers, 'side', true); joshua.face('side'); faceEveryone(crowd, 'down'); faceEveryone(eastern, 'side', true); crowd.slice(0, 4).forEach((person, index) => carry(index % 2 ? 'sack:1' : 'bread', person, 0.3, index % 2 ? 1.2 : 0.8, { scale: 0.56, sink: 0 }));
  enter(-3, 2.1, -8, 38, 3.6); await title(3); await toMarker(4, 2.1, '走到營中', { color: '#ffd8a0' }); look(7.4, [5.8, 9.8, 8.2], { turn: 'side' });
  await tellAll(10, 11, {
    10: { '約書亞吩咐': () => { joshua.face('side'); play('chime'); } },
    11: { '走遍營中': () => { officers.forEach((person, index) => bg(walkTo(person, 12 + index * 3))); play('step'); bg(rig.target.pan(13, 3.4)); }, '預備食物': () => { play('pop'); glint(13, 1.6, 0, '#ffd8a0', 10); }, '三日之內': () => play('chime'), '為業之地': () => faceEveryone(crowd, 'side', true) },
  });
  release(); await toMarker(23.4, 2.1, '走到帶兵器的人那裡', { color: '#ffd8a0' }); joshua.p.x = 21.6; joshua.to = null; joshua.face('side'); look(25.6, [6, 10, 8.4], { turn: 'side' }); const shields = vision([['beast:sheep', -2.6, 1], ['tent:1', 0, 0.6], ['beast:ox', 2.8, 0.9]], 25.8, skyHeight(6, 4.8), '#ffe2a0');
  await tellAll(12, 15, {
    12: { '流便人': () => { showName(labelAt('流便、迦得、瑪拿西半支派', 27.8, 3.6, -1), 4); play('star'); } },
    13: { '享平安': () => play('harp') },
    14: { '妻子': () => shields.show(), '牲畜': () => play('sheep'), '帶著兵器': () => { shields.hide(); eastern.forEach((person, index) => later(index * 0.08, () => { person.spear.dy = 0.6; })); play('clang'); }, '前面過去': () => { shiftEveryone(eastern, -1.2, true); play('step'); } },
    15: { '享平安': () => { eastern.forEach(person => { person.spear.dy = 0.25; }); play('chime'); }, '回你們所得之地': () => faceEveryone(eastern, 'side'), '向日出之地': () => { bg(sunTo(0.3, 0.2, 3)); play('light'); } },
  }); await fade(1, 1.5);
}

// ═════════ 四　我們都必去 ═════════
async function wherever() {
  plain(LATE_DAY, { hill: 0.9, grass: 160, sun: [-0.16, 0.16] }); setMood('life'); tents([-7, 24, 30]); plant([[-12, -5.8, 'olive'], [20, -5.8, 'olive']]); const joshua = joshuaAt(7.4, -0.9), eastern = soldiers(9, 10.4, { spacing: 1.1, z: -0.6, spread: 1.5 }); joshua.face('side'); faceEveryone(eastern, 'side', true);
  enter(-3, 2.1, -8, 28, 3.6); await title(4); await toMarker(5, 2.1, '走到約書亞旁邊', { color: '#ffe2a0' }); look(10.4, [6, 10, 8.4], { turn: 'side' });
  await tellAll(16, 18, {
    16: { '你所吩咐': () => { eastern.forEach((person, index) => later(index * 0.07, () => { person.spear.dy = 0.7; })); play('clang'); }, '都必行': () => play('rise'), '都必去': () => { shiftEveryone(eastern, -0.7, true); play('step'); } },
    17: { '聽從摩西': () => { eastern.forEach(person => { person.spear.dy = 0.25; }); play('chime'); }, '聽從你': () => faceEveryone(eastern, 'bow'), '與你同在': () => { play('light'); glint(joshua.p.x, 2.4, -0.7, '#ffe2a0', 24); } },
    18: { '違背': () => { faceEveryone(eastern, 'side', true); play('low'); }, '只要剛強壯膽': () => { eastern.forEach(person => { person.spear.dy = 0.75; }); joshua.face('up'); play('rise'); play('harp'); petals(20, 10, 14, ['#ffe2a0', '#fff6d8']); } },
  }, { last: 2.6 }); await fade(1, 1.8);
}
export const SCENES = [arise, bookOfTheLaw, withinThreeDays, wherever];
