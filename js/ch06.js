// 約書亞記第六章：四幕。關緊的城門 → 不可出聲 → 第七日 → 喇合的家
import { Actor, DUSK2, G, P, age, bg, enter, fade, glint, glow, later, look, me, onUpdate, people, petals, plant, play, presence, rig, setMood, tally, title, toMarker, tween, tweenEnv, until, vanish } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, shiftEveryone, showName, skyHeight, vision, walkTo } from './troupe.js';
import { jerichoWall, smoke } from './cities.js';
import { CLEAR_NIGHT, EARLY, LATE_DAY, SMOKY, VALLEY_DAY, arkBearers, blow, joshuaAt, plain, priests, soldiers, tents } from './camp.js';

// 繞城的隊伍：帶兵器的 → 吹角的祭司 → 約櫃 → 後隊。走出右邊的，從左邊再走進來，就是又繞了一圈
function marchers(lead, { speed = 1.5 } = {}) {
  const front = soldiers(5, lead, { spacing: 1.05, z: -1, spread: 0.8, speed }), horns = priests(7, lead - 8.2, { spacing: 1, z: -0.9, spread: 0.6, speed, horns: true }), ark = arkBearers(lead - 12.2, -0.9, { speed }), rear = soldiers(6, lead - 21, { spacing: 1.05, z: -1, spread: 0.8, speed }), everyone = [...front, ...horns, ...rear]; faceEveryone(everyone, 'side');
  const group = { front, horns, ark, rear, everyone, walking: false, speed, laps: 0, shift: 0 };
  onUpdate(dt => { everyone.forEach(person => { if (group.walking) { person.rest = ['side', false]; person.sp = group.speed; person.to = { x: person.p.x + 3, z: person.p.z }; } }); if (group.walking) { ark.speed = group.speed; ark.to = ark.p.x + 3; group.shift += group.speed * dt; } });
  group.start = () => { group.walking = true; play('step'); }; group.stop = () => { group.walking = false; everyone.forEach(person => { person.to = null; }); ark.stop(); };
  // 約櫃一直走在 aim() 附近：旅人走得慢，隊伍也跟著慢下來
  group.pace = aim => onUpdate(() => { group.speed = Math.max(0.25, Math.min(2.6, 1 + (aim() - ark.p.x) * 0.5)); });
  group.moveBy = distance => { everyone.forEach(person => { person.p.x += distance; }); ark.p.x += distance; }; return group;
}

// ═════════ 一　關緊的城門 ═════════
async function shutUp() {
  plain(EARLY, { hill: 0.4, grass: 260, sun: [0.32, 0.12] }); setMood('hold'); jerichoWall(17); plant([[-9, -4.6, 'palm'], [-3, -5.6, 'palm', 1.1]]); const joshua = joshuaAt(12.6, -0.8), light = presence(14, -2.8, 0.44, 8); joshua.face('up'); enter(-3, 2, -9, 34, 3.6); await title(1); await toMarker(8.4, 2, '走到耶利哥城外', { color: '#ffd8a0' }); look(14, [6.2, 10.2, 8.8], { turn: 'side', up: [3.9, 3.2] });
  const horns = vision([['shofar', -4.2], ['shofar', -2.8], ['shofar', -1.4], ['shofar', 0], ['shofar', 1.4], ['shofar', 2.8], ['shofar', 4.2]], 14, skyHeight(8.4, 7)), circle = seconds => { const t0 = G.time; const off = onUpdate(() => { const t = (G.time - t0) / seconds; if (t > 1) { off(); return; } const a = t * Math.PI * 2; P().emit({ x: 17 + Math.cos(a) * 8, y: 1.1, z: -5 + Math.sin(a) * 4.4, vy: 0.2, life: 1.8, size: 0.11, color: '#ffe2a0', bright: 1.6 }); }); };
  await tellAll(1, 5, { 1: { '關得嚴緊': () => { play('thud'); play('creak'); }, '無人出入': () => play('low') }, 2: { '耶和華曉諭': () => { bg(light.to(1.2, 1.4)); play('light'); }, '交在你手中': () => play('rise') }, 3: { '圍繞這城': () => { circle(3); play('step'); }, '六日': () => { tally('第', 1, 6, '日', 1.6); play('chime'); } }, 4: { '起': () => age(), '七個羊角': () => horns.show(0.12), '繞城七次': () => { circle(1.6); later(1.5, () => circle(1.2)); }, '吹角': () => play('horn') }, 5: { '角聲拖長': () => play('horn'), '大聲呼喊': () => { play('rise'); horns.hide(); }, '塌陷': () => { play('rumble'); bg(tween(1.4, t => { rig.shake = 0.14 * Math.sin(t * Math.PI); })); } } }, { last: 1 });
  bg(light.to(0, 1.6)); const seven = priests(7, 17.2, { spacing: 0.92, z: -0.7, spread: 0.6, horns: true }); faceEveryone(seven, 'side', true); joshua.face('side'); bg(rig.target.pan(16.4, 2.4)); await tellAll(6, 7, { 6: { '召了祭司來': () => { shiftEveryone(seven, -0.8, true); play('step'); }, '七個羊角': () => blow(seven) }, 7: { '繞城': () => { joshua.face('down'); circle(2.4); }, '帶兵器的': () => play('clang') } }, { last: 1.8 }); await fade(1, 1.6);
}

