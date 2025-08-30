import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, Users, Award, MapPin, GraduationCap, Heart, Star, Calendar, Building, Globe, Target, Lightbulb, Shield, Leaf, Trophy, Zap, Clock, CheckCircle, Mail, Phone, School, Library, UserCheck, Compass, Handshake, Sparkles } from 'lucide-react';
import campus1 from "./campus1.jpg";
import campus2 from "./campus2.jpg";
import campus3 from "./campus3.jpg";
import Picture2 from "./Picture2.png";
import Picture4 from "./Picture4.png";
import Picture5 from "./Picture5.png";
import Picturesr1 from "./Picturesr1.jpg";
import Picturesr2 from "./Picturesr2.jpg";
import Picturesr3 from "./Picturesr3.jpg";
import RGVSS from "./RGVSS.jpg";
import sports from "./sports.jpg";
import acedamic from "./acedamic.jpg";
import modern from "./modern.jpg";
import first from "./first.jpg";
import second from "./second.jpg";
import third from "./third.jpg";
import fourth from "./fourth.jpg";
import fifth from "./fifth.jpg";


const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const timeline = [
    {
      year: '2000',
      event: 'Foundation by Dr. Kuldeep Singh Kulhari',
      description: 'A visionary dream to transform rural education in Rajasthan takes shape. Dr. Kulhari begins his mission to bridge the educational gap between urban and rural communities.',
      milestone: 'Beginning of the Journey',
      image: Picture2
    },
    {
      year: '2000',
      event: 'First Academic Programs Launch',
      description: 'Introduction of undergraduate programs in Arts and Science streams, establishing the foundation for comprehensive higher education in rural areas.',
      milestone: 'Academic Excellence Begins',
      image: first
    },
    {
      year: '2005',
      event: 'Todaraisingh Campus - Women Empowerment',
      description: 'Dedicated Girls College established in Tonk district to promote women education and empowerment in traditional rural communities.',
      milestone: 'Gender Equality Initiative',
      image: campus2
    },
    {
      year: '2007',
      event: 'Higher Secondary School Launch',
      description: 'RBSE affiliated school established with residential facilities, extending educational opportunities from school level to ensure seamless academic progression.',
      milestone: 'Complete Education Ecosystem',
      image: second
    },
    {
      year: '2010',
      event: 'NCTE Recognition Achieved',
      description: 'Teacher Training College receives official recognition from National Council for Teacher Education, marking a significant step in quality teacher preparation.',
      milestone: 'Quality Assurance',
      image: third
    },
    {
      year: '2012',
      event: 'Postgraduate Programs Expansion',
      description: 'Introduction of M.A. programs in Geography and Hindi Literature, enhancing higher education opportunities and research capabilities.',
      milestone: 'Research & Higher Learning',
      image: fourth
    },
    {
      year: '2015',
      event: 'Amarwasi Campus Establishment',
      description: 'The flagship campus spreads across 23 acres in Bhilwara district, featuring state-of-the-art infrastructure designed to nurture academic excellence and holistic development.',
      milestone: 'Infrastructure Milestone',
      image: campus1
    },
    {
      year: '2020',
      event: 'Technology Integration Initiative',
      description: 'Digital learning platforms and smart classrooms introduced across all campuses to prepare students for the digital age.',
      milestone: 'Digital Transformation',
      image: Picturesr2
    },
    {
      year: '2020',
      event: 'Kookar Campus Inauguration',
      description: 'Third campus opens with modern infrastructure and expanded program offerings, further extending educational reach in Tonk district.',
      milestone: 'Network Expansion',
      image: campus3
    },
    {
      year: '2025',
      event: 'Foundation Classes Introduction',
      description: 'Specialized coaching for competitive exams like JEE, NEET, NDA introduced to prepare students for national-level competitions.',
      milestone: 'Competitive Excellence',
      image: Picturesr3
    },
    {
      year: '2025',
      event: 'Silver Jubilee Celebration',
      description: '25 years of transformative education, celebrating thousands of successful graduates and continued commitment to rural educational excellence.',
      milestone: 'Legacy of Excellence',
      image: RGVSS
    },
  ];

  const campusData = [
    {
      name: 'Amarwasi Campus',
      location: 'Village Amarwasi, Bhilwara District, Rajasthan',
      area: '23 Acres',
      capacity: '2000+ Students',
      establishedYear: '2005',
      infrastructure: 'College building, school building, staff quarters, garage, main block, cricket stadium, outdoor sports area, campus roads',
      constructionArea: '1.40 lakh sq. ft.',
      transportation: '5 college buses',
      image: campus1,
      facilities: [
        'Rajiv Gandhi P.G. Mahavidyalaya (1200 students)',
        'Rajiv Gandhi T.T. College (200 students)',
        'Higher Secondary School (600 students)',
        'Foundation Classes for JEE/NEET/NDA',
        'Cricket Stadium & Sports Complex',
        'Residential Facilities',
        'Modern Library & Computer Labs',
        'Science Laboratories',
        'Auditorium & Seminar Halls'
      ],
      programs: [
        'B.A. (History, Hindi Literature, Political Science, Home Science, Sanskrit, Geography, English Literature, Public Administration, Sociology, Urdu, Drawing)',
        'B.Sc. (Physics, Chemistry, Mathematics, Botany, Zoology)',
        'M.A. (Geography, Hindi)',
        'M.Sc. Geography',
        'B.Ed. (Teacher Training)',
        'Classes 1-12 (Hindi/English Medium)'
      ],
      description: 'The flagship campus representing the institutional vision of providing world-class education in a serene, pollution-free environment. Strategically located to serve the educational needs of Bhilwara and surrounding districts.',
      specialFeatures: [
        'Largest campus with comprehensive facilities',
        'Multi-stream educational offerings',
        'Competitive exam preparation center',
        'Sports and recreational facilities',
        'Green and eco-friendly campus'
      ]
    },
    {
      name: 'Todaraisingh Campus',
      location: 'Tehsil Todaraisingh, District Tonk, Rajasthan',
      area: '2.79 Acres',
      capacity: '625+ Students',
      transportation: '6 college buses',
      establishedYear: '2015',
      infrastructure: 'Modern college building, smart classrooms, library, laboratories, administrative block',
      specialization: 'Women Education & English Medium Instruction',
      image: campus2,
      facilities: [
        'Rajiv Gandhi Girls College (300 students)',
        'Senior Secondary School - English Medium (325 students)',
        'Well-equipped Science Laboratories',
        'Digital Library with e-resources',
        'Computer Lab with Internet facility',
        'Sports Ground & Indoor Games',
        'Hostel Accommodation',
        'Transportation Services'
      ],
      programs: [
        'B.A. (Hindi Literature, Political Science, Geography, History, Home Science)',
        'Classes 1-12 (English Medium)',
        'Skill Development Programs',
        'Women Empowerment Initiatives'
      ],
      description: 'Dedicated to women empowerment and English medium education, this campus serves as a beacon of progressive education in traditional rural communities, promoting gender equality and linguistic competence.',
      specialFeatures: [
        'Focus on women education and empowerment',
        'English medium instruction',
        'Small class sizes for personalized attention',
        'Safe and secure environment for girls',
        'Community outreach programs'
      ]
    },
    {
      name: 'Kookar Campus',
      location: 'Kookar, Via Malpura, Tehsil Todaraisingh, District Tonk',
      area: '8.76 Acres',
      capacity: 'Expanding (500+ students)',
      establishedYear: '2020',
      infrastructure: 'Contemporary campus design, technology-enabled classrooms, research facilities',
      specialization: 'Higher Education & Teacher Training Excellence',
      image: campus3,
      facilities: [
        'Rajiv Gandhi P.G. College',
        'Rajiv Gandhi Teachers Training College',
        'Research & Development Center',
        'Modern Laboratories',
        'Digital Learning Centers',
        'Conference & Seminar Facilities',
        'Student Activity Centers',
        'Green Campus Initiative'
      ],
      programs: [
        'B.A. (Hindi Literature, English Literature, Urdu, Political Science, Sociology, Geography, History, Sanskrit, Home Science, Public Administration, Economics)',
        'M.A. (Geography, Hindi, Political Science)',
        'B.Ed. (Teacher Training with specialization)',
        'Research Programs & Projects'
      ],
      description: 'The newest and most modern campus, representing the future of rural higher education with cutting-edge facilities and innovative teaching methodologies.',
      specialFeatures: [
        'Latest educational technology integration',
        'Research and innovation focus',
        'Sustainable and eco-friendly design',
        'Industry collaboration programs',
        'Future-ready curriculum'
      ]
    }
  ];

  const achievements = [
    { icon: <Users className="w-8 h-8" />, number: '1250+', label: 'Alumni Network', description: 'Successful graduates serving various sectors' },
    { icon: <GraduationCap className="w-8 h-8" />, number: '25', label: 'Years of Excellence', description: 'Silver jubilee of educational service' },
    { icon: <Building className="w-8 h-8" />, number: '3', label: 'Modern Campuses', description: 'Strategic locations across Rajasthan' },
    { icon: <BookOpen className="w-8 h-8" />, number: '20+', label: 'Academic Programs', description: 'Diverse educational offerings' },
    { icon: <Trophy className="w-8 h-8" />, number: '95%', label: 'Success Rate', description: 'Student academic achievement' },
    { icon: <School className="w-8 h-8" />, number: '80+', label: 'Faculty Members', description: 'Qualified and experienced educators' },
    { icon: <Library className="w-8 h-8" />, number: '5000+', label: 'Library Books', description: 'Comprehensive learning resources' },
    { icon: <UserCheck className="w-8 h-8" />, number: '1000+', label: 'Teachers Trained', description: 'Quality educators for society' }
  ];

  const affiliations = [
    {
      name: 'MDSU',
      fullName: 'Maharishi Dayanand Saraswati University',
      description: 'UGC recognized university providing academic credibility and standardization to our undergraduate and postgraduate programs. This affiliation ensures our degrees are nationally recognized and accepted.',
      type: 'University Affiliation',
      significance: 'Ensures academic credibility and national recognition of degrees',
      programs: 'All undergraduate and postgraduate college programs',
      benefits: [
        'National recognition of degrees',
        'Academic standard compliance',
        'Research opportunities',
        'Faculty development programs',
        'Student exchange possibilities'
      ]
    },
    {
      name: 'NCTE',
      fullName: 'National Council for Teacher Education',
      description: 'Premier regulatory body for teacher education in India, ensuring our Teacher Training Colleges meet the highest standards of pedagogical excellence and professional competence.',
      type: 'Professional Recognition',
      significance: 'Validates quality of teacher education programs',
      programs: 'B.Ed. and other teacher training courses',
      benefits: [
        'Quality assurance in teacher education',
        'Professional credibility',
        'Employment opportunities in government sector',
        'Continuous curriculum updates',
        'Teacher competency standards'
      ]
    },
    {
      name: 'RBSE',
      fullName: 'Rajasthan Board of Secondary Education',
      description: 'State education board affiliation for our Higher Secondary Schools, ensuring alignment with state curriculum standards and examination systems for seamless student progression.',
      type: 'School Board Affiliation',
      significance: 'State curriculum compliance and examination standards',
      programs: 'Classes 1-12 in all our schools',
      benefits: [
        'State-recognized certificates',
        'Standardized curriculum',
        'Examination credibility',
        'College admission eligibility',
        'Educational continuity'
      ]
    }
  ];

  const coreValues = [
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: 'Academic Excellence',
      description: 'Maintaining the highest standards of education through qualified faculty, updated curriculum, and innovative teaching methodologies that prepare students for global challenges.',
      principles: [
        'Quality curriculum development',
        'Continuous faculty development',
        'Student-centered learning approaches',
        'Regular assessment and improvement',
        'Industry-relevant skill development'
      ]
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Holistic Development',
      description: 'Nurturing not just intellectual growth but also character development, emotional intelligence, and social responsibility to create well-rounded individuals.',
      principles: [
        'Character building and ethics',
        'Emotional and social intelligence',
        'Physical and mental wellness',
        'Creative and artistic expression',
        'Leadership and teamwork skills'
      ]
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Inclusive Education',
      description: 'Providing accessible and affordable education to all, regardless of economic background, gender, or social status, with special focus on rural and marginalized communities.',
      principles: [
        'Equal opportunity access',
        'Affordable fee structure',
        'Financial assistance programs',
        'Gender equality promotion',
        'Cultural diversity appreciation'
      ]
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: 'Rural Empowerment',
      description: 'Dedicated to uplifting rural and semi-urban educational standards, creating local opportunities, and preventing rural-urban migration through quality education.',
      principles: [
        'Local community development',
        'Rural talent nurturing',
        'Agricultural and rural studies',
        'Sustainable development focus',
        'Traditional knowledge preservation'
      ]
    },
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: 'Innovation & Education',
      description: 'Encouraging creative thinking, research methodology, and innovative solutions to contemporary challenges while preserving traditional wisdom.',
      principles: [
        'Research-oriented learning',
        'Creative problem solving',
        'Technology integration',
        'Innovation in teaching',
        'Knowledge creation and sharing'
      ]
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Integrity & Ethics',
      description: 'Building strong moral foundations and ethical leadership qualities that guide students in their personal and professional lives.',
      principles: [
        'Moral and ethical education',
        'Transparency in operations',
        'Honest academic practices',
        'Social responsibility',
        'Environmental consciousness'
      ]
    }
  ];

  const leadership = [
    {
      name: 'Shri. Dr. Kuldeep Singh Kulhari',
      position: 'Chairman & Founder',
      experience: '25+ years in Educational Leadership',
      qualifications: 'Ph.D. in Psychology, Educational Visionary',
      image: Picture2,
      message: 'As we proudly celebrate 25 glorious years of Rajiv Gandhi Vidyapeeth Shiksha Sansthan, I feel immense pride and heartfelt gratitude for everyone who has been a part of this transformative journey. From our humble beginnings in 2000 to the development of three full-fledged campuses at Amarwasi, Todaraisingh, and Kookar, what started as a vision to bring quality education to rural Rajasthan has now grown into a respected group of institutions. This silver jubilee is not just a milestone—it is a celebration of commitment, trust, hard work, and transformation. It is a tribute to the students who have made us proud, the teachers who have shaped futures, and the community that has stood by us.',
      philosophy: 'Transforming rural education through vision and dedication',
      contributions: [
        'Founded RGVSS with a vision for rural education transformation',
        'Established three campuses serving diverse educational needs',
        'Created employment opportunities for hundreds of educators',
        'Mentored thousands of students from rural backgrounds',
        'Promoted women education and empowerment initiatives'
      ],
      vision: 'To see every rural child having access to quality education that transforms not just their lives but entire communities.'
    },
    {
      name: 'Shri. Subodh Kumar Singh',
      position: 'Chief Executive Officer',
      experience: '15+ years in Educational Administration',
      qualifications: 'MBA, Educational Management Specialist',
      image: Picture4,
      message: 'I am deeply committed to ensuring that our students, faculty, and staff are supported by visionary leadership, inclusive learning environment, and a progressive educational culture. Our mission is to create leaders, educators, and responsible citizens who will contribute meaningfully to society. Let us walk together on this path of excellence, guided by integrity and driven by purpose.',
      philosophy: 'Creating future leaders through progressive education',
      contributions: [
        'Streamlined administrative processes across all campuses',
        'Implemented quality assurance systems',
        'Developed strategic partnerships with industry and academia',
        'Enhanced student support services and career guidance',
        'Promoted technology integration in education'
      ],
      vision: 'To build a sustainable educational ecosystem that produces competent professionals and responsible citizens.'
    },
    {
      name: 'Shri. Virender Singh Naruka',
      position: 'Deputy Director',
      experience: '20+ years in Academic Administration',
      qualifications: 'MA  Education Management',
      image: Picture5,
      message: 'In this era of rapid change, our vision is not just to educate minds but also to build personalities. We aim to equip our students with knowledge, skills, ethics, and a sense of responsibility—enabling them to become leaders and change makers. Excellence is not a destination; it is a continuous journey that never ends.',
      philosophy: 'Building complete personalities through comprehensive education',
      contributions: [
        'Supervised academic quality across all programs',
        'Mentored faculty development initiatives',
        'Coordinated inter-campus academic activities',
        'Implemented student welfare programs',
        'Fostered community engagement and outreach'
      ],
      vision: 'To ensure every student graduates as a confident, competent, and compassionate individual ready to serve society.'
    }
  ];

  const institutionalStrengths = [
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Strategic Location Advantage',
      description: 'Three campuses strategically located to serve different regions of Rajasthan, ensuring maximum accessibility and regional development.',
      details: [
        'Amarwasi campus serving Bhilwara and surrounding areas',
        'Todaraisingh campus focusing on Tonk district development',
        'Kookar campus expanding reach in rural Tonk region',
        'Easy accessibility through well-connected transport networks',
        'Pollution-free, natural environments conducive to learning'
      ]
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'Comprehensive Educational Ecosystem',
      description: 'Complete educational journey from school to postgraduate level under one institutional umbrella.',
      details: [
        'School education from Class 1 to 12',
        'Undergraduate programs in Arts and Science',
        'Postgraduate programs in multiple disciplines',
        'Teacher training and professional development',
        'Competitive exam preparation and foundation courses'
      ]
    },
    {
      icon: <CheckCircle className="w-10 h-10" />,
      title: 'Quality Assurance Framework',
      description: 'Robust quality assurance mechanisms ensuring consistent educational standards across all campuses and programs.',
      details: [
        'Regular faculty training and development programs',
        'Continuous curriculum review and updates',
        'Student feedback and performance monitoring',
        'External academic audits and assessments'
      ]
    },
    {
      icon: <Handshake className="w-10 h-10" />,
      title: 'Community Integration',
      description: 'Deep integration with local communities, understanding their needs and contributing to regional development.',
      details: [
        'Local employment generation through institutional activities',
        'Community outreach and adult education programs',
        'Agricultural and rural development initiatives',
        'Cultural preservation and promotion activities',
        'Healthcare and social service camps'
      ]
    }
  ];

  const futureVision = [
    {
      icon: <Compass className="w-12 h-12" />,
      title: 'Digital Transformation',
      description: 'Embracing cutting-edge technology to enhance learning experiences and prepare students for the digital age.',
      initiatives: [
        'Smart classroom implementation across all campuses',
        'Online and blended learning platforms development',
        'Digital library and e-resource expansion',
        'Virtual reality and AI-assisted learning tools',
        'Digital skill certification programs'
      ]
    },
    {
      icon: <Leaf className="w-12 h-12" />,
      title: 'Sustainable Development',
      description: 'Commitment to environmental sustainability and green campus initiatives for a better future.',
      initiatives: [
        'Solar energy adoption across all campuses',
        'Rainwater harvesting and water conservation',
        'Organic farming and kitchen garden projects',
        'Waste management and recycling programs',
        'Environmental awareness and conservation education'
      ]
    },
    {
     icon: <Sparkles className="w-12 h-12" />,
     title: 'Education',
     description: 'Providing quality learning experiences that foster knowledge, skills, and holistic student development.',
     initiatives: [
      'Modern and inclusive curriculum design',
      'Interactive and technology-enabled learning methods',
      'Continuous teacher training and development',
      'Student mentorship and support programs',
      'Lifelong learning and skill enhancement opportunities'
  ]
}
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl md:text-7xl font-bold text-blue-900 mb-8">
            About <span className="text-yellow-600">RGVSS</span>
          </h2>
          <div className="w-32 h-2 bg-gradient-to-r from-blue-900 to-yellow-600 mx-auto mb-12"></div>
          <p className="text-2xl text-gray-700 max-w-5xl mx-auto leading-relaxed mb-8">
            For 25 remarkable years, Rajiv Gandhi Vidyapeeth Shiksha Sansthan has been a beacon of educational excellence,
            transforming lives and empowering communities across rural Rajasthan through innovative, accessible, and quality education.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Calendar className="w-12 h-12 text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-blue-900 mb-2">Established 2000</h3>
              <p className="text-gray-600">25 years of educational excellence</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Building className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-blue-900 mb-2">3 Campuses</h3>
              <p className="text-gray-600">Strategic locations across Rajasthan</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Users className="w-12 h-12 text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-blue-900 mb-2">5000+ Alumni</h3>
              <p className="text-gray-600">Successful graduates nationwide</p>
            </div>
          </div>
          {/* Header Image */}
          <div className="mt-12">
            <img
              src={RGVSS}
              alt="RGVSS Campus Overview"
              className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Founder's Legacy */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl shadow-2xl p-12 md:p-16 text-white">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold mb-6">Founder's Legacy</h3>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                A visionary leader's dream transformed into a comprehensive educational institution
                serving thousands of students across rural Rajasthan.
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h4 className="text-3xl font-bold mb-6">Dr. Kuldeep Singh Kulhari</h4>
                <p className="text-xl text-blue-100 mb-6">Chairman & Founder</p>
                <p className="text-blue-100 leading-relaxed mb-8 text-lg">
                  Founded in 2000 with a revolutionary vision to democratize quality education in rural Rajasthan,
                  Dr. Kulhari's mission transcended traditional educational boundaries. His commitment to accessible,
                  affordable education has not only transformed individual lives but has catalyzed community development
                  across three districts. Through unwavering dedication and innovative educational approaches,
                  he has created an institution that stands as a testament to the power of visionary leadership.
                </p>
                <div className="bg-blue-800 p-8 rounded-xl border-l-4 border-yellow-400">
                  <p className="text-blue-100 italic text-lg leading-relaxed">
                    "Education is the most powerful weapon which you can use to change the world.
                    Our journey from humble beginnings to three comprehensive campuses demonstrates that
                    with unwavering commitment, vision, and community support, we can transform not just
                    individual lives but entire regions through the power of quality education."
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white text-blue-900 p-10 rounded-2xl shadow-2xl">
                  <Trophy className="w-20 h-20 mx-auto mb-6 text-yellow-600" />
                  <h5 className="text-3xl font-bold mb-4">25 Years</h5>
                  <p className="text-lg text-gray-600 mb-8">of Transformative Education</p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-900">2000</div>
                      <div className="text-gray-600">Founded</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-yellow-600">3</div>
                      <div className="text-gray-600">Campuses</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-900">5000+</div>
                      <div className="text-gray-600">Graduates</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-yellow-600">150+</div>
                      <div className="text-gray-600">Faculty</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vision & Mission Enhanced */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.div
            className="bg-white p-10 rounded-3xl shadow-2xl border-l-8 border-blue-900"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex items-center mb-8">
              <Star className="w-12 h-12 text-yellow-600 mr-6" />
              <h3 className="text-3xl font-bold text-blue-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-8 text-lg">
              To empower rural and semi-urban youth through inclusive, quality, and value-based education
              that transforms lives and contributes meaningfully to the progress of society and the nation.
              We envision creating a comprehensive educational ecosystem where every student, regardless
              of their background, can access world-class education and develop into confident, competent,
              and compassionate global citizens.
            </p>
            <div className="bg-blue-50 p-8 rounded-xl mb-6">
              <p className="text-blue-900 font-medium text-lg">
                "We envision RGVSS as a beacon of learning where education meets character,
                where dreams are nurtured, and where leaders of tomorrow are created with integrity,
                innovation, and compassion."
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-blue-900">Vision Pillars:</h4>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-yellow-600 mr-3" />
                  <span className="text-gray-700">Educational Excellence & Innovation</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-yellow-600 mr-3" />
                  <span className="text-gray-700">Character Development & Values</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-yellow-600 mr-3" />
                  <span className="text-gray-700">Community Transformation</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-yellow-600 mr-3" />
                  <span className="text-gray-700">Global Citizenship Preparation</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-10 rounded-3xl shadow-2xl border-l-8 border-yellow-600"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex items-center mb-8">
              <Award className="w-12 h-12 text-blue-900 mr-6" />
              <h3 className="text-3xl font-bold text-blue-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-8 text-lg">
              To provide transformative educational experiences through innovative teaching methodologies,
              state-of-the-art infrastructure, and dedicated faculty members who inspire students to achieve
              their full potential while fostering holistic development and social responsibility.
            </p>
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-blue-900">Mission Objectives:</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-yellow-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-1">Accessible Education</h5>
                    <p className="text-gray-600">Provide affordable and accessible education to students in rural and underrepresented regions of Rajasthan</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-yellow-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-1">Academic Excellence</h5>
                    <p className="text-gray-600">Maintain highest academic standards through qualified faculty, updated curriculum, and practical learning environments</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-yellow-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-1">Gender Equality</h5>
                    <p className="text-gray-600">Promote gender equality and empowerment through co-educational and girls' institutions</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-yellow-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-1">Technology Integration</h5>
                    <p className="text-gray-600">Integrate technology and digital learning tools across all campuses for future-ready education</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">Core Values & Principles</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Our institutional values guide every decision, shape our culture, and define our commitment
              to educational excellence and social responsibility.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <div className="text-blue-900 mb-6 flex justify-center">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-blue-900 mb-4 text-center">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed mb-6 text-center">{value.description}</p>
                <div className="space-y-2">
                  <h5 className="font-semibold text-blue-900 text-sm">Key Principles:</h5>
                  {value.principles.map((principle, idx) => (
                    <div key={idx} className="flex items-start text-sm">
                      <div className="w-2 h-2 bg-yellow-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                      <span className="text-gray-600">{principle}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Comprehensive Campus Overview */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <section id="campuses">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">Our Campus Network</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Three strategically located campuses across Rajasthan, each uniquely designed to serve
              the educational needs of different regions while maintaining our commitment to excellence.
            </p>
          </div>
          </section>
          <div className="space-y-12">
            {campusData.map((campus, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
              >
                {/* Campus Image */}
                <div className="aspect-[16/9] overflow-hidden rounded-t-3xl">
                <img src={campus.image} alt={`${campus.name} Campus`}
   className="w-full h-full object-cover"/>
</div>

                <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-8 text-white">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="mb-4 lg:mb-0">
                      <div className="flex items-center mb-2">
                        <MapPin className="w-8 h-8 mr-3" />
                        <h4 className="text-3xl font-bold">{campus.name}</h4>
                      </div>
                      <p className="text-blue-200 text-lg">{campus.location}</p>
                      <p className="text-blue-200">Established: {campus.establishedYear}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-400">{campus.area}</div>
                        <div className="text-sm text-blue-200">Campus Area</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-400">{campus.capacity}</div>
                        <div className="text-sm text-blue-200">Student Capacity</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h5 className="text-xl font-bold text-blue-900 mb-4">Campus Overview</h5>
                      <p className="text-gray-600 leading-relaxed mb-6">{campus.description}</p>
                      {campus.infrastructure && (
                        <div className="mb-6">
                          <h6 className="font-semibold text-blue-900 mb-2">Infrastructure:</h6>
                          <p className="text-gray-600 text-sm">{campus.infrastructure}</p>
                        </div>
                      )}
                      {campus.constructionArea && (
                        <div className="mb-4">
                          <span className="font-semibold text-blue-900">Construction Area: </span>
                          <span className="text-gray-600">{campus.constructionArea}</span>
                        </div>
                      )}
                      {campus.transportation && (
                        <div className="mb-4">
                          <span className="font-semibold text-blue-900">Transportation: </span>
                          <span className="text-gray-600">{campus.transportation}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h5 className="text-xl font-bold text-blue-900 mb-4">Facilities & Programs</h5>
                      <div className="space-y-4">
                        <div>
                          <h6 className="font-semibold text-blue-900 mb-2">Key Facilities:</h6>
                          <div className="grid grid-cols-1 gap-2">
                            {campus.facilities.map((facility, idx) => (
                              <div key={idx} className="flex items-start text-sm">
                                <CheckCircle className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-600">{facility}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        {campus.specialFeatures && (
                          <div>
                            <h6 className="font-semibold text-blue-900 mb-2">Special Features:</h6>
                            <div className="space-y-1">
                              {campus.specialFeatures.map((feature, idx) => (
                                <div key={idx} className="flex items-start text-sm">
                                  <Star className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                                  <span className="text-gray-600">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {campus.programs && (
                    <div className="mt-8 pt-8 border-t border-gray-200">
                      <h5 className="text-xl font-bold text-blue-900 mb-4">Academic Programs</h5>
                      <div className="grid md:grid-cols-2 gap-6">
                        {campus.programs.map((program, idx) => (
                          <div key={idx} className="bg-blue-50 p-4 rounded-lg">
                            <p className="text-gray-700 text-sm">{program}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements & Impact */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-3xl p-12 text-white">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold mb-6">Achievements & Impact</h3>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-blue-100 max-w-4xl mx-auto">
                25 years of transformative education reflected in numbers, success stories,
                and the lasting impact on thousands of lives across rural Rajasthan.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="text-center bg-blue-800 p-6 rounded-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                >
                  <div className="text-yellow-400 mb-4 flex justify-center">
                    {achievement.icon}
                  </div>
                  <div className="text-3xl font-bold mb-2 text-yellow-400">{achievement.number}</div>
                  <div className="text-blue-200 font-semibold mb-2">{achievement.label}</div>
                  <div className="text-blue-300 text-sm">{achievement.description}</div>
                </motion.div>
              ))}
            </div>
            {/* Achievement Gallery */}
            <div className="mt-16 grid md:grid-cols-3 gap-8">
              <div className="bg-blue-800 rounded-2xl p-6 flex flex-col items-center">
                <img src={acedamic} alt="Academic Excellence" className="w-full h-48 object-cover rounded-lg mb-4" />
                <h5 className="text-yellow-400 font-bold text-lg mb-2 text-center">Academic Excellence</h5>
                <p className="text-blue-200 text-sm text-center">Consistent high performance in university examinations</p>
              </div>

              <div className="bg-blue-800 rounded-2xl p-6 flex flex-col items-center">
                <img src={sports} alt="Student Activities" className="w-full h-48 object-cover rounded-lg mb-4" />
                <h5 className="text-yellow-400 font-bold text-lg mb-2 text-center">Student Development</h5>
                <p className="text-blue-200 text-sm text-center">Holistic development through co-curricular activities</p>
              </div>

              <div className="bg-blue-800 rounded-2xl p-6 flex flex-col items-center">
                <img src={modern} alt="Infrastructure" className="w-full h-48 object-cover rounded-lg mb-4" />
                <h5 className="text-yellow-400 font-bold text-lg mb-2 text-center">Excellent Campus</h5>
                <p className="text-blue-200 text-sm text-center">State-of-the-art facilities across all campuses</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Leadership Messages */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">Leadership Vision & Messages</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Visionary leadership that has guided RGVSS through 25 years of growth,
              innovation, and unwavering commitment to educational excellence.
            </p>
          </div>
          <div className="space-y-12">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
              >
                <div className="p-10">
                  <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                      <div className="text-center lg:text-left">
                        {/* Leader Image */}
                        <div className="mb-6">
                          <img  src={leader.image} alt={leader.name}
                          className="w-48 h-48 object-cover rounded-2xl mx-auto lg:mx-0 shadow-lg"/>
                        </div>
                        <h4 className="text-2xl font-bold text-blue-900 mb-2">{leader.name}</h4>
                        <p className="text-yellow-600 font-semibold text-lg mb-2">{leader.position}</p>
                        <p className="text-gray-500 mb-4">{leader.experience}</p>
                        <p className="text-sm text-gray-500 mb-6">{leader.qualifications}</p>
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h6 className="font-semibold text-blue-900 mb-2">Philosophy:</h6>
                          <p className="text-blue-700 italic text-sm">{leader.philosophy}</p>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-2">
                      <div className="mb-8">
                        <h5 className="text-lg font-bold text-blue-900 mb-4">Message:</h5>
                        <blockquote className="text-gray-700 italic leading-relaxed text-lg border-l-4 border-yellow-600 pl-6">
                          "{leader.message}"
                        </blockquote>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h6 className="font-semibold text-blue-900 mb-3">Key Contributions:</h6>
                          <div className="space-y-2">
                            {leader.contributions.map((contribution, idx) => (
                              <div key={idx} className="flex items-start text-sm">
                                <CheckCircle className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-600">{contribution}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h6 className="font-semibold text-blue-900 mb-3">Vision Statement:</h6>
                          <div className="bg-yellow-50 p-4 rounded-lg">
                            <p className="text-gray-700 text-sm italic">{leader.vision}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Institutional Strengths */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">Institutional Strengths</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Core competencies and strategic advantages that set RGVSS apart as a premier
              educational institution in rural Rajasthan.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {institutionalStrengths.map((strength, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-xl"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
              >
                <div className="flex items-center mb-6">
                  <div className="text-blue-900 mr-4">
                    {strength.icon}
                  </div>
                  <h4 className="text-xl font-bold text-blue-900">{strength.title}</h4>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">{strength.description}</p>
                <div className="space-y-2">
                  <h5 className="font-semibold text-blue-900 text-sm">Key Details:</h5>
                  {strength.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start text-sm">
                      <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-600">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">25 Years Journey of Excellence</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              A comprehensive timeline chronicling our silver jubilee journey from a single vision
              to a comprehensive educational institution transforming rural Rajasthan.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-2 bg-gradient-to-b from-blue-900 to-yellow-600"></div>
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center mb-16 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.6 + index * 0.1 }}
              >
                <div
                  className={`bg-white rounded-2xl shadow-xl max-w-lg border-l-4 overflow-hidden ${
                    index % 2 === 0 ? 'mr-12 border-blue-900' : 'ml-12 border-yellow-600'
                  }`}
                >
                  {/* Timeline Image */}
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.event}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="text-yellow-600 font-bold text-2xl mb-3">
                      {item.year}
                    </div>
                    <div className="text-blue-900 font-bold text-xl mb-3">{item.event}</div>
                    <div className="text-gray-600 mb-4 leading-relaxed">{item.description}</div>
                    <div className="bg-blue-50 px-4 py-2 rounded-lg">
                      <div className="text-blue-700 font-semibold text-sm">{item.milestone}</div>
                    </div>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-yellow-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-900 rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Student Life Gallery */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">Student Life & Activities</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Vibrant campus life fostering holistic development through academics,
              sports, cultural activities, and community engagement.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.7 }}
            >
              <img src={Picturesr1} alt="Academic Activities" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h4 className="text-xl font-bold text-blue-900 mb-3">Academic Excellence</h4>
                <p className="text-gray-600 text-sm">Research presentations, seminars, and academic competitions that foster intellectual growth and learning.</p>
              </div>
            </motion.div>
            <motion.div
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.8 }}
            >
              <img src={Picturesr2} alt="Cultural Events" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h4 className="text-xl font-bold text-blue-900 mb-3">Cultural Programs</h4>
                <p className="text-gray-600 text-sm">Rich cultural heritage celebrations, festivals, and artistic performances that preserve tradition.</p>
              </div>
            </motion.div>
            <motion.div
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.9 }}
            >
              <img src={Picturesr3} alt="Sports Activities" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h4 className="text-xl font-bold text-blue-900 mb-3">Sports & Recreation</h4>
                <p className="text-gray-600 text-sm">Comprehensive sports programs promoting physical fitness, teamwork, and competitive spirit.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Future Vision */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.7 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">Future Vision & Initiatives</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Forward-looking initiatives and strategic plans to enhance educational quality,
              embrace innovation, and continue serving the evolving needs of rural education.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {futureVision.map((vision, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl border-t-4 border-blue-900"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.8 + index * 0.1 }}
              >
                <div className="text-blue-900 mb-6 flex justify-center">
                  {vision.icon}
                </div>
                <h4 className="text-xl font-bold text-blue-900 mb-4 text-center">{vision.title}</h4>
                <p className="text-gray-600 leading-relaxed mb-6 text-center">{vision.description}</p>
                <div className="space-y-3">
                  <h5 className="font-semibold text-blue-900 text-sm">Key Initiatives:</h5>
                  {vision.initiatives.map((initiative, idx) => (
                    <div key={idx} className="flex items-start text-sm">
                      <Sparkles className="w-4 h-4 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{initiative}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Affiliations & Recognition */}
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.9 }}
        >
          <section id="affiliations">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-blue-900 mb-6">Affiliations & Recognition</h3>
            <div className="w-24 h-1 bg-yellow-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Proudly affiliated with premier educational bodies, ensuring quality standards,
              credibility, and national recognition for all our academic programs.
            </p>
          </div>
          </section>
          <div className="grid lg:grid-cols-3 gap-8">
            {affiliations.map((affiliation, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 2 + index * 0.1 }}
              >
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-blue-900 mb-2">{affiliation.name}</div>
                  <div className="text-yellow-600 font-semibold text-lg mb-3">{affiliation.fullName}</div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium inline-block">
                    {affiliation.type}
                  </div>
                </div>
                <div className="mb-6">
                  <p className="text-gray-600 text-sm leading-relaxed">{affiliation.description}</p>
                </div>
                <div className="mb-6">
                  <h6 className="font-semibold text-blue-900 mb-2 text-sm">Significance:</h6>
                  <p className="text-gray-600 text-sm">{affiliation.significance}</p>
                </div>
                <div className="mb-6">
                  <h6 className="font-semibold text-blue-900 mb-2 text-sm">Applicable Programs:</h6>
                  <p className="text-gray-600 text-sm">{affiliation.programs}</p>
                </div>
                <div>
                  <h6 className="font-semibold text-blue-900 mb-2 text-sm">Benefits:</h6>
                  <div className="space-y-1">
                    {affiliation.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start text-xs">
                        <CheckCircle className="w-3 h-3 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-8 text-white text-center">
            <h4 className="text-2xl font-bold mb-4">Connect With Us</h4>
            <p className="text-blue-100 mb-6">
              Ready to join our educational family? Contact us to learn more about our programs and admission process.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                <span>7914612667</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                <span>rgvssamarwasi@gmail.com</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;