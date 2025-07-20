import { OptionalJwtAuthGuard } from './optional-jwt-auth.guard';

describe('OptionalJwtAuthGuard', () => {
  let guard: OptionalJwtAuthGuard;

  beforeEach(() => {
    guard = new OptionalJwtAuthGuard();
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });

  it('should return user when valid user is provided', () => {
    const mockUser = { userId: 1, email: 'test@example.com' };
    const result = guard.handleRequest(null, mockUser);
    expect(result).toEqual(mockUser);
  });

  it('should return null when no user is provided', () => {
    const result = guard.handleRequest(null, null);
    expect(result).toBeNull();
  });

  it('should return null when user is undefined', () => {
    const result = guard.handleRequest(null, undefined);
    expect(result).toBeNull();
  });

  it('should return null when there is an error but still not throw', () => {
    const mockError = new Error('JWT malformed');
    const result = guard.handleRequest(mockError, null);
    expect(result).toBeNull();
  });
});