// ═════════ 二　不可出聲 ═════════
async function notAWord() {
  plain(VALLEY_DAY, { hill: 0.4, grass: 240, sun: [0.1, 0.36], width: 150 }); setMood('hold'); jerichoWall(24, { spread: 6, rahab: 13.4 }); const line = marchers(17, { speed: 1.3 }), joshua = joshuaAt(19, -0.5); joshua.face('side', true);
  enter(-3, 2.1, -9, 80, 2.4); await title(2); line.start(); const paced = line.pace(() => me.p.x + 3); blow(line.horns); let told = false; bg((async () => { await tell(8, { '說完了話': () => bg(vanish(joshua, 0.8)), '吹角': () => blow(line.horns), '後面跟隨': () => play('light') }); await tell(9, { '前面': () => play('clang'), '一面走一面吹': () => blow(line.horns) }); told = true; })());
  await toMarker(14, 2.1, '安靜地跟著隊伍走', { color: '#ffe2a0' }); await until(() => told); look(16.4, [6.4, 10.6, 9], { turn: 'side', up: [3.9, 3.3] });
  await tellAll(10, 10, { 10: { '不可呼喊': () => { line.stop(); play('low'); }, '不可出聲': () => play('breath'), '那時才可以呼喊': () => play('chime') } }, { last: 1 }); await tell(11, { '繞了一次': () => { paced(); line.speed = 1.6; line.start(); tally('第', 0, 1, '日', 0.8); play('horn'); }, '營裡': () => { bg(tweenEnv({ ...CLEAR_NIGHT }, 2.4)); } }, { hold: 0.8 }); await fade(1, 1);
  // 第二日到第六日：同一條路，天亮天黑
  line.moveBy(9 - line.ark.p.x); bg(tweenEnv({ ...VALLEY_DAY, stars: 0 }, 0.4)); line.speed = 0.62; line.start(); await fade(0, 1); await tellAll(12, 14, { 12: { '清早起來': () => { play('bird'); age('第', 2, '日'); } }, 13: { '七個羊角': () => blow(line.horns), '一面走一面吹': () => blow(line.horns) }, 14: { '第二日': () => tally('第', 2, 2, '日', 0.4), '六日都是': () => { tally('第', 2, 6, '日', 3); bg((async () => { for (let day = 0; day < 2; day++) { await tweenEnv({ ...CLEAR_NIGHT }, 0.7); await tweenEnv({ ...VALLEY_DAY, stars: 0 }, 0.8); } })()); play('step'); } } }, { last: 1.6 }); age(); await fade(1, 1.5);
}

// ═════════ 三　第七日 ═════════
async function seventhDay() {
  plain(EARLY, { hill: 0.4, grass: 240, sun: [0.3, 0.08], width: 140 }); setMood('hold'); const wall = jerichoWall(17), line = marchers(9, { speed: 2 }), joshua = joshuaAt(11.4, 0); plant([[-9, -4.6, 'palm']]); joshua.a.mesh.visible = false;
  enter(-2, 2.1, -9, 40, 2.8); await title(3); line.start(); blow(line.horns); const wrap = onUpdate(() => { if (line.ark.p.x > 36) line.moveBy(-44); }); let started = false;
  bg(tell(15, { '黎明': () => play('bird'), '繞城七次': () => tally('第', 1, 7, '次', 7) }, { hold: 1.4 }).then(() => { started = true; })); await toMarker(9, 2.1, '跟著繞城', { color: '#ffd8a0' }); await until(() => started); await fade(1, 0.8); wrap(); age(); line.stop(); line.moveBy(15.4 - line.ark.p.x); line.everyone.forEach(person => person.face('up')); joshua.a.mesh.visible = true; joshua.p.x = 11; joshua.face('up'); const crowd = israelites(8, 20.4, { spacing: 1.05, z: 0.6, spread: 0.5 }); faceEveryone(crowd, 'up'); me.p.x = 9.4; look(15, [6.4, 10.8, 9.2], { d: 0.1, turn: 'up', up: [4.2, 3.5] }); bg(tweenEnv({ ...VALLEY_DAY }, 3)); await fade(0, 1);
  await tellAll(16, 19, { 16: { '第七次': () => { age('第', 7, '次'); play('chime'); }, '吹角的時候': () => blow(line.horns, { loud: true }), '呼喊吧': () => { age(); joshua.face('side'); play('rise'); } }, 17: { '毀滅': () => play('low'), '喇合': () => { glint(wall.window.x, 5.6, -4.4, '#ff6a60', 26); play('star'); showName(labelAt('朱紅線繩', wall.window.x, 6, -4.4), 3); bg(rig.target.pan(20, 2)); } }, 18: { '起': () => bg(rig.target.pan(15, 2)), '當滅的物': () => play('low'), '受咒詛': () => play('low') }, 19: { '金子': () => play('chime'), '歸耶和華為聖': () => play('light') } }, { last: 0.6 });
  await tell(20, { '百姓呼喊': () => { [...crowd, ...line.front, ...line.rear].forEach(person => person.face('pray')); play('rise'); }, '吹角': () => blow(line.horns, { loud: true }), '大聲呼喊': () => { play('horn'); bg(wall.fall(4.4)); }, '進城': () => { crowd.forEach((person, index) => later(index * 0.1, () => { person.rest = ['up', false]; bg(person.go(person.p.x, -2.6)); })); play('step'); }, '將城奪取': () => { bg(tweenEnv({ ...SMOKY, stars: 0 }, 4)); } }, { hold: 2.6 }); await fade(1, 1.8);
}

