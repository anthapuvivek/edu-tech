export interface DemoBooking {
  id: number;
  name: string;
  designation: string | null;
  mobile: string | null;
  location: string | null;
  school_name: string | null;
  student_count: number | null;
  email: string;
  landline: string | null;
  meet_link: string | null;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface CreateDemoBookingRequest {
  name: string;
  designation?: string;
  mobile?: string;
  location?: string;
  school_name?: string;
  student_count?: number | string;
  email: string;
  landline?: string;
  meet_link?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
}

export interface UpdateDemoBookingStatusRequest {
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface DemoBookingFormData {
  name: string;
  designation: string;
  mobile: string;
  location: string;
  school_name: string;
  student_count: number | string;
  email: string;
  landline: string;
  meet_link: string;
  status?: string;
}
