import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class RegisterClientDto {
  @IsString() @IsNotEmpty() document: string;
  @IsString() @IsNotEmpty() names: string;
  @IsEmail() @IsNotEmpty() email: string;
  @IsString() @IsNotEmpty() phone: string;
}
