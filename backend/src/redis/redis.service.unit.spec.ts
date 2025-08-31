import { RedisService } from './redis.service';
import Redis from 'ioredis';

const mockRedisInstance = {
  on: jest.fn().mockReturnThis(),
  connect: jest.fn().mockResolvedValue(undefined),
  quit: jest.fn().mockResolvedValue('OK'),
  set: jest.fn().mockResolvedValue('OK'),
  setex: jest.fn().mockResolvedValue('OK'),
  get: jest.fn().mockResolvedValue(null),
  del: jest.fn().mockResolvedValue(0),
  exists: jest.fn().mockResolvedValue(0),
  ttl: jest.fn().mockResolvedValue(-2),
  incr: jest.fn().mockResolvedValue(1),
  expire: jest.fn().mockResolvedValue(1),
  status: 'ready',
};

jest.mock('ioredis', () => {
  const mockConstructor = jest.fn().mockImplementation(() => mockRedisInstance);
  return {
    __esModule: true,
    default: mockConstructor,
  };
});

describe('RedisService Unit Tests', () => {
  let service: RedisService;
  let mockRedisClient: any;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    
    // Create service instance (Redis is already mocked)
    service = new RedisService();
    
    // Get reference to the mocked client
    mockRedisClient = mockRedisInstance;
    
    // Set up the service state to bypass connection logic
    (service as any).isReady = true;
    (service as any).readyPromise = Promise.resolve();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Operations', () => {
    it('should set values without TTL', async () => {
      await service.set('test-key', 'test-value');
      
      expect(mockRedisClient.set).toHaveBeenCalledWith('test-key', 'test-value');
    });

    it('should set values with TTL', async () => {
      await service.set('ttl-key', 'ttl-value', 60);
      
      expect(mockRedisClient.setex).toHaveBeenCalledWith('ttl-key', 60, 'ttl-value');
    });

    it('should get values', async () => {
      mockRedisClient.get.mockResolvedValue('retrieved-value');
      
      const result = await service.get('test-key');
      
      expect(result).toBe('retrieved-value');
      expect(mockRedisClient.get).toHaveBeenCalledWith('test-key');
    });

    it('should return null for non-existent keys', async () => {
      mockRedisClient.get.mockResolvedValue(null);
      
      const result = await service.get('non-existent');
      
      expect(result).toBeNull();
    });

    it('should delete keys', async () => {
      mockRedisClient.del.mockResolvedValue(1);
      
      const result = await service.del('delete-key');
      
      expect(result).toBe(1);
      expect(mockRedisClient.del).toHaveBeenCalledWith('delete-key');
    });

    it('should check key existence', async () => {
      mockRedisClient.exists.mockResolvedValue(1);
      
      const result = await service.exists('exists-key');
      
      expect(result).toBe(1);
      expect(mockRedisClient.exists).toHaveBeenCalledWith('exists-key');
    });

    it('should get TTL', async () => {
      mockRedisClient.ttl.mockResolvedValue(120);
      
      const result = await service.ttl('ttl-key');
      
      expect(result).toBe(120);
      expect(mockRedisClient.ttl).toHaveBeenCalledWith('ttl-key');
    });

    it('should increment counters', async () => {
      mockRedisClient.incr.mockResolvedValue(5);
      
      const result = await service.incr('counter');
      
      expect(result).toBe(5);
      expect(mockRedisClient.incr).toHaveBeenCalledWith('counter');
    });

    it('should set expiration', async () => {
      mockRedisClient.expire.mockResolvedValue(1);
      
      const result = await service.expire('key', 300);
      
      expect(result).toBe(1);
      expect(mockRedisClient.expire).toHaveBeenCalledWith('key', 300);
    });
  });

  describe('Client Access', () => {
    it('should return the Redis client', async () => {
      const client = await service.getClient();
      
      expect(client).toBe(mockRedisClient);
    });
  });

  describe('Connection Management', () => {
    it('should cleanup on module destroy', async () => {
      await service.onModuleDestroy();
      
      expect(mockRedisClient.quit).toHaveBeenCalled();
    });
  });

  describe('Connection State Management', () => {
    it('should handle connection not ready', async () => {
      (service as any).isReady = false;
      (service as any).readyPromise = Promise.resolve();
      
      await service.set('test', 'value');
      
      expect(mockRedisClient.set).toHaveBeenCalledWith('test', 'value');
    });

    it('should wait for connection before operations', async () => {
      (service as any).isReady = false;
      let resolveConnection: (value?: any) => void;
      (service as any).readyPromise = new Promise(resolve => {
        resolveConnection = resolve;
      });
      
      // Start operation that should wait
      const setPromise = service.set('test', 'value');
      
      // Verify set hasn't been called yet
      expect(mockRedisClient.set).not.toHaveBeenCalled();
      
      // Resolve connection
      resolveConnection!();
      (service as any).isReady = true;
      
      await setPromise;
      
      expect(mockRedisClient.set).toHaveBeenCalledWith('test', 'value');
    });
  });

  describe('Error Handling', () => {
    it('should propagate Redis errors', async () => {
      const testError = new Error('Redis connection failed');
      mockRedisClient.set.mockRejectedValue(testError);
      
      await expect(service.set('error-key', 'value')).rejects.toThrow('Redis connection failed');
    });

    it('should propagate get errors', async () => {
      const testError = new Error('Redis get failed');
      mockRedisClient.get.mockRejectedValue(testError);
      
      await expect(service.get('error-key')).rejects.toThrow('Redis get failed');
    });

    it('should propagate connection errors', async () => {
      (service as any).isReady = false;
      (service as any).readyPromise = Promise.reject(new Error('Connection failed'));
      
      await expect(service.set('test', 'value')).rejects.toThrow('Connection failed');
    });
  });

  describe('Production Safety', () => {
    it('should not expose dangerous keys() method', () => {
      expect(service).not.toHaveProperty('keys');
      expect(typeof (service as any).keys).toBe('undefined');
    });
  });

  describe('Configuration Tests', () => {
    it('should create with default configuration', () => {
      const defaultService = new RedisService();
      expect(defaultService).toBeDefined();
      expect(Redis).toHaveBeenCalledWith({
        host: 'localhost',
        port: 6379,
        maxRetriesPerRequest: 3,
        enableOfflineQueue: false,
        lazyConnect: true,
      });
    });

    it('should create with custom Redis URL', () => {
      const customService = new RedisService('redis://localhost:6380');
      expect(customService).toBeDefined();
      expect(Redis).toHaveBeenCalledWith('redis://localhost:6380', {
        maxRetriesPerRequest: 3,
        enableOfflineQueue: false,
        lazyConnect: true,
      });
    });
  });

  describe('Event Handling', () => {
    it('should create service without errors', () => {
      const service1 = new RedisService();
      expect(service1).toBeDefined();
      
      const service2 = new RedisService('redis://localhost:6380');
      expect(service2).toBeDefined();
    });
  });

  describe('Operation Combinations', () => {
    it('should handle multiple operations in sequence', async () => {
      mockRedisClient.set.mockResolvedValue('OK');
      mockRedisClient.get.mockResolvedValue('stored-value');
      mockRedisClient.exists.mockResolvedValue(1);
      mockRedisClient.del.mockResolvedValue(1);
      
      await service.set('key1', 'value1');
      const value = await service.get('key1');
      const exists = await service.exists('key1');
      const deleted = await service.del('key1');
      
      expect(value).toBe('stored-value');
      expect(exists).toBe(1);
      expect(deleted).toBe(1);
    });

    it('should handle TTL operations correctly', async () => {
      mockRedisClient.setex.mockResolvedValue('OK');
      mockRedisClient.ttl.mockResolvedValue(60);
      mockRedisClient.expire.mockResolvedValue(1);
      
      await service.set('ttl-key', 'value', 120);
      const initialTtl = await service.ttl('ttl-key');
      await service.expire('ttl-key', 60);
      
      expect(mockRedisClient.setex).toHaveBeenCalledWith('ttl-key', 120, 'value');
      expect(initialTtl).toBe(60);
      expect(mockRedisClient.expire).toHaveBeenCalledWith('ttl-key', 60);
    });
  });
});