import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly client: Redis;
  private isReady = false;
  private readyPromise: Promise<void>;

  constructor(redisUrl?: string) {
    if (redisUrl) {
      this.client = new Redis(redisUrl, {
        maxRetriesPerRequest: 3,
        enableOfflineQueue: false,
        lazyConnect: true,
      });
    } else {
      // Fallback to local Redis for development
      this.client = new Redis({
        host: 'localhost',
        port: 6379,
        maxRetriesPerRequest: 3,
        enableOfflineQueue: false,
        lazyConnect: true,
      });
    }

    this.readyPromise = this.initializeConnection();
  }

  private async initializeConnection(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.client.on('connect', () => {
        this.logger.log('Connected to Redis');
      });

      this.client.on('error', (error) => {
        this.logger.error('Redis connection error:', error);
        if (!this.isReady) {
          reject(error);
        }
      });

      this.client.on('ready', () => {
        this.logger.log('Redis client ready');
        this.isReady = true;
        resolve();
      });

      this.client.on('close', () => {
        this.logger.warn('Redis connection closed');
        this.isReady = false;
      });

      // Start the connection
      this.client.connect().catch(reject);
    });
  }

  private async ensureConnected(): Promise<void> {
    if (!this.isReady) {
      await this.readyPromise;
    }
  }

  async onModuleDestroy() {
    await this.client.quit();
  }

  async getClient(): Promise<Redis> {
    await this.ensureConnected();
    return this.client;
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    await this.ensureConnected();
    if (ttlSeconds) {
      await this.client.setex(key, ttlSeconds, value);
    } else {
      await this.client.set(key, value);
    }
  }

  async get(key: string): Promise<string | null> {
    await this.ensureConnected();
    return await this.client.get(key);
  }

  async del(key: string): Promise<number> {
    await this.ensureConnected();
    return await this.client.del(key);
  }

  async exists(key: string): Promise<number> {
    await this.ensureConnected();
    return await this.client.exists(key);
  }

  async ttl(key: string): Promise<number> {
    await this.ensureConnected();
    return await this.client.ttl(key);
  }

  // Removed keys() method - use SCAN for production or avoid pattern matching altogether
  // keys() blocks Redis and should not be used in production

  async incr(key: string): Promise<number> {
    await this.ensureConnected();
    return await this.client.incr(key);
  }

  async expire(key: string, seconds: number): Promise<number> {
    await this.ensureConnected();
    return await this.client.expire(key, seconds);
  }
}