/**
 * Unit tests for validation utilities
 */

import {
  validateEmail,
  validatePassword,
  validateUsername,
  emailRegex,
  passwordRegex,
} from '../utils/validation';

describe('Email Validation', () => {
  it('should return null for valid email', () => {
    const result = validateEmail('test@example.com');
    expect(result).toBeNull();
  });

  it('should return error for empty email', () => {
    const result = validateEmail('');
    expect(result).toBe('Email is required');
  });

  it('should return error for invalid email format', () => {
    const result = validateEmail('invalid-email');
    expect(result).toBe('Please enter a valid email address');
  });

  it('should return error for email without domain', () => {
    const result = validateEmail('test@');
    expect(result).toBe('Please enter a valid email address');
  });

  it('should validate email regex pattern', () => {
    expect(emailRegex.test('valid@email.com')).toBe(true);
    expect(emailRegex.test('invalid@.com')).toBe(false);
    expect(emailRegex.test('invalid.com')).toBe(false);
  });
});

describe('Password Validation', () => {
  it('should return null for valid password', () => {
    const result = validatePassword('SecurePass123!');
    expect(result).toBeNull();
  });

  it('should return error for empty password', () => {
    const result = validatePassword('');
    expect(result).toBe('Password is required');
  });

  it('should return error for short password', () => {
    const result = validatePassword('Pass1!');
    expect(result).toBe('Password must be at least 8 characters');
  });

  it('should return error for password without lowercase', () => {
    const result = validatePassword('PASSWORD123!');
    expect(result).toBe('Password must contain lowercase letters');
  });

  it('should return error for password without uppercase', () => {
    const result = validatePassword('password123!');
    expect(result).toBe('Password must contain uppercase letters');
  });

  it('should return error for password without numbers', () => {
    const result = validatePassword('SecurePass!');
    expect(result).toBe('Password must contain numbers');
  });

  it('should return error for password without special characters', () => {
    const result = validatePassword('SecurePass123');
    expect(result).toBe('Password must contain special characters (@$!%*?&)');
  });

  it('should validate password regex pattern', () => {
    expect(passwordRegex.test('ValidPass123!')).toBe(true);
    expect(passwordRegex.test('invalidpass123!')).toBe(false);
    expect(passwordRegex.test('InvalidPass')).toBe(false);
  });
});

describe('Username Validation', () => {
  it('should return null for valid username', () => {
    const result = validateUsername('validUser123');
    expect(result).toBeNull();
  });

  it('should return error for empty username', () => {
    const result = validateUsername('');
    expect(result).toBe('Username is required');
  });

  it('should return error for short username', () => {
    const result = validateUsername('ab');
    expect(result).toBe('Username must be at least 3 characters');
  });

  it('should return error for invalid characters', () => {
    const result = validateUsername('invalid@user');
    expect(result).toBe(
      'Username can only contain letters, numbers, hyphens, and underscores'
    );
  });

  it('should accept hyphens and underscores', () => {
    expect(validateUsername('valid-user_123')).toBeNull();
  });
});

describe('Email Validation', () => {
  it('should return null for valid email', () => {
    const result = validateEmail('test@example.com');
    expect(result).toBeNull();
  });

  it('should return error for empty email', () => {
    const result = validateEmail('');
    expect(result).toBe('Email is required');
  });

  it('should return error for invalid email format', () => {
    const result = validateEmail('invalid-email');
    expect(result).toBe('Please enter a valid email address');
  });

  it('should return error for email without domain', () => {
    const result = validateEmail('test@');
    expect(result).toBe('Please enter a valid email address');
  });

  it('should validate email regex pattern', () => {
    expect(emailRegex.test('valid@email.com')).toBe(true);
    expect(emailRegex.test('invalid@.com')).toBe(false);
    expect(emailRegex.test('invalid.com')).toBe(false);
  });
});

describe('Password Validation', () => {
  it('should return null for valid password', () => {
    const result = validatePassword('SecurePass123!');
    expect(result).toBeNull();
  });

  it('should return error for empty password', () => {
    const result = validatePassword('');
    expect(result).toBe('Password is required');
  });

  it('should return error for short password', () => {
    const result = validatePassword('Pass1!');
    expect(result).toBe('Password must be at least 8 characters');
  });

  it('should return error for password without lowercase', () => {
    const result = validatePassword('PASSWORD123!');
    expect(result).toBe('Password must contain lowercase letters');
  });

  it('should return error for password without uppercase', () => {
    const result = validatePassword('password123!');
    expect(result).toBe('Password must contain uppercase letters');
  });

  it('should return error for password without numbers', () => {
    const result = validatePassword('SecurePass!');
    expect(result).toBe('Password must contain numbers');
  });

  it('should return error for password without special characters', () => {
    const result = validatePassword('SecurePass123');
    expect(result).toBe('Password must contain special characters (@$!%*?&)');
  });

  it('should validate password regex pattern', () => {
    expect(passwordRegex.test('ValidPass123!')).toBe(true);
    expect(passwordRegex.test('invalidpass123!')).toBe(false);
    expect(passwordRegex.test('InvalidPass')).toBe(false);
  });
});

describe('Username Validation', () => {
  it('should return null for valid username', () => {
    const result = validateUsername('validUser123');
    expect(result).toBeNull();
  });

  it('should return error for empty username', () => {
    const result = validateUsername('');
    expect(result).toBe('Username is required');
  });

  it('should return error for short username', () => {
    const result = validateUsername('ab');
    expect(result).toBe('Username must be at least 3 characters');
  });

  it('should return error for invalid characters', () => {
    const result = validateUsername('invalid@user');
    expect(result).toBe(
      'Username can only contain letters, numbers, hyphens, and underscores'
    );
  });

  it('should accept hyphens and underscores', () => {
    expect(validateUsername('valid-user_123')).toBeNull();
  });
});

function expect<T>(actual: T) {
  return {
    toBe(expected: T) {
      if (actual !== expected) {
        throw new Error(`Expected ${JSON.stringify(expected)}, but got ${JSON.stringify(actual)}`);
      }
    },
    toBeNull() {
      if (actual !== null) {
        throw new Error(`Expected null, but got ${JSON.stringify(actual)}`);
      }
    }
  };
}
