// 約書亞記第二十三章：三幕。親眼看見 → 分外謹慎 → 必走的路。同一個地方，從下午坐到夜裡
import { Actor, DUSK2, age, bg, carry, enter, fade, later, look, moonTo, plant, play, presence, setMood, tally, title, toMarker, tweenEnv, wind } from './kit.js';
import { tellAll } from './narrate.js';
import { faceEveryone, nameTag, showName, skyHeight, vision } from './troupe.js';
import { CLEAR_NIGHT, LATE_DAY, SMOKY, campfire, heads, joshuaAt, plain } from './camp.js';

// 約書亞坐在橄欖樹下，長老圍著他
function underTheOlive(sky, sun) {
  plain(sky, { hill: 1, grass: 320, sun }); new Actor('veg:oak:2', 17.6, -4.4, { scale: 1.3, sway: 0.03 }); plant([[-9, -5.4, 'olive'], [24, -5.6, 'olive'], [31, -5.4, 'olive']]); new Actor('seat', 10.4, -1.1, { scale: 1.1 }); const joshua = joshuaAt(10.4, -0.9, { old: true }); joshua.staff = carry('staff', joshua, 0.42, 0.1, { scale: 0.8, sink: 0 }); joshua.face('down');
  const left = heads(5, 4.2, { spacing: 1.06 }), right = heads(6, 12.4, { spacing: 1.06, from: 5 }); faceEveryone(left, 'side'); faceEveryone(right, 'side', true); return { joshua, left, right, all: [...left, ...right], light: presence(10.4, -3, 0.46, 8) };
}
// ═════════ 一　親眼看見 ═════════
async function youHaveSeen() {
  const { joshua, all, light } = underTheOlive(LATE_DAY, [-0.2, 0.18]); setMood('rest'); enter(-4, 2, -9, 28, 3.4); await title(1); await toMarker(4.4, 2, '坐到長老們旁邊', { color: '#ffc890' }); look(10.4, [6.2, 10.4, 9], { turn: 'side', up: [3.8, 3.3] }); const memories = vision([['covenantark', -3.4, 0.5], ['shofar', 0, 1.3], ['hailstone:3', 3, 1.4]], 10.4, skyHeight(6.6, 5.4));
  await tellAll(1, 5, { 1: { '安靜': () => play('breath'), '年紀老邁': () => { showName(nameTag(joshua, '約書亞'), 2.6); play('low'); } }, 2: { '都召了來': () => { all.forEach(person => person.face('down')); later(1, () => all.forEach((person, index) => person.face('side', index > 4))); play('step'); } }, 3: { '親眼看見了': () => { memories.show(0.5); play('chime'); }, '爭戰的是耶和華': () => { bg(light.to(1.2, 1.4)); play('light'); } }, 4: { '起': () => memories.hide(), '拈鬮': () => play('pop') }, 5: { '趕出去': () => play('rise'), '所應許的': () => play('harp') } }, { hold: 1, last: 1.8 }); await fade(1, 1.5);
}
// ═════════ 二　分外謹慎 ═════════
async function takeCare() {
  const { joshua, all, light } = underTheOlive(DUSK2, [-0.24, 0.06]); setMood('hold'); enter(-2, 2, -9, 28, 3.4); await title(2); await toMarker(4.4, 2, '再坐近一點', { color: '#ffb090' }); look(10.4, [6.2, 10.4, 9], { turn: 'side', up: [3.8, 3.3] }); const scroll = new Actor('scroll', 11.8, -0.4, { y: 1.5, scale: 1, shadow: false, birth: 0.001 }), idols = vision([['idol', -1.8, 0.9], ['idol', 0, 0.8], ['idol', 1.8, 0.9]], 10.4, skyHeight(6, 5), '#a88ca0');
  await tellAll(6, 11, { 6: { '大大壯膽': () => { bg(scroll.birth(0.8)); play('rise'); }, '不可偏離左右': () => play('chime') }, 7: { '他們的神': () => { idols.show(0.3); play('low'); }, '叩拜': () => { idols.hide(); play('crack'); } }, 8: { '專靠': () => { bg(light.to(1.2, 1.2)); play('light'); } }, 9: { '又大又強': () => play('low'), '站立得住': () => play('chime') }, 10: { '追趕千人': () => { tally('一人追趕', 0, 1000, '人', 1.6); play('rise'); } }, 11: { '起': () => age(), '愛耶和華': () => { joshua.face('up'); bg(light.to(1.8, 1.2)); play('harp'); } } }, { hold: 1 });
  await tellAll(12, 13, { 12: { '結親': () => { bg(light.to(0.5, 2)); play('low'); } }, 13: { '不再將他們': () => { bg(tweenEnv({ ...SMOKY }, 3)); play('wind'); wind(40); }, '網羅': () => { all.forEach(person => person.face('glum')); play('low'); } } }, { last: 2 }); await fade(1, 1.6);
}
// ═════════ 三　必走的路 ═════════
async function theWayOfAllTheEarth() {
  const { joshua, all, light } = underTheOlive(CLEAR_NIGHT, null); setMood('night'); bg(moonTo(0.24, 0.3, 0.1, 1)); campfire(12.4, 0.2, 0.8); enter(-2, 2, -9, 28, 3.2); await title(3); await toMarker(4.4, 2, '夜裡，還坐在一起', { color: '#bcd0ff' }); look(10.4, [6.2, 10.4, 9], { turn: 'side', up: [3.8, 3.3] });
  await tellAll(14, 16, { 14: { '必走的路': () => { joshua.face('up'); play('low'); play('wind'); }, '沒有一句落空': () => { bg(light.to(1.6, 1.4)); play('light'); play('star'); bg(tweenEnv({ ...CLEAR_NIGHT, stars: 1.8, hemiI: 1.12 }, 3)); }, '都應驗': () => play('harp') }, 15: { '一切福氣': () => play('chime'), '禍患': () => { bg(light.to(0.6, 2)); play('low'); } }, 16: { '守的約': () => play('low'), '美地': () => { all.forEach(person => person.face('bow')); play('breath'); } } }, { hold: 1.2, last: 3 }); await fade(1, 2.2);
}
export const SCENES = [youHaveSeen, takeCare, theWayOfAllTheEarth];
