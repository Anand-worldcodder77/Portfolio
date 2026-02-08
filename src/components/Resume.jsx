import React from 'react';

const Resume = () => {
  return (
    <section className="py-20 bg-gray-800 text-white text-center">
      <h2 className="text-4xl font-bold mb-10">My Resume</h2>
      <div className="max-w-4xl mx-auto border-4 border-gray-700 rounded-lg overflow-hidden shadow-2xl">
        {/* Iframe se PDF front par hi dikhega */}
        <iframe
          src="/resume.pdf" // Apni PDF file 'public' folder mein rakhna
          title="Resume"
          width="100%"
          height="600px"
          className="bg-white"
        ></iframe>
      </div>
    </section>
  );
};

export default Resume;