// ═════════ 四　喇合的家 ═════════
async function rahabsHouse() {
  plain(SMOKY, { hill: 0.4, grass: 160, sun: null }); setMood('grief'); const wall = jerichoWall(4, { fallen: true }), x = wall.window.x; [-4, 4, 9].forEach((at, index) => smoke(at, 2 + index, -8)); const joshua = joshuaAt(x - 6.4, -0.8), pair = people([['spya', x - 4.6, -0.6, 'dim'], ['spyb', x - 5.4, -1.1, 'moss']], { sp: 2.6 }); faceEveryone(pair, 'side'); joshua.face('side'); glow(x, 5.6, -3.4, () => 1, { k: 18, dist: 11 });
  enter(x - 14, 2, -8, 34, 3.6); await title(4); await toMarker(x - 8.6, 2, '走到還立著的那座房子', { color: '#ffb090' }); look(x - 3, [6.2, 10.2, 8.8], { turn: 'side', up: [3.9, 3.3] }); const family = people([['rahab', x + 0.4, -3.8, 'rose'], ['rahabfather', x + 0.6, -3.8, 'wool'], ['rahabmother', x + 0.8, -3.8, 'plum'], ['youth', x + 0.5, -3.8, 'teal'], ['girl', x + 0.7, -3.8, 'sun', 0.7]], { sp: 2.2, birth: 0.001 });
  await tellAll(21, 24, {
    21: { '起': () => { play('wind'); play('low'); }, '用刀': () => bg(tweenEnv({ ...SMOKY, top: '#1c1828', mid: '#54343c', bot: '#a05c40', hemiI: 0.8 }, 3)) }, 22: { '約書亞吩咐': () => { bg(tweenEnv({ ...SMOKY }, 3)); play('chime'); }, '妓女的家': () => { glint(x, 5.4, -4.4, '#ff6a60', 20); pair.forEach((person, index) => bg(walkTo(person, x - 0.6 + index, -2.6))); play('step'); } },
    23: { '將喇合': () => { play('creak'); family.forEach((person, index) => later(index * 0.4, () => { bg(person.a.birth(0.5)); bg(walkTo(person, x - 5.4 + index * 1.05, -0.4 - (index % 2) * 0.5, true)); })); }, '以色列的營外': () => play('harp') }, 24: { '焚燒': () => play('fire'), '庫中': () => play('chime') },
  }, { last: 1.2 }); await fade(1, 1.3);
  plain(LATE_DAY, { hill: 0.5, grass: 260, sun: [-0.2, 0.14] }); setMood('rest'); tents([-5, 2, 18, 25]); plant([[-10, -5.8, 'palm'], [12.4, -6, 'palm', 1.1]]); const leader = joshuaAt(6.4, -0.8), settled = people([['rahab', 11.6, -0.6, 'rose'], ['rahabfather', 12.8, -1, 'wool'], ['rahabmother', 13.8, -0.6, 'plum'], ['youth', 14.8, -1, 'teal'], ['girl', 10.7, -0.2, 'sun', 0.7]], { sp: 2 }), neighbours = israelites(4, 0, { spacing: 1.2, z: -0.6, spread: 0.8 }); new Actor('tent:2', 13, -4.2, { scale: 0.9 }); faceEveryone(settled, 'down'); faceEveryone(neighbours, 'side'); leader.face('side'); enter(2, 2, -6, 26, 3.4); look(9.4, [6, 10, 8.4], { d: 0.1, turn: 'side' }); await fade(0, 1.3);
  await tellAll(25, 27, { 25: { '都救活了': () => { play('light'); play('harp'); }, '住在以色列中': () => { neighbours.forEach((person, index) => bg(walkTo(person, 7.6 + index * 0.9))); petals(18, 11, 12, ['#ffc6c4', '#fff0f0']); } }, 26: { '起誓': () => { leader.face('up'); play('low'); }, '受咒詛': () => play('thunder') }, 27: { '同在': () => { play('light'); glint(leader.p.x, 2.4, -0.7, '#ffe2a0', 24); }, '遍地': () => { play('rise'); bg(tweenEnv({ ...DUSK2 }, 3)); } } }, { last: 2.8 }); await fade(1, 2);
}
export const SCENES = [shutUp, notAWord, seventhDay, rahabsHouse];
