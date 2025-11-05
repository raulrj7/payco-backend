import { IsString, IsNotEmpty } from 'class-validator';

export class BalanceDto {
  @IsString() @IsNotEmpty() document: string;
  @IsString() @IsNotEmpty() phone: string;
}
