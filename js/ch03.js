// 約書亞記第三章：三幕。等候過河 → 普天下的主 → 腳一入水
import { P2, age, bg, camTo, carry, enter, fade, glint, later, look, me, people, plant, play, presence, release, rig, ripple, setMood, tally, title, toMarker, tween, until, wait } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, procession, showName, skyHeight, vision, walkTo } from './troupe.js';
import { jordan } from './crossing.js';
import { EARLY, VALLEY_DAY, arkBearers, joshuaAt, plain, tents } from './camp.js';
import { splash } from './stagecraft.js';

// ═════════ 一　等候過河 ═════════
async function waiting() {
  plain(EARLY, { hill: 0.8, grass: 160, sun: [0.3, 0.12] }); setMood('dust'); tents([-8, -1]); plant([[-13, -5.8, 'olive'], [28, -5.8, 'olive']]); enter(-2, 2.1, -7, 60, 3.4); const march = procession(12, { speed: 1.2, animals: ['ox', 'sheep', 'donkey'], loads: [{ art: 'sack:1' }, null, null] }); await title(1); let left = false; bg(tell(1, { '清早起來': () => play('bird'), '離開什亭': () => play('step'), '等候過河': () => play('splash') }, { hold: 1 }).then(() => { left = true; })); await toMarker(9, 2.1, '跟著眾人離開什亭', { color: '#ffd8a0' }); await until(() => left); march.halt(); await fade(1, 1.2);
  plain(VALLEY_DAY, { hill: 0.8, grass: 220 }); tents([-7, 1, 30]); plant([[-12, -5.8, 'olive'], [22, -5.8, 'olive']]); const officers = people([['elder', 7.6, -0.8, 'sky'], ['man', 8.8, -0.5, 'plum']], { sp: 2.6 }), crowd = israelites(8, 0.4, { spacing: 0.98, z: -0.8, spread: 1.2 }), ark = arkBearers(16.4, -0.9), joshua = joshuaAt(11, -1.1); faceEveryone(officers, 'side', true); faceEveryone(crowd, 'side'); joshua.face('side', true); enter(2.4, 2.2, -6, 34, 3.4); look(8, [6, 10, 8.4], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tellAll(2, 6, {
    2: { '過了三天': () => tally('過了', 1, 3, '天', 1.4), '走遍營中': () => { officers.forEach((person, index) => bg(walkTo(person, 5.4 + index * 1.2, person.p.z, true))); play('step'); } },
    3: { '起': () => age(), '約櫃': () => { bg(rig.target.pan(12.6, 2)); showName(labelAt('耶和華的約櫃', 16.4, 3.5, -1), 3.4); play('light'); glint(16.4, 2.2, -0.6, '#ffe2a0', 24); }, '跟著約櫃去': () => play('chime') },
    4: { '二千肘': () => { tally('相離', 0, 2000, '肘', 1.4); play('chime'); }, '沒有走過': () => { age(); play('wind'); } },
    5: { '自潔': () => { faceEveryone(crowd, 'bow'); play('splash'); }, '奇事': () => { faceEveryone(crowd, 'up'); play('star'); } },
    6: { '抬起約櫃': () => play('creak'), '在百姓前頭走': () => { bg(ark.go(24)); play('step'); crowd.forEach((person, index) => later(1.2 + index * 0.1, () => bg(walkTo(person, person.p.x + 5)))); bg(rig.target.pan(17, 4)); } },
  }); await wait(1); await fade(1, 1.5);
}

// ═════════ 二　普天下的主 ═════════
async function lordOfAllTheEarth() {
  jordan(EARLY); setMood('sea'); const ark = arkBearers(3.2, -1.1), joshua = joshuaAt(-0.6, -1), crowd = israelites(8, -9.4, { spacing: 1, z: -0.8, spread: 1.3 }), light = presence(0.6, -3.2, 0.46, 9), peoples = vision([['banner:r', -4.5, 0.8], ['banner:b', -3, 0.8], ['banner:g', -1.5, 0.8], ['banner:p', 0, 0.8], ['banner:o', 1.5, 0.8], ['banner:r', 3, 0.8], ['banner:b', 4.5, 0.8]], 3.4, skyHeight(6.6, 5.2), '#d8a890'); joshua.face('up'); faceEveryone(crowd, 'side');
  enter(-7.4, 1.8, -12, 7.6, 3.6); await title(2); await toMarker(-2.6, 1.8, '走到河邊', { color: '#bfe8ff' }); look(2.4, [6.2, 10.2, 8.6], { turn: 'side' });
  await tellAll(7, 13, {
    7: { '耶和華對約書亞說': () => { bg(light.to(1.2, 1.6)); play('light'); }, '尊大': () => glint(joshua.p.x, 2.3, -0.8, '#ffe2a0', 18), '與你同在': () => play('harp') },
    8: { '站住': () => { play('splash'); ripple(8, -0.6, 1.2); } },
    9: { '近前來': () => { joshua.face('side', true); crowd.forEach(person => bg(walkTo(person, person.p.x + 1.4))); play('step'); } },
    10: { '看哪': () => { joshua.face('side'); bg(light.to(0.4, 2)); glint(ark.p.x, 2.3, -0.7, '#ffe2a0', 26); play('light'); }, '永生': () => play('rise'), '趕出': () => peoples.show(0.3), '亞摩利人': () => peoples.forEach((shape, index) => later(index * 0.25, () => bg(shape.fade(0.7)))) },
    12: { '十二個人': () => { tally('每支派一人', 0, 12, '人', 1.6); play('chime'); } },
    13: { '起': () => age(), '腳站在': () => { play('splash'); ripple(8.6, -1, 1.3); }, '斷絕': () => play('rumble'), '立起成壘': () => { play('rise'); bg(tween(2, t => { rig.shake = 0.12 * Math.sin(t * Math.PI); })); } },
  }, { last: 2.2 }); await fade(1, 1.6);
}

// ═════════ 三　腳一入水 ═════════
async function feetInTheWater() {
  const river = jordan(VALLEY_DAY); setMood('sea'); const ark = arkBearers(1.6, -1.1, { speed: 1.3 }), crowd = israelites(10, -10.6, { spacing: 1, z: -0.4, spread: 1.4, speed: 2.6 }); faceEveryone(crowd, 'side'); crowd.forEach((person, index) => { if (index % 3 === 0) carry('sack:1', person, -0.12, 1.28, { scale: 0.6, sink: 0 }); });
  enter(-6.4, 1.9, -14, 7.4, 3.4); await title(3); bg(ark.go(4.6)); await toMarker(-0.6, 1.9, '跟在約櫃後面', { color: '#bfe8ff' }); look(6.2, [6.2, 10.4, 8.8], { turn: 'side', up: [3.3, 2.7] });
  await tellAll(14, 16, {
    14: { '離開帳棚': () => { crowd.forEach(person => bg(walkTo(person, person.p.x + 3))); play('step'); }, '在百姓的前頭': () => bg(ark.go(5.6)) },
    15: { '到了約旦河': () => bg(ark.go(6.2)), '腳一入水': () => { bg(ark.go(8.6)); play('splash'); splash(9.4, -0.8, 20, 1.2); ripple(9.4, -1, 1.4); }, '漲過兩岸': () => play('bigsplash') },
    16: { '從上往下流': () => { bg(river.cut(6)); bg(rig.target.pan(12, 3)); bg(camTo({ up: portraitUp(4.1, 3.5) }, 3)); }, '亞當城': () => { showName(labelAt('亞當城的方向', 14, skyHeight(8.6, 7.6), -10), 4); }, '立起成壘': () => play('bigsplash'), '鹽海': () => play('low'), '全然斷絕': () => { play('light'); }, '對面過去': () => { bg(ark.go(river.middle)); play('step'); } },
  }, { last: 1.4 });
  me.bounds = [-14, 34, -0.3, 4.6]; release(1.4, [6, 9.4, 8], { up: 2.9 }); procession(12, { speed: 1.9, z: 0.3, spread: 0.5, animals: ['sheep', 'ox', 'donkey'], loads: [{ art: 'sack:1' }, null, null] }); crowd.forEach(person => bg(walkTo(person, person.p.x + 40))); let crossed = false; bg(tell(17, { '乾地上站定': () => { ark.stop(); play('light'); }, '都從乾地上過去': () => { play('step'); play('harp'); }, '直到國民': () => play('rise') }, { hold: 2 }).then(() => { crossed = true; })); await toMarker(23, 2, '走乾地過約旦河', { color: '#ffe2a0' }); await until(() => crossed); await fade(1, 1.8);
}
const portraitUp = (tall, wide) => P2() ? tall : wide;
export const SCENES = [waiting, lordOfAllTheEarth, feetInTheWater];
