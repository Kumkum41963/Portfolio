import {
    Terminal, Globe, Search, Mail, Phone, MapPin, Activity,
    Dumbbell, BookOpen, Music, MonitorPlay
} from "lucide-react";
import { nanoid } from 'nanoid';

export const portfolioData = {
    banner: {
        badge: "Portfolio",
        title: "Crafting digital experiences with calm precision.",
        subtitle: "I build thoughtfully designed, production-ready interfaces—clean architecture, crisp typography, and motion that feels intentional.",
        pills: ["Full Stack", "Design engineering", "Performance"]
    },

    about: {
        badge: "About Me",
        heading: {
            regular: "Engineering with",
            italic: "Curiosity",
            suffix: "& Intent"
        },
        bio: "I am an aspiring software engineer focused on the fundamentals. Rather than just making things 'look pretty', I enjoy understanding how the server talks to the database and how to write code that other developers can actually read.",
    },

    education: [
        {
            institution: "Indira Gandhi Delhi Technical University For Women",
            degree: "B. Tech in Electronics and Communication Engineering",
            duration: "2023 – 2027",
            location: "Delhi, India",
            result: "SGPA: 9.24"
        },
        {
            institution: "Greenway Modern Sr. Sec, XII",
            degree: "CBSE Senior Secondary",
            duration: "2022 – 2023",
            location: "Delhi, India",
            result: "Grade: 91%"
        },
        {
            institution: "Greenway Modern Sr. Sec, X",
            degree: "CBSE Secondary Education",
            duration: "2020 – 2021",
            location: "Delhi, India",
            result: "Grade: 95%"
        }
    ],

    interests: {
        description: "Outside the technical realm, I maintain a disciplined lifestyle focused on physical fitness and continuous learning. I am an avid reader and writer, finding balance through literature and music. My creative downtime is often spent exploring visual storytelling through anime and graphic novels, which fuels my appreciation for complex narratives and character design.",
        items: [
            { icon: Dumbbell, label: "Fitness" },
            { icon: BookOpen, label: "Literature" },
            { icon: Music, label: "Acoustics" },
            { icon: MonitorPlay, label: "Visual Media" }
        ]
    },

    growth: {
        stats: [
            { label: "Daily", sub: "Commits & Learning", value: "Daily" },
            { label: "100%", sub: "Available", value: "100%" }
        ]
    },

    skills: {
        badge: "Skills and Technologies",
        title: "Technical Arsenal",
        subtitle: "Explore the technicals skills acquired in my journey",
        items: [
            // Programming Languages
            { name: "Java", logo: "https://cdn.simpleicons.org/openjdk/ED8B00" },
            { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
            { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
            { name: "SQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
            { name: "Bash", logo: "https://cdn.simpleicons.org/gnubash/4EAA25" },

            // Frameworks & Web Tech
            { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
            { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/339933" },
            { name: "Express", logo: "https://cdn.simpleicons.org/express/FFFFFF" },
            { name: "HTML5", logo: "https://cdn.simpleicons.org/html5/E34F26" },
            { name: "CSS3", logo: "https://cdn.simpleicons.org/css3/1572B6" },
            { name: "TailwindCSS", logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
            { name: "Vite", logo: "https://cdn.simpleicons.org/vite/646CFF" },
            { name: "Postman", logo: "https://cdn.simpleicons.org/postman/FF6C37" },

            // Cloud & DevOps
            { name: "Linux", logo: "https://cdn.simpleicons.org/linux/FCC624" },
            { name: "Docker", logo: "https://cdn.simpleicons.org/docker/2496ED" },
            { name: "Kubernetes", logo: "https://cdn.simpleicons.org/kubernetes/326CE5" },
            { name: "Helm", logo: "https://cdn.simpleicons.org/helm/0F1689" },
            { name: "ArgoCD", logo: "https://cdn.simpleicons.org/argo/EF7B4D" },
            { name: "Jenkins", logo: "https://cdn.simpleicons.org/jenkins/D24939" },
            { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
            { name: "GitHub", logo: "https://cdn.simpleicons.org/github/FFFFFF" },
            { name: "Bitbucket", logo: "https://cdn.simpleicons.org/bitbucket/0052CC" },
            { name: "Vercel", logo: "https://cdn.simpleicons.org/vercel/FFFFFF" },
            { name: "Render", logo: "https://cdn.simpleicons.org/render/000000" },

            // Data Platforms & Databases
            { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" },
            { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
            { name: "Trino", logo: "https://cdn.simpleicons.org/trino/DD0031" },
            { name: "Apache Ranger", logo: "https://cdn.simpleicons.org/apache/D22128" },
            { name: "Apache Solr", logo: "https://cdn.simpleicons.org/apache/F25F22" },

            // Observability & Monitoring
            { name: "Prometheus", logo: "https://cdn.simpleicons.org/prometheus/E6522C" },
            { name: "Grafana", logo: "https://cdn.simpleicons.org/grafana/F46800" },

            // Design
            { name: "Figma", logo: "https://cdn.simpleicons.org/figma/F24E1E" },
            { name: "Canva", logo: "https://cdn.simpleicons.org/canva/00C4CC" },
        ]
    },

    projects: [
        {
            id: nanoid(),
            title: "LabSync: AI-Streamlined Lab Support",
            description: "An AI-powered routing system using Gemini API to automate ticket summarization, priority tagging, and task allocation for lab support.",
            image: "/project-labsync.png",
            tags: ["Node.js", "React", "MongoDB", "Inngest", "Gemini API"],
            links: { live: "https://lab-sync.vercel.app/", source: "https://github.com/Kumkum41963/LabSync/tree/main" },
        },

        {
            id: nanoid(),
            title: "ShopLens: Customer Shopping Behavior Analysis",
            description:
                "End-to-end customer analytics pipeline cleaning 3,900+ records in Python, querying segments and repeat-buyer loyalty in PostgreSQL, and visualizing 4+ KPIs (revenue, order value, ratings) in Power BI.",
            image: "/project-shoplens.png",
            tags: ["Python", "PostgreSQL", "Power BI", "SQL"],
            links: {
                //   live: "https://github.com/Kumkum41963/Customer_Shopping_Behavior_Analytics",
                source: "https://github.com/Kumkum41963/Customer_Shopping_Behavior_Analytics",
            },
        },

        {
            id: nanoid(),
            title: "TNP Agent: DB Auto Build and Forms",
            description: "An automated placement workflow agent that ingests company-specific database templates, generates tailored Google Forms for student data collection, and automatically structures responses into the required corporate format.",
            image: "/project-tnp-agent.png",
            tags: ["Python", "FastAPI", "Google Forms API", "Google Drive API", "Google Sheet API", "Automation", "Ollama", "Langraph"],
            links: { live: "#", source: "https://github.com/Kumkum41963/Tnp_Agent/tree/main" },
        },
        
        {
            id: nanoid(),
            title: "Camp-Around: Campus Discovery",
            description: "A full-stack platform for discovering and reviewing local hangout spots with real-time tracking and category-based filtering.",
            image: "/project-camp.png",
            tags: ["Node.js", "Express", "MongoDB", "EJS"],
            links: { live: "https://camps-around.onrender.com/login", source: "https://github.com/Kumkum41963/Spot-Vibe" },
        },
    ],

    contact: {
        badge: "Connect",
        title: "Contact",
        subtitle: "If you’re building something thoughtful and need design-forward engineering, I’d love to hear about it.",
    }
};