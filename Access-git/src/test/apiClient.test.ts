/**
 * Unit tests for API client configuration
 */

import axiosInstance from '../api/apiClient';

describe('API Client', () => {
  it('should be defined', () => {
    expect(axiosInstance).toBeDefined();
  });

  it('should have correct base URL', () => {
    expect(axiosInstance.defaults.baseURL).toBe('https://api.example.com');
  });

  it('should have correct timeout', () => {
    expect(axiosInstance.defaults.timeout).toBe(10000);
  });

  it('should have Content-Type header', () => {
    expect(axiosInstance.defaults.headers['Content-Type']).toBe(
      'application/json'
    );
  });

  it('should have request interceptor', () => {
    expect(axiosInstance.interceptors.request.handlers?.length).toBeGreaterThan(0);
  });

  it('should have response interceptor', () => {
    expect(axiosInstance.interceptors.response.handlers?.length).toBeGreaterThan(0);
  });
});
