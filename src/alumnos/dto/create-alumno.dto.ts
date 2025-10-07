import { Transform } from "class-transformer";
import { IsInt, IsNotEmpty, IsString, Min, MinLength } from "class-validator";

export class CreateAlumnoDto {
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value) 
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  name: string;
  
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value) 
  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  lastname: string;

  @IsInt()
  @IsNotEmpty()
  @Min(18)
  age: number;
}
