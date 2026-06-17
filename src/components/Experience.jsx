import React from 'react';

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "Cybersapient Technologies",
    period: "2025 – 2026",
    bullets: [
      "Built P2P marketplace supporting web (Next.js) and mobile (React Native) interfaces via a Node.js/Express backend.",
      "Streamlined onboarding and implemented secure, role-based authentication (Buyers/Sellers).",
      "Enabled complex location-based queries by building property listing functionality with PostgreSQL/PostGIS.",
      "Boosted search responsiveness and data accessibility by integrating Elasticsearch.",
      "Enhanced location-based navigation and UX via interactive mapping APIs."
    ]
  },
  {
    role: "Junior Software Developer",
    company: "Inskade Technologies Pvt. Ltd.",
    period: "2024 – 2025",
    bullets: [
      "Deployed scalable client-facing application to live production through full SDLC.",
      "Built responsive, reusable UI components ensuring cross-device compatibility.",
      "Resolved 20+ software defects and delivered new feature modules to boost reliability.",
      "Optimized system performance by refactoring core architecture and data processing logic.",
      "Authored technical documentation, cutting developer onboarding time by 20%."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-24">
      <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-8">Experience</h2>
      <div className="space-y-12 border-l border-gray-200 ml-3 md:ml-0 md:border-none md:space-y-16">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8 md:pl-0 md:grid md:grid-cols-4 md:gap-8 group">
            {/* Timeline dot for mobile */}
            <div className="absolute w-3 h-3 bg-gray-300 rounded-full -left-[6.5px] top-1.5 md:hidden group-hover:bg-black transition-colors"></div>
            
            <div className="md:col-span-1 mb-2 md:mb-0">
              <span className="text-sm text-gray-500 font-medium">{exp.period}</span>
            </div>
            <div className="md:col-span-3">
              <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
              <div className="text-gray-600 font-medium mb-4">{exp.company}</div>
              <ul className="list-none space-y-2">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="text-gray-600 flex items-start">
                    <span className="text-gray-400 mr-2 mt-1.5 text-xs">◆</span>
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
