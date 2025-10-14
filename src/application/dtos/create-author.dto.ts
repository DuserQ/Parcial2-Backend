import { IsInt, IsOptional, IsString, Min, Max, IsNotEmpty } from 'class-validator';

export class CreateAuthorDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(3000)
  birthYear?: number;
}