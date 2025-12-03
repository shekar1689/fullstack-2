import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificationModule } from './notification/notification.module';
import { ConsulService } from './consul/consul.service';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/notification-service'),
    NotificationModule,
  ],
  providers: [ConsulService],
})
export class AppModule {}
