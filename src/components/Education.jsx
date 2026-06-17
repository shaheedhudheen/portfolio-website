import React from 'react';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="scroll-mt-24">
      <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-8">Education</h2>
      <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100">
        <div className="flex items-start gap-4">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 hidden sm:block">
            <GraduationCap className="w-6 h-6 text-gray-700" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Bachelor of Technology – Computer Science & Engineering</h3>
            <div className="text-gray-600 font-medium mt-1 mb-3">Cochin University of Science and Technology, Kochi</div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold">
              CGPA: 7.0 (First Class)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
