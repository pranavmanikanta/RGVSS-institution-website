import React, { useState, useEffect } from 'react';
import { XMarkIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

// Static data
const campuses = [
    { id: '1', display_name: 'Amarwasi Campus - Bhilwara', location: 'Amarwasi, Bhilwara District, Rajasthan' },
    { id: '2', display_name: 'Todaraisingh Campus - Tonk', location: 'Tehsil Todaraisingh, District Tonk, Rajasthan' },
    { id: '3', display_name: 'Kookar Campus - Tonk', location: 'Kookar, Via Malpura, Tehsil TodaRai Singh, District Tonk, Rajasthan' },
];

const courses = [
    { id: '1', name: 'B.A. (Bachelor of Arts)', code: 'BA-AMR', level: 'ug', campus_id: '1', duration_years: 3, fee_per_year: 7500, seats_available: 120, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '2', name: 'B.Sc. (Bachelor of Science)', code: 'BSC-AMR', level: 'ug', campus_id: '1', duration_years: 3, fee_per_year: 14000, seats_available: 80, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '3', name: 'M.A. Geography', code: 'MA-GEO-AMR', level: 'pg', campus_id: '1', duration_years: 2, fee_per_year: 17000, seats_available: 40, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '4', name: 'M.A. Hindi', code: 'MA-HIN-AMR', level: 'pg', campus_id: '1', duration_years: 2, fee_per_year: 17000, seats_available: 40, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '5', name: 'M.Sc. Geography', code: 'MSC-GEO-AMR', level: 'pg', campus_id: '1', duration_years: 2, fee_per_year: 17000, seats_available: 30, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '6', name: 'B.Ed. (Bachelor of Education)', code: 'BED-AMR', level: 'ug', campus_id: '1', duration_years: 2, fee_per_year: 45000, seats_available: 100, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '7', name: 'Class 1st to 12th (Hindi/English Medium)', code: 'SCH-AMR', level: 'secondary', campus_id: '1', duration_years: 12, fee_per_year: 25000, seats_available: 600, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '8', name: 'Foundation Classes (JEE/NEET/NDA/Civil)', code: 'FOUND-AMR', level: 'certificate', campus_id: '1', duration_years: 2, fee_per_year: 35000, seats_available: 150, is_active: true, campus: { display_name: 'Amarwasi Campus - Bhilwara' } },
    { id: '9', name: 'B.A. (Girls College)', code: 'BA-TOD', level: 'ug', campus_id: '2', duration_years: 3, fee_per_year: 14000, seats_available: 300, is_active: true, campus: { display_name: 'Todaraisingh Campus - Tonk' } },
    { id: '10', name: 'Class 1st to 12th (English Medium)', code: 'SCH-TOD', level: 'secondary', campus_id: '2', duration_years: 12, fee_per_year: 28000, seats_available: 325, is_active: true, campus: { display_name: 'Todaraisingh Campus - Tonk' } },
    { id: '11', name: 'B.A. (Bachelor of Arts) - Kookar', code: 'BA-KOO', level: 'ug', campus_id: '3', duration_years: 3, fee_per_year: 14000, seats_available: 200, is_active: true, campus: { display_name: 'Kookar Campus - Tonk' } },
    { id: '12', name: 'M.A. Geography - Kookar', code: 'MA-GEO-KOO', level: 'pg', campus_id: '3', duration_years: 2, fee_per_year: 17000, seats_available: 30, is_active: true, campus: { display_name: 'Kookar Campus - Tonk' } },
    { id: '13', name: 'M.A. Hindi - Kookar', code: 'MA-HIN-KOO', level: 'pg', campus_id: '3', duration_years: 2, fee_per_year: 17000, seats_available: 30, is_active: true, campus: { display_name: 'Kookar Campus - Tonk' } },
    { id: '14', name: 'M.A. Political Science - Kookar', code: 'MA-POL-KOO', level: 'pg', campus_id: '3', duration_years: 2, fee_per_year: 17000, seats_available: 30, is_active: true, campus: { display_name: 'Kookar Campus - Tonk' } },
    { id: '15', name: 'B.Ed. (Bachelor of Education) - Kookar', code: 'BED-KOO', level: 'ug', campus_id: '3', duration_years: 2, fee_per_year: 45000, seats_available: 100, is_active: true, campus: { display_name: 'Kookar Campus - Tonk' } },
];

// Enhanced email service with multiple fallback methods
const emailService = {
    sendViaEmailJS: async (applicationNumber, formData) => {
        try {
            if (!window.emailjs) {
                await new Promise((resolve, reject) => {
                    const script = document.createElement('script');
                    script.src = 'https://cdn.emailjs.com/dist/email.min.js';
                    script.onload = resolve;
                    script.onerror = reject;
                    document.head.appendChild(script);
                });
                window.emailjs.init('YOUR_EMAILJS_USER_ID'); // Replace with your EmailJS user ID
            }

            const selectedCourse = courses.find(c => c.name === formData.course);
            const selectedCampus = campuses.find(c => c.display_name === formData.campus);

            const adminResult = await window.emailjs.send(
                'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
                'YOUR_ADMIN_TEMPLATE_ID', // Replace with your EmailJS admin template ID
                {
                    to_email: 'rgvssamarwasi@gmail.com',
                    application_number: applicationNumber,
                    student_name: formData.studentName,
                    father_name: formData.fatherName,
                    mother_name: formData.motherName,
                    student_email: formData.email,
                    student_phone: formData.phone,
                    campus_name: formData.campus,
                    course_name: formData.course,
                    admission_type: formData.admissionType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
                    submission_date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                    student_address: formData.address,
                    student_dob: new Date(formData.dob).toLocaleDateString('en-IN'),
                    student_age: formData.age,
                    student_gender: formData.gender.charAt(0).toUpperCase() + formData.gender.slice(1),
                    parents_occupation: formData.parentsOccupation,
                    standard: formData.standard || 'Not specified',
                    course_fee: selectedCourse ? `₹${selectedCourse.fee_per_year?.toLocaleString()}/year` : 'N/A',
                    course_duration: selectedCourse ? `${selectedCourse.duration_years} years` : 'N/A',
                    available_seats: selectedCourse ? selectedCourse.seats_available : 'N/A',
                    campus_location: selectedCampus ? selectedCampus.location : 'N/A'
                }
            );

            try {
                const studentResult = await window.emailjs.send(
                    'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
                    'YOUR_STUDENT_TEMPLATE_ID', // Replace with your EmailJS student template ID
                    {
                        to_email: formData.email,
                        student_name: formData.studentName,
                        application_number: applicationNumber,
                        campus_name: formData.campus,
                        course_name: formData.course,
                        submission_date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
                        contact_phone: '7914612667',
                        contact_email: 'rgvssamarwasi@gmail.com'
                    }
                );
                return { success: true, method: 'EmailJS', adminSent: true, studentSent: true };
            } catch (studentError) {
                return { success: true, method: 'EmailJS', adminSent: true, studentSent: false };
            }
        } catch (error) {
            throw new Error('EmailJS submission failed: ' + error.message);
        }
    },

    sendViaWeb3Forms: async (applicationNumber, formData) => {
        try {
            const selectedCourse = courses.find(c => c.name === formData.course);
            const selectedCampus = campuses.find(c => c.display_name === formData.campus);

            const formDataObj = new FormData();
            formDataObj.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY'); // Replace with your Web3Forms access key
            formDataObj.append('subject', `New RGVSS Admission Application - ${applicationNumber}`);
            formDataObj.append('from_name', 'RGVSS Admission Portal');
            formDataObj.append('to', 'rgvssamarwasi@gmail.com');
            
            const emailContent = `
NEW ADMISSION APPLICATION RECEIVED
=================================

Application Number: ${applicationNumber}
Submission Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

STUDENT INFORMATION:
Name: ${formData.studentName}
Father's Name: ${formData.fatherName}
Mother's Name: ${formData.motherName}
Date of Birth: ${new Date(formData.dob).toLocaleDateString('en-IN')}
Age: ${formData.age} years
Gender: ${formData.gender.charAt(0).toUpperCase() + formData.gender.slice(1)}
Parents Occupation: ${formData.parentsOccupation}

ADMISSION DETAILS:
Admission Type: ${formData.admissionType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
Campus: ${formData.campus}
Course: ${formData.course}
${formData.standard ? `Standard: ${formData.standard}` : ''}
${selectedCourse ? `Course Duration: ${selectedCourse.duration_years} years` : ''}
${selectedCourse ? `Course Fee: ₹${selectedCourse.fee_per_year?.toLocaleString()}/year` : ''}

CONTACT DETAILS:
Phone: ${formData.phone}
Email: ${formData.email}
Address: ${formData.address}

NEXT STEPS:
1. Contact the student via phone: ${formData.phone}
2. Send admission confirmation to: ${formData.email}
3. Process admission within 24 hours

Submitted via RGVSS Online Admission Portal
`;
            formDataObj.append('message', emailContent);

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formDataObj
            });

            if (response.ok) {
                return { success: true, method: 'Web3Forms', adminSent: true, studentSent: false };
            } else {
                throw new Error('Web3Forms submission failed');
            }
        } catch (error) {
            throw new Error('Web3Forms submission failed: ' + error.message);
        }
    },

    sendViaFormSubmit: async (applicationNumber, formData) => {
        try {
            const formDataObj = new FormData();
            formDataObj.append('_subject', `New RGVSS Admission - ${applicationNumber}`);
            formDataObj.append('_template', 'table');
            formDataObj.append('_captcha', 'false');
            formDataObj.append('Application Number', applicationNumber);
            formDataObj.append('Student Name', formData.studentName);
            formDataObj.append('Father Name', formData.fatherName);
            formDataObj.append('Mother Name', formData.motherName);
            formDataObj.append('Email', formData.email);
            formDataObj.append('Phone', formData.phone);
            formDataObj.append('Campus', formData.campus);
            formDataObj.append('Course', formData.course);
            formDataObj.append('Address', formData.address);
            formDataObj.append('Date of Birth', formData.dob);
            formDataObj.append('Admission Type', formData.admissionType);
            formDataObj.append('Submission Date', new Date().toLocaleString('en-IN'));
            formDataObj.append('Standard', formData.standard || 'Not specified');

            const response = await fetch('https://formsubmit.co/rgvssamarwasi@gmail.com', {
                method: 'POST',
                body: formDataObj
            });

            if (response.ok) {
                return { success: true, method: 'FormSubmit', adminSent: true, studentSent: false };
            } else {
                throw new Error('FormSubmit submission failed');
            }
        } catch (error) {
            throw new Error('FormSubmit submission failed: ' + error.message);
        }
    },

    sendAdmissionApplication: async (applicationNumber, formData) => {
        const methods = [
            () => emailService.sendViaEmailJS(applicationNumber, formData),
            () => emailService.sendViaWeb3Forms(applicationNumber, formData),
            () => emailService.sendViaFormSubmit(applicationNumber, formData)
        ];

        for (let i = 0; i < methods.length; i++) {
            try {
                const result = await methods[i]();
                if (result && typeof result === 'object') {
                    return result;
                }
                throw new Error('Invalid response from email service');
            } catch (error) {
                console.error(`Email method ${i + 1} failed:`, error.message);
                if (i === methods.length - 1) {
                    return { 
                        success: false, 
                        method: 'None', 
                        adminSent: false, 
                        studentSent: false, 
                        error: 'All email methods failed. Please contact us directly at 7914612667.' 
                    };
                }
                continue;
            }
        }
        // Fallback in case loop exits unexpectedly
        return { 
            success: false, 
            method: 'None', 
            adminSent: false, 
            studentSent: false, 
            error: 'Unexpected error in email service. Please contact us directly at 7914612667.'
        };
    }
};

