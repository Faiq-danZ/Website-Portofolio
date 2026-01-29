import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Plus,
  Rocket,
  Trash2,
  User,
  Wifi,
  Zap,
} from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import "./App.css";
import EngineeringLab from "./EngineeringLab";
import Journey from "./Journey";
import About from "./About";
import Preloader from "./Preloader";
import CyberneticHalo from "./CyberneticHalo";
import GrandRoboticPresence from "./GrandRoboticPresence";
import PortfolioShowcase from "./PortfolioShowcase";
import Logo from "./Logo";
import { SiInstagram, SiTiktok, SiWhatsapp, SiGmail } from "react-icons/si";

const iconMap = { Code2, Brain, Cpu, Globe, Wifi, Database, BookOpen };

const defaultSkills = [
  {
    id: 1,
    category: "AI & Data",
    icon: "Brain",
    items: [
      "Machine Learning",
      "Neural Networks",
      "Python",
      "TensorFlow",
      "Data Analysis",
    ],
  },
  {
    id: 2,
    category: "Hardware",
    icon: "Cpu",
    items: [
      "Arduino",
      "Raspberry Pi",
      "Embedded Systems",
      "Circuit Design",
      "IoT Sensors",
    ],
  },
  {
    id: 3,
    category: "Web Development",
    icon: "Globe",
    items: ["React", "Tailwind CSS", "JavaScript", "Node.js", "Full Stack"],
  },
];

const defaultProjects = [
  {
    id: 1,
    title: "Robotic Arm Control System",
    description:
      "AI-powered robotic arm with precision control using machine learning algorithms for object recognition and manipulation.",
    tags: ["Python", "TensorFlow", "Arduino", "Robotics"],
    icon: "Code2",
    image:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Smart IoT Monitoring System",
    description:
      "Real-time environmental monitoring with cloud integration for temperature, humidity, and air quality sensors.",
    tags: ["IoT", "Node.js", "MongoDB", "React"],
    icon: "Wifi",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Neural Network Visualization",
    description:
      "Interactive web app for visualizing neural network architectures and training processes.",
    tags: ["React", "TensorFlow.js", "D3.js", "WebGL"],
    icon: "Database",
    image:
      "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=80",
  },
];

// Typewriter Component
const TypewriterEffect = ({ strings, speed = 100, delayBetween = 1500 }) => {
  const [displayText, setDisplayText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        const currentString = strings[stringIndex];

        if (!isDeleting && charIndex < currentString.length) {
          setDisplayText(currentString.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else if (isDeleting && charIndex > 0) {
          setDisplayText(currentString.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else if (!isDeleting && charIndex === currentString.length) {
          setTimeout(() => setIsDeleting(true), delayBetween);
        } else if (isDeleting && charIndex === 0) {
          setIsDeleting(false);
          setStringIndex((stringIndex + 1) % strings.length);
        }
      },
      isDeleting ? speed / 2 : speed,
    );

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, stringIndex, strings, speed, delayBetween]);

  return (
    <div className="font-mono text-lg md:text-xl text-lime-500 leading-relaxed tracking-tight">
      <span className="bg-gradient-to-r from-lime-500 via-cyan-500 to-lime-500 bg-clip-text text-transparent font-bold">
        {displayText}
      </span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity }}
        className="text-lime-500"
      >
        _
      </motion.span>
    </div>
  );
};

// Technical Competency Data
const technicalData = [
  { subject: "Robotics", value: 92 },
  { subject: "AI/ML", value: 88 },
  { subject: "Electronics", value: 85 },
  { subject: "Control Systems", value: 90 },
  { subject: "Software Dev", value: 87 },
  { subject: "CAD Design", value: 83 },
];

