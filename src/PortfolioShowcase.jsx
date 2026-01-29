import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  Cpu,
  Award,
  ExternalLink,
  Github,
  Brain,
  Code2,
  Cog,
  Trophy,
  Medal,
  Star,
  ChevronRight,
} from "lucide-react";
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiArduino,
  SiRaspberrypi,
  SiEspressif,
  SiStmicroelectronics,
  SiTensorflow,
  SiPytorch,
  SiOpencv,
  SiScikitlearn,
  SiReact,
  SiTailwindcss,
  SiRos,
  SiGit,
} from "react-icons/si";

// ============ DATA ============

const projectsData = [
  {
    id: 1,
    title: "Autonomous Mobile Robot",
    description:
      "Robot otonom dengan navigasi SLAM dan obstacle avoidance menggunakan LiDAR dan computer vision.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    tags: ["ROS2", "Python", "SLAM", "OpenCV"],
    category: "Robotics",
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "AI-Powered Sorting Arm",
    description:
      "Lengan robotik dengan deep learning untuk klasifikasi dan sorting objek secara real-time.",
    image:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    tags: ["PyTorch", "Arduino", "TensorFlow", "C++"],
    category: "AI Research",
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Smart IoT Monitoring",
    description:
      "Sistem monitoring lingkungan berbasis IoT dengan dashboard real-time dan machine learning prediction.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    tags: ["ESP32", "React", "Node.js", "MongoDB"],
    category: "IoT",
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Computer Vision Research",
    description:
      "Penelitian object detection dan semantic segmentation untuk aplikasi autonomous driving.",
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=800&q=80",
    tags: ["YOLO", "Python", "OpenCV", "CUDA"],
    category: "AI Research",
    link: "#",
    github: "#",
  },
];

const techStackData = {
  Languages: [
    { name: "Python", icon: SiPython, level: 90 },
    { name: "C++", icon: SiCplusplus, level: 75 },
    { name: "JavaScript", icon: SiJavascript, level: 85 },
    { name: "TypeScript", icon: SiTypescript, level: 70 },
  ],
  Hardware: [
    { name: "Arduino", icon: SiArduino, level: 90 },
    { name: "Raspberry Pi", icon: SiRaspberrypi, level: 85 },
    { name: "ESP32", icon: SiEspressif, level: 80 },
    { name: "STM32", icon: SiStmicroelectronics, level: 65 },
  ],
  "AI/ML": [
    { name: "TensorFlow", icon: SiTensorflow, level: 80 },
    { name: "PyTorch", icon: SiPytorch, level: 85 },
    { name: "OpenCV", icon: SiOpencv, level: 90 },
    { name: "Scikit-learn", icon: SiScikitlearn, level: 75 },
  ],
  "Web & Tools": [
    { name: "React", icon: SiReact, level: 85 },
    { name: "Tailwind CSS", icon: SiTailwindcss, level: 90 },
    { name: "ROS2", icon: SiRos, level: 80 },
    { name: "Git", icon: SiGit, level: 85 },
  ],
};

const credentialsData = [
  {
    id: 1,
    title: "Juara 1 Lomba Robotik Nasional",
    issuer: "Kemenristekdikti",
    year: "2025",
    type: "gold",
    icon: Trophy,
  },
  {
    id: 2,
    title: "Best Innovation Award - Hackathon AI",
    issuer: "Google Developer Student Club",
    year: "2025",
    type: "gold",
    icon: Star,
  },
  {
    id: 3,
    title: "Sertifikat Machine Learning Path",
    issuer: "Dicoding Indonesia",
    year: "2024",
    type: "silver",
    icon: Medal,
  },
  {
    id: 4,
    title: "Finalis Kontes Robot Indonesia",
    issuer: "Politeknik Negeri",
    year: "2024",
    type: "silver",
    icon: Award,
  },
  {
    id: 5,
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    year: "2024",
    type: "bronze",
    icon: Medal,
  },
  {
    id: 6,
    title: "ROS2 Professional Certification",
    issuer: "Open Robotics",
    year: "2024",
    type: "bronze",
    icon: Award,
  },
];

// ============ TAB CONFIG ============

const tabs = [
  { id: "projects", label: "Projects & Research", icon: Rocket },
  { id: "techstack", label: "Tech Stack", icon: Cpu },
  { id: "credentials", label: "Certificates & Awards", icon: Award },
];

// ============ COMPONENTS ============

