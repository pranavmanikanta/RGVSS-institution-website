import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Affiliation from './components/Affiliation';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdmissionForm from './components/AdmissionForm';
import StudentDashboard from './components/Dashboard/StudentDashboard';
import StaffDashboard from './components/Dashboard/StaffDashboard';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user, loading } = useAuth();
  const [isAdmissionFormOpen, setIsAdmissionFormOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (user) {
    if (user.role === 'student') {
      return <StudentDashboard />;
    } else if (user.role === 'staff') {
      return <StaffDashboard />;
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Affiliation />
      <Contact />
      <Footer />

      <button
        onClick={() => setIsAdmissionFormOpen(true)}
        className="fixed bottom-6 right-6 bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all z-40"
      >
        Apply Now
      </button>

      <AdmissionForm 
        isOpen={isAdmissionFormOpen} 
        onClose={() => setIsAdmissionFormOpen(false)} 
      />
    </div>
  );
}

export default App;