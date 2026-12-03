// Update this file to personalize the portfolio. Project cards, skills, links,
// certificates, and education are rendered automatically by script.js.
window.PORTFOLIO = {
  name: "Dhairya Agarwal",
  email: "agarwaldhairya15@gmail.com",
  location: "Greater Noida, India",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/dhairya-agarwal-33907a315/" },
    { label: "GitHub", url: "https://github.com/dhairya-ag" },
    { label: "Codolio", url: "https://codolio.com/profile/dhairya0403" }
  ],
  skills: [
    { name: "Languages", items: ["Java", "Swift", "Python", "C"] },
    { name: "Development", items: ["SwiftUI", "Object-Oriented Programming", "File Handling"] },
    { name: "Foundations", items: ["Data Structures", "Algorithms", "Problem Solving"] },
    { name: "Tools & Data", items: ["MySQL", "JDBC", "Figma"] }
  ],
  projects: [
    {
      number: "01", title: "Hostel Mess & Billing Management", category: "Java", year: "2025",
      description: "A command-line application for keeping hostel mess operations organized, from student records to billing and payment tracking.",
      details: "Built a Java-based CLI application using OOP, collections, and file handling. Added student registration, bill generation, and payment record management. ArrayList and HashMap support efficient record lookup, while persistent file storage keeps student and payment data between sessions.",
      tags: ["Java", "OOP", "Collections", "File I/O"], url: "https://github.com/dhairya-ag/Hostel-Mess-And-Billing-Management-System", tone: "lilac", icon: "⌂"
    },
    {
      number: "02", title: "To-Do List Application", category: "Java", year: "2025",
      description: "A console-based task manager that makes it simple to add, update, and keep track of everyday work.",
      details: "Designed and developed a Java task management application using object-oriented programming. Implemented CRUD operations with MySQL and JDBC, alongside file handling and modular design to organize tasks and track completion status.",
      tags: ["Java", "MySQL", "JDBC", "OOP"], url: "https://github.com/dhairya-ag/To-Do_List", tone: "peach", icon: "✓"
    },
    {
      number: "03", title: "FluencyBridge", category: "iOS · In progress", year: "IN PROGRESS",
      description: "An iOS app in progress, shaped around a more supportive experience for people who stutter.",
      details: "Currently exploring the problem space and building FluencyBridge as an iOS project. The aim is to create a thoughtful, approachable tool for people who struggle with stuttering. Details will evolve as development continues.",
      tags: ["Swift", "SwiftUI", "iOS"], url: "", tone: "mint", icon: "≈"
    }
  ],
  education: [
    { degree: "B.Tech, Computer Science Engineering", focus: "AI & Machine Learning · Galgotias University", date: "2024 — Present", note: "CGPA 8.5" },
    { degree: "iOS Student Developer Programme", focus: "Swift · SwiftUI · Apple ecosystem", date: "Ongoing", note: "Learning by building" },
    { degree: "Class XII · CBSE", focus: "KCM Senior Secondary School", date: "2024", note: "81.4%" },
    { degree: "Class X · CBSE", focus: "KCM Senior Secondary School", date: "2022", note: "91.6%" }
  ],
  certifications: [
    { name: "Java for Beginners", issuer: "GUVI" },
    { name: "Object-Oriented Programming", issuer: "GUVI" },
    { name: "Java Collections", issuer: "GUVI" },
    { name: "Introduction to Machine Learning", issuer: "NPTEL" },
    { name: "Design Thinking", issuer: "Infosys Springboard" }
  ]
};

