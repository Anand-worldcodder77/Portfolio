import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react'; // Icons ke liye

const ProjectCard = ({ project }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-[#1e293b] rounded-xl overflow-hidden shadow-xl border border-gray-700"
    >
      <img 
        src={project.image || "https://via.placeholder.com/400x200"} 
        alt={project.title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.skills?.map((skill, index) => (
            <span key={index} className="text-xs bg-blue-900 text-blue-300 px-2 py-1 rounded">
              {skill}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
            <Github size={20} />
          </a>
          <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-400 font-medium flex items-center gap-1">
            Live Demo <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;