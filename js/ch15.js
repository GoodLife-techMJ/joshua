// 約書亞記第十五章：五幕。四圍的交界 → 上泉下泉 → 南地 → 高原 → 山地和曠野
import { Actor, Beast, age, bg, carry, enter, fade, field, glint, later, look, people, petals, plant, play, refs, rider, rig, ripple, setMood, tally, title, toMarker, tween, tweenEnv } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { labelAt, nameTag, showName, walkTo } from './troupe.js';
import { MAP_DAY, MAP_EVENING, border, fillTribe, leadTo, nameTribe, openMap, readPlaces, walkToPlace } from './land.js';
import { DRY_DAY, VALLEY_DAY } from './camp.js';

const JUDAH = '#ffd05c', count = total => () => { tally('共', 0, total, '座城', 1); play('chime'); };
// ═════════ 一　四圍的交界 ═════════
async function theBorders() {
  const map = openMap(MAP_DAY, { from: '隱‧基底' }); setMood('sky'); await title(1); await walkToPlace([35.44, 31.14], '走到鹽海的南邊', JUDAH);
  await readPlaces(map, 1, 4, { colour: JUDAH, art: null, border: true, hold: 0.5, cues: { 2: { '鹽海的儘邊': () => leadTo([35.42, 31.12]) }, 4: { '南界': () => play('harp') } } });
  await readPlaces(map, 5, 11, { colour: JUDAH, art: name => ['耶布斯', '耶路撒冷', '伯‧示麥', '亭納', '以革倫', '基列‧耶琳'].includes(name) ? 'town' : null, border: true, hold: 0.5, moves: { 底璧: null, 吉甲: null }, cues: { 5: { '東界': () => border(map, [[35.46, 31.14], [35.42, 31.5], [35.5, 31.76]], JUDAH, 1) }, 11: { '直通到海': () => { border(map, ['雅比聶', [34.62, 31.88]], JUDAH, 1); play('splash'); } } } });
  await readPlaces(map, 12, 12, { colour: JUDAH, last: 2.4, cues: { 12: { '西界': () => { leadTo('亞實基倫'); border(map, [[34.62, 31.88], [34.5, 31.62], [34.3, 31.36], '埃及小河'], JUDAH, 1); }, '四圍的交界': () => fillTribe(map, '猶大') } } }); await fade(1, 1.6);
}
// ═════════ 二　上泉下泉 ═════════
async function theSprings() {
  // 南地的田：中間有一條乾的溪床，後來水從上面流下來
  const bed = x => Math.sin(x * 0.4) * 0.35; field({ ...DRY_DAY, deep: '#1c6494', shallow: '#74c8dc' }, { x0: -34, w: 110, hill: 1.4, n: 90, fl: 0, cr: 0, sun: [0.12, 0.3], water: true, h: (x, z) => x > 9 && Math.abs(z + 2.9 - bed(x)) < 0.9 ? -0.5 : 0.34 + (z < -5.8 ? Math.min(2.2, (-5.8 - z) * 0.5) : 0), cam: { pitch: 12, up: 2.6 } }); setMood('dust'); const stream = refs.water.u; stream.front.value = 8; stream.bank.value = -99; stream.flow.value = 0.9; stream.foam.value = 0.35; new Actor('hilltown', 2, -7.6, { scale: 1.1, sink: 0.2 }); plant([[-9, -5.4, 'olive'], [22, -5.6, 'rock:1', 0.9]]); const caleb = people([['caleb', 6.4, -0.8, 'ochre']], { sp: 2 })[0], othniel = people([['othniel', 10, -0.6, 'sky']], { sp: 2.6 })[0], achsah = people([['achsah', 7.8, -0.9, 'teal']], { sp: 2 })[0]; achsah.a.mesh.visible = false; caleb.face('side'); othniel.face('side', true);
  enter(-3, 0.5, -8, 26, 3.4); await title(2); await toMarker(3, 0.5, '走到迦勒那裡', { color: JUDAH }); look(7.6, [6, 10, 8.6], { turn: 'side', up: [2.6, 2.3] });
  await tellAll(13, 17, { 13: { '迦勒': () => { showName(nameTag(caleb, '迦勒'), 2.6); play('chime'); } }, 14: { '三個族長': () => play('low') }, 15: { '底璧': () => { showName(labelAt('底璧', 2, 6.6, -6.4), 3); play('star'); } }, 16: { '奪取': () => play('clang'), '押撒': () => { achsah.a.mesh.visible = true; bg(achsah.a.birth(0.8)); showName(nameTag(achsah, '押撒'), 2.6); } }, 17: { '俄陀聶': () => { showName(nameTag(othniel, '俄陀聶'), 2.6); othniel.spear = carry('spear', othniel, 0.42, 0.2, { scale: 0.84, sink: 0 }); play('clang'); }, '給他為妻': () => { bg(walkTo(achsah, 9, -0.7)); petals(18, 9, 10); play('harp'); } } }, { hold: 0.8, last: 1 });
  achsah.a.mesh.visible = false; const donkey = new Beast('donkey', 13, -0.4), mount = rider(donkey, 'achsah:side:teal'); donkey.rest = true; donkey.a.flip = true; bg(donkey.go(9.2, -0.4, true)); play('step');
  await tell(18, { '一塊田': () => glint(14, 1.2, -1, '#d8c070', 14), '下驢': () => { mount.off?.(); mount.remove(); achsah.p.x = 7.7; achsah.p.z = 0.2; achsah.a.mesh.visible = true; achsah.face('side', true); play('thud'); }, '你要甚麼': () => play('breath') }, { hold: 0.8 });
  await tell(19, { '賜福給我': () => { achsah.face('bow'); play('light'); }, '水泉': () => { achsah.face('side', true); play('splash'); }, '上泉下泉': () => { bg(rig.target.pan(13, 4)); play('bigsplash'); play('harp'); bg(tween(6, t => { stream.front.value = 8 + t * t * 34; })); [10.4, 13, 16, 19].forEach((x, index) => later(0.8 + index * 0.5, () => { ripple(x, -2.8, 1.2); const reed = new Actor('reeds:' + (1 + index % 3), x + 0.4, -3.9, { birth: 0.001, sway: 0.08, scale: 0.8 }); bg(reed.birth(1)); })); bg(tweenEnv({ ...VALLEY_DAY }, 5)); } }, { hold: 3 }); await fade(1, 1.8);
}
// ═════════ 三　南地 ═════════
async function theNegev() {
  const map = openMap(MAP_EVENING, { from: '亞拉得' }); setMood('land'); await title(3); await walkToPlace('別是巴', '走到南地', JUDAH); await readPlaces(map, 20, 32, { colour: JUDAH, hold: 0.3, last: 2, moves: { 基低斯: null, 夏瑣: null, 西弗: null, 臨門: null }, cues: { 20: { '猶大支派': () => fillTribe(map, '猶大', { lead: false }) }, 21: { '以東': () => leadTo([35.2, 31.02]) }, 32: { '二十九座城': count(29) } } }); age(); await fade(1, 1.4);
}
// ═════════ 四　高原 ═════════
async function theLowland() {
  const map = openMap(MAP_DAY, { from: '伯‧示麥' }); setMood('land'); fillTribe(map, '猶大', { lead: false, label: false, seconds: 0.5, quiet: true }); await title(4); await walkToPlace('亞西加', '走到高原', JUDAH); await readPlaces(map, 33, 41, { colour: JUDAH, hold: 0.3, moves: { '隱‧干寧': null, 他普亞: null, 米斯巴: null }, cues: { 36: { '十四座城': count(14) }, 41: { '十六座城': count(16) } } });
  await readPlaces(map, 42, 47, { colour: JUDAH, hold: 0.4, last: 2, cues: { 44: { '九座城': count(9) }, 45: { '起': () => age() }, 46: { '直到海': () => play('splash') }, 47: { '大海': () => play('harp') } } }); age(); await fade(1, 1.4);
}
// ═════════ 五　山地和曠野 ═════════
async function hillsAndWilderness() {
  const map = openMap(MAP_EVENING, { from: '底璧' }); setMood('rest'); fillTribe(map, '猶大', { lead: false, label: false, seconds: 0.5, quiet: true }); await title(5); await walkToPlace('希伯崙', '走到猶大的山地', JUDAH); await readPlaces(map, 48, 60, { colour: JUDAH, hold: 0.3, moves: { 梭哥: [35.02, 31.405], 迦密: [35.133, 31.435], 耶斯列: null, 基比亞: null, 亭納: null }, cues: { 51: { '十一座城': count(11) }, 54: { '九座城': count(9) }, 57: { '十座城': count(10) }, 59: { '六座城': count(6) }, 60: { '兩座城': count(2) } } });
  await readPlaces(map, 61, 63, { colour: JUDAH, hold: 0.6, last: 2.8, seconds: 5, cues: { 61: { '起': () => age() }, 62: { '六座城': count(6) }, 63: { '起': () => age(), '不能把他們趕出去': () => play('low'), '同住': () => { play('breath'); leadTo([35.12, 31.62]); nameTribe(map, '猶大'); } } } }); await fade(1, 1.8);
}
export const SCENES = [theBorders, theSprings, theNegev, theLowland, hillsAndWilderness];
