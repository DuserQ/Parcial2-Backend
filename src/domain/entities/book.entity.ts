export class BookEntity {
  constructor(
    public readonly id: string,
    public title: string,
    public year: number,
    public readonly authorId: string,
  ) {}
}