import React, { useState } from 'react';
import axios from 'axios';
import { X, Layout, FileText, Check, Search, Sparkles, Link, Github, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = ({ closeModal, refreshData }) => {
  const [activeTab, setActiveTab] = useState('project');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // State for Project
  const [project, setProject] = useState({ 
    title: '', 
    desc: '', 
    img: '', 
    live: '', 
    github: '' 
  });

  const skillsList = ["React", "Node.js", "MongoDB", "Express", "Tailwind", "JavaScript", "Python", "Java", "C++", "Firebase", "AWS", "Docker", "TypeScript", "Next.js", "Figma"];

  const filteredSkills = skillsList.filter(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSkillClick = (skill) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const submitProject = async (e) => {
    e.preventDefault();
    if (selectedSkills.length === 0) return alert("Bhai, kam se kam ek skill toh select karo!");

    try {
      // Backend ko data bhej rahe hain
      const finalData = { 
        ...project, 
        description: project.desc, // mapping desc to description
        image: project.img,
        liveLink: project.live,
        githubLink: project.github,
        skills: selectedSkills 
      };
      
      await axios.post('http://localhost:5000/api/projects/add', finalData);
      alert("Project Live Ho Gaya! 🚀");
      refreshData();
      closeModal();
    } catch (err) { 
      console.error(err);
      alert("Server Error! Check Backend Console."); 
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-[100] p-4 font-sans"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
        className="bg-[#0b0f1a] w-full max-w-6xl rounded-[2.5rem] border border-white/10 shadow-[0_0_80px_-15px_rgba(59,130,246,0.5)] overflow-hidden flex flex-col md:flex-row h-[90vh]"
      >
        
        {/* --- Left Sidebar --- */}
        <div className="w-full md:w-80 bg-white/[0.02] p-8 flex flex-col gap-6 border-r border-white/5">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/40">
              <Sparkles size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Admin Studio</h2>
              <p className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em]">Dashboard v2.0</p>
            </div>
          </div>

          <nav className="flex flex-col gap-3">
            <button onClick={() => setActiveTab('project')} className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${activeTab === 'project' ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' : 'text-gray-500 hover:bg-white/5'}`}>
              <Layout size={20}/> <span className="font-semibold">Project Showcase</span>
            </button>
            <button onClick={() => setActiveTab('document')} className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${activeTab === 'document' ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' : 'text-gray-500 hover:bg-white/5'}`}>
              <FileText size={20}/> <span className="font-semibold">Documents</span>
            </button>
          </nav>

          <button onClick={closeModal} className="mt-auto flex items-center gap-3 p-4 text-red-400 hover:bg-red-500/10 rounded-2xl transition-all border border-transparent hover:border-red-500/20">
            <X size={20} /> <span className="font-bold uppercase tracking-widest text-xs">Exit Studio</span>
          </button>
        </div>

        {/* --- Right Content Area --- */}
        <div className="flex-1 p-10 overflow-y-auto custom-scrollbar bg-[#0b0f1a]">
          <AnimatePresence mode="wait">
            {activeTab === 'project' ? (
              <motion.div key="project" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-10">
                
                <header>
                  <h3 className="text-4xl font-black text-white mb-2">Create Project</h3>
                  <p className="text-gray-500 font-medium">Ship your latest work to the world.</p>
                </header>

                <form onSubmit={submitProject} className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    
                    {/* Basic Info */}
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Project Name</label>
                        <input type="text" placeholder="e.g. Crypto Dashboard" className="w-full bg-white/[0.03] border border-white/10 p-5 rounded-3xl focus:ring-4 focus:ring-blue-500/10 outline-none focus:border-blue-500/50 transition-all text-white placeholder:text-gray-700 font-medium" 
                          onChange={(e) => setProject({...project, title: e.target.value})} required />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">The Story</label>
                        <textarea placeholder="Explain the problem you solved..." className="w-full bg-white/[0.03] border border-white/10 p-5 rounded-3xl h-48 focus:ring-4 focus:ring-blue-500/10 outline-none focus:border-blue-500/50 transition-all text-white placeholder:text-gray-700 resize-none font-medium"
                          onChange={(e) => setProject({...project, desc: e.target.value})} required />
                      </div>
                    </div>

                    {/* Interactive Skill Picker */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 flex flex-col">
                      <div className="flex items-center justify-between mb-6">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Tech Stack</label>
                        <div className="flex items-center bg-black/40 rounded-full px-4 py-2 border border-white/5">
                          <Search size={14} className="text-gray-600 mr-2" />
                          <input type="text" placeholder="Filter..." className="bg-transparent border-none text-xs outline-none w-24 text-white font-bold" onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                        {filteredSkills.map(skill => (
                          <motion.button 
                            key={skill} type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}
                            onClick={() => handleSkillClick(skill)}
                            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center gap-2 border ${selectedSkills.includes(skill) ? 'bg-blue-600 border-blue-400 text-white shadow-[0_10px_20px_-5px_rgba(59,130,246,0.5)]' : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20 hover:text-white'}`}
                          >
                            {selectedSkills.includes(skill) && <Check size={12} strokeWidth={4} />}
                            {skill}
                          </motion.button>
                        ))}
                      </div>

                      {selectedSkills.length > 0 && (
                         <div className="mt-6 pt-6 border-t border-white/5">
                            <p className="text-[10px] text-blue-500 font-bold uppercase mb-3">Currently Selected:</p>
                            <div className="flex flex-wrap gap-2">
                               {selectedSkills.map(s => <span key={s} className="bg-blue-500/10 text-blue-400 text-[10px] px-3 py-1 rounded-full border border-blue-500/20 font-bold">{s}</span>)}
                            </div>
                         </div>
                      )}
                    </div>
                  </div>

                  {/* Links with Icons */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="relative group">
                      <ImageIcon className="absolute left-5 top-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
                      <input type="text" placeholder="Image URL" className="w-full bg-white/[0.03] border border-white/10 p-5 pl-14 rounded-3xl text-sm outline-none focus:border-blue-500/50 transition-all text-white font-medium" 
                        onChange={(e) => setProject({...project, img: e.target.value})} />
                    </div>
                    <div className="relative group">
                      <Link className="absolute left-5 top-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
                      <input type="text" placeholder="Live Demo Link" className="w-full bg-white/[0.03] border border-white/10 p-5 pl-14 rounded-3xl text-sm outline-none focus:border-blue-500/50 transition-all text-white font-medium" 
                        onChange={(e) => setProject({...project, live: e.target.value})} />
                    </div>
                    <div className="relative group">
                      <Github className="absolute left-5 top-5 text-gray-600 group-focus-within:text-blue-500 transition-colors" size={18} />
                      <input type="text" placeholder="Source Code URL" className="w-full bg-white/[0.03] border border-white/10 p-5 pl-14 rounded-3xl text-sm outline-none focus:border-blue-500/50 transition-all text-white font-medium" 
                        onChange={(e) => setProject({...project, github: e.target.value})} />
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white p-6 rounded-[2rem] font-black text-xl tracking-[0.1em] shadow-2xl shadow-blue-900/20 transform hover:-translate-y-2 transition-all active:scale-95 duration-500">
                    PUBLISH PROJECT
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div key="doc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center h-full text-center space-y-4">
                 <div className="p-6 bg-white/5 rounded-full"><FileText size={48} className="text-gray-700" /></div>
                 <h2 className="text-2xl font-bold">Document Vault</h2>
                 <p className="text-gray-500 max-w-xs">Manage your resumes and certificates here. Coming soon.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Admin;