// Glitch Effect Overlay Component
const GlitchOverlay = ({ isActive }) => {
  return (
    <>
      {isActive && (
        <>
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent via-lime-500/20 to-transparent"
            animate={{
              y: ["-100%", "100%"],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 0.4,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute inset-0 opacity-0"
            animate={{
              opacity: [0, 0.1, 0],
              x: [-2, 2, -2, 2, 0],
            }}
            transition={{
              duration: 0.2,
            }}
            style={{
              background:
                "repeating-linear-gradient(0deg, rgba(50, 255, 126, 0.15) 0px, rgba(50, 255, 126, 0.15) 2px, transparent 2px, transparent 4px)",
            }}
          />
        </>
      )}
    </>
  );
};

// LED Status Indicator Component
const LEDStatusIndicator = ({ status, color }) => {
  const colorMap = {
    green: "bg-green-500 shadow-green-500/50",
    blue: "bg-blue-500 shadow-blue-500/50",
    cyan: "bg-cyan-500 shadow-cyan-500/50",
    yellow: "bg-yellow-500 shadow-yellow-500/50",
  };

  return (
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className={`h-3 w-3 rounded-full ${colorMap[color] || colorMap.blue} shadow-lg`}
    />
  );
};

// System Status Marquee Component
const SystemStatusMarquee = () => {
  const statusItems = [
    {
      icon: CheckCircle2,
      text: "SISTEM ONLINE: Portfolio Ahmad Faiq Zidane Siap Diakses",
      color: "text-green-400",
    },
    {
      icon: MapPin,
      text: "LOKASI: Purwakarta, Indonesia",
      color: "text-cyan-400",
    },
    {
      icon: Rocket,
      text: "STATUS: Terbuka untuk Kolaborasi & Freelance",
      color: "text-purple-400",
    },
    {
      icon: Zap,
      text: "PEMBARUAN TERAKHIR: Integrasi Computer Vision Berhasil",
      color: "text-yellow-400",
    },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-[110] h-[30px] bg-black border-b border-lime-500/30 overflow-hidden">
      <div className="flex items-center h-full">
        <motion.div
          className="flex whitespace-nowrap font-mono text-xs font-bold tracking-wide"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* First set */}
          {statusItems.map((item, index) => (
            <span key={index} className="inline-flex items-center gap-2 mx-8">
              <item.icon size={14} className={item.color} />
              <span className={item.color}>{item.text}</span>
              <span className="text-slate-600 mx-4">//</span>
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {statusItems.map((item, index) => (
            <span
              key={`dup-${index}`}
              className="inline-flex items-center gap-2 mx-8"
            >
              <item.icon size={14} className={item.color} />
              <span className={item.color}>{item.text}</span>
              <span className="text-slate-600 mx-4">//</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

// Circuit Pattern SVG Background Component
const CircuitPattern = () => {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-10"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="circuit"
          patternUnits="userSpaceOnUse"
          width="200"
          height="200"
        >
          {/* Horizontal lines */}
          <line
            x1="0"
            y1="50"
            x2="200"
            y2="50"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="100"
            x2="200"
            y2="100"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="150"
            x2="200"
            y2="150"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Vertical lines */}
          <line
            x1="50"
            y1="0"
            x2="50"
            y2="200"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            x1="100"
            y1="0"
            x2="100"
            y2="200"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line
            x1="150"
            y1="0"
            x2="150"
            y2="200"
            stroke="currentColor"
            strokeWidth="1"
          />
          {/* Connection nodes */}
          <circle cx="50" cy="50" r="2" fill="currentColor" />
          <circle cx="50" cy="100" r="2" fill="currentColor" />
          <circle cx="50" cy="150" r="2" fill="currentColor" />
          <circle cx="100" cy="50" r="2" fill="currentColor" />
          <circle cx="100" cy="100" r="2" fill="currentColor" />
          <circle cx="100" cy="150" r="2" fill="currentColor" />
          <circle cx="150" cy="50" r="2" fill="currentColor" />
          <circle cx="150" cy="100" r="2" fill="currentColor" />
          <circle cx="150" cy="150" r="2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="1200" height="800" fill="url(#circuit)" />
    </svg>
  );
};

const research = [
  {
    title: "Efficient Deep Learning Models for Edge Devices",
    conference: "International Conference on AI & Robotics 2024",
    status: "Published",
    statusColor: "green",
    technologies: ["Deep Learning", "Edge Computing", "TensorFlow"],
    abstract:
      "This research presents novel compression techniques for deploying neural networks on resource-constrained embedded systems.",
    link: "#",
  },
  {
    title: "Real-time Object Detection Using Quantized Neural Networks",
    conference: "Journal of Machine Learning Research",
    status: "Accepted",
    statusColor: "blue",
    technologies: ["Computer Vision", "Quantization", "PyTorch"],
    abstract:
      "Quantization methods for maintaining accuracy while reducing model footprint in real-time inference.",
    link: "#",
  },
  {
    title: "Optimization Techniques for IoT Communication Protocols",
    conference: "IEEE Embedded Systems Conference 2024",
    status: "Presented",
    statusColor: "cyan",
    technologies: ["IoT", "Mechatronics", "Protocol Design"],
    abstract:
      "Advanced optimization strategies for low-power wireless communication in distributed robotic systems.",
    link: "#",
  },
  {
    title: "Hybrid Control Systems for Autonomous Robotics",
    conference: "Advanced Robotics Research Forum",
    status: "Submitted",
    statusColor: "yellow",
    technologies: ["Control Systems", "Robotics", "Autonomous Systems"],
    abstract:
      "Novel hybrid control architectures combining classical and learning-based approaches for autonomous navigation.",
    link: "#",
  },
];

const scrollVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState("public");
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    tags: "",
    icon: "Code2",
    image: "",
  });
  const [newSkill, setNewSkill] = useState({
    category: "",
    icon: "Brain",
    items: "",
  });

  useEffect(() => {
    const savedSkills = localStorage.getItem("portfolioSkills");
    const savedProjects = localStorage.getItem("portfolioProjects");
    const session = localStorage.getItem("admin_session") === "true";
    setSkills(savedSkills ? JSON.parse(savedSkills) : defaultSkills);
    setProjects(savedProjects ? JSON.parse(savedProjects) : defaultProjects);
    if (session) {
      setIsAuthenticated(true);
      setView("dashboard");
    }
  }, []);

  useEffect(() => {
    if (skills.length)
      localStorage.setItem("portfolioSkills", JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    if (projects.length)
      localStorage.setItem("portfolioProjects", JSON.stringify(projects));
  }, [projects]);

  const handleLogin = (e) => {
    e.preventDefault();
    const emailOk =
      loginForm.email.trim().toLowerCase() === "ahmadfaiq@gmail.com";
    const passOk = loginForm.password === "admin123";
    if (emailOk && passOk) {
      setIsAuthenticated(true);
      localStorage.setItem("admin_session", "true");
      setView("dashboard");
      setLoginForm({ email: "", password: "" });
    } else {
      alert("Email atau Password Salah!");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("admin_session");
    setView("public");
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) return;
    const proj = {
      id: Date.now(),
      title: newProject.title,
      description: newProject.description,
      tags: newProject.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      icon: newProject.icon,
      image:
        newProject.image ||
        "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=80",
    };
    setProjects([...projects, proj]);
    setNewProject({
      title: "",
      description: "",
      tags: "",
      icon: "Code2",
      image: "",
    });
  };

  const handleDeleteProject = (id) =>
    setProjects(projects.filter((p) => p.id !== id));

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.category || !newSkill.items) return;
    const skill = {
      id: Date.now(),
      category: newSkill.category,
      icon: newSkill.icon,
      items: newSkill.items
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    setSkills([...skills, skill]);
    setNewSkill({ category: "", icon: "Brain", items: "" });
  };

  const handleDeleteSkill = (id) =>
    setSkills(skills.filter((s) => s.id !== id));

  const heroTitle = "Mechatronics & AI Student";

  const renderNavbar = useMemo(() => {
    const navLinks = [
      { label: "Beranda", href: "#hero" },
      { label: "Tentang", href: "#about" },
      { label: "Riset", href: "#research" },
      { label: "Kontak", href: "#contact" },
    ];

    return (
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="fixed top-[30px] left-0 w-full z-[100] backdrop-blur-md bg-[#020617]/80 border-b border-cyan-500/20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center"
            >
              <Logo />
            </motion.div>

            {/* Navigation Links - Hidden on mobile */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(({ label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ y: -2 }}
                  className="text-sm font-medium text-cyan-200 relative group transition-colors hover:text-cyan-400"
                >
                  {label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300 shadow-lg shadow-cyan-500/50" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>
    );
  }, [isAuthenticated]);

  const PublicView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-cyan-100 pt-[94px]">
      <SystemStatusMarquee />
      {renderNavbar}

      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(to bottom, #020617 0%, #0f172a 40%, #082f49 100%)",
        }}
      >
        {/* ========== THE INFINITE DARK ROOM ========== */}

        {/* Subtle vignette effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(2,6,23,0.7) 100%)",
          }}
        />

        {/* ========== 3D CIRCUIT FLOOR ========== */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[45vh] pointer-events-none overflow-hidden"
          style={{
            transform: "perspective(1000px) rotateX(60deg) scale(2.5)",
            transformOrigin: "center bottom",
            maskImage:
              "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
          }}
        >
          {/* Primary circuit grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(34,211,238,0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />
          {/* Secondary fine grid */}
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: `
                linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)
              `,
              backgroundSize: "15px 15px",
            }}
          />
          {/* Circuit nodes */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(34,211,238,0.8) 2px, transparent 2px)`,
              backgroundSize: "60px 60px",
              backgroundPosition: "30px 30px",
            }}
          />
        </div>

        {/* Floor horizon glow */}
        <div
          className="absolute bottom-[20%] left-0 right-0 h-[2px] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent 5%, rgba(34,211,238,0.6) 30%, rgba(59,130,246,0.8) 50%, rgba(34,211,238,0.6) 70%, transparent 95%)",
            boxShadow:
              "0 0 60px 20px rgba(34,211,238,0.3), 0 0 120px 40px rgba(59,130,246,0.2)",
          }}
        />

        {/* Floor reflection/glow upward */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[30vh] pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(34,211,238,0.08) 0%, rgba(59,130,246,0.04) 40%, transparent 100%)",
          }}
        />

        {/* ========== VOLUMETRIC SPOTLIGHT / GOD RAYS ========== */}

        {/* Main cone spotlight */}
        <motion.div
          animate={{
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute pointer-events-none"
          style={{
            top: "-20%",
            right: "10%",
            width: "600px",
            height: "140%",
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 35%, rgba(34,211,238,0.15) 45%, rgba(59,130,246,0.2) 50%, rgba(34,211,238,0.15) 55%, transparent 65%)",
            filter: "blur(30px)",
          }}
        />

        {/* Secondary spotlight */}
        <motion.div
          animate={{
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute pointer-events-none"
          style={{
            top: "-10%",
            right: "20%",
            width: "400px",
            height: "120%",
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 40%, rgba(99,102,241,0.12) 48%, rgba(99,102,241,0.15) 50%, rgba(99,102,241,0.12) 52%, transparent 60%)",
            filter: "blur(40px)",
          }}
        />

        {/* Central glow orb */}
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute pointer-events-none"
          style={{
            bottom: "25%",
            right: "15%",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(34,211,238,0.25) 0%, rgba(59,130,246,0.15) 30%, transparent 60%)",
            filter: "blur(60px)",
          }}
        />

        {/* ========== FLOATING DUST PARTICLES / BOKEH ========== */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={`dust-${i}`}
              animate={{
                y: [0, -80 - Math.random() * 100, 0],
                x: [0, (Math.random() - 0.5) * 50, 0],
                opacity: [0.1, 0.6, 0.1],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5,
              }}
              className="absolute rounded-full"
              style={{
                width: 2 + Math.random() * 4,
                height: 2 + Math.random() * 4,
                right: `${10 + Math.random() * 50}%`,
                bottom: `${10 + Math.random() * 60}%`,
                background:
                  i % 3 === 0
                    ? "rgba(34,211,238,0.9)"
                    : i % 3 === 1
                      ? "rgba(59,130,246,0.9)"
                      : "rgba(255,255,255,0.8)",
                boxShadow: `0 0 ${4 + Math.random() * 8}px currentColor`,
              }}
            />
          ))}
        </div>

        {/* ========== AMBIENT LIGHTING ========== */}
        <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-40 left-20 w-[300px] h-[300px] bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content - Transparent */}
            <motion.div
              variants={scrollVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8 bg-transparent relative z-10"
            >
              {/* Badge */}
              <motion.div className="inline-block" whileHover={{ scale: 1.05 }}>
                <span className="px-4 py-2 bg-cyan-500/10 backdrop-blur-sm border border-cyan-500/30 text-cyan-300 rounded-full text-sm font-medium shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all">
                  Selamat datang di portfolio saya
                </span>
              </motion.div>

              {/* Main Heading with Gradient */}
              <div className="space-y-2">
                <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                  ROBOTIC ENGINEER
                </h1>
              </div>

              {/* Description - Typewriter Effect */}
              <TypewriterEffect
                strings={[
                  "Membangun Sistem Robotik Otonom",
                  "Mengembangkan Model Computer Vision",
                  "Merancang Kontrol Embedded Systems",
                  "Menghubungkan Hardware dan AI",
                ]}
                speed={80}
                delayBetween={2000}
              />

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 rounded-xl font-bold flex items-center justify-center gap-3 transition-all group shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/70"
                >
                  {/* Breathing Glow Animation */}
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 -z-10"
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(6, 182, 212, 0.5)",
                        "0 0 40px rgba(6, 182, 212, 0.8)",
                        "0 0 20px rgba(6, 182, 212, 0.5)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  Lihat Karya Saya
                  <motion.span className="transition-transform group-hover:translate-x-1">
                    <ArrowRight size={20} />
                  </motion.span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsContactOpen(true)}
                  className="px-8 py-4 border-2 border-cyan-500/50 text-cyan-300 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-200 transition-all shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/40 group backdrop-blur-sm"
                >
                  <Mail size={20} />
                  Hubungi Kami
                </motion.button>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-4 pt-4">
                <span className="text-sm font-medium text-cyan-300/80">
                  Terhubung dengan saya:
                </span>
                <div className="flex gap-3">
                  {[
                    {
                      icon: Github,
                      label: "GitHub",
                      link: "https://github.com/Faiq-danZ",
                    },
                    {
                      icon: Linkedin,
                      label: "LinkedIn",
                      link: "https://www.linkedin.com/in/ahmad-faiq-zidane-677314364",
                    },
                    {
                      icon: SiTiktok,
                      label: "TikTok",
                      link: "https://www.tiktok.com/@codebyfaiq?is_from_webapp=1&sender_device=pc",
                    },
                    {
                      icon: SiInstagram,
                      label: "Instagram",
                      link: "https://www.instagram.com/faiqzdne_?igsh=MTJkMDduMXUwNGl4OA==",
                    },
                  ].map(({ icon: Icon, label, link }, index) => (
                    <motion.a
                      key={index}
                      href={link}
                      target={link.startsWith("mailto") ? undefined : "_blank"}
                      rel={
                        link.startsWith("mailto")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      whileHover={{ y: -6, scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white/70 hover:text-cyan-400 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all duration-300 group"
                      title={label}
                    >
                      <Icon
                        size={22}
                        className="group-hover:scale-110 transition-transform duration-300"
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Image Container - Grand Robotic Presence (Transparent) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full h-full bg-transparent"
            >
              <GrandRoboticPresence imageSrc="/robot-animasi.png" />
            </motion.div>
          </div>
        </div>
      </section>

      <About />

      <PortfolioShowcase />

      {/* Technical Competency Section */}
      <section
        id="competency"
        className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-5 text-cyan-500">
          <svg viewBox="0 0 1200 600" className="w-full h-full">
            <defs>
              <pattern
                id="dots"
                patternUnits="userSpaceOnUse"
                width="50"
                height="50"
              >
                <circle cx="25" cy="25" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="1200" height="600" fill="url(#dots)" />
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            variants={scrollVariants}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500">
              Kompetensi Teknis
            </h2>
            <p className="text-xl text-cyan-200/80 max-w-2xl mx-auto">
              Gambaran komprehensif keahlian teknis saya di bidang Mechatronics
              dan AI
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Radar Chart - Precision Engineered */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="w-full h-96 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    data={technicalData}
                    margin={{ top: 40, right: 40, bottom: 40, left: 40 }}
                  >
                    {/* Background Grid - Muted Dark Blue/Gray */}
                    <PolarGrid
                      stroke="rgba(71, 85, 105, 0.3)"
                      strokeWidth={1}
                      gridType="polygon"
                    />

                    {/* Skill Labels - Increased Padding */}
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{
                        fill: "rgba(165, 243, 252, 0.9)",
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                      tickLine={false}
                    />

                    {/* Numerical Scale - Hidden for Cleaner Look */}
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={false}
                      axisLine={false}
                    />

                    {/* Data Visualization - Thin Glowing Cyan with Nodes */}
                    <Radar
                      name="Proficiency"
                      dataKey="value"
                      stroke="rgba(6, 182, 212, 1)"
                      fill="rgba(6, 182, 212, 0.2)"
                      fillOpacity={0.6}
                      strokeWidth={2.5}
                      animationDuration={1200}
                      animationEasing="ease-out"
                      dot={{
                        r: 5,
                        fill: "rgba(6, 182, 212, 1)",
                        stroke: "rgba(34, 211, 238, 1)",
                        strokeWidth: 2,
                        filter: "drop-shadow(0 0 8px rgba(6, 182, 212, 0.8))",
                      }}
                      activeDot={{
                        r: 7,
                        fill: "rgba(34, 211, 238, 1)",
                        stroke: "rgba(6, 182, 212, 1)",
                        strokeWidth: 3,
                        filter: "drop-shadow(0 0 12px rgba(6, 182, 212, 1))",
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>

                {/* Glowing Effect Behind Chart */}
                <div className="absolute inset-0 bg-cyan-500/5 rounded-full blur-3xl -z-10" />
              </div>
            </motion.div>

            {/* Competency Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              {technicalData.map((item, index) => (
                <motion.div
                  key={item.subject}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-cyan-100">
                      {item.subject}
                    </span>
                    <span className="text-sm font-bold text-cyan-400">
                      {item.value}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden border border-cyan-500/20">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-lg shadow-cyan-500/50"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="research"
        className="py-20 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, #0f172a 0%, #020617 100%)",
        }}
      >
        {/* ========== LAYER 1: PERSPECTIVE GRID (The Floor) ========== */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 70%)",
          }}
        />

        {/* Grid intersection dots */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(6, 182, 212, 0.4) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
            maskImage:
              "radial-gradient(ellipse 60% 50% at 50% 50%, black 10%, transparent 60%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 60% 50% at 50% 50%, black 10%, transparent 60%)",
          }}
        />

        {/* ========== LAYER 2: SCANNER BEAM ========== */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Primary Scanner */}
          <motion.div
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            style={{
              boxShadow: "0 0 30px 10px rgba(6, 182, 212, 0.3)",
            }}
            animate={{
              top: ["-5%", "105%"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          {/* Secondary Scanner (delayed) */}
          <motion.div
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
            style={{
              boxShadow: "0 0 20px 5px rgba(59, 130, 246, 0.2)",
            }}
            animate={{
              top: ["105%", "-5%"],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {/* ========== LAYER 3: FLOATING PARTICLES ========== */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-cyan-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                boxShadow: "0 0 6px 2px rgba(34, 211, 238, 0.6)",
              }}
              animate={{
                y: [0, -100 - Math.random() * 200],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* ========== LAYER 4: CORNER ACCENTS ========== */}
        {/* Top-left corner accent */}
        <svg
          className="absolute top-8 left-8 w-24 h-24 opacity-20"
          viewBox="0 0 100 100"
        >
          <path
            d="M0 30 L0 0 L30 0"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="0" cy="0" r="3" fill="#22d3ee" />
        </svg>
        {/* Top-right corner accent */}
        <svg
          className="absolute top-8 right-8 w-24 h-24 opacity-20"
          viewBox="0 0 100 100"
        >
          <path
            d="M70 0 L100 0 L100 30"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="100" cy="0" r="3" fill="#22d3ee" />
        </svg>
        {/* Bottom-left corner accent */}
        <svg
          className="absolute bottom-8 left-8 w-24 h-24 opacity-20"
          viewBox="0 0 100 100"
        >
          <path
            d="M0 70 L0 100 L30 100"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="0" cy="100" r="3" fill="#22d3ee" />
        </svg>
        {/* Bottom-right corner accent */}
        <svg
          className="absolute bottom-8 right-8 w-24 h-24 opacity-20"
          viewBox="0 0 100 100"
        >
          <path
            d="M100 70 L100 100 L70 100"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="100" cy="100" r="3" fill="#22d3ee" />
        </svg>

        {/* ========== AMBIENT GLOW ========== */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(6, 182, 212, 0.15) 0%, transparent 60%)",
          }}
        />

        {/* ========== VIGNETTE ========== */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, rgba(2, 6, 23, 0.8) 100%)",
          }}
        />

        {/* Content Container */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            variants={scrollVariants}
            className="text-center mb-16"
          >
            <motion.h2 className="text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500">
              Riset & Publikasi
            </motion.h2>
            <p className="text-xl text-cyan-200/80 max-w-3xl mx-auto font-light tracking-wide">
              Memajukan batas sistem otonom dan machine learning cerdas melalui
              riset akademis yang ketat.
            </p>
          </motion.div>

          {/* Research Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            className="grid md:grid-cols-2 gap-6"
          >
            {research.map((paper, index) => (
              <motion.div
                key={index}
                variants={scrollVariants}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group relative"
              >
                {/* Glassmorphism Card - Enhanced */}
                <div className="relative p-6 bg-slate-900/70 backdrop-blur-md rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden h-full shadow-xl shadow-cyan-500/5 hover:shadow-cyan-500/20">
                  {/* Card inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 rounded-2xl" />

                  {/* Gradient Glow on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  />

                  {/* Card Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Header with Icon and Status */}
                    <div className="flex items-start justify-between mb-4 pb-4 border-b border-cyan-500/20">
                      <div className="p-3 bg-cyan-500/10 rounded-lg backdrop-blur-sm border border-cyan-500/30 group-hover:border-cyan-400/50 transition-all">
                        <FileText size={24} className="text-cyan-400" />
                      </div>
                      <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-cyan-500/20">
                        <LEDStatusIndicator
                          status={paper.status}
                          color={paper.statusColor}
                        />
                        <span className="text-sm font-bold text-cyan-300 tracking-wide">
                          {paper.status}
                        </span>
                      </div>
                    </div>

                    {/* Title - Left Aligned */}
                    <h3 className="text-lg font-bold text-cyan-100 mb-2 group-hover:text-cyan-200 transition-colors text-left">
                      {paper.title}
                    </h3>

                    {/* Conference - Left Aligned */}
                    <p className="text-sm text-cyan-300/70 mb-4 font-medium text-left">
                      {paper.conference}
                    </p>

                    {/* Abstract - Left Aligned */}
                    <p className="text-sm text-slate-300/80 mb-5 leading-relaxed text-left flex-grow">
                      {paper.abstract}
                    </p>

                    {/* Technology Badges */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {paper.technologies.map((tech, idx) => (
                        <motion.span
                          key={idx}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1.5 text-xs font-semibold text-cyan-200 bg-cyan-500/15 backdrop-blur-sm border border-cyan-500/30 rounded-full hover:border-cyan-400/50 transition-all cursor-pointer shadow-lg shadow-cyan-500/10 group-hover:shadow-cyan-500/20"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <motion.button
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-400/50 rounded-lg text-cyan-300 font-semibold flex items-center justify-center gap-2 transition-all group-hover:border-cyan-300/70 text-left"
                    >
                      <span>Lihat Manuskrip Lengkap</span>
                      <ExternalLink size={16} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <p className="text-slate-300/70 mb-6 font-light">
              Jelajahi lebih banyak riset dan publikasi di portfolio akademis
              saya.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Akses Repository Lengkap
              <ArrowRight size={18} className="inline ml-2" />
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Glow Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      </section>

      <Journey />

      <footer
        id="contact"
        className="py-12 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-cyan-100 border-t border-cyan-500/20 relative overflow-hidden"
      >
        {/* Subtle circuit pattern */}
        <div className="absolute inset-0 text-cyan-500/5 opacity-20">
          <CircuitPattern />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-lg font-bold mb-4">Tentang</h3>
              <p className="text-slate-300 leading-relaxed">
                Bersemangat dalam inovasi AI, robotics, dan embedded systems.
                Selalu antusias untuk belajar dan berkontribusi pada
                proyek-proyek mutakhir.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-lg font-bold mb-4">Tautan Cepat</h3>
              <ul className="space-y-2 text-slate-300">
                {"Proyek Riset Resume Kontak".split(" ").map((link) => (
                  <li key={link} className="flex items-center gap-2">
                    <ArrowRight size={16} />
                    <span>{link}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg font-bold mb-4">Hubungi Saya</h3>
              <div className="space-y-3 text-slate-300">
                <p className="flex items-center gap-3">
                  <Mail size={20} /> ahmadfaiqzidane@gmail.com
                </p>
                <p className="flex items-center gap-3">
                  <SiWhatsapp size={20} className="text-green-400" /> +62
                  838-0583-1366
                </p>
                <div className="flex gap-4 pt-2">
                  <motion.a
                    href="https://github.com/Faiq-danZ"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-cyan-400 transition-all"
                  >
                    <Github size={20} />
                  </motion.a>
                  <motion.a
                    href="https://www.linkedin.com/in/ahmad-faiq-zidane-677314364"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-cyan-400 transition-all"
                  >
                    <Linkedin size={20} />
                  </motion.a>
                  <motion.a
                    href="https://www.tiktok.com/@codebyfaiq"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-cyan-400 transition-all"
                  >
                    <SiTiktok size={20} />
                  </motion.a>
                  <motion.a
                    href="https://www.instagram.com/faiqzdne_"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-cyan-400 transition-all"
                  >
                    <SiInstagram size={20} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            Dibuat dengan React, Tailwind, Framer Motion. Hak cipta dilindungi.
          </div>
        </div>
      </footer>

      {/* Holographic Contact Modal */}
      {isContactOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setIsContactOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md mx-4 bg-slate-900/95 backdrop-blur-xl border border-cyan-500/50 rounded-2xl p-8 shadow-[0_0_50px_rgba(34,211,238,0.3)]"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsContactOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mb-4"
              >
                <Mail size={28} className="text-cyan-400" />
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Initialize Communication
              </h3>
              <p className="text-slate-400 text-sm">
                Pilih metode kontak yang Anda inginkan
              </p>
            </div>

            {/* Contact Options */}
            <div className="space-y-4">
              {/* WhatsApp Button */}
              <motion.a
                href="https://wa.me/6283805831366"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 w-full p-4 bg-gradient-to-r from-green-500/10 to-green-600/5 border border-green-500/30 rounded-xl hover:border-green-400/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all group"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 group-hover:bg-green-500/30 transition-colors">
                  <SiWhatsapp size={24} className="text-green-400" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-semibold group-hover:text-green-300 transition-colors">
                    WhatsApp
                  </p>
                  <p className="text-slate-400 text-sm">+62 838-0583-1366</p>
                </div>
                <ArrowRight
                  size={20}
                  className="text-slate-500 group-hover:text-green-400 group-hover:translate-x-1 transition-all"
                />
              </motion.a>

              {/* Gmail Button */}
              <motion.a
                href="mailto:ahmadfaiqzidane@gmail.com"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 w-full p-4 bg-gradient-to-r from-red-500/10 to-orange-500/5 border border-red-500/30 rounded-xl hover:border-red-400/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all group"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-500/20 group-hover:bg-red-500/30 transition-colors">
                  <SiGmail size={24} className="text-red-400" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-semibold group-hover:text-red-300 transition-colors">
                    Gmail
                  </p>
                  <p className="text-slate-400 text-sm">
                    ahmadfaiqzidane@gmail.com
                  </p>
                </div>
                <ArrowRight
                  size={20}
                  className="text-slate-500 group-hover:text-red-400 group-hover:translate-x-1 transition-all"
                />
              </motion.a>
            </div>

            {/* Footer Note */}
            <p className="text-center text-slate-500 text-xs mt-6">
              Tekan di luar modal atau tombol X untuk menutup
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );

  const LoginView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Circuit pattern background */}
      <div className="absolute inset-0 text-cyan-500/5 opacity-20">
        <CircuitPattern />
      </div>
      {renderNavbar}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="bg-slate-900/70 backdrop-blur-xl border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-cyan-100 mb-2">Admin Login</h2>
          <p className="text-cyan-200/70 mb-6">
            Masuk dengan kredensial khusus untuk mengakses dashboard.
          </p>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-cyan-200">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="nama@email.com"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-cyan-200">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="********"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
                className="w-full px-4 py-3 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Login
              </motion.button>
              <button
                type="button"
                onClick={() => setView("public")}
                className="flex-1 py-3 border-2 border-cyan-500/30 text-cyan-200 rounded-lg font-semibold hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all"
              >
                Batal / Kembali
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );

  const DashboardView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-cyan-100">
      {renderNavbar}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-cyan-100">
              Selamat Datang, Ahmad Faiq
            </h1>
            <p className="text-cyan-200/70">
              Kelola proyek dan skills langsung dari dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setView("public")}
              className="px-4 py-2 rounded-lg border border-cyan-500/30 text-cyan-200 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all"
            >
              Preview Website
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-600/80 text-white font-semibold hover:bg-red-600 transition-colors flex items-center gap-2 border border-red-500/30"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 rounded-2xl shadow-lg shadow-cyan-500/5 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-cyan-100">
              Projects Manager
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="border border-cyan-500/30 rounded-xl p-4 bg-slate-800/40 relative"
              >
                <button
                  onClick={() => handleDeleteProject(project.id)}
                  className="absolute top-3 right-3 p-2 bg-red-600/80 text-red-100 rounded-lg hover:bg-red-600"
                >
                  <Trash2 size={16} />
                </button>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 text-xs bg-cyan-500/20 border border-cyan-500/30 rounded-full font-semibold text-cyan-300">
                    {project.icon}
                  </span>
                  <h3 className="text-lg font-bold text-cyan-100">
                    {project.title}
                  </h3>
                </div>
                <p className="text-cyan-200/70 text-sm mb-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  {project.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-cyan-500/15 border border-cyan-500/30 rounded-full text-cyan-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddProject}
            className="grid gap-4 md:grid-cols-2"
          >
            <input
              type="text"
              placeholder="Title"
              value={newProject.title}
              onChange={(e) =>
                setNewProject({ ...newProject, title: e.target.value })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
              required
            />
            <input
              type="text"
              placeholder="Tech Stack (comma separated)"
              value={newProject.tags}
              onChange={(e) =>
                setNewProject({ ...newProject, tags: e.target.value })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
              required
            />
            <textarea
              placeholder="Description"
              value={newProject.description}
              onChange={(e) =>
                setNewProject({ ...newProject, description: e.target.value })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none md:col-span-2 transition-colors"
              rows={3}
              required
            />
            <div className="grid grid-cols-3 gap-3 md:col-span-2">
              <select
                value={newProject.icon}
                onChange={(e) =>
                  setNewProject({ ...newProject, icon: e.target.value })
                }
                className="px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
              >
                <option value="Code2">Code</option>
                <option value="Database">Database</option>
                <option value="Wifi">Wifi</option>
                <option value="Brain">Brain</option>
                <option value="Globe">Globe</option>
              </select>
              <input
                type="url"
                placeholder="Image URL"
                value={newProject.image}
                onChange={(e) =>
                  setNewProject({ ...newProject, image: e.target.value })
                }
                className="col-span-2 px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="md:col-span-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Project
            </button>
          </form>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 rounded-2xl shadow-lg shadow-cyan-500/5 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-cyan-100">Skills Manager</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-3">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="border border-cyan-500/30 rounded-xl p-4 bg-slate-800/40 relative"
              >
                <button
                  onClick={() => handleDeleteSkill(skill.id)}
                  className="absolute top-3 right-3 p-2 bg-red-600/80 text-red-100 rounded-lg hover:bg-red-600"
                >
                  <Trash2 size={16} />
                </button>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 text-xs bg-cyan-500/20 border border-cyan-500/30 rounded-full font-semibold text-cyan-300">
                    {skill.icon}
                  </span>
                  <h3 className="text-lg font-bold text-cyan-100">
                    {skill.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-cyan-200/80">
                  {skill.items.map((it, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-cyan-500/15 border border-cyan-500/30 rounded-full"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddSkill} className="grid md:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Category"
              value={newSkill.category}
              onChange={(e) =>
                setNewSkill({ ...newSkill, category: e.target.value })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
              required
            />
            <select
              value={newSkill.icon}
              onChange={(e) =>
                setNewSkill({ ...newSkill, icon: e.target.value })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
            >
              <option value="Brain">Brain</option>
              <option value="Cpu">CPU</option>
              <option value="Globe">Globe</option>
              <option value="Database">Database</option>
              <option value="Code2">Code</option>
            </select>
            <input
              type="text"
              placeholder="Items (comma separated)"
              value={newSkill.items}
              onChange={(e) =>
                setNewSkill({ ...newSkill, items: e.target.value })
              }
              className="w-full px-4 py-2 bg-slate-800/50 border-2 border-cyan-500/30 text-cyan-100 placeholder-cyan-300/40 rounded-lg focus:border-cyan-400 focus:outline-none md:col-span-1 transition-colors"
              required
            />
            <button
              type="submit"
              className="md:col-span-3 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Skill
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  if (view === "login") return <LoginView />;
  if (view === "dashboard") return <DashboardView />;
  return (
    <>
      {isLoading && <Preloader onLoadingComplete={() => setIsLoading(false)} />}
      <PublicView />
    </>
  );
};

export default App;
