import { useState, useEffect } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

export interface AuthUser extends User {
  role?: 'student' | 'staff' | 'admin';
  profile?: any;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        loadUserProfile(session.user);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      if (session?.user) {
        await loadUserProfile(session.user);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (authUser: User) => {
    try {
      // Check if user is a student
      const { data: studentData } = await supabase
        .from('students')
        .select('*, campus:campuses(*), course:courses(*)')
        .eq('user_id', authUser.id)
        .single();

      if (studentData) {
        setUser({
          ...authUser,
          role: 'student',
          profile: studentData,
        });
        setLoading(false);
        return;
      }

      // Check if user is staff
      const { data: staffData } = await supabase
        .from('staff')
        .select('*, campus:campuses(*)')
        .eq('user_id', authUser.id)
        .single();

      if (staffData) {
        setUser({
          ...authUser,
          role: 'staff',
          profile: staffData,
        });
        setLoading(false);
        return;
      }

      // Default user (no specific role)
      setUser({
        ...authUser,
        role: undefined,
        profile: null,
      });
      setLoading(false);
    } catch (error) {
      console.error('Error loading user profile:', error);
      setUser({
        ...authUser,
        role: undefined,
        profile: null,
      });
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  };

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const resetPassword = async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email);
    return { data, error };
  };

  return {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };
}