import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProjectCard from './ProjectCard';
import { Plus, X, Check, Search } from 'lucide-react';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  
  const [newProject, setNewProject] = useState({
    title: '', description: '', image: '', liveLink: '', githubLink: ''
  });

  const skillsList = ["React", "Node.js", "MongoDB", "Express", "Tailwind", "JavaScript", "Python", "Java", "Firebase", "AWS"];

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/projects');
      setProjects(res.data);
    } catch (err) { console.error("Error fetching projects", err); }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleSkillToggle = (skill) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedSkills.length === 0) return alert("Please select at least one skill!");

    try {
      const formattedProject = {
        ...newProject,
        skills: selectedSkills // Direct array bhej rahe hain
      };
      await axios.post('http://localhost:5000/api/projects/add', formattedProject);
      
      // Reset logic
      setShowModal(false);
      setNewProject({ title: '', description: '', image: '', liveLink: '', githubLink: '' });
      setSelectedSkills([]);
      fetchProjects();
    } catch (err) { alert("Error adding project"); }
  };

  return (
    <section className="py-20 bg-[#0f172a] px-6 relative min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-white">
            Featured <span className="text-blue-500">Projects</span>
          </h2>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20"
          >
            <Plus size={20} /> Add New Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </div>

      {/* --- Interactive Modal --- */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#111827] w-full max-w-3xl p-8 rounded-[2rem] relative border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white transition">
              <X size={28} />
            </button>
            
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
               <Plus className="text-blue-500" /> New Masterpiece
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Side: Inputs */}
                <div className="space-y-4">
                  <input placeholder="Project Title" className="w-full p-4 bg-white/5 rounded-xl border border-white/10 text-white outline-none focus:border-blue-500 transition" 
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})} required />
                  
                  <textarea placeholder="Briefly explain your work..." className="w-full p-4 bg-white/5 rounded-xl border border-white/10 text-white h-40 outline-none focus:border-blue-500 transition resize-none" 
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})} required />
                </div>

                {/* Right Side: Interactive Skill Selector */}
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Select Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {skillsList.map(skill => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleSkillToggle(skill)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold border transition-all ${selectedSkills.includes(skill) ? 'bg-blue-600 border-blue-500 text-white' : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30'}`}
                      >
                        {selectedSkills.includes(skill) && <Check size={12} className="inline mr-1" />} {skill}
                      </button>
                    ))}
                  </div>
                  {selectedSkills.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <p className="text-[10px] text-blue-400 font-bold uppercase">Ready to ship:</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {selectedSkills.map(s => <span key={s} className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-md">{s}</span>)}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Links */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input placeholder="Image URL" className="p-4 bg-white/5 rounded-xl border border-white/10 text-white outline-none focus:border-blue-500" onChange={(e) => setNewProject({...newProject, image: e.target.value})} />
                <input placeholder="Live Link" className="p-4 bg-white/5 rounded-xl border border-white/10 text-white outline-none focus:border-blue-500" onChange={(e) => setNewProject({...newProject, liveLink: e.target.value})} />
                <input placeholder="GitHub Link" className="p-4 bg-white/5 rounded-xl border border-white/10 text-white outline-none focus:border-blue-500" onChange={(e) => setNewProject({...newProject, githubLink: e.target.value})} />
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl hover:shadow-blue-500/20 text-white p-5 rounded-2xl font-black text-lg transition-all active:scale-[0.98]">
                DEPLOY TO PORTFOLIO
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;