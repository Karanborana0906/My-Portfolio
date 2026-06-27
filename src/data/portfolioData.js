import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGithub, FaBootstrap } from "react-icons/fa";
import { SiJavascript, SiExpress, SiMongodb, SiTailwindcss, SiMui } from "react-icons/si";

export const portfolioData = {
  personal: {
    name: "Karan Borana",
    role: "Full Stack MERN Developer",
    subtitle: "Hi, I'm Karan Borana",
    shortIntro: "I build responsive and scalable web applications using React.js, Node.js, Express.js and MongoDB.",
    email: "karanborana.dev@gmail.com",
    phone: "",
    whatsapp: "917898695794", // User's WhatsApp number (91 country code + 7898695794)
    location: "Ujjain, Madhya Pradesh, India",
    github: "https://github.com/Karanborana0906",
    linkedin: "https://linkedin.com/in/karanborana", // Placeholder
    roles: ["MERN Developer", "React Developer", "Backend Developer"]
  },
  education: [
    {
      id: 1,
      title: "B.Tech Artificial Intelligence & Data Science",
      institution: "Mahakal Institute of Technology",
      duration: "2020 - 2024", // Placeholder dates
      description: "Studying core concepts of computer science with a focus on AI and data science."
    },
    {
      id: 2,
      title: "MERN Stack Learner",
      institution: "Skilledu",
      duration: "6 Months",
      description: "Completed intensive training in MongoDB, Express.js, React.js, and Node.js."
    }
  ],
  skills: [
    { name: "HTML", icon: FaHtml5, level: 90, color: "text-orange-500" },
    { name: "CSS", icon: FaCss3Alt, level: 85, color: "text-blue-500" },
    { name: "JavaScript", icon: SiJavascript, level: 80, color: "text-yellow-400" },
    { name: "Bootstrap", icon: FaBootstrap, level: 80, color: "text-purple-600" },
    { name: "React.js", icon: FaReact, level: 75, color: "text-blue-400" },
    { name: "Node.js", icon: FaNodeJs, level: 70, color: "text-green-500" },
    { name: "Express.js", icon: SiExpress, level: 75, color: "text-gray-500" },
    { name: "MongoDB", icon: SiMongodb, level: 80, color: "text-green-600" },
    { name: "Git", icon: FaGithub, level: 85, color: "text-orange-600" },
    { name: "GitHub", icon: FaGithub, level: 85, color: "text-gray-800" },
    { name: "Tailwind CSS", icon: SiTailwindcss, level: 85, color: "text-cyan-400" }, // Added as a bonus
  ],
  projects: [
    {
      id: 1,
      name: "CureSync - Hospital Management System",
      description: "A full-stack hospital management system with patient, doctor and super admin panels.",
      features: [
        "Patient Panel", "Doctor Panel", "Super Admin Panel", "Appointment Management", 
        "Prescription System", "Reports and Medicines Management"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      github: "https://github.com/Karanborana0906/Hospital-Website",
      liveDemo: "https://hospital-website-beryl-tau.vercel.app/",
      image: "https://placehold.co/600x400/indigo/white?text=CureSync"
    },
    {
      id: 2,
      name: "Fee Management System",
      description: "A small full-stack project for managing student admissions, fees, courses and batches.",
      features: [
        "Dashboard Analytics", "Student Admission Form", "Fee Entry System", 
        "Course Management", "Batch Management", "Payment Status Tracking"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      github: "https://github.com/Karanborana0906/Fee-Management", // Placeholder
      liveDemo: "#", // Placeholder
      image: "https://placehold.co/600x400/purple/white?text=Fee+Management"
    },
    {
      id: 3,
      name: "Hotel Management System",
      description: "A room booking system with room listing, booking history and dynamic price calculation.",
      features: [
        "Room Listing", "Room Details", "Online Booking", "Booking History", "Dynamic Price Calculation"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      github: "https://github.com/Karanborana0906/Hotel-Management", // Placeholder
      liveDemo: "#", // Placeholder
      image: "https://placehold.co/600x400/blue/white?text=Hotel+Management"
    }
  ],
  certificates: [
    {
      id: 1,
      title: "MERN Stack Certificate",
      institution: "Skilledu",
      duration: "6 Months",
      image: "https://placehold.co/800x600/gray/white?text=Certificate+Placeholder"
    }
  ]
};
