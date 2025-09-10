import { DemoBooking, CreateDemoBookingRequest, UpdateDemoBookingStatusRequest, ApiResponse } from '@/types/demo-booking';

const API_BASE_URL = 'http://localhost:5000/api';

export class DemoBookingAPI {
  private static async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const response = await fetch(url, { ...defaultOptions, ...options });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  }

  /**
   * Create a new demo booking
   */
  static async createDemoBooking(data: CreateDemoBookingRequest): Promise<ApiResponse<{ bookingId: number }>> {
    return this.request<{ bookingId: number }>('/demo-bookings', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * Get all demo bookings (admin only)
   */
  static async getAllDemoBookings(): Promise<ApiResponse<DemoBooking[]>> {
    return this.request<DemoBooking[]>('/demo-bookings');
  }

  /**
   * Get a specific demo booking by ID
   */
  static async getDemoBookingById(id: number): Promise<ApiResponse<DemoBooking>> {
    return this.request<DemoBooking>(`/demo-bookings/${id}`);
  }

  /**
   * Update demo booking status
   */
  static async updateDemoBookingStatus(
    id: number, 
    data: UpdateDemoBookingStatusRequest
  ): Promise<ApiResponse> {
    return this.request(`/demo-booking/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  /**
   * Delete a demo booking
   */
  static async deleteDemoBooking(id: number): Promise<ApiResponse> {
    return this.request(`/demo-bookings/${id}`, {
      method: 'DELETE',
    });
  }

  /**
   * Health check
   */
  static async healthCheck(): Promise<ApiResponse> {
    return this.request('/health');
  }
}

export default DemoBookingAPI;
