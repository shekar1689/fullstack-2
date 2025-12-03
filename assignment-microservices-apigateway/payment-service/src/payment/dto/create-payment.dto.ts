import { IsNotEmpty, IsUUID, IsEnum, IsNumber } from 'class-validator';

export class CreatePaymentDto {
  @IsUUID()
  @IsNotEmpty()
  bookingId: string;

  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @IsEnum(['initiated', 'completed', 'failed'])
  @IsNotEmpty()
  status: 'initiated' | 'completed' | 'failed';

  @IsEnum(['credit_card', 'upi', 'net_banking'])
  @IsNotEmpty()
  paymentMethod: 'credit_card' | 'upi' | 'net_banking';
}
