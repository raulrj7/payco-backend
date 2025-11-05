import { IsNumber, IsString, IsNotEmpty } from 'class-validator';

export class ConfirmDto {
  sessionId: string;
  token: string;
}