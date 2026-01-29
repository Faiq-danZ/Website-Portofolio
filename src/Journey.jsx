import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, Award, ArrowRight } from "lucide-react";

const Journey = () => {
  const [isInView, setIsInView] = useState(false);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 },
    );

    const section = document.getElementById("journey-section");
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const journeyItems = [
    {
      id: 1,
      year: "2024",
      period: "2024 - PRESENT",
      title: "AI Research Assistant",
      company: "UPI Purwakarta",
      description:
        "Leading computer vision research initiatives for robotic perception systems. Developing deep learning models for real-time object detection and pose estimation in autonomous robotics.",
      technologies: ["Computer Vision", "PyTorch", "OpenCV", "YOLO", "ROS2"],
      icon: "Briefcase",
      highlights: [
        "Published 2 research papers",
        "Led 3 team members",
        "20+ model iterations",
      ],
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: 2,
      year: "2023",
      period: "2023",
      title: "Lead Programmer",
      company: "Robotics Competition Team",
      description:
        "Architected and implemented the control systems for a competition-winning robotic platform. Managed codebase, optimized real-time performance, and mentored junior programmers.",
      technologies: ["C++", "ROS", "Arduino", "Control Systems", "Git"],
      icon: "Award",
      highlights: [
        "Regional champion",
        "Managed 5 developers",
        "50+ GitHub commits",
      ],
      color: "from-emerald-500 to-cyan-500",
    },
    {
      id: 3,
      year: "2022",
      period: "2022",
      title: "Bachelor's Degree Started",
      company: "UPI Purwakarta",
      description:
        "Began undergraduate studies in Mechatronics & AI Engineering. Completed foundational courses in robotics, control theory, machine learning, and embedded systems design.",
      technologies: [
        "Robotics",
        "AI/ML",
        "Embedded Systems",
        "Control Theory",
        "CAD",
      ],
      icon: "GraduationCap",
      highlights: ["3.8 GPA", "Dean's list", "2 scholarships"],
      color: "from-violet-500 to-cyan-500",
    },
  ];

  const iconMap = { Briefcase, GraduationCap, Award };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="journey-section"
      className="min-h-screen py-20 px-4 md:px-6 lg:px-8 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #020617 0%, #0f172a 40%, #082f49 100%)",
      }}
    >
      {/* ========== DYNAMIC CIRCUIT BACKGROUND ========== */}

      {/* Circuit Pattern Overlay with Parallax */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: parallaxY }}
      >
        {/* SVG Circuit Pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.07]"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="journeyCircuit"
              patternUnits="userSpaceOnUse"
              width="100"
              height="100"
            >
              {/* Horizontal lines */}
              <path
                d="M0 50 L40 50 L50 40 L60 50 L100 50"
                stroke="#22d3ee"
                strokeWidth="0.5"
                fill="none"
              />
              {/* Vertical lines */}
              <path
                d="M50 0 L50 40 M50 60 L50 100"
                stroke="#22d3ee"
                strokeWidth="0.5"
                fill="none"
              />
              {/* Connection nodes */}
              <circle cx="50" cy="50" r="2" fill="#22d3ee" />
              <circle cx="0" cy="50" r="1.5" fill="#22d3ee" />
              <circle cx="100" cy="50" r="1.5" fill="#22d3ee" />
              <circle cx="50" cy="0" r="1.5" fill="#22d3ee" />
              <circle cx="50" cy="100" r="1.5" fill="#22d3ee" />
              {/* Diagonal traces */}
              <path
                d="M20 20 L30 30 M70 70 L80 80"
                stroke="#06b6d4"
                strokeWidth="0.3"
                fill="none"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#journeyCircuit)" />
        </svg>

        {/* Animated Data Flow Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <style>{`
              @keyframes flowAnimation {
                0% { stroke-dashoffset: 1000; }
                100% { stroke-dashoffset: 0; }
              }
              .flow-line {
                stroke: url(#flowGradient);
                stroke-width: 1;
                fill: none;
                stroke-dasharray: 20, 80;
                animation: flowAnimation 8s linear infinite;
              }
            `}</style>
          </defs>
          <path
            className="flow-line"
            d="M-100 200 Q300 250 600 180 T1300 220"
            style={{ animationDelay: "0s" }}
          />
          <path
            className="flow-line"
            d="M-100 400 Q400 350 700 420 T1300 380"
            style={{ animationDelay: "2s" }}
          />
          <path
            className="flow-line"
            d="M-100 600 Q350 650 650 580 T1300 620"
            style={{ animationDelay: "4s" }}
          />
        </svg>
      </motion.div>

      {/* ========== AMBIENT GLOW EFFECTS ========== */}

      {/* Scroll-triggered ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {/* Primary glow - top left */}
        <motion.div
          className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 70%)",
          }}
          animate={{
            scale: isInView ? [1, 1.1, 1] : 1,
            opacity: isInView ? [0.3, 0.5, 0.3] : 0,
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Secondary glow - bottom right */}
        <motion.div
          className="absolute bottom-[15%] right-[10%] w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)",
          }}
          animate={{
            scale: isInView ? [1, 1.15, 1] : 1,
            opacity: isInView ? [0.2, 0.4, 0.2] : 0,
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Center spotlight */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, transparent 60%)",
          }}
          animate={{
            scale: isInView ? 1.2 : 0.8,
          }}
          transition={{
            duration: 2,
            ease: "easeOut",
          }}
        />
      </motion.div>

      {/* ========== CONNECTING VISUAL ELEMENT ========== */}

      {/* Digital cable from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-20 overflow-hidden">
        <motion.div
          className="w-full h-full bg-gradient-to-b from-cyan-500 via-cyan-400 to-transparent"
          initial={{ y: -80 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400"
          animate={{
            boxShadow: [
              "0 0 10px rgba(34,211,238,0.5)",
              "0 0 20px rgba(34,211,238,0.8)",
              "0 0 10px rgba(34,211,238,0.5)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Side accent lines */}
      <motion.div
        className="absolute top-1/4 left-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      <motion.div
        className="absolute top-1/3 right-0 w-40 h-[1px] bg-gradient-to-l from-transparent via-cyan-500/30 to-transparent"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-1/3 left-0 w-24 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.7 }}
      />

      {/* ========== VIGNETTE EFFECT ========== */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, rgba(2,6,23,0.6) 100%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyan-400">Perjalanan</span>
            <span className="text-gray-600"> :: </span>
            <span className="text-white">Pengalaman & Pendidikan</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            Catatan perjalanan pencapaian, prestasi, dan pertumbuhan
            berkelanjutan melalui pengalaman dan pembelajaran.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline Line with Glow Effect */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-blue-500 to-cyan-500 rounded-full transform md:-translate-x-1/2">
            {/* Glow backdrop */}
            <div className="absolute inset-0 bg-cyan-500/30 blur-xl rounded-full -left-4 w-9"></div>
          </div>

          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-16">
            {journeyItems.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`relative flex flex-col md:flex-row md:gap-8 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Node Circle */}
                  <motion.div
                    className="absolute left-0 md:left-1/2 w-16 h-16 md:w-20 md:h-20 transform md:-translate-x-1/2 -translate-x-1/2 flex items-center justify-center z-20"
                    animate={{
                      boxShadow: [
                        "0 0 0 0 rgba(6, 182, 212, 0.7)",
                        "0 0 0 12px rgba(6, 182, 212, 0.3)",
                        "0 0 0 0 rgba(6, 182, 212, 0)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {/* Inner glow */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 blur-sm opacity-60"></div>

                    {/* Main node */}
                    <div className="relative w-10 h-10 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/50 border-2 border-cyan-300">
                      <IconComponent
                        size={20}
                        className="md:w-6 md:h-6 text-white"
                      />
                    </div>
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    className={`ml-24 md:ml-0 w-full md:w-[calc(50%-2rem)] group`}
                  >
                    <div className="relative h-full p-6 md:p-8 rounded-lg bg-slate-900/80 backdrop-blur-md border border-cyan-900/30 group-hover:border-cyan-400/50 transition-all duration-300 shadow-lg shadow-cyan-500/10 group-hover:shadow-cyan-500/25">
                      {/* Left accent border */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${item.color} rounded-l-lg group-hover:w-1.5 transition-all duration-300`}
                      ></div>

                      {/* Hover glow */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      {/* Content */}
                      <div className="relative z-10">
                        {/* Year Badge */}
                        <motion.div className="inline-block mb-3">
                          <span className="px-3 py-1 text-xs md:text-sm font-mono font-bold tracking-widest text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
                            [{item.period}]
                          </span>
                        </motion.div>

                        {/* Title and Company */}
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-sm md:text-base text-cyan-400 font-semibold mb-4 flex items-center gap-2">
                          <span className="h-0.5 w-1.5 bg-cyan-400 rounded-full"></span>
                          {item.company}
                        </p>

                        {/* Description */}
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-5 group-hover:text-gray-200 transition-colors duration-300">
                          {item.description}
                        </p>

                        {/* Highlights */}
                        <div className="flex flex-wrap gap-2 mb-5">
                          {item.highlights.map((highlight, idx) => (
                            <motion.span
                              key={idx}
                              whileHover={{ scale: 1.05 }}
                              className="px-3 py-1.5 text-xs font-semibold text-cyan-200 bg-cyan-500/10 border border-cyan-600/40 rounded-md group-hover:bg-cyan-500/20 group-hover:border-cyan-400/60 transition-all duration-300"
                            >
                              ✓ {highlight}
                            </motion.span>
                          ))}
                        </div>

                        {/* Technologies */}
                        <div className="pt-4 border-t border-cyan-900/20 group-hover:border-cyan-500/20 transition-colors duration-300">
                          <p className="text-xs text-cyan-300/70 font-semibold mb-3 uppercase tracking-wide">
                            Tech Stack
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.technologies.map((tech, idx) => (
                              <motion.span
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="px-2.5 py-1 text-xs rounded-md bg-slate-800/60 text-cyan-300 border border-cyan-700/40 group-hover:bg-slate-800 group-hover:border-cyan-500/60 transition-all duration-300"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* Arrow indicator (alternating side) */}
                        <motion.div
                          animate={{ x: isEven ? [0, 4, 0] : [0, -4, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`absolute top-1/2 -translate-y-1/2 ${
                            isEven ? "md:-right-6" : "md:-left-6"
                          } hidden md:block text-cyan-400/50 group-hover:text-cyan-400 transition-colors`}
                        >
                          <ArrowRight size={20} />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom accent */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="absolute left-8 md:left-1/2 bottom-0 h-20 w-1 bg-gradient-to-b from-cyan-500 to-transparent transform md:-translate-x-1/2 rounded-full"
          ></motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-gray-400 mb-6 text-lg">
            Saat ini mengejar keunggulan di bidang AI, Robotics, dan
            Mechatronics Engineering
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all inline-flex items-center gap-2"
          >
            Download CV
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Journey;
