import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ConsulService } from './consul/consul.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly consulService: ConsulService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  async healthCheck() {
    try {
      const result = await this.consulService
        .getConsul()
        .catalog.service.nodes('BookingService');
      return {
        status: 'UP',
        timestamp: new Date().toISOString(),
        serviceNodes: result,
      };
    } catch (err) {
      console.error('Error:', err);
      return {
        status: 'DOWN',
        timestamp: new Date().toISOString(),
        error: 'Service unavailable',
      };
    }
  }
}
