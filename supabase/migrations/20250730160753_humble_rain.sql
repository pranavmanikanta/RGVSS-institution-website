/*
  # Complete Database Schema for Rajiv Gandhi Vidyapeeth Shiksha Sansthan

  1. New Tables
    - `students` - Student information and enrollment data
    - `staff` - Staff/faculty information and credentials
    - `courses` - Available courses across all campuses
    - `campuses` - Campus information and details
    - `admissions` - Admission applications and status
    - `contact_messages` - Contact form submissions
    - `documents` - Affiliation certificates and important documents
    - `announcements` - News and announcements
    - `academic_sessions` - Academic year and session management
    - `fees` - Fee structure and payment tracking
    - `attendance` - Student attendance records
    - `grades` - Student grades and academic performance

  2. Security
    - Enable RLS on all tables
    - Add appropriate policies for different user roles
    - Secure authentication for students and staff

  3. Indexes and Constraints
    - Add necessary indexes for performance
    - Foreign key relationships
    - Data validation constraints
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types
CREATE TYPE user_role AS ENUM ('student', 'staff', 'admin');
CREATE TYPE campus_name AS ENUM ('amarwasi', 'todaraisingh', 'kookar');
CREATE TYPE admission_status AS ENUM ('pending', 'approved', 'rejected', 'waitlist');
CREATE TYPE course_level AS ENUM ('ug', 'pg', 'diploma', 'certificate', 'secondary', 'higher_secondary');
CREATE TYPE gender AS ENUM ('male', 'female', 'other');
CREATE TYPE category AS ENUM ('general', 'obc', 'sc', 'st', 'ews');

-- Campuses table
CREATE TABLE IF NOT EXISTS campuses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name campus_name UNIQUE NOT NULL,
  display_name text NOT NULL,
  address text NOT NULL,
  phone text,
  email text,
  established_year integer,
  description text,
  image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text UNIQUE NOT NULL,
  level course_level NOT NULL,
  campus_id uuid REFERENCES campuses(id) ON DELETE CASCADE,
  duration_years integer NOT NULL DEFAULT 1,
  fee_per_year decimal(10,2) NOT NULL DEFAULT 0,
  description text,
  eligibility text,
  seats_available integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  student_id text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  father_name text NOT NULL,
  mother_name text NOT NULL,
  date_of_birth date NOT NULL,
  gender gender NOT NULL,
  category category NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  campus_id uuid REFERENCES campuses(id),
  course_id uuid REFERENCES courses(id),
  admission_year integer NOT NULL,
  current_semester integer DEFAULT 1,
  is_active boolean DEFAULT true,
  profile_image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Staff table
CREATE TABLE IF NOT EXISTS staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  staff_id text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  designation text NOT NULL,
  department text,
  campus_id uuid REFERENCES campuses(id),
  phone text NOT NULL,
  email text NOT NULL,
  qualification text,
  experience_years integer DEFAULT 0,
  joining_date date NOT NULL,
  is_active boolean DEFAULT true,
  profile_image_url text,
  bio text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Admissions table
CREATE TABLE IF NOT EXISTS admissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_number text UNIQUE NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  father_name text NOT NULL,
  mother_name text NOT NULL,
  date_of_birth date NOT NULL,
  gender gender NOT NULL,
  category category NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  campus_id uuid REFERENCES campuses(id),
  course_id uuid REFERENCES courses(id),
  previous_school text,
  previous_percentage decimal(5,2),
  status admission_status DEFAULT 'pending',
  application_date timestamptz DEFAULT now(),
  documents_submitted boolean DEFAULT false,
  remarks text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  replied boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Documents table (for affiliation certificates, etc.)
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  document_type text NOT NULL,
  file_url text NOT NULL,
  thumbnail_url text,
  uploaded_by uuid REFERENCES auth.users(id),
  is_public boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  campus_id uuid REFERENCES campuses(id),
  target_audience text[] DEFAULT '{}', -- ['students', 'staff', 'public']
  is_active boolean DEFAULT true,
  priority integer DEFAULT 1, -- 1=low, 2=medium, 3=high
  expires_at timestamptz,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Academic sessions table
CREATE TABLE IF NOT EXISTS academic_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_name text NOT NULL, -- e.g., "2024-25"
  start_date date NOT NULL,
  end_date date NOT NULL,
  is_current boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Fees table
CREATE TABLE IF NOT EXISTS fees (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  academic_session_id uuid REFERENCES academic_sessions(id),
  fee_type text NOT NULL, -- 'tuition', 'exam', 'library', etc.
  amount decimal(10,2) NOT NULL,
  due_date date NOT NULL,
  paid_amount decimal(10,2) DEFAULT 0,
  payment_date timestamptz,
  is_paid boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  course_id uuid REFERENCES courses(id),
  date date NOT NULL,
  is_present boolean NOT NULL,
  marked_by uuid REFERENCES staff(id),
  created_at timestamptz DEFAULT now(),
  UNIQUE(student_id, course_id, date)
);

-- Grades table
CREATE TABLE IF NOT EXISTS grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  course_id uuid REFERENCES courses(id),
  academic_session_id uuid REFERENCES academic_sessions(id),
  subject text NOT NULL,
  marks_obtained decimal(5,2),
  total_marks decimal(5,2),
  grade text,
  semester integer,
  exam_type text, -- 'internal', 'final', 'practical'
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Insert initial data
INSERT INTO campuses (name, display_name, address, phone, email, established_year, description) VALUES
('amarwasi', 'Amarwasi Campus', 'Amarwasi, Rajasthan', '+91 79146 12667', 'amarwasi@rgvss.edu.in', 2005, 'Main campus with P.G. Mahavidyalaya, T.T. College, and Higher Secondary School'),
('todaraisingh', 'Todaraisingh Campus', 'Todaraisingh, Rajasthan', '+91 79146 12667', 'todaraisingh@rgvss.edu.in', 2015, 'Dedicated girls college and senior secondary school'),
('kookar', 'Kookar Campus', 'Kookar, Rajasthan', '+91 79146 12667', 'kookar@rgvss.edu.in', 2020, 'P.G. College and T.T. College with modern facilities');

-- Insert sample courses
INSERT INTO courses (name, code, level, campus_id, duration_years, fee_per_year, description) VALUES
('Bachelor of Arts', 'BA', 'ug', (SELECT id FROM campuses WHERE name = 'amarwasi'), 3, 25000, 'Undergraduate program in Arts'),
('Bachelor of Science', 'BSC', 'ug', (SELECT id FROM campuses WHERE name = 'amarwasi'), 3, 28000, 'Undergraduate program in Science'),
('Bachelor of Commerce', 'BCOM', 'ug', (SELECT id FROM campuses WHERE name = 'amarwasi'), 3, 26000, 'Undergraduate program in Commerce'),
('Master of Arts', 'MA', 'pg', (SELECT id FROM campuses WHERE name = 'amarwasi'), 2, 35000, 'Postgraduate program in Arts'),
('Bachelor of Education', 'BED', 'ug', (SELECT id FROM campuses WHERE name = 'amarwasi'), 2, 45000, 'Teacher training program'),
('Class 11', 'XI', 'higher_secondary', (SELECT id FROM campuses WHERE name = 'todaraisingh'), 1, 15000, 'Higher Secondary - Class 11'),
('Class 12', 'XII', 'higher_secondary', (SELECT id FROM campuses WHERE name = 'todaraisingh'), 1, 16000, 'Higher Secondary - Class 12');

-- Insert current academic session
INSERT INTO academic_sessions (session_name, start_date, end_date, is_current) VALUES
('2024-25', '2024-07-01', '2025-06-30', true);

-- Enable Row Level Security
ALTER TABLE campuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;

-- Policies for public access (campuses, courses, announcements)
CREATE POLICY "Public can read campuses" ON campuses FOR SELECT TO public USING (true);
CREATE POLICY "Public can read courses" ON courses FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Public can read public announcements" ON announcements FOR SELECT TO public USING (is_active = true AND 'public' = ANY(target_audience));
CREATE POLICY "Public can read public documents" ON documents FOR SELECT TO public USING (is_public = true);

-- Policies for admissions (public can insert, staff can read/update)
CREATE POLICY "Public can submit admissions" ON admissions FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Staff can read all admissions" ON admissions FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);
CREATE POLICY "Staff can update admissions" ON admissions FOR UPDATE TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);

-- Policies for contact messages
CREATE POLICY "Public can submit contact messages" ON contact_messages FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Staff can read contact messages" ON contact_messages FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);

-- Policies for students
CREATE POLICY "Students can read own data" ON students FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Students can update own profile" ON students FOR UPDATE TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Staff can read all students" ON students FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);

-- Policies for staff
CREATE POLICY "Staff can read own data" ON staff FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Staff can update own profile" ON staff FOR UPDATE TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Staff can read other staff" ON staff FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);

-- Policies for fees
CREATE POLICY "Students can read own fees" ON fees FOR SELECT TO authenticated USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid())
);
CREATE POLICY "Staff can read all fees" ON fees FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);

-- Policies for attendance
CREATE POLICY "Students can read own attendance" ON attendance FOR SELECT TO authenticated USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid())
);
CREATE POLICY "Staff can manage attendance" ON attendance FOR ALL TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);

-- Policies for grades
CREATE POLICY "Students can read own grades" ON grades FOR SELECT TO authenticated USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid())
);
CREATE POLICY "Staff can manage grades" ON grades FOR ALL TO authenticated USING (
  EXISTS (SELECT 1 FROM staff WHERE staff.user_id = auth.uid())
);

-- Create indexes for better performance
CREATE INDEX idx_students_user_id ON students(user_id);
CREATE INDEX idx_students_campus_id ON students(campus_id);
CREATE INDEX idx_students_course_id ON students(course_id);
CREATE INDEX idx_staff_user_id ON staff(user_id);
CREATE INDEX idx_staff_campus_id ON staff(campus_id);
CREATE INDEX idx_courses_campus_id ON courses(campus_id);
CREATE INDEX idx_admissions_status ON admissions(status);
CREATE INDEX idx_admissions_campus_course ON admissions(campus_id, course_id);
CREATE INDEX idx_fees_student_id ON fees(student_id);
CREATE INDEX idx_attendance_student_date ON attendance(student_id, date);
CREATE INDEX idx_grades_student_session ON grades(student_id, academic_session_id);

-- Create functions for automatic timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_campuses_updated_at BEFORE UPDATE ON campuses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_staff_updated_at BEFORE UPDATE ON staff FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_admissions_updated_at BEFORE UPDATE ON admissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_documents_updated_at BEFORE UPDATE ON documents FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_announcements_updated_at BEFORE UPDATE ON announcements FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fees_updated_at BEFORE UPDATE ON fees FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_grades_updated_at BEFORE UPDATE ON grades FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();