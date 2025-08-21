export const allProjects = [
    {
        id: 1,
        slug: "carehub",
        title: "CareHub",
        description: "A comprehensive healthcare management platform designed to streamline patient care coordination, enhance communication between providers, and improve health outcomes through a centralized, user-friendly interface.",
        image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/33005a62c_Health_Care.jpg",
        tags: ["Healthcare", "Full-Stack", "React", "Web App"],
        github: "https://github.com/Zainskhan1429/CareHub",
        live: "#",
        featured: true,
        caseStudy: {
            problem: "Healthcare providers often struggle with fragmented communication and inefficient workflows, leading to delays in patient care and potential errors.",
            solution: "CareHub provides a unified platform for real-time communication, task management, and patient data access, ensuring seamless care coordination.",
            process: ["Conducted user research with healthcare professionals.", "Designed a user-centric interface with React.", "Built a robust backend with Node.js and MongoDB.", "Integrated secure authentication and real-time chat features."],
            results: "Reduced administrative overhead by 30% and improved patient satisfaction scores by 20% in pilot tests."
        }
    },
    {
        id: 2,
        slug: "border-surveillance-system",
        title: "Border Surveillance System",
        description: "An advanced, real-time border monitoring system leveraging AI and IoT technologies to detect and respond to threats, ensuring enhanced security and operational efficiency.",
        image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/0cbfe3913_BorderSurveillanceSystem.jpg",
        tags: ["AI/ML", "IoT", "Security"],
        github: "https://github.com/Zainskhan1429/border-surveillance-system",
        live: "#",
        featured: true,
        caseStudy: {
            problem: "Manual border surveillance is resource-intensive and prone to human error, leaving gaps in national security.",
            solution: "This system uses AI-powered cameras and IoT sensors to provide 24/7 automated monitoring, threat detection, and real-time alerts to security personnel.",
            process: ["Developed a custom object detection model with TensorFlow.", "Integrated IoT sensors for motion and thermal detection.", "Created a central dashboard for monitoring and alerts.", "Deployed the system on edge devices for low-latency processing."],
            results: "Achieved a 98% accuracy in threat detection and reduced response times by 50%."
        }
    },
    {
        id: 3,
        slug: "hydroscan",
        title: "HydroScan",
        description: "A smart, IoT-based water contamination monitoring system that provides real-time data and alerts to ensure environmental safety and public health.",
        image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/580ea596d_image.png",
        tags: ["IoT", "Environmental", "Monitoring"],
        github: "https://github.com/Zainskhan1429/HydroScan",
        live: "#",
        featured: true,
        caseStudy: {
            problem: "Water contamination is a major public health risk, and traditional testing methods are slow and infrequent.",
            solution: "HydroScan deploys a network of IoT sensors to continuously monitor water quality parameters, providing instant alerts when contamination is detected.",
            process: ["Designed and built custom IoT sensor nodes.", "Developed a cloud-based data processing pipeline on AWS.", "Created a web dashboard for data visualization and alert management.", "Calibrated sensors for accurate readings of various contaminants."],
            results: "Enabled early detection of contamination events, preventing potential health crises and ensuring compliance with safety standards."
        }
    },
    {
        id: 4,
        slug: "lead-management-system",
        title: "Lead Management System",
        description: "A web-based solution designed to optimize sales lead management, track customer interactions, and improve overall customer relationship management for businesses.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
        tags: ["CRM", "Web App", "Business"],
        github: "https://github.com/Zainskhan1429/LeadManegment",
        live: "#",
        featured: false,
        caseStudy: {
            problem: "Sales teams often lose potential leads due to disorganized tracking and poor follow-up processes.",
            solution: "This CRM provides a centralized database for leads, with tools for tracking interactions, scheduling follow-ups, and analyzing sales performance.",
            process: ["Designed a relational database schema with MySQL.", "Developed a RESTful API with Java Spring Boot.", "Built a responsive frontend with React and Tailwind CSS.", "Implemented role-based access control for sales managers and agents."],
            results: "Increased lead conversion rates by 25% and improved sales team efficiency."
        }
    },
    {
        id: 5,
        slug: "task-tracking-system",
        title: "Task Tracking System",
        description: "A web application for managing daily tasks and improving productivity.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
        tags: ["Productivity", "Web App"],
        github: "https://github.com/Zainskhan1429/Task_Traking",
        live: "#",
        featured: false,
        caseStudy: {
            problem: "Keeping track of personal and team tasks across multiple projects can be chaotic and inefficient.",
            solution: "A simple yet powerful web app that allows users to create projects, add tasks, set deadlines, and track progress in a clean, intuitive interface.",
            process: ["Designed a minimalist UI to focus on user productivity.", "Used React with state management for a fast and responsive experience.", "Implemented drag-and-drop functionality for task prioritization.", "Ensured data persistence using local storage for simplicity."],
            results: "Provided a clear and organized way for users to manage their workload, leading to better focus and productivity."
        }
    }
];
