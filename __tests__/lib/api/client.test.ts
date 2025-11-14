/**
 * Tests for API Client
 */

import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api/client';
import { ApiError } from '@/lib/types/api.types';

// Mock fetch globally
global.fetch = jest.fn();

describe('API Client', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (global.fetch as jest.Mock).mockClear();
  });

  describe('apiGet', () => {
    it('should make successful GET request', async () => {
      const mockData = { id: 1, name: 'Test' };
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await apiGet('/test');
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/test'),
        expect.objectContaining({
          method: 'GET',
        })
      );
      expect(result).toEqual(mockData);
    });

    it('should throw ApiError on failed request', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        json: async () => ({ detail: 'Resource not found' }),
      });

      await expect(apiGet('/test')).rejects.toThrow(ApiError);
    });

    it('should handle network errors', async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(apiGet('/test')).rejects.toThrow(ApiError);
    });

    it('should handle timeout', async () => {
      // Mock fetch that listens to AbortSignal and rejects with an AbortError
      (global.fetch as jest.Mock).mockImplementationOnce((url: string, options?: RequestInit) => {
        return new Promise((resolve, reject) => {
          const signal = options?.signal as AbortSignal | undefined;

          if (signal) {
            if (signal.aborted) {
              const e = new Error('Aborted');
              e.name = 'AbortError';
              return reject(e);
            }

            const onAbort = () => {
              const e = new Error('Aborted');
              e.name = 'AbortError';
              reject(e);
            };

            signal.addEventListener('abort', onAbort, { once: true });

            // resolve eventually if not aborted (short delay to keep test fast)
            setTimeout(() => {
              signal.removeEventListener('abort', onAbort);
              resolve({ ok: true, json: async () => ({}) });
            }, 500);
          } else {
            // No signal provided; just resolve quickly
            setTimeout(() => resolve({ ok: true, json: async () => ({}) }), 500);
          }
        });
      });

      await expect(apiGet('/test', { timeout: 100 })).rejects.toThrow(ApiError);
    });
  });

  describe('apiPost', () => {
    it('should make successful POST request with data', async () => {
      const mockData = { id: 1, name: 'Created' };
      const postData = { name: 'New Item' };
      
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await apiPost('/test', postData);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/test'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(postData),
        })
      );
      expect(result).toEqual(mockData);
    });

    it('should handle POST without data', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

      await apiPost('/test');
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: 'POST',
          body: undefined,
        })
      );
    });
  });

  describe('apiPut', () => {
    it('should make successful PUT request', async () => {
      const mockData = { id: 1, name: 'Updated' };
      const putData = { name: 'Updated Item' };
      
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await apiPut('/test/1', putData);
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/test/1'),
        expect.objectContaining({
          method: 'PUT',
          body: JSON.stringify(putData),
        })
      );
      expect(result).toEqual(mockData);
    });
  });

  describe('apiDelete', () => {
    it('should make successful DELETE request', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

      await apiDelete('/test/1');
      
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/test/1'),
        expect.objectContaining({
          method: 'DELETE',
        })
      );
    });
  });
});

describe('ApiError', () => {
  it('should create ApiError with message and status', () => {
    const error = new ApiError('Test error', 500);
    
    expect(error.message).toBe('Test error');
    expect(error.status).toBe(500);
    expect(error.name).toBe('ApiError');
  });

  it('should identify network errors', () => {
    const error = new ApiError('Network failed', 0);
    expect(error.isNetworkError).toBe(true);
    expect(error.isServerError).toBe(false);
    expect(error.isClientError).toBe(false);
  });

  it('should identify server errors', () => {
    const error = new ApiError('Server error', 500);
    expect(error.isNetworkError).toBe(false);
    expect(error.isServerError).toBe(true);
    expect(error.isClientError).toBe(false);
  });

  it('should identify client errors', () => {
    const error = new ApiError('Bad request', 400);
    expect(error.isNetworkError).toBe(false);
    expect(error.isServerError).toBe(false);
    expect(error.isClientError).toBe(true);
  });

  it('should provide user-friendly messages', () => {
    expect(new ApiError('', 0).getUserFriendlyMessage()).toContain('Network error');
    expect(new ApiError('', 500).getUserFriendlyMessage()).toContain('Server error');
    expect(new ApiError('', 404).getUserFriendlyMessage()).toContain('not found');
    expect(new ApiError('Custom error', 400).getUserFriendlyMessage()).toBe('Custom error');
  });

  it('should handle ProblemDetails', () => {
    const details = {
      title: 'Validation Error',
      detail: 'Invalid input',
      status: 400,
    };
    
    const error = new ApiError('Error', 400, details);
    expect(error.details).toEqual(details);
  });
});
