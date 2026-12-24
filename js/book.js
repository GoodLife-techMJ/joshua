// 這一卷書的基本資料：書名、存檔名稱、封面經文、上一卷和下一卷的入口
export const BOOK = {
  name: '約書亞記',
  chapterCount: 24,
  saveKey: 'joshua-journey',
  cover: { text: '你當剛強壯膽！不要懼怕，也不要驚惶', ref: '約書亞記 1:9' }, // 信望愛站 FHL和合本
  closing: '約書亞記二十四章，到這裡走完了',
  previousBook: { label: '走進申命記', url: 'https://goodlife-techmj.github.io/deuteronomy/' },
  nextBook: { label: '走進士師記', url: 'https://goodlife-techmj.github.io/judges/' },
};
