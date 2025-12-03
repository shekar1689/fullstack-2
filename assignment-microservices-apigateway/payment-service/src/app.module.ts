import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentModule } from './payment/payment.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConsulService } from './consul/consul.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', // Your PostgreSQL username
      password: 'admin123', // Your PostgreSQL password
      database: 'payment_db',
      autoLoadEntities: true,
      synchronize: true, // For dev mode only (not for production)
    }),
    PaymentModule,
  ],
  controllers: [AppController],
  providers: [AppService, ConsulService],
})
export class AppModule {}
