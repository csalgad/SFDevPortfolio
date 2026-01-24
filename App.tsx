
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import GeminiAssistant from './components/GeminiAssistant';
import { PROJECTS, SKILLS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Projects Grid */}
        <section id="projects" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Core Projects</h2>
                <p className="text-slate-600 max-w-xl">
                  Deep-dive into my expertise across frontend, backend architecture, and third-party integrations.
                </p>
              </div>
              <div className="text-sm font-medium text-blue-600 border-b-2 border-blue-600 pb-1">
                3 Key Showcase Projects
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 bg-slate-50 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Technical Arsenal</h2>
              <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              {SKILLS.map((skill, i) => (
                <div 
                  key={i} 
                  className="px-6 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex items-center space-x-3 group"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform"></div>
                  <span className="text-slate-700 font-semibold">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Assistant Section */}
        <GeminiAssistant />

        {/* Call to Action */}
        <section className="py-20 bg-blue-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Need a Senior Salesforce Architect?</h2>
            <p className="text-blue-100 mb-10 text-lg">
              I specialize in complex migrations, performance optimization, and enterprise-grade automation. 
              Let's talk about how I can bring value to your team.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="mailto:hire@example.com" className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all">
                Send an Email
              </a>
              <a href="https://linkedin.com/in/example" className="px-10 py-4 bg-blue-700 text-white border border-blue-500 rounded-xl font-bold hover:bg-blue-800 transition-all">
                LinkedIn Profile
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-12 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">SF</div>
              <span className="text-lg font-bold text-white tracking-tight">Salesforce Senior Dev</span>
            </div>
            <div className="flex space-x-8 text-sm font-medium">
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">Trailhead</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
            <p className="text-xs">
              &copy; {new Date().getFullYear()} Senior Salesforce Developer Portfolio. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
