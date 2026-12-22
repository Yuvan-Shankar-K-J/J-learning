export class GetKanjiQueryDto {
  level?: string;
  search?: string;
  grade?: number;
  chapter?: string;
  position?: string;
  limit?: number;
  offset?: number;
  radical?: string;
}

export class KanjiDetailDto {
  literal!: string;
}
