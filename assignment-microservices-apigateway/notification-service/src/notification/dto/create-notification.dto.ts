import { IsDate, IsEnum, IsString } from 'class-validator';

export enum NotificationType {
  BOOKING_CONFIRMATION = 'booking_confirmation',
  PAYMENT_SUCCESS = 'payment_success',
}

export enum NotificationStatus {
  PENDING = 'pending',
  SENT = 'sent',
}

export class CreateNotificationDto {
  @IsString()
  userId: string;

  @IsEnum(NotificationType)
  type: NotificationType;

  @IsString()
  message: string;

  @IsEnum(NotificationStatus)
  status: NotificationStatus;

  @IsDate()
  createdAt: Date;
}
