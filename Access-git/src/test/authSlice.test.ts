/**
 * Unit tests for Redux auth slice
 */

import authReducer, {
  login,
  logoutAction,
  clearError,
  AuthState,
} from '../store/slices/authSlice';

describe('Auth Slice', () => {
  const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  };

  it('should handle initial state', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle logout', () => {
    const stateWithUser: AuthState = {
      user: { id: '1', username: 'testuser', email: 'test@example.com' },
      token: 'test-token',
      isAuthenticated: true,
      isLoading: false,
      error: null,
    };

    const result = authReducer(stateWithUser, logoutAction());
    expect(result.user).toBeNull();
    expect(result.token).toBeNull();
    expect(result.isAuthenticated).toBe(false);
  });

  it('should handle clearError', () => {
    const stateWithError: AuthState = {
      ...initialState,
      error: 'Test error',
    };

    const result = authReducer(stateWithError, clearError());
    expect(result.error).toBeNull();
  });

  it('should handle login pending', () => {
    const result = authReducer(initialState, login.pending('', { username: '', email: '', password: '' }));
    expect(result.isLoading).toBe(true);
    expect(result.error).toBeNull();
  });

  it('should handle login fulfilled', () => {
    const payload = {
      success: true,
      token: 'auth-token',
      user: {
        id: '1',
        username: 'testuser',
        email: 'test@example.com',
      },
    };

    const result = authReducer(
      initialState,
      login.fulfilled(payload, '', { username: '', email: '', password: '' })
    );
    expect(result.isLoading).toBe(false);
    expect(result.isAuthenticated).toBe(true);
    expect(result.token).toBe('auth-token');
    expect(result.user).toEqual(payload.user);
  });

  it('should handle login rejected', () => {
    const result = authReducer(
      { ...initialState, isLoading: true },
      login.rejected(new Error('Login failed'), '', { username: '', email: '', password: '' }, 'Login failed')
    );
    expect(result.isLoading).toBe(false);
    expect(result.isAuthenticated).toBe(false);
    expect(result.error).toBe('Login failed');
  });
});
