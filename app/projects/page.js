"use client";

import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';

// EXAMPLE PROJECTS - Replace with your actual projects
// Each project can have multiple types of links:
// - type: 'document' - for PDFs and downloadable files (shows FileText icon)
// - type: 'audio' - for MP3 files (displays embedded audio player)
// - type: 'external' - for external websites (shows ExternalLink icon)

const projects = [
  {
    title: 'Music Composition: Ein Liebestanz Finale',
    description:
      'A musical composition and performance piece. This project showcases original work with accompanying documentation and audio recording.',
    links: [
      // Files located in: public/music-composition/
      { label: 'Score PDF', url: '/music-composition/Ein-Liebestanz-Finale.pdf', type: 'document' },
      { label: 'Audio Recording', url: '/music-composition/Ein-Liebestanz-Finale-Audio.mp3', type: 'audio' },
    ],
  },

  {
    title: 'Omakase at home',
    description:
      'My attempts at becoming an Omakase chef, serving a 17-course meal to family and friends. (Basically an excuse to buy an expensive knife)',
    links: [
      // Files located in: public/omakase/
      { label: 'First Omakase Menu', url: '/omakase/Omakase-Menu.pdf', type: 'document' },
      { label: 'Second Omakase Menu', url: '/omakase/Omakase-Menu-Edition-2.pdf', type: 'document' },
    ],
  },


  // EXAMPLE PROJECTS - Add your own projects below
  // {
  //   title: 'Web Application Development',
  //   description:
  //     'A full-stack web application built with modern technologies, featuring real-time data processing, user authentication, and a responsive design that works seamlessly across all devices.',
  //   links: [
  //     // Place files in public/project-2/
  //     { label: 'Project Report', url: '/project-2/project-report.pdf', type: 'document' },
  //     { label: 'Technical Specs', url: '/project-2/technical-specs.pdf', type: 'document' },
  //     { label: 'Demo Walkthrough', url: '/project-2/demo-audio.mp3', type: 'audio' },
  //   ],
  // },
];

export default function Projects() {
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold text-dark-grey mb-4">My Projects</h1>
          <p className="text-xl text-gray-700 leading-relaxed max-w-3xl">
            A collection of personal projects I've done over the years.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              links={project.links}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
