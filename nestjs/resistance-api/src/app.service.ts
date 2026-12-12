import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Rubyyyyy!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      author: 'Ruby Guailla',
      version: '0.0.1',
    };
  }
}