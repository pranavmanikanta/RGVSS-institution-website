import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { DocumentTextIcon, EyeIcon } from '@heroicons/react/24/outline';
import MDSU from './MDSU.jpg';
import NCTE1 from './NCTE.jpg';
import RBSE from './RBSE.jpg';
import RGVSS from './RGVSS.jpg';

const Affiliation: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);

  const documents = [
    {
      id: 'mdsu',
      title: 'MDSU Affiliation Certificate',
      organization: 'Maharishi Dayanand Saraswati University',
      year: '2005',
      preview: MDSU,
      description: 'Official affiliation certificate from MDSU for undergraduate and postgraduate programs.',
    },
    {
      id: 'ncte',
      title: 'NCTE Recognition Certificate',
      organization: 'National Council for Teacher Education',
      year: '2008',
      preview: NCTE1,
      description: 'Recognition certificate for B.Ed and teacher training programs.',
    },
    {
      id: 'rbse',
      title: 'RBSE Affiliation Letter',
      organization: 'Rajasthan Board of Secondary Education',
      year: '2003',
      preview: RBSE,
      description: 'Affiliation certificate for secondary and higher secondary education.',
    },
    
  ];

  return (
    <section id="affiliation" className="py-20 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Affiliation & Recognition
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our institution is officially recognized and affiliated with prestigious educational bodies
          </p>
        </motion.div>

        {/* Document Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {documents.map((doc, index) => (
            <motion.div
              key={doc.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
            >
              <div className="relative">
                {doc.isPdf ? (
                  <div className="w-full h-48 bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
                    <div className="text-center">
                      <DocumentTextIcon className="h-16 w-16 text-red-600 mx-auto mb-2" />
                      <p className="text-red-800 text-sm font-medium">PDF Certificate</p>
                    </div>
                  </div>
                ) : (
                  <img
                    src={doc.preview}
                    alt={doc.title}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                            <div class="text-center">
                              <svg class="h-16 w-16 text-blue-600 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              <p class="text-blue-800 text-sm font-medium">Certificate Image</p>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                )}
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-gray-700">
                  {doc.isPdf ? 'PDF' : 'Certificate'}
                </div>
                <div className="absolute inset-0 bg-blue-900/80 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setSelectedDocument(doc.id)}
                    className="bg-white text-blue-900 px-6 py-2 rounded-lg font-semibold flex items-center space-x-2 hover:bg-gray-100 transition-colors"
                  >
                    <EyeIcon className="h-5 w-5" />
                    <span>View Document</span>
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start space-x-3 mb-4">
                  <DocumentTextIcon className="h-6 w-6 text-blue-900 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-blue-900 mb-1">
                      {doc.title}
                    </h3>
                    <p className="text-gray-600 text-sm font-medium">
                      {doc.organization}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm mb-4">{doc.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-600 font-semibold">Year: {doc.year}</span>
                  <button
                    onClick={() => setSelectedDocument(doc.id)}
                    className="text-blue-900 hover:text-blue-700 font-medium text-sm"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Recognition Summary */}
        <motion.div
          className="bg-blue-900 text-white rounded-xl p-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-6">Recognition Highlights</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">25+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">4</div>
              <div className="text-sm">Major Affiliations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">100%</div>
              <div className="text-sm">Compliant Programs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">3</div>
              <div className="text-sm">Active Campuses</div>
            </div>
          </div>
        </motion.div>

        {/* Document Viewer Modal */}
        {selectedDocument && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedDocument(null)}
          >
            <motion.div
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900">
                      {documents.find(d => d.id === selectedDocument)?.title}
                    </h3>
                    <p className="text-gray-600">
                      {documents.find(d => d.id === selectedDocument)?.organization}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedDocument(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                  >
                    ×
                  </button>
                </div>
                {documents.find(d => d.id === selectedDocument)?.isPdf ? (
                  <div className="w-full h-96 bg-gradient-to-br from-red-50 to-red-100 rounded-lg flex items-center justify-center mb-4 border-2 border-red-200">
                    <div className="text-center">
                      <DocumentTextIcon className="h-24 w-24 text-red-600 mx-auto mb-4" />
                      <p className="text-red-800 text-lg font-semibold mb-2">PDF Certificate</p>
                      <p className="text-red-600 mb-4">Click download to view the full certificate</p>
                      <a 
                        href={documents.find(d => d.id === selectedDocument)?.preview}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors inline-block"
                      >
                        Open PDF in New Tab
                      </a>
                    </div>
                  </div>
                ) : documents.find(d => d.id === selectedDocument)?.preview ? (
                  <img
                    src={documents.find(d => d.id === selectedDocument)?.preview}
                    alt="Document preview"
                    className="w-full max-h-96 object-contain rounded-lg mb-4 border"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-96 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center mb-4 border-2 border-blue-200">
                            <div class="text-center">
                              <svg class="h-24 w-24 text-blue-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              <p class="text-blue-800 text-lg font-semibold">Certificate Image</p>
                              <p class="text-blue-600">Image could not be loaded</p>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <DocumentTextIcon className="h-20 w-20 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-4">Certificate Image</p>
                    </div>
                  </div>
                )}
                <p className="text-gray-700 mb-4">
                  {documents.find(d => d.id === selectedDocument)?.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Year: {documents.find(d => d.id === selectedDocument)?.year}
                  </span>
                  <a
                    href={documents.find(d => d.id === selectedDocument)?.preview}
                    download
                    className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    Download {documents.find(d => d.id === selectedDocument)?.isPdf ? 'PDF' : 'Certificate'}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Affiliation;