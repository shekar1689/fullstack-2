import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MovieModule } from './movie/movie.module';
import { ConsulService } from './consul/consul.service';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/movie-service'),
    MovieModule,
  ],
  providers: [ConsulService],
})
export class AppModule {}
