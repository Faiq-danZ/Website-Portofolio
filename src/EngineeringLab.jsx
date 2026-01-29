import React from "react";
import { motion } from "framer-motion";
import { Github, Play } from "lucide-react";

const EngineeringLab = () => {
  const labProjects = [
    {
      id: 1,
      title: "6-DOF Robot Arm Manipulator",
      description:
        "Advanced robotic arm with 6 degrees of freedom, featuring precision control and real-time path planning for complex manipulation tasks.",
      technologies: ["ROS2", "MoveIt", "Python", "3D Printing"],
      image:
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80",
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      id: 2,
      title: "Smart Greenhouse IoT System",
      description:
        "Intelligent environmental monitoring and control system with real-time data collection, cloud synchronization, and automated growth optimization.",
      technologies: ["ESP32", "MQTT", "Grafana", "Sensors"],
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      id: 3,
      title: "Real-time YOLOv8 Pedestrian Detection",
      description:
        "Edge-deployed AI inference system for real-time object detection, optimized for embedded hardware with GPU acceleration.",
      technologies: ["PyTorch", "OpenCV", "CUDA", "Edge AI"],
      image:
        "https://images.unsplash.com/photo-1555949519-2f4b104acf4b?auto=format&fit=crop&w=600&q=80",
      github: "https://github.com",
      demo: "https://demo.com",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="min-h-screen bg-[#0a0a0a] py-20 px-4 md:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient glow effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-5"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-5"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyan-400">The Lab</span>
            <span className="text-gray-600"> :: </span>
            <span className="text-white">Engineering Builds</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Physical hardware builds and cutting-edge AI implementations that
            bridge the gap between theory and tangible innovation.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {labProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative h-full rounded-lg overflow-hidden bg-slate-900/50 backdrop-blur-md border border-cyan-900/30 transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-[0_0_25px_-5px_rgba(6,182,212,0.6)] group-hover:-translate-y-2 group-hover:scale-[1.02]">
                {/* Image Area */}
                <div className="relative h-48 md:h-56 overflow-hidden bg-slate-800/50 border-b border-cyan-900/20 group-hover:border-cyan-400/30 transition-colors duration-300">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  {/* Image overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                </div>

                {/* Content Area */}
                <div className="p-5 md:p-6 flex flex-col h-full">
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors duration-300 line-clamp-2">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm md:text-base mb-4 flex-grow line-clamp-3 group-hover:text-gray-300 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs md:text-sm rounded-full bg-cyan-900/30 text-cyan-300 border border-cyan-700/50 group-hover:bg-cyan-900/50 group-hover:border-cyan-500 group-hover:text-cyan-200 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-cyan-900/20 group-hover:border-cyan-500/30 transition-colors duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-cyan-500/10 border border-cyan-600/30 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:text-cyan-200 transition-all duration-300 text-sm font-medium group/btn"
                    >
                      <Github size={16} />
                      <span className="hidden sm:inline">Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-blue-500/10 border border-blue-600/30 text-blue-300 hover:bg-blue-500/20 hover:border-blue-400 hover:text-blue-200 transition-all duration-300 text-sm font-medium group/btn"
                    >
                      <Play size={16} />
                      <span className="hidden sm:inline">Demo</span>
                    </a>
                  </div>
                </div>

                {/* Corner accent glow on hover */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-400 rounded-full blur-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative bottom accent */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default EngineeringLab;