const ProjectCard = ({ project }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    whileHover={{ y: -5, scale: 1.02 }}
    className="group relative bg-slate-900/60 backdrop-blur-sm border border-slate-700/50 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
  >
    {/* Image */}
    <div className="relative h-40 overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

      {/* Category Badge */}
      <span className="absolute top-3 left-3 px-2 py-1 text-xs font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full">
        {project.category}
      </span>

      {/* Links */}
      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <a
          href={project.github}
          className="p-1.5 bg-slate-900/80 backdrop-blur-sm rounded-lg text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <Github size={16} />
        </a>
        <a
          href={project.link}
          className="p-1.5 bg-slate-900/80 backdrop-blur-sm rounded-lg text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <ExternalLink size={16} />
        </a>
      </div>
    </div>

    {/* Content */}
    <div className="p-4 space-y-3">
      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 pt-2">
        {project.tags.map((tag, idx) => (
          <span
            key={idx}
            className="px-2 py-0.5 text-xs bg-slate-800 text-cyan-400 rounded-md border border-slate-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const TechStackView = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="grid grid-cols-1 md:grid-cols-2 gap-6"
  >
    {Object.entries(techStackData).map(([category, items]) => (
      <div
        key={category}
        className="bg-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-5 hover:border-cyan-500/30 transition-all duration-300"
      >
        <h3 className="text-cyan-400 font-mono text-sm tracking-wider mb-4 flex items-center gap-2">
          <Cog size={16} className="animate-spin-slow" />
          {category}
        </h3>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-3">
                    <IconComponent className="text-2xl text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,1)] transition-all duration-300" />
                    <span className="text-white text-sm font-medium group-hover:text-cyan-300 transition-colors">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">
                    {item.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden ml-9">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.level}%` }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    ))}
  </motion.div>
);

const CredentialsView = () => {
  const getBorderColor = (type) => {
    switch (type) {
      case "gold":
        return "border-yellow-500/60 hover:border-yellow-400";
      case "silver":
        return "border-slate-400/60 hover:border-slate-300";
      case "bronze":
        return "border-amber-700/60 hover:border-amber-600";
      default:
        return "border-slate-600/60";
    }
  };

  const getBgGlow = (type) => {
    switch (type) {
      case "gold":
        return "hover:shadow-yellow-500/20";
      case "silver":
        return "hover:shadow-slate-400/20";
      case "bronze":
        return "hover:shadow-amber-700/20";
      default:
        return "";
    }
  };

  const getIconColor = (type) => {
    switch (type) {
      case "gold":
        return "text-yellow-400";
      case "silver":
        return "text-slate-300";
      case "bronze":
        return "text-amber-600";
      default:
        return "text-cyan-400";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {credentialsData.map((credential, idx) => {
        const Icon = credential.icon;
        return (
          <motion.div
            key={credential.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className={`group relative bg-slate-900/50 backdrop-blur-sm border-l-4 ${getBorderColor(credential.type)} rounded-lg p-4 hover:shadow-lg ${getBgGlow(credential.type)} transition-all duration-300`}
          >
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div
                className={`p-2.5 rounded-lg bg-slate-800/80 ${getIconColor(credential.type)}`}
              >
                <Icon size={24} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-semibold text-sm group-hover:text-cyan-300 transition-colors truncate">
                  {credential.title}
                </h4>
                <p className="text-slate-400 text-xs mt-1">
                  {credential.issuer}
                </p>
                <span className="inline-block mt-2 px-2 py-0.5 text-xs font-mono bg-slate-800 text-slate-300 rounded">
                  {credential.year}
                </span>
              </div>

              {/* Arrow */}
              <ChevronRight
                size={18}
                className="text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all"
              />
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

// ============ MAIN COMPONENT ============

const PortfolioShowcase = () => {
  const [activeTab, setActiveTab] = useState("projects");

  const renderContent = () => {
    switch (activeTab) {
      case "projects":
        return (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        );
      case "techstack":
        return <TechStackView key="techstack" />;
      case "credentials":
        return <CredentialsView key="credentials" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="showcase"
      className="py-20 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #020617 0%, #0f172a 50%, #020617 100%)",
      }}
    >
      {/* ========== LAYER 1: ACTIVE CIRCUIT SUBSTRATE ========== */}

      {/* Circuit Board Pattern SVG */}
      <div className="absolute inset-0 opacity-[0.08]">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="circuitPattern"
              patternUnits="userSpaceOnUse"
              width="120"
              height="120"
            >
              {/* Main circuit traces */}
              <path
                d="M0 60 L30 60 L40 50 L80 50 L90 60 L120 60"
                stroke="#22d3ee"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M60 0 L60 30 L50 40 L50 80 L60 90 L60 120"
                stroke="#22d3ee"
                strokeWidth="1"
                fill="none"
              />
              {/* Diagonal traces */}
              <path
                d="M10 10 L30 30 M90 90 L110 110"
                stroke="#06b6d4"
                strokeWidth="0.5"
                fill="none"
              />
              <path
                d="M110 10 L90 30 M30 90 L10 110"
                stroke="#06b6d4"
                strokeWidth="0.5"
                fill="none"
              />
              {/* Connection nodes */}
              <circle cx="40" cy="50" r="3" fill="#22d3ee" />
              <circle cx="80" cy="50" r="3" fill="#22d3ee" />
              <circle cx="50" cy="40" r="3" fill="#22d3ee" />
              <circle cx="50" cy="80" r="3" fill="#22d3ee" />
              <circle cx="60" cy="60" r="4" fill="#06b6d4" />
              {/* Small component rectangles */}
              <rect x="15" y="58" width="10" height="4" fill="#0e7490" rx="1" />
              <rect x="95" y="58" width="10" height="4" fill="#0e7490" rx="1" />
              <rect x="58" y="15" width="4" height="10" fill="#0e7490" rx="1" />
              <rect x="58" y="95" width="4" height="10" fill="#0e7490" rx="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuitPattern)" />
        </svg>
      </div>

      {/* Pulsing Glow Nodes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-cyan-400"
            style={{
              left: `${15 + (i % 4) * 25}%`,
              top: `${20 + Math.floor(i / 4) * 60}%`,
              boxShadow: "0 0 15px 5px rgba(34, 211, 238, 0.4)",
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Animated Circuit Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <style>{`
            @keyframes dashMove {
              0% { stroke-dashoffset: 200; }
              100% { stroke-dashoffset: 0; }
            }
            .animated-line {
              stroke: url(#lineGradient);
              stroke-width: 1.5;
              fill: none;
              stroke-dasharray: 10, 40;
              animation: dashMove 3s linear infinite;
            }
          `}</style>
        </defs>
        <path
          className="animated-line"
          d="M0 200 Q300 180 600 200 T1200 180"
          style={{ animationDelay: "0s" }}
        />
        <path
          className="animated-line"
          d="M0 400 Q400 420 800 400 T1200 420"
          style={{ animationDelay: "1s" }}
        />
        <path
          className="animated-line"
          d="M0 600 Q350 580 700 600 T1200 580"
          style={{ animationDelay: "2s" }}
        />
      </svg>

      {/* ========== VIGNETTE EFFECT ========== */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(2, 6, 23, 0.7) 100%)",
        }}
      />

      {/* ========== MAIN CONTENT CONTAINER ========== */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-xs font-mono tracking-wider mb-4">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
            COMMAND DECK
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Portfolio{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Showcase
            </span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Jelajahi proyek, tech stack, dan pencapaian saya dalam satu tampilan
            interaktif.
          </p>
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm
                  backdrop-blur-sm border transition-all duration-300
                  ${
                    isActive
                      ? "bg-cyan-500/20 border-cyan-500/60 text-cyan-300 shadow-lg shadow-cyan-500/20"
                      : "bg-slate-800/40 border-slate-700/50 text-slate-400 hover:text-white hover:border-slate-600"
                  }
                `}
              >
                <Icon
                  size={18}
                  className={isActive ? "text-cyan-400" : "text-slate-500"}
                />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* ========== LAYER 2: THE GLASS CONSOLE SURFACE ========== */}
        <div className="relative">
          {/* Glow underneath the glass */}
          <div
            className="absolute -inset-4 rounded-3xl opacity-60 blur-xl pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(6, 182, 212, 0.15) 0%, transparent 70%)",
            }}
          />

          {/* The Glass Container */}
          <div className="relative bg-white/[0.03] backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 shadow-[0_10px_60px_-15px_rgba(6,182,212,0.25)]">
            {/* Top Edge Reflection (light hitting glass) */}
            <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full" />

            {/* Corner Accents */}
            <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-cyan-500/30 rounded-tl-lg" />
            <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-cyan-500/30 rounded-tr-lg" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-cyan-500/30 rounded-bl-lg" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-cyan-500/30 rounded-br-lg" />

            {/* Inner Content Area */}
            <div className="min-h-[500px]">
              {/* Active Tab Indicator */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                  <div className="w-1.5 h-1.5 bg-cyan-400/50 rounded-full"></div>
                  <div className="w-1 h-1 bg-cyan-400/30 rounded-full"></div>
                </div>
                <span className="text-cyan-400 font-mono text-xs tracking-wider">
                  {tabs.find((t) => t.id === activeTab)?.label.toUpperCase()}
                </span>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-cyan-500/20 to-transparent ml-4" />
              </div>

              {/* Tab Content with Animation */}
              <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
            </div>

            {/* Bottom scan line effect */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>

        {/* Bottom Accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-8 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
        />
      </div>
    </section>
  );
};

export default PortfolioShowcase;
