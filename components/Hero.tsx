
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative py-20 lg:py-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:w-2/3">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            Senior Salesforce Developer
          </span>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
            Architecting Scalable <span className="text-blue-600">Enterprise Solutions</span> on Salesforce.
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl">
            Passionate about building robust, high-performance systems. Expert in Apex design patterns, 
            modern Lightning Web Components, and seamless third-party integrations.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">
              View My Work
            </a>
            <a href="#ai-assistant" className="px-8 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:border-blue-400 hover:text-blue-600 transition-all flex items-center">
              <span className="mr-2">✨</span> Ask My AI Assistant
            </a>
          </div>
        </div>
      </div>
      
      {/* Abstract Background Decoration */}
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50 z-0"></div>
    </section>
  );
};

export default Hero;
