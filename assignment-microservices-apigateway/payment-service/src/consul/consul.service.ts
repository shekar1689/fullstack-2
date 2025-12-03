import { Injectable } from '@nestjs/common';
import Consul = require('consul');

@Injectable()
export class ConsulService {
  private readonly consul: Consul;

  constructor() {
    this.consul = new Consul({
      host: 'localhost',
      port: 8500,
      //   promisify: true,
    });
    this.consul.agent.service.register({
      name: 'PaymentService',
      address: 'localhost',
      port: 3002,
      check: {
        name: 'PaymentService',
        http: 'http://localhost:3003/health',
        interval: '10s',
        timeout: '5s',
        deregistercriticalserviceafter: '1m',
      },
    });
  }

  getConsul() {
    console.log('Service registered with Consul');
    return this.consul;
  }
}
