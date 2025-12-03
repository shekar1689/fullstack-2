import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
// import Consul = require('consul');

async function bootstrap() {
  // First create and start the NestJS application
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3002);

  app.enableCors();

  // // Then register with Consul after the service is up
  // const consul = new Consul({
  //   host: 'localhost',
  //   port: 8500,
  // });

  // await consul.agent.service.register({
  //   name: 'BookingService',
  //   address: 'localhost',
  //   port: 3002,
  //   check: {
  //     name: 'BookingService',
  //     http: 'http://localhost:3002/health',
  //     interval: '10s',
  //     timeout: '5s',
  //     deregistercriticalserviceafter: '1m',
  //   },
  // });

  // console.log('Service registered with Consul');
}

bootstrap().catch((error) => {
  console.error('Error during bootstrap:', error);
  process.exit(1);
});
