export class GetKanaQueryDto {
  type?: 'hiragana' | 'katakana' | 'all';
  category?: string;
}

export class GetGrammarQueryDto {
  level?: string;
  search?: string;
}
