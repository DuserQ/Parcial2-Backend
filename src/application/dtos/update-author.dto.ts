import { IsInt, IsOptional, IsString, Min, Max } from 'class-validator';

export class UpdateAuthorDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(3000)
  birthYear?: number | null;
}