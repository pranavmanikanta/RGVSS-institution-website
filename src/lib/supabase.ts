import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Campus {
  id: string;
  name: 'amarwasi' | 'todaraisingh' | 'kookar';
  display_name: string;
  address: string;
  phone?: string;
  email?: string;
  established_year?: number;
  description?: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  level: 'ug' | 'pg' | 'diploma' | 'certificate' | 'secondary' | 'higher_secondary';
  campus_id: string;
  duration_years: number;
  fee_per_year: number;
  description?: string;
  eligibility?: string;
  seats_available: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  campus?: Campus;
}

export interface Student {
  id: string;
  user_id: string;
  student_id: string;
  first_name: string;
  last_name: string;
  father_name: string;
  mother_name: string;
  date_of_birth: string;
  gender: 'male' | 'female' | 'other';
  category: 'general' | 'obc' | 'sc' | 'st' | 'ews';
  phone: string;
  email: string;
  address: string;
  campus_id: string;
  course_id: string;
  admission_year: number;
  current_semester: number;
  is_active: boolean;
  profile_image_url?: string;
  created_at: string;
  updated_at: string;
  campus?: Campus;
  course?: Course;
}

export interface Staff {
  id: string;
  user_id: string;
  staff_id: string;
  first_name: string;
  last_name: string;
  designation: string;
  department?: string;
  campus_id: string;
  phone: string;
  email: string;
  qualification?: string;
  experience_years: number;
  joining_date: string;
  is_active: boolean;
  profile_image_url?: string;
  bio?: string;
  created_at: string;
  updated_at: string;
  campus?: Campus;
}

export interface Admission {
  id: string;
  application_number: string;
  first_name: string;
  last_name: string;
  father_name: string;
  mother_name: string;
  date_of_birth: string;
  gender: 'male' | 'female' | 'other';
  category: 'general' | 'obc' | 'sc' | 'st' | 'ews';
  phone: string;
  email: string;
  address: string;
  campus_id: string;
  course_id: string;
  previous_school?: string;
  previous_percentage?: number;
  status: 'pending' | 'approved' | 'rejected' | 'waitlist';
  application_date: string;
  documents_submitted: boolean;
  remarks?: string;
  created_at: string;
  updated_at: string;
  campus?: Campus;
  course?: Course;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  is_read: boolean;
  replied: boolean;
  created_at: string;
}

export interface Document {
  id: string;
  title: string;
  description?: string;
  document_type: string;
  file_url: string;
  thumbnail_url?: string;
  uploaded_by?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  campus_id?: string;
  target_audience: string[];
  is_active: boolean;
  priority: number;
  expires_at?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
  campus?: Campus;
}

export interface Fee {
  id: string;
  student_id: string;
  academic_session_id: string;
  fee_type: string;
  amount: number;
  due_date: string;
  paid_amount: number;
  payment_date?: string;
  is_paid: boolean;
  created_at: string;
  updated_at: string;
}

export interface Attendance {
  id: string;
  student_id: string;
  course_id: string;
  date: string;
  is_present: boolean;
  marked_by: string;
  created_at: string;
}

export interface Grade {
  id: string;
  student_id: string;
  course_id: string;
  academic_session_id: string;
  subject: string;
  marks_obtained?: number;
  total_marks?: number;
  grade?: string;
  semester?: number;
  exam_type?: string;
  created_at: string;
  updated_at: string;
}