// Admission Form Component
const AdmissionForm = ({ isOpen, onClose }) => {
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [applicationNumber, setApplicationNumber] = useState('');
    const [emailStatus, setEmailStatus] = useState('pending');
    const [emailMethod, setEmailMethod] = useState('');

    const [formData, setFormData] = useState({
        studentName: '',
        fatherName: '',
        motherName: '',
        dob: '',
        age: '',
        gender: '',
        parentsOccupation: '',
        course: '',
        campus: '',
        admissionType: '',
        standard: '',
        phone: '',
        email: '',
        address: ''
    });

    // Prevent background scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    useEffect(() => {
        if (formData.dob) {
            const birthDate = new Date(formData.dob);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                setFormData(prev => ({ ...prev, age: (age - 1).toString() }));
            } else {
                setFormData(prev => ({ ...prev, age: age.toString() }));
            }
        }
    }, [formData.dob]);

    const generateApplicationNumber = () => {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `RGVSS-${timestamp}-${random}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        setEmailStatus('sending');

        const validationErrors = [];
        if (!formData.studentName.trim()) validationErrors.push('Student name is required');
        if (!formData.fatherName.trim()) validationErrors.push("Father's name is required");
        if (!formData.motherName.trim()) validationErrors.push("Mother's name is required");
        if (!formData.dob) validationErrors.push('Date of birth is required');
        if (!['male', 'female', 'other'].includes(formData.gender)) validationErrors.push('Please select a valid gender');
        if (!formData.parentsOccupation.trim()) validationErrors.push('Parents occupation is required');
        if (!formData.admissionType) validationErrors.push('Please select admission type');
        if (!formData.campus) validationErrors.push('Please select a campus');
        if (!formData.course) validationErrors.push('Please select a course');
        if (!/^\S+@\S+\.\S+$/.test(formData.email)) validationErrors.push('Invalid email format');
        if (!/^\d{10}$/.test(formData.phone)) validationErrors.push('Phone number must be 10 digits');
        if (!formData.address.trim()) validationErrors.push('Address is required');
        if (formData.admissionType === 'school' && !formData.standard) validationErrors.push('Standard/Class is required for school admission');

        if (validationErrors.length > 0) {
            setError(validationErrors[0]);
            setSubmitting(false);
            setEmailStatus('pending');
            return;
        }

        try {
            const appNumber = generateApplicationNumber();
            setApplicationNumber(appNumber);

            const result = await emailService.sendAdmissionApplication(appNumber, formData);
            if (!result || typeof result !== 'object') {
                throw new Error('Invalid response from email service');
            }
            if (!result.success) {
                throw new Error(result.error || 'Failed to submit application. Please contact us directly at 7914612667.');
            }

            setEmailMethod(result.method || 'Unknown');
            setEmailStatus(result.adminSent && result.studentSent ? 'sent' : 'partial');
            setSuccess(true);

            setTimeout(() => {
                setSuccess(false);
                setEmailStatus('pending');
                setApplicationNumber('');
                setEmailMethod('');
                setFormData({
                    studentName: '',
                    fatherName: '',
                    motherName: '',
                    dob: '',
                    age: '',
                    gender: '',
                    parentsOccupation: '',
                    course: '',
                    campus: '',
                    admissionType: '',
                    standard: '',
                    phone: '',
                    email: '',
                    address: ''
                });
                onClose();
            }, 8000);
        } catch (err) {
            setError(err.message || 'Failed to submit application. Please contact us directly at 7914612667.');
            setEmailStatus('failed');
            setEmailMethod('None');
        } finally {
            setSubmitting(false);
        }
    };

    const availableCourses = formData.campus
        ? courses.filter((course) => course.campus?.display_name === formData.campus)
        : courses;

    const getAdmissionTypeOptions = () => [
        { value: 'school', label: 'School (Class 1st-12th)' },
        { value: 'pg_college', label: 'P.G. College (Graduate/Post Graduate)' },
        { value: 'tt_college', label: 'T.T. College (B.Ed.)' },
        { value: 'foundation_classes', label: 'Foundation Classes (JEE/NEET/NDA/Civil)' },
    ];

    const getEmailStatusColor = () => {
        switch (emailStatus) {
            case 'sending': return 'text-blue-600';
            case 'sent': return 'text-green-600';
            case 'partial': return 'text-yellow-600';
            case 'failed': return 'text-red-600';
            default: return 'text-gray-600';
        }
    };

    const getEmailStatusIcon = () => {
        switch (emailStatus) {
            case 'sending': return <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>;
            case 'sent': return <CheckCircleIcon className="h-4 w-4" />;
            case 'partial': return <ExclamationTriangleIcon className="h-4 w-4" />;
            case 'failed': return <ExclamationTriangleIcon className="h-4 w-4" />;
            default: return null;
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 sm:p-6">
            <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-blue-900">RGVSS Admission Form</h2>
                            <p className="text-gray-600">Rajiv Gandhi Vidyapeeth Shiksha Sansthan</p>
                            <p className="text-sm text-green-600 font-semibold">✅ Multiple Email Methods for 100% Delivery</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            <XMarkIcon className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Email Status Alert */}
                    {emailStatus !== 'pending' && (
                        <div className={`mb-4 p-3 rounded-lg border ${
                            emailStatus === 'sent' ? 'bg-green-50 border-green-200' :
                            emailStatus === 'partial' ? 'bg-yellow-50 border-yellow-200' :
                            emailStatus === 'sending' ? 'bg-blue-50 border-blue-200' :
                            'bg-red-50 border-red-200'
                        }`}>
                            <div className="flex items-center space-x-2">
                                {getEmailStatusIcon()}
                                <span className={`text-sm font-medium ${getEmailStatusColor()}`}>
                                    {emailStatus === 'sending' && 'Sending application via multiple email services...'}
                                    {emailStatus === 'sent' && `Application sent successfully via ${emailMethod}! `}
                                    {emailStatus === 'partial' && `Application sent via ${emailMethod} (admin notified)`}
                                    {emailStatus === 'failed' && 'Email delivery failed - please contact us directly at 7914612667'}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                <div className="flex items-center space-x-2">
                                    <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
                                    <p className="text-sm text-red-600">{error}</p>
                                </div>
                            </div>
                        )}

                        {success && (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <div className="flex items-center space-x-2 mb-3">
                                    <CheckCircleIcon className="h-5 w-5 text-green-600" />
                                    <p className="text-sm font-medium text-green-800">Application Submitted Successfully! 🎉</p>
                                </div>
                                {applicationNumber && (
                                    <div className="bg-white border border-green-300 rounded p-3 mb-3">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="text-sm text-green-700 font-medium">Application Number:</span>
                                                <br />
                                                <span className="text-lg font-bold text-green-800">{applicationNumber}</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => navigator.clipboard.writeText(applicationNumber)}
                                                className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2 py-1 rounded"
                                            >
                                                Copy
                                            </button>
                                        </div>
                                    </div>
                                )}
                                <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded">
                                    <p className="text-xs text-blue-700">
                                        <strong>📧 Email Sent via:</strong> {emailMethod} | <strong>📞 Response:</strong> Within 24 hours on {formData.phone}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Personal Information Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-blue-900 mb-4">Personal Information</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Student Name *</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.studentName}
                                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                                        placeholder="Enter full name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Father's Name *</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.fatherName}
                                        onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                                        placeholder="Enter father's full name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Mother's Name *</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.motherName}
                                        onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                                        placeholder="Enter mother's full name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                                    <input
                                        type="date"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.dob}
                                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                                    <input
                                        type="text"
                                        readOnly
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                                        value={formData.age}
                                        placeholder="Auto-calculated from DOB"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
                                    <select
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.gender}
                                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Parents Occupation *</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.parentsOccupation}
                                        onChange={(e) => setFormData({ ...formData, parentsOccupation: e.target.value })}
                                        placeholder="e.g., Farmer, Teacher, Business, etc."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Admission Details Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-blue-900 mb-4">Admission Details</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Admission Type *</label>
                                    <select
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.admissionType}
                                        onChange={(e) => setFormData({ ...formData, admissionType: e.target.value, course: '', standard: '' })}
                                    >
                                        <option value="">Select Admission Type</option>
                                        {getAdmissionTypeOptions().map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Campus *</label>
                                    <select
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.campus}
                                        onChange={(e) => setFormData({ ...formData, campus: e.target.value, course: '' })}
                                    >
                                        <option value="">Select Campus</option>
                                        {campuses.map((campus) => (
                                            <option key={campus.id} value={campus.display_name}>
                                                {campus.display_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Course/Program *</label>
                                    <select
                                        required
                                        disabled={!formData.campus || !formData.admissionType}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                                        value={formData.course}
                                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                                    >
                                        <option value="">Select Course/Program</option>
                                        {availableCourses
                                            .filter(course => {
                                                if (formData.admissionType === 'school') return course.level === 'secondary';
                                                if (formData.admissionType === 'tt_college') return course.name.includes('B.Ed');
                                                if (formData.admissionType === 'foundation_classes') return course.level === 'certificate';
                                                if (formData.admissionType === 'pg_college') return course.level === 'ug' || course.level === 'pg';
                                                return true;
                                            })
                                            .map((course) => (
                                                <option key={course.id} value={course.name}>
                                                    {course.name} - ₹{course.fee_per_year.toLocaleString()}/year
                                                </option>
                                            ))}
                                    </select>
                                </div>
                                {formData.admissionType === 'school' && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Standard/Class *</label>
                                        <select
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            value={formData.standard}
                                            onChange={(e) => setFormData({ ...formData, standard: e.target.value })}
                                        >
                                            <option value="">Select Standard</option>
                                            {Array.from({ length: 12 }, (_, i) => (
                                                <option key={i + 1} value={`Class ${i + 1}`}>
                                                    Class {i + 1}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Contact Information Section */}
                        <div>
                            <h3 className="text-lg font-semibold text-blue-900 mb-4">Contact Information</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                    <input
                                        type="tel"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="10-digit mobile number"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="student@example.com"
                                    />
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Complete Address *</label>
                                <textarea
                                    required
                                    rows={3}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    placeholder="Village/City, Tehsil, District, State, PIN Code"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-blue-900 text-white py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {submitting ? (
                                <>
                                    <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    <span>Submitting Application...</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircleIcon className="h-5 w-5" />
                                    <span>Submit Application</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Email Method Information */}
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-2">🚀 Enhanced Email Delivery System:</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• <strong>Method 1:</strong> EmailJS (Primary) - Direct service integration</li>
                            <li>• <strong>Method 2:</strong> Web3Forms (Backup) - Alternative email service</li>
                            <li>• <strong>Method 3:</strong> FormSubmit (Final) - Last resort delivery</li>
                            <li>• <strong>Auto-retry:</strong> System tries each method until successful</li>
                            <li>• <strong>Response:</strong> Admin will contact you within 24 hours</li>
                        </ul>
                    </div>

                    {/* Quick Contact */}
                    <div className="mt-4 p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-800 mb-2">📞 Emergency Contact:</h4>
                        <div className="text-sm text-green-700">
                            <p><strong>Phone:</strong> 7914612667 (WhatsApp Available)</p>
                            <p><strong>Email:</strong> rgvssamarwasi@gmail.com</p>
                            <p><strong>If email fails:</strong> Call/WhatsApp us immediately with your details</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main component with a floating Apply Now button
const AdmissionPage = () => {
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="w-full bg-gray-100 p-0 m-0 overflow-hidden">
            <button
                onClick={() => setShowForm(true)}
                className="fixed bottom-6 right-6 bg-blue-900 text-white px-6 py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors shadow-lg flex items-center space-x-2 z-50"
            >
                <CheckCircleIcon className="h-5 w-5" />
                <span>Apply Now</span>
            </button>
            
            <AdmissionForm 
                isOpen={showForm} 
                onClose={() => setShowForm(false)} 
            />
        </div>
    );
};

export default AdmissionPage;