import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { staffAPI, studentAPI, admissionAPI, contactAPI, announcementAPI } from '../../services/api';
import type { Staff, Student, Admission, ContactMessage, Announcement } from '../../lib/supabase';
import {
  UserGroupIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  BellIcon,
  UserIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

const StaffDashboard: React.FC = () => {
  const { user } = useAuth();
  const [staff, setStaff] = useState<Staff | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (user?.id) {
      loadStaffData();
    }
  }, [user]);

  const loadStaffData = async () => {
    try {
      setLoading(true);
      
      // Load staff profile
      const staffData = await staffAPI.getProfile(user!.id);
      setStaff(staffData);

      // Load related data
      const [studentsData, admissionsData, contactData, announcementsData] = await Promise.all([
        studentAPI.getAll(),
        admissionAPI.getAll(),
        contactAPI.getAll(),
        announcementAPI.getForUser('staff'),
      ]);

      setStudents(studentsData);
      setAdmissions(admissionsData);
      setContactMessages(contactData);
      setAnnouncements(announcementsData);
    } catch (error) {
      console.error('Error loading staff data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdmissionStatusUpdate = async (admissionId: string, status: Admission['status'], remarks?: string) => {
    try {
      await admissionAPI.updateStatus(admissionId, status, remarks);
      // Reload admissions
      const updatedAdmissions = await admissionAPI.getAll();
      setAdmissions(updatedAdmissions);
    } catch (error) {
      console.error('Error updating admission status:', error);
    }
  };

  const handleMarkMessageAsRead = async (messageId: string) => {
    try {
      await contactAPI.markAsRead(messageId);
      // Reload messages
      const updatedMessages = await contactAPI.getAll();
      setContactMessages(updatedMessages);
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!staff) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Staff profile not found.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: ChartBarIcon },
    { id: 'profile', name: 'Profile', icon: UserIcon },
    { id: 'students', name: 'Students', icon: UserGroupIcon },
    { id: 'admissions', name: 'Admissions', icon: DocumentTextIcon },
    { id: 'messages', name: 'Messages', icon: ChatBubbleLeftRightIcon },
    { id: 'announcements', name: 'Announcements', icon: BellIcon },
  ];

  const pendingAdmissions = admissions.filter(a => a.status === 'pending').length;
  const unreadMessages = contactMessages.filter(m => !m.is_read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-blue-900">
                  Welcome, {staff.first_name} {staff.last_name}
                </h1>
                <p className="text-gray-600">
                  {staff.designation} • {staff.campus?.display_name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Staff ID</p>
                <p className="font-semibold text-blue-900">{staff.staff_id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5 mr-2" />
                  {tab.name}
                  {tab.id === 'admissions' && pendingAdmissions > 0 && (
                    <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                      {pendingAdmissions}
                    </span>
                  )}
                  {tab.id === 'messages' && unreadMessages > 0 && (
                    <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                      {unreadMessages}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Stats Cards */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <UserGroupIcon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">Total Students</p>
                    <p className="text-2xl font-bold text-blue-900">{students.length}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <DocumentTextIcon className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">Pending Admissions</p>
                    <p className="text-2xl font-bold text-yellow-600">{pendingAdmissions}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <ChatBubbleLeftRightIcon className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">Unread Messages</p>
                    <p className="text-2xl font-bold text-green-600">{unreadMessages}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <BellIcon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-500">Announcements</p>
                    <p className="text-2xl font-bold text-purple-600">{announcements.length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-6">Staff Profile</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <p className="text-gray-900">{staff.first_name} {staff.last_name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Staff ID</label>
                  <p className="text-gray-900">{staff.staff_id}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                  <p className="text-gray-900">{staff.designation}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <p className="text-gray-900">{staff.department || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Campus</label>
                  <p className="text-gray-900">{staff.campus?.display_name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                  <p className="text-gray-900">{staff.experience_years} years</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <p className="text-gray-900">{staff.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <p className="text-gray-900">{staff.phone}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
                  <p className="text-gray-900">{staff.qualification || 'N/A'}</p>
                </div>
                {staff.bio && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                    <p className="text-gray-900">{staff.bio}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-6">Student Management</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Student ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Course
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Campus
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Semester
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students.slice(0, 20).map((student) => (
                      <tr key={student.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {student.student_id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {student.first_name} {student.last_name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {student.course?.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {student.campus?.display_name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {student.current_semester}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            student.is_active
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {student.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'admissions' && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-6">Admission Applications</h3>
              <div className="space-y-4">
                {admissions.slice(0, 10).map((admission) => (
                  <div key={admission.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">
                          {admission.first_name} {admission.last_name}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Application #{admission.application_number}
                        </p>
                        <p className="text-sm text-gray-600">
                          {admission.course?.name} • {admission.campus?.display_name}
                        </p>
                        <p className="text-sm text-gray-600">
                          Applied: {new Date(admission.application_date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          admission.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : admission.status === 'approved'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {admission.status}
                        </span>
                        {admission.status === 'pending' && (
                          <div className="flex space-x-1">
                            <button
                              onClick={() => handleAdmissionStatusUpdate(admission.id, 'approved')}
                              className="bg-green-600 text-white px-3 py-1 text-xs rounded hover:bg-green-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleAdmissionStatusUpdate(admission.id, 'rejected')}
                              className="bg-red-600 text-white px-3 py-1 text-xs rounded hover:bg-red-700"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-6">Contact Messages</h3>
              <div className="space-y-4">
                {contactMessages.slice(0, 10).map((message) => (
                  <div key={message.id} className={`border rounded-lg p-4 ${
                    message.is_read ? 'border-gray-200' : 'border-blue-200 bg-blue-50'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{message.name}</h4>
                        <p className="text-sm text-gray-600">{message.email} • {message.phone}</p>
                        <p className="text-gray-700 mt-2">{message.message}</p>
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(message.created_at).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {!message.is_read && (
                          <button
                            onClick={() => handleMarkMessageAsRead(message.id)}
                            className="bg-blue-600 text-white px-3 py-1 text-xs rounded hover:bg-blue-700"
                          >
                            Mark as Read
                          </button>
                        )}
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          message.replied
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {message.replied ? 'Replied' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-blue-900 mb-2">
                        {announcement.title}
                      </h4>
                      <p className="text-gray-700 mb-4">{announcement.content}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{new Date(announcement.created_at).toLocaleDateString()}</span>
                        {announcement.campus && (
                          <>
                            <span className="mx-2">•</span>
                            <span>{announcement.campus.display_name}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      announcement.priority === 3
                        ? 'bg-red-100 text-red-800'
                        : announcement.priority === 2
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {announcement.priority === 3 ? 'High' : announcement.priority === 2 ? 'Medium' : 'Low'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default StaffDashboard;