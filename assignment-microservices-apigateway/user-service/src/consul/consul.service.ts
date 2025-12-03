import { Injectable } from '@nestjs/common';
import Consul from 'consul';
@Injectable()
export class ConsulService {
  private readonly consul: Consul;

  constructor() {
    this.consul = new Consul({
      host: '127.0.0.1',
      port: 8500,
      //   promisify: true,
    });
    this.consul.agent.service.register({
      name: 'UserService',
      address: 'localhost',
      port: 3002,
      check: {
        name: 'UserService',
        http: 'http://localhost:3000/health',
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
