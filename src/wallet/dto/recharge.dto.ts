import { IsString, IsNumber, IsNotEmpty, Min } from 'class-validator';

export class RechargeDto {
  @IsString() @IsNotEmpty() document: string;
  @IsString() @IsNotEmpty() phone: string;
  @IsNumber() @Min(0.01) amount: number;
}
