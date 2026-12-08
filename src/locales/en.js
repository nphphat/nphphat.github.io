
export default {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact"
  },

  hero: {
    availability: "Open to opportunities",
    greeting: "Hi, I'm",
    name: "Nguyen Phuoc Phat",
    role: "Computer Science Graduate",
    description:
      "Interested in Full-stack Web Development and Computer Vision. Passionate about building practical applications.",
    viewProjects: "View Projects",
    downloadCV: "Download CV"
  },

  about: {
    label: "GET TO KNOW ME",
    title: "About Me",
    description1:
      "I'm a Computer Science graduate from Can Tho University with practical experience in Full-stack Web Development and Computer Vision.",
    description2:
      "Through academic and personal projects, I've worked with Python, C#, web technologies, OCR, and machine learning. I'm interested in developing practical software solutions and continuously improving my technical skills.",
    education: "Education",
    university: "Can Tho University",
    major: "Computer Science",
    period: "2021 - 2025",
    gpa: "GPA",
    degree: "Bachelor's Degree"
  },
  skills: {
  label: "WHAT I WORK WITH",
  title: "Technical Skills",
  description:
    "Technologies and tools I have worked with through academic and personal projects.",

  categories: {
    programming: "Programming Languages",
    frontend: "Frontend Development",
    backend: "Backend Development",
    database: "Database",
    ai: "AI & Computer Vision",
    tools: "Tools & Platforms"
  }
 },

projects: {
  label: "WHAT I'VE BUILT",
  title: "Featured Projects",
  description:
    "A selection of academic and personal projects that demonstrate my technical skills and problem-solving experience.",

  viewCode: "View Source Code",
  liveDemo: "Live Demo",
  featured: "Featured",

  items: {
    "floor-plan": {
      title: "Architectural Drawing Information Extraction",
      category: "Computer Vision & Document Processing",
      description:
        "A system for analyzing architectural PDF drawings and extracting structured information about walls, doors, and related building elements. The extracted data is exported in JSON format."
    },

    "plastic-defect": {
      title: "Plastic Surface Defect Detection",
      category: "Computer Vision",
      description:
        "A computer vision project using YOLO to detect defects on plastic surfaces. Synthetic training data was generated from real data to address the limited availability of samples."
    },

    "library": {
      title: "Library Management Website",
      category: "Full-stack Web Development",
      description:
        "A web application for library management, featuring book CRUD operations and book borrowing management."
    }
  }
 },
 experience: {
  label: "MY PROFESSIONAL JOURNEY",
  title: "Work Experience",
  description:
    "My professional experience and contributions to software development projects.",

  items: {
    cusc: {
      position: "Intern",
      company: "Can Tho University Software Center (CUSC)",
      project: "WikiCrop – Crop Information Lookup Platform",

      responsibilities: {
        wikicrop:
          "Developed and integrated modules for WikiCrop, a crop information lookup platform built on MediaWiki.",

        keycloak:
          "Integrated Keycloak for centralized identity and access management into the Wiki system to enhance user security and authentication.",

        gitlab:
          "Integrated GitLab into the system's web content and data management workflow, supporting efficient synchronization and version control."
      }
    }
  }
},
contact: {
  label: "GET IN TOUCH",
  title: "Contact Me",
  description:
    "I'm open to new opportunities and collaborations. Feel free to reach out if you'd like to discuss a project or potential opportunity.",

  infoTitle: "Contact Information",
  email: "Email Address",
  location: "Location",
  socialTitle: "Find Me Online",

  form: {
    title: "Send Me a Message",
    name: "Your Name",
    namePlaceholder: "Enter your name",
    email: "Your Email",
    emailPlaceholder: "Enter your email",
    subject: "Subject",
    subjectPlaceholder: "What is this about?",
    message: "Message",
    messagePlaceholder: "Write your message here...",
    submit: "Send Message",
    note: "Your email application will open to send this message."
  }
},

footer: {
  description: "Building practical software solutions and continuously improving my technical skills.",

  navigation: "Quick Links",

  links: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact"
  },

  copyright: "All rights reserved.",
  backToTop: "Back to top"
}

};
