export type KanaCategory =
  'gojuon' | 'dakuten' | 'handakuten' | 'yoon' | 'sokuon';

export interface KanaCharacter {
  id: string;
  kana: string;
  romaji: string;
  type: 'hiragana' | 'katakana';
  category: KanaCategory;
  row: string; // 'a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa'
  column: string; // 'a', 'i', 'u', 'e', 'o'
  strokeCount: number;
  mnemonic: string;
  audioText: string;
  exampleWord: {
    word: string;
    reading: string;
    romaji: string;
    english: string;
  };
}
