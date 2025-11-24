export type Experience = {
  role: string;
  company: string;
  location: string | null;
  duration: string;
  achievements: string[];
};

export type Education = {
  degree: string;
  branch: string;
  institution: string;
  location: string;
  duration: string;
};

export type Portfolio = {
  name: string;
  title: string;
  contact: {
    phone: string;
    email: string;
    github: string;
    linkedin: string;
  };
  professional_summary: string;
  core_technical_skills: {
    frontend: string[];
    backend: string[];
    tools_and_platforms: string[];
    testing_and_optimization: string[];
    other: string[];
  };
  professional_experience: Experience[];
  education: Education[];
  selected_achievements: string[];
};

export const portfolio: Portfolio = {
  name: "Chandan Bose",
  title: "Senior Software Engineer | Front-End Performance & Architecture Specialist",
  contact: {
    phone: "+91 9674979475",
    email: "bosechandan21@gmail.com",
    github: "https://github.com/ChandanB142857",
    linkedin: "https://linkedin.com/in/chandan-bose-711698116",
  },
  professional_summary:
    "Innovative Senior Software Engineer with 10+ years of experience building and optimizing high-performance web applications. Expert in React.js, Next.js, Astro.js, and Node.js, with a track record of leading migrations, reducing load times by up to 40%, and improving code efficiency by 35–60%. Strong collaborator across product, design, and QA teams — equally comfortable leading architecture decisions or delivering hands-on front-end excellence.",
  core_technical_skills: {
    frontend: [
      "React.js",
      "Next.js",
      "Astro.js",
      "Redux",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "TailwindCSS",
    ],
    backend: ["Node.js", "Express.js", "REST APIs"],
    tools_and_platforms: ["Git", "Jenkins", "Docker", "AWS", "Vercel", "Calibre", "Lighthouse"],
    testing_and_optimization: ["Jest", "Cypress", "Core Web Vitals", "PageSpeed Insights"],
    other: ["Agile/Scrum", "Performance Profiling", "UI/UX Optimization"],
  },
  professional_experience: [
    {
      role: "Lead Software Engineer",
      company: "THG",
      location: null,
      duration: "2024 – Present",
      achievements: [
        "Migrated core platform from Next.js/React.js to Astro.js, boosting load performance and reducing bundle size.",
        "Built a monitoring suite integrating Calibre & Lighthouse, saving 240% in tool costs.",
        "Led a 12-member team through full tech stack migration.",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "PureSoftware (THG Project)",
      location: "Noida",
      duration: "2023 – 2024",
      achievements: [
        "Reduced response time by 35% for a monorepo managing 50+ sites.",
        "Improved site load speed by 40%.",
        "Introduced modern front-end practices for long-term scalability.",
      ],
    },
    {
      role: "Senior Lead Software Engineer",
      company: "Keyafe",
      location: "Remote",
      duration: "2022 – 2023",
      achievements: [
        "Enhanced UX scores by 40% across 5 enterprise apps.",
        "Streamlined front-end workflows, increasing satisfaction by 35%.",
        "Mentored junior developers in React.js optimization.",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Octopus Group",
      location: "Remote",
      duration: "2022",
      achievements: [
        "Converted legacy JS app to a modern React/Next.js SPA.",
        "Automated database testing, improving QA efficiency by 65%.",
        "Reduced redundancy by 40% via automation.",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Keyafe",
      location: "Mumbai",
      duration: "2020 – 2022",
      achievements: [
        "Developed reusable component libraries used across 3 projects, cutting dev effort by 50%.",
        "Re-engineered critical modules for 68% performance gain.",
        "Built a full e-commerce app with custom auth and routing.",
      ],
    },
    {
      role: "Software Developer",
      company: "Distronix",
      location: "West Bengal",
      duration: "2018 – 2020",
      achievements: [
        "Improved report accuracy by 4%.",
        "Delivered configuration tools saving 25% setup time.",
        "Implemented caching strategies for real-time dashboards.",
      ],
    },
    {
      role: "Junior Software Engineer",
      company: "Ericsson",
      location: "West Bengal",
      duration: "2015 – 2017",
      achievements: [
        "Automated telecom workflows for DU Dubai and Vodafone Egypt.",
        "Enhanced UI intuitiveness, improving adoption by 5%.",
        "Scripted automation for data-heavy tasks.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      branch: "Electronics & Communication Engineering",
      institution: "Institute of Engineering & Management",
      location: "Salt Lake, West Bengal",
      duration: "2011 – 2015",
    },
  ],
  selected_achievements: [
    "Led full tech-stack migration (React → Astro) improving platform performance",
    "Built in-house performance analytics tool cutting 3rd-party costs by 240%",
    "Increased reusable code coverage by 40%",
    "Coordinated year-long release of a six-part product suite",
  ],
};

export default portfolio;
