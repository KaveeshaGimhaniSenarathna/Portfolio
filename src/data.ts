import { PortfolioData } from './types';

export const portfolioData: PortfolioData = {
  personalInfo: {
    fullName: "Kaveesha Senarathna",
    studentNumber: "CT/2022/060",
    degree: "Bachelor of Information and Communication Technology Honours Degree",
    faculty: "Faculty of Computing and Technology",
    university: "University of Kelaniya",
    tagline: "Aspiring ICT Undergraduate | Network Engineer | Cybersecurity Enthusiast",
    bio: "I am an undergraduate student in Information and Communication Technology with a strong interest in technology and networking. My studies have helped me build basic knowledge in networking, software, and problem solving. I am especially interested in networking and enjoy working with tools like Cisco Packet Tracer. I also have an interest in creativity and hope to start my own business in the future. My goal is to become a professional networking administrator and grow in the IT field. I am always willing to learn new things and improve my skills. I value hard work, responsibility, and continuous self-improvement, and I try to give my best in everything I do.",
    photo: "https://i.postimg.cc/5tb1jwrS/IMG-7160-JPG.jpg"
  },
  about: {
    background: [
      "I am currently an undergraduate student at the University of Kelaniya, pursuing a degree in Information and Communication Technology, with a strong interest in technology, networking, and system design. Through my studies, I have gained an understanding of networking concepts, software development principles, and problem solving techniques.",
      "I have developed both theoretical knowledge and practical skills, especially in computer networks and basic programming. I have also participated in practical sessions and group projects, which helped me apply my knowledge and improve my technical and problem solving skills. I am continuously working to enhance my skills to prepare for a career in the IT industry."
    ],
    interests: ["Networking", "Cybersecurity", "Cisco Packet Tracer", "Creativity", "Entrepreneurship"],
    careerGoals: [
      "Become a professional networking administrator.",
      "Gain experience in networking and system management",
      "Gain technical and industry related skills."
    ],
    personalValues: [
      "Hard work and dedication.",
      "Continuous learning",
      "Responsibility and discipline",
      "Teamwork and respect towards other people.",
      "Self development and accomplishment."
    ],
    image: "https://i.postimg.cc/RhpBj5f6/1761314356797.jpg"
  },
  futureDevelopment: [
    {
      title: "Short-term Goals",
      items: [
        "Successfully complete my ICT degree.",
        "Establish a good base on networking.",
        "Enhance hands on expertise of projects and workshops.",
        "Learn how to use such tools as Cisco Packet Tracer and Docker."
      ]
    },
    {
      title: "Long-term Goals",
      items: [
        "Become an administrative professional networker.",
        "Gain industry certifications (e.g., networking related)",
        "Become skilled in networking and system administration.",
        "Start my own company in the technology field"
      ]
    },
    {
      title: "Skills to be Developed",
      items: [
        "Networking and technical skills: Essential in every business and industry.",
        "Problem solving and analytical thinking",
        "Communication and teamwork",
        "Leadership and responsibility",
        "Time management and flexibility"
      ]
    }
  ],
  projects: [
    {
      title: "Lanka Land Rent",
      course: "First Year Project",
      objective: "To design a user friendly web prototype that simplifies the land rental process in Sri Lanka by providing easy access to land information, price estimation, and AI based guidance for better decision making.",
      tools: ["MagicPatterns", "AI Prototyping Tools", "UI/UX Design"],
      description: "Lanka Land Rent (LLR) is a concept based web prototype developed as part of our first year project. The system aims to solve common issues in land renting, such as difficulty in finding suitable land, lack of reliable information, and uncertainty in pricing. It includes features like interactive land listings, AI based consultation, a build estimator, and bilingual support (Sinhala & English), all presented through a clean and easy to use interface.",
      role: "Contributed to UI/UX design and user flow planning, Assisted in developing the system concept and features, Worked on front end prototyping, Collaborated with team members.",
      outcomes: "Developed a functional prototype that improves the land rental experience, Provided users with tools to estimate costs and make informed decisions, Enhanced skills in UI/UX design, system thinking, and prototyping, Gained experience in teamwork.",
      image: "https://i.postimg.cc/wTYQnfgq/Gemini-Generated-Image-gpcuxxgpcuxxgpcu.png",
      link: "https://project-land-rental-platform-with-ai-consultation-370.magicpatterns.app/"
    },
    {
      title: "Introduction to Networks (CCNAv7)",
      course: "Networking Coursework",
      objective: "To build a strong foundation in computer networking concepts, including how networks operate, how devices communicate, and how to configure and troubleshoot basic network infrastructures.",
      tools: ["Cisco Packet Tracer", "Networking devices", "IP Addressing (IPv4 & IPv6)", "Network protocols", "CLI"],
      description: "This course provided an introduction to the fundamental concepts of networking. It covered the structure and operation of the internet and local networks, including how data is transmitted using protocols. Key topics included IP addressing, subnetting basics, network topologies, Ethernet concepts, and the OSI model. Practical labs were conducted using simulation tools to design, configure, and test network setups.",
      role: "As a student and trainee network learner, I actively participated in hands on lab activities, designed network topologies, configured devices using CLI commands, and completed troubleshooting exercises using simulation environments.",
      outcomes: "Gained a solid understanding of networking fundamentals and architectures, Developed skills in IP addressing and basic subnetting, Learned how to configure and troubleshoot simple networks, Improved practical experience using simulation tools, Built a foundation for advanced networking studies and certifications.",
      image: "https://i.postimg.cc/dV5hZDgQ/Gemini-Generated-Image-75qxz75qxz75qxz7.png",
      github: "https://github.com/KaveeshaGimhaniSenarathna/CCNA_Networking_Projects.git"
    },
    {
      title: "Non Programmable Line Follower",
      course: "Electronics Coursework",
      objective: "To design and develop a fully functional line following robot using only analog electronic components, without relying on microcontrollers or programmable devices, in order to strengthen fundamental electronics knowledge and practical hardware skills.",
      tools: ["EasyEDA", "PCB Design & Routing", "Analog Electronics (Op-Amps, Transistors)", "IR Sensor Technology", "Soldering & Assembly"],
      description: "This project focused on building a line follower robot using only analog electronic components, without any programming. IR sensors were used to detect the path, and the LM358 was used to compare signals and control the motors through TIP transistors. The circuit was first designed and simulated in EasyEDA, then converted into a PCB, assembled, and tested to ensure the robot followed the line correctly.",
      role: "As a team member, I contributed to circuit design, simulation, and PCB development. I was actively involved in component selection, assembling the PCB, sensor calibration, and testing the final system to ensure accurate line following behavior.",
      outcomes: "Developed a strong understanding of analog circuit design and signal processing, Gained hands on experience in PCB design, routing, and fabrication, Learned practical skills in soldering, assembly, and hardware debugging, Improved knowledge of sensor calibration and motor control using transistors, Strengthened teamwork, collaboration, and problem solving abilities.",
      image: "https://i.postimg.cc/W4cxhbw7/line-follower-robot-using-arduino-l298-motor-driver-and-ir-sensor-rbs-Pm-Uj-P1z.jpg",
      link: "https://www.linkedin.com/posts/aathifdev_linefollower-groupproject-analogelectronics-ugcPost-7408965265847414784-hOQX?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFjuPXkBA68Pn2gfzMdSlWRkfiWJ6Mr_yvQ",
      id: "line-follower",
      hasGallery: true,
      gallery: [
        "https://i.postimg.cc/k4byPnK0/20251222-151851-jpg.jpg",
        "https://i.postimg.cc/1RDKW39D/IMG-20251221-WA0011-jpg.jpg",
        "https://i.postimg.cc/nhhYcKq6/IMG-20251223-WA0082-jpg.jpg",
        "https://i.postimg.cc/VN3jR3pg/Screenshot-20260417-104628-M365-Copilot-jpg.jpg",
        "https://i.postimg.cc/GtRv0vcH/Screenshot-20260417-104639-M365-Copilot-jpg.jpg"
      ]
    },
    {
      title: "Online Organic Store - FarmHub",
      course: "Academic Project",
      objective: "To evaluate and develop a multi dimensional design to create an online organic store, emphasizing the legal considerations, budgeting, online business strategies, and green business practices.",
      tools: ["HTML", "CSS", "JavaScript", "UI/UX Design Tools", "Prototyping Tools"],
      description: "This project studied how to set up an online organic store in the growing e-commerce sector. It has discussed the legal requirements, start up costs as well as the bare bone on how to run an online business. It targeted such customers as health conscious, family oriented, and environmentally friendly one. It also examined digital marketing, supply chain management and buyer behavior. It also emphasized sustainability habits and threats like cyber security and supply chain and provides a clear picture of achieving a successful online organic business.",
      role: "Contributed to UI/UX design and layout planning, assisted in developing system features and structure, and collaborated with team members to complete the project.",
      outcomes: "Our project created a working web based prototype which enhances family task management and communication. It helped me understand the field of UI/UX design and front end development better, as well as strengthened my collaboration and problem solving abilities. Also, I was able to have a hands on experience in coming up with systems to meet the real world requirements.",
      image: "https://i.postimg.cc/wT5xJSKr/Gemini-Generated-Image-wlt8c3wlt8c3wlt8.png",
      presentation: "https://drive.google.com/file/d/11kGHv4NIVOnkZX2jYt4icCnGLNVc6Zp7/view?usp=sharing"
    }
  ],
  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "C", "C++", "Java"]
    },
    {
      category: "Tools & Technologies",
      items: ["Wireshark", "Cisco Packet Tracer", "Linux", "Nmap", "VirtualBox"]
    },
    {
      category: "Networking",
      items: ["TCP/IP", "DNS", "DHCP", "Subnetting", "Routing & Switching"]
    }
  ],
  experiences: [
    {
      id: "ms-learn-ambassadors",
      organization: "Microsoft Learn Student Ambassadors – Sri Lanka",
      date: "September 2025",
      purpose: "Participated in MS Champs workshops on Azure API Management and Intelligent Automation.",
      activities: [
        "Visited lectures about API creation and workflow automatization.",
        "Figured out how to work with and protect APIs with Azure tools.",
        "Learned about intelligent automation methods and their applications.",
        "Noted the real life implementation of cloud based solutions.",
        "Involved in discussions and interactional learning."
      ],
      observations: [
        "Learning how API management, and automation can make modern applications more efficient and scalable.",
        "Basic knowledge of Azure API Management services",
        "Significance of safe and properly designed API design.",
        "Understanding of the effects of automation in simplifying complex processes.",
        "Introduction to cloud based technologies and how they are used in the industry."
      ],
      skillsGained: "Cloud based solutions and real-world automation practices.",
      reflection: "This experience enhanced my knowledge on cloud based solutions, APIs and automation. It demonstrated the ways in which these technologies are used by modern applications in order to improve performance and efficiency. It also made me get to know more about cloud computing and improve my technical expertise. I think that this knowledge will be helpful in my future life and studies in IT.",
      image: "https://i.postimg.cc/bJsr0czG/1759163408857.jpg",
      hasGallery: true,
      gallery: [
        "https://i.postimg.cc/sgmgtDxW/1759163408516.jpg",
        "https://i.postimg.cc/8CnPzKhM/1759163400711.jpg",
        "https://i.postimg.cc/bJsr0czG/1759163408857.jpg"
      ],
      credential: "https://i.postimg.cc/HLkVGBDJ/1759167968134.jpg"
    }
  ],
  clubActivities: [
    {
      id: "rotaract",
      name: "Rotaract Club – University of Kelaniya",
      role: "Member",
      activities: [
        "Mr & Mrs University 2025 – Delegates Coordinator",
        "Haritha Siripa Project – Editor",
        "EvolveX 2.0 Gaming Project – E&L Coordinator"
      ],
      contributions: "Contributed as a coordinator and editor for various club projects.",
      skillsDeveloped: [
        "Event coordination and organizational skills",
        "Content editing and attention to detail",
        "Teamwork and collaboration",
        "Communication and responsibility in managing tasks",
        "Time management and multitasking"
      ],
      image: "https://picsum.photos/seed/rotaract/800/600",
      gallery: [
        "https://i.postimg.cc/KjkGTGvZ/1775450251837-jpg.jpg",
        "https://i.postimg.cc/FKrhZgsM/1775450417269-jpg.jpg",
        "https://i.postimg.cc/G3W8jVwh/1775450426194-jpg.jpg",
        "https://i.postimg.cc/K8qm03k8/1775450434850-jpg.jpg",
        "https://i.postimg.cc/g2JWLcSJ/IMG-20251208-WA0186-jpg.jpg",
        "https://i.postimg.cc/x8nrf9Jp/IMG-20260313-WA0005-jpg.jpg",
        "https://i.postimg.cc/nzfg2nkF/IMG-20260313-WA0019-jpg.jpg",
        "https://i.postimg.cc/85w4vGnj/IMG-20260406-WA0009-jpg.jpg"
      ]
    },
    {
      id: "green-club",
      name: "Green Club – University of Kelaniya",
      role: "Member",
      activities: ["NEXTGEN Research 2026 – Media & Design Team Member"],
      contributions: "Supported media and design for research projects.",
      skillsDeveloped: [
        "Media designing and creative thinking",
        "Collaboration with team members",
        "Time management during project activities",
        "Basic graphic design skills",
        "Creativity and idea generation"
      ],
      image: "https://picsum.photos/seed/greenclub/800/600",
      gallery: [
        "https://i.postimg.cc/CMBmvR5S/IMG-20260324-WA0043-jpg.jpg"
      ]
    },
    {
      id: "itsa",
      name: "Information Technology Students' Association (ITSA)",
      role: "Editorial Team Member",
      activities: ["INTRO 2025", "InnoVista 2.0 & InnoVista 2.1"],
      contributions: "Served in the editorial team for major IT events.",
      skillsDeveloped: [
        "Editorial and content creation skills",
        "Event support and coordination",
        "Communication and teamwork",
        "Writing and proofreading skills",
        "Attention to detail"
      ],
      image: "https://picsum.photos/seed/itsa/800/600",
      gallery: [
        "https://i.postimg.cc/0QprQGZ8/1775451550594-jpg.jpg",
        "https://i.postimg.cc/vZcB9wXJ/1775451640997-jpg.jpg",
        "https://i.postimg.cc/nzYcZFcQ/1775451790262-jpg.jpg",
        "https://i.postimg.cc/5Nj1Kqvv/1775893526432-jpg.jpg",
        "https://i.postimg.cc/vm7dxPFR/1775893534974-jpg.jpg",
        "https://i.postimg.cc/qqqfY4t4/1775893549499-jpg.jpg"
      ]
    },
    {
      id: "foss-community",
      name: "FOSS Community – University of Kelaniya",
      role: "Member",
      activities: ["Docker Hands on Workshop Series – Participant"],
      contributions: "Participated in hands on workshops focused on containerization and command-line operations.",
      skillsDeveloped: [
        "Basic understanding of Docker and containerization",
        "Running and managing Docker containers",
        "Working with Docker images",
        "Basic command line skills",
        "Exposure to open source tools and collaborative learning"
      ],
      image: "https://picsum.photos/seed/foss/800/600"
    }
  ],
  research: [
    {
      title: "Undergraduate Research Symposium (FCT)",
      type: "Symposium",
      organizer: "University of Kelaniya",
      date: "10 October 2025",
      role: "Participant",
      learnings: "The FCT Student’s Research Symposium 2025 is one of the university experiences that I attended. This experience offered me a good experience of research based learning and creative ideas as offered by other undergraduates.\n\nI was able to notice different research presentations of diverse fields during the symposium and this enabled me to see how theoretical knowledge can be put to practice in real life. I also learned about research methodology, problem solving techniques and good presentation.\n\nIt has allowed me to develop my critical thinking skills and I am now more interested in academic research. It also encouraged me to hit the ground in future research works and also to enhance my analysis and presentation skills.",
      id: "fct-symposium-2025",
      hasGallery: true,
      gallery: [
        "https://i.postimg.cc/W1y9BYxh/1776405270008-jpg.jpg",
        "https://i.postimg.cc/pTfqnWr4/1776405335401-jpg.jpg",
        "https://i.postimg.cc/kMyTJgkB/1776405360163-jpg.jpg",
        "https://i.postimg.cc/FsWGSnFK/1776405371022-jpg.jpg",
        "https://i.postimg.cc/L8GTCYZD/1776405382563-jpg.jpg",
        "https://i.postimg.cc/QtJJdfYq/Screenshot-20260417-112156-Linked-In-jpg.jpg"
      ]
    },
    {
      title: "Pre Conference Workshop - ICATC 2025",
      type: "Workshop",
      organizer: "University of Kelaniya",
      date: "11th December 2025",
      role: "Participant",
      learnings: "I was privileged to attend the pre conference workshops that were held in ICATC 2025 at the faculty of computing and technology in the university of Kelaniya. These classes were highly beneficial to my research and academic writing development.\n\nI was present in the Matlab research and research writing workshops. The Matlab session helped me to understand the ways it can be applied in fields like data analysis, artificial intelligence, and image processing. The LaTeX workshop enabled me to understand the creation of well structured and professional research papers.\n\nOn the whole, the experience provided me with a better insight into how research work is conducted, as well as recorded. It also made me work more on my technical and academic writing, which will be significant in my further studies and projects.",
      id: "icatc-2025-workshop",
      hasGallery: true,
      gallery: [
        "https://i.postimg.cc/3rpFNJVd/IMG-20251217-WA0012-jpg.jpg",
        "https://i.postimg.cc/zGDCxwBF/IMG-20251217-WA0013-jpg.jpg",
        "https://i.postimg.cc/7LfgkxSg/IMG-20251217-WA0018-jpg.jpg",
        "https://i.postimg.cc/6qLZ0Txk/IMG-20251217-WA0022-jpg.jpg",
        "https://i.postimg.cc/Z5qN8T7x/IMG-20251217-WA0025-jpg.jpg"
      ]
    }
  ],
  certifications: [
    {
      title: "Introduction to Cybersecurity",
      provider: "Cisco",
      date: "02 Aug 2025",
      image: "https://i.postimg.cc/9Q3kCW6b/1754664303109.jpg"
    },
    {
      title: "Introduction to IoT and Digital Transformation",
      provider: "Cisco",
      date: "02 Aug 2025",
      image: "https://i.postimg.cc/KYfpPtR6/1754366032409.jpg"
    },
    {
      title: "Python Essentials 1",
      provider: "Cisco",
      date: "03 Aug 2025",
      image: "https://i.postimg.cc/rpN3fvYS/1756032237923.jpg"
    },
    {
      title: "Python Essentials 2",
      provider: "Cisco",
      date: "06 Aug 2025",
      image: "https://i.postimg.cc/J7YVVC7S/1760454795811.jpg"
    },
    {
      title: "Build a Smart AI Chatbot using Microsoft Azure Tools",
      provider: "Microsoft",
      date: "2025",
      image: "https://i.postimg.cc/xTH2KFnf/1754758330676.jpg"
    },
    {
      title: "Linux Essentials",
      provider: "Cisco",
      date: "21 Feb 2026",
      image: "https://i.postimg.cc/d0ccHRQZ/1775190878780.jpg"
    }
  ],
  reflections: [
    {
      id: "group-project",
      title: "Group Project and Practical Experience",
      description: [
        "When I was in university, I was in a group project on how to design a non programmable line follower. It was an experience that taught me the application of theoretical knowledge in real life situations.",
        "The collaboration and teamwork helped me to develop communication and collaboration skills because everyone had various ideas and strengths. Testing and adjusting circuit errors was one of the challenges that we encountered. One of the ways that we overcame this was by taking a step by step approach and encouraging one another.",
        "This experience helped me gain my technical knowledge, teamwork and problem solving skills. I want to be more responsible in group work in the future and enhance my leadership skills."
      ]
    },
    {
      id: "learning-new-technologies",
      title: "Learning New Technologies",
      description: [
        "In the course of my academic experience, I was exposed to new technologies in the format of practical sessions and workshops like Cisco Packet Tracer, Docker, and research related tools. Initially, these tools could not be easily comprehended particularly when it is the first time of using them.",
        "Nevertheless, through practice, attending workshops, I slowly developed my knowledge. This experience helped me to learn about the concept of networking, and current technologies applied in the IT sector.",
        "This has taught me the need to keep on learning and keeping up with new technologies. I will continue to enhance my technical expertise in the future, particularly in the field of networking and related fields."
      ]
    },
    {
      id: "self-growth",
      title: "Self Growth and self confidence",
      description: [
        "When I started my university life I was not quite sure whether I would be involved in academic activities and be able to speak before people. Nevertheless, I started to gain confidence attending such events as the FCT Student Research Symposium and participating in workshops and group discussions.",
        "These encounters enabled me to deal with other people, communicate my thoughts and ideas and gain knowledge through other points of view. Despite being nervous sometimes, I have been practicing and participating, which has helped me to improve.",
        "I want to be more confident and be able to engage in academic, technical, and leadership activities in the future."
      ]
    }
  ],
  contact: {
    email: "kaveeshagimhanikg@gmail.com",
    linkedin: "www.linkedin.com/in/kaveesha-senarathna",
    github: "https://github.com/KaveeshaGimhaniSenarathna",
    whatsapp: "+94717609692",
    instagram: "https://www.instagram.com/kaveesha_gs?igsh=MXg1Nmw4eGZqc25jMQ=="
  }
};
