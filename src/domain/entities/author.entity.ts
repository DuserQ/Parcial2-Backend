export class AuthorEntity {
  constructor(
    public readonly id: string,
    public name: string,
    public birthYear?: number | null,
  ) {}
}