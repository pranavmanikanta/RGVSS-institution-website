import { supabase } from '../lib/supabase';
import type {
  Campus,
  Course,
  Student,
  Staff,
  Admission,
  ContactMessage,
  Document,
  Announcement,
  Fee,
  Attendance,
  Grade,
} from '../lib/supabase';

// Campus API
export const campusAPI = {
  getAll: async (): Promise<Campus[]> => {
    const { data, error } = await supabase
      .from('campuses')
      .select('*')
      .order('established_year');
    
    if (error) throw error;
    return data || [];
  },

  getById: async (id: string): Promise<Campus | null> => {
    const { data, error } = await supabase
      .from('campuses')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Course API
export const courseAPI = {
  getAll: async (): Promise<Course[]> => {
    const { data, error } = await supabase
      .from('courses')
      .select('*, campus:campuses(*)')
      .eq('is_active', true)
      .order('level', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  getByCampus: async (campusId: string): Promise<Course[]> => {
    const { data, error } = await supabase
      .from('courses')
      .select('*, campus:campuses(*)')
      .eq('campus_id', campusId)
      .eq('is_active', true)
      .order('level', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  getById: async (id: string): Promise<Course | null> => {
    const { data, error } = await supabase
      .from('courses')
      .select('*, campus:campuses(*)')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Student API
export const studentAPI = {
  getProfile: async (userId: string): Promise<Student | null> => {
    const { data, error } = await supabase
      .from('students')
      .select('*, campus:campuses(*), course:courses(*)')
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  updateProfile: async (id: string, updates: Partial<Student>): Promise<Student> => {
    const { data, error } = await supabase
      .from('students')
      .update(updates)
      .eq('id', id)
      .select('*, campus:campuses(*), course:courses(*)')
      .single();
    
    if (error) throw error;
    return data;
  },

  getAll: async (): Promise<Student[]> => {
    const { data, error } = await supabase
      .from('students')
      .select('*, campus:campuses(*), course:courses(*)')
      .eq('is_active', true)
      .order('first_name');
    
    if (error) throw error;
    return data || [];
  },
};

// Staff API
export const staffAPI = {
  getProfile: async (userId: string): Promise<Staff | null> => {
    const { data, error } = await supabase
      .from('staff')
      .select('*, campus:campuses(*)')
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  updateProfile: async (id: string, updates: Partial<Staff>): Promise<Staff> => {
    const { data, error } = await supabase
      .from('staff')
      .update(updates)
      .eq('id', id)
      .select('*, campus:campuses(*)')
      .single();
    
    if (error) throw error;
    return data;
  },

  getAll: async (): Promise<Staff[]> => {
    const { data, error } = await supabase
      .from('staff')
      .select('*, campus:campuses(*)')
      .eq('is_active', true)
      .order('first_name');
    
    if (error) throw error;
    return data || [];
  },

  getByCampus: async (campusId: string): Promise<Staff[]> => {
    const { data, error } = await supabase
      .from('staff')
      .select('*, campus:campuses(*)')
      .eq('campus_id', campusId)
      .eq('is_active', true)
      .order('designation');
    
    if (error) throw error;
    return data || [];
  },
};

// Admission API
export const admissionAPI = {
  submit: async (admissionData: Omit<Admission, 'id' | 'application_number' | 'status' | 'application_date' | 'created_at' | 'updated_at'>): Promise<Admission> => {
    // Generate application number
    const applicationNumber = `RGVS${Date.now()}`;
    
    const { data, error } = await supabase
      .from('admissions')
      .insert({
        ...admissionData,
        application_number: applicationNumber,
      })
      .select('*, campus:campuses(*), course:courses(*)')
      .single();
    
    if (error) throw error;
    return data;
  },

  getAll: async (): Promise<Admission[]> => {
    const { data, error } = await supabase
      .from('admissions')
      .select('*, campus:campuses(*), course:courses(*)')
      .order('application_date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  getById: async (id: string): Promise<Admission | null> => {
    const { data, error } = await supabase
      .from('admissions')
      .select('*, campus:campuses(*), course:courses(*)')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  updateStatus: async (id: string, status: Admission['status'], remarks?: string): Promise<Admission> => {
    const { data, error } = await supabase
      .from('admissions')
      .update({ status, remarks })
      .eq('id', id)
      .select('*, campus:campuses(*), course:courses(*)')
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Contact API
export const contactAPI = {
  submit: async (contactData: Omit<ContactMessage, 'id' | 'is_read' | 'replied' | 'created_at'>): Promise<ContactMessage> => {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert(contactData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  getAll: async (): Promise<ContactMessage[]> => {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  markAsRead: async (id: string): Promise<ContactMessage> => {
    const { data, error } = await supabase
      .from('contact_messages')
      .update({ is_read: true })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Document API
export const documentAPI = {
  getPublic: async (): Promise<Document[]> => {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('is_public', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  getById: async (id: string): Promise<Document | null> => {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Announcement API
export const announcementAPI = {
  getPublic: async (): Promise<Announcement[]> => {
    const { data, error } = await supabase
      .from('announcements')
      .select('*, campus:campuses(*)')
      .eq('is_active', true)
      .contains('target_audience', ['public'])
      .order('priority', { ascending: false })
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  getForUser: async (role: 'student' | 'staff'): Promise<Announcement[]> => {
    const { data, error } = await supabase
      .from('announcements')
      .select('*, campus:campuses(*)')
      .eq('is_active', true)
      .or(`target_audience.cs.{${role}},target_audience.cs.{public}`)
      .order('priority', { ascending: false })
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },
};

// Fee API
export const feeAPI = {
  getStudentFees: async (studentId: string): Promise<Fee[]> => {
    const { data, error } = await supabase
      .from('fees')
      .select('*')
      .eq('student_id', studentId)
      .order('due_date');
    
    if (error) throw error;
    return data || [];
  },

  payFee: async (feeId: string, amount: number): Promise<Fee> => {
    const { data, error } = await supabase
      .from('fees')
      .update({
        paid_amount: amount,
        payment_date: new Date().toISOString(),
        is_paid: true,
      })
      .eq('id', feeId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Attendance API
export const attendanceAPI = {
  getStudentAttendance: async (studentId: string, startDate?: string, endDate?: string): Promise<Attendance[]> => {
    let query = supabase
      .from('attendance')
      .select('*')
      .eq('student_id', studentId);
    
    if (startDate) query = query.gte('date', startDate);
    if (endDate) query = query.lte('date', endDate);
    
    const { data, error } = await query.order('date', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  markAttendance: async (attendanceData: Omit<Attendance, 'id' | 'created_at'>): Promise<Attendance> => {
    const { data, error } = await supabase
      .from('attendance')
      .upsert(attendanceData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Grade API
export const gradeAPI = {
  getStudentGrades: async (studentId: string, sessionId?: string): Promise<Grade[]> => {
    let query = supabase
      .from('grades')
      .select('*')
      .eq('student_id', studentId);
    
    if (sessionId) query = query.eq('academic_session_id', sessionId);
    
    const { data, error } = await query.order('semester').order('subject');
    
    if (error) throw error;
    return data || [];
  },

  addGrade: async (gradeData: Omit<Grade, 'id' | 'created_at' | 'updated_at'>): Promise<Grade> => {
    const { data, error } = await supabase
      .from('grades')
      .insert(gradeData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};