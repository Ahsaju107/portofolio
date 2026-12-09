export type ProjectFilterCategory = "IoT" | "Networking" | "Web Dev" | "Robotic";

export type ArtworkTheme = "emerald" | "blue" | "violet" | "crimson";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  filterCategory: ProjectFilterCategory;
  year: string;
  role: string;
  summary: string;
  description: string;
  techStack: string[];
  /**
   * Drop real project cover images in /public/images/projects/ and set the path here.
   * When null, a custom editorial vector artwork card is rendered automatically.
   */
  image: string | null;
  gallery?: string[];
  artworkTheme: ArtworkTheme;
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  shortName: string;
  degree: string;
  location: string;
  logo?: string;
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  logo?: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  organizer: string;
  level: string;
  description: string;
  photo?: string;
  certificatePath?: string;
}

export type CertificateCategory =
  | "Networking"
  | "Cybersecurity"
  | "Web & IoT"
  | "Competition";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category?: CertificateCategory;
  credentialNote: string;
  verifyUrl: string;
  isPdf?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const PRELOADER_WORDS: string[] = [
  "Halo",
  "Hello",
  "Bonjour",
  "こんにちは",
  "你好",
  "안녕하세요",
  "Xin chào",
  "Hallå",
  "Привет",
  "Rahayu",
  "Guten tag",
  "Sampurasun"  
];

export const PROFILE = {
  fullName: "Ahmad Saddam Juwardi",
  shortName: "Saddam",
  brand: "Code by Saddam",
  roleLines: ["Internet Engineering", "Technology Student"] as [string, string],
  heroStatement:
    "Engineering connected systems, IoT hardware, and modern web experiences.",
  heroBio:
    "I'm Ahmad Saddam Juwardi, an Internet Engineering Technology (IET) student at PENS focusing on computer networking, embedded IoT systems, and full-stack web engineering.",
  aboutHeadline: "Bridging hardware, networks, and modern software.",
  aboutBio:
    "Starting from computer network administration and vocational electronics, I now build end-to-end connected systems—from Cisco/Linux network topologies and ESP32 sensor nodes to responsive web dashboards and modern web applications.",
  locationShort: "Surabaya, ID",
  locationFull: "Surabaya, East Java, Indonesia",
  /**
   * Placeholder contact info — replace with your real email and phone number.
   */
  email: "ahmadsaddam1112@gmail.com",
  phone: "+62 896-7653-5475",
  heroImage: "/images/hero_image.png" as string | null,
  heroHoverImage: "/images/hero_decade.png" as string | null,
  avatar: "/images/profile_image.jpeg" as string | null,
  edition: "2026 © Edition",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/ahmad-saddam" },
    { label: "GitHub", href: "https://github.com/Ahsaju107" },
    { label: "Instagram", href: "https://instagram.com/saddamlho_" },
  ] satisfies SocialLink[],
};

export const PROJECTS: Project[] = [
  {
    id: "e-trashbin-iot",
    slug: "e-trashbin-iot",
    title: "E-Trashbin IoT",
    category: "IoT Hardware & Web Dashboard",
    filterCategory: "IoT",
    year: "2025",
    role: "IoT & Full-Stack Engineer",
    summary:
      "Smart automated waste sorting system powered by ESP32, ultrasonic/inductive sensors, and a real-time web monitoring dashboard.",
    description:
      "Designed and built an automated smart waste bin capable of classifying organic, inorganic, and metallic waste using AI classification immage, and embedded sensors. Telemetry data including bin capacity and sorting counts are streamed in real time to a web monitoring dashboard.",
    techStack: ["ESP32", "C++ / Arduino", "MQTT / HTTP", "Web Dashboard", "Sensors"],
    image: "/images/projects/e-trashbin_1.jpg",
    gallery: [
      "/images/projects/e-trashbin_1.jpg",
      "/images/projects/e-trashbin_2.jpg",
      "/images/projects/e-trashbin_3.png",
      "/images/projects/e-trashbin_4.png",
      "/images/projects/e-trashbin_5.png",
      "/images/projects/e-trashbin_6.png",
      "/images/projects/e-trashbin_7.png",
      "/images/projects/e-trashbin_8.png",
    ],
    artworkTheme: "emerald",
    repoUrl: "https://github.com/Ahsaju107/iot-project-etrashbin",
    featured: true,
  },
  {
    id: "obstacle_car_robot",
    slug: "obstacle_car_robot",
    title: "Robot Car Avoids Obstacle",
    category: "Embedded Robotics & Automation",
    filterCategory: "Robotic",
    year: "2026",
    role: "Embedded & Robotics Engineer",
    summary:
      "Autonomous two-deck ESP32 obstacle-avoiding robot car built with an L298N motor driver, ultrasonic distance sensing, and dual bumper switches.",
    description:
      "Designed and built a two-deck autonomous robot car from the ground up using an ESP32 microcontroller. The vehicle navigates forward autonomously, detects nearby obstacles through an ultrasonic distance sensor and dual mechanical bumper switches, pauses to scan both sides, and steers toward the clearest path while showing live telemetry on an onboard OLED display.",
    techStack: [
      "ESP32",
      "C++ / Arduino",
      "L298N Motor Driver",
      "Ultrasonic Sensor",
      "OLED Display",
      "PWM Control",
    ],
    image: "/images/projects/obstacle_robot_car_1.png",
    gallery: [
      "/images/projects/obstacle_robot_car_1.png",
      "/images/projects/obstacle_robot_car_2.png",
      "/images/projects/obstacle_robot_car_3.png",
      "/images/projects/obstacle_robot_car_4.png",
      "/images/projects/obstacle_robot_car_5.png",
    ],
    artworkTheme: "blue",
    repoUrl: "https://github.com",
    featured: true,
  },
  {
    id: "freestyle_drone",
    slug: "freestyle_drone",
    title: "Freestyle Drone",
    category: "UAV & Flight Control Systems",
    filterCategory: "Robotic",
    year: "2026",
    role: "Drone & Embedded Systems Engineer",
    summary:
      "Custom 5-inch freestyle quadcopter powered by a Betaflight F405 flight controller, 4-in-1 ESC, 2207 brushless motors, and a 6S LiPo battery.",
    description:
      "Engineered and assembled a 5-inch freestyle quadcopter featuring four 2207 brushless motors with CW/CCW tri-blade propellers, a 4-in-1 ESC, a Betaflight F405 flight controller, RC receiver, and a 6S power system. Configured and tuned flight stabilization, hover throttle, thrust-to-weight balance, and flight responsiveness across Angle, Acro, and Altitude-Hold modes.",
    techStack: [
      "Betaflight F405",
      "4-in-1 ESC",
      "2207 Brushless Motors",
      "6S LiPo",
      "PID Tuning",
      "RC Telemetry",
    ],
    image: "/images/projects/freestyle_drone_1.png",
    gallery: [
      "/images/projects/freestyle_drone_1.png",
      "/images/projects/freestyle_drone_2.png",
      "/images/projects/freestyle_drone_3.png",
      "/images/projects/freestyle_drone_4.png",
      "/images/projects/freestyle_drone_5.png",
      "/images/projects/freestyle_drone_6.png",
    ],
    artworkTheme: "blue",
    repoUrl: "https://github.com",
    featured: true,
  },
  {
    id: "topologi-jaringan",
    slug: "topologi-jaringan",
    title: "Topologi & Konfigurasi Jaringan",
    category: "Network Engineering & SysAdmin",
    filterCategory: "Networking",
    year: "2025",
    role: "Network & Systems Administrator",
    summary:
      "Enterprise routing, VLAN switching, Linux/Windows server infrastructure, and multi-subnet Cisco lab topologies.",
    description:
      "Architected and configured multi-router enterprise network topologies featuring VLAN segmentation, OSPF/static routing, DHCP/DNS services, firewall hardening, and dual-stack Linux & Windows Server administration for LKS ITNSA readiness.",
    techStack: ["Cisco IOS", "Linux Server", "Windows Server", "VLAN / OSPF", "DNS / DHCP"],
    // Replace with "/images/projects/network-topology.jpg" once available
    image: null,
    artworkTheme: "violet",
    repoUrl: "https://github.com",
    featured: true,
  },
  {
    id: "mirai-ctf",
    slug: "mirai-ctf",
    title: "MiraiCTF",
    category: "Full-Stack Web Development",
    filterCategory: "Web Dev",
    year: "2026",
    role: "Full-Stack Developer",
    summary:
      "Interactive Capture The Flag training platform for students learning web exploitation, networking forensics, and Linux fundamentals.",
    description:
      "Developed an extensible CTF challenge portal with dynamic flag verification, category-based leaderboards, and structured write-up modules tailored for vocational and university networking communities.",
    techStack: ["Next.js", "TypeScript", "PHP", "MySQL", "Tailwind CSS"],
    // Replace with "/images/projects/ctf-platform.jpg" once available
    image: null,
    artworkTheme: "crimson",
    repoUrl: "https://github.com",
    featured: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Network Engineering",
    description:
      "Designing reliable routing, VLAN segmentation, firewall policies, and Linux/Windows server infrastructures built for uptime and clarity.",
  },
  {
    number: "02",
    title: "IoT & Embedded Systems",
    description:
      "Prototyping ESP32-based hardware nodes, sensor calibration, actuator control, and real-time telemetry pipelines to cloud dashboards.",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Crafting fast, accessible, editorial-grade interfaces and full-stack web applications using Next.js, TypeScript, Tailwind CSS, and GSAP.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "smkn-1-palasah",
    period: "2023 – 2026",
    institution: "SMKN 1 Palasah",
    shortName: "SMKN 1 Palasah",
    degree: "Teknik Komputer dan Jaringan (TKJ)",
    location: "Majalengka, West Java",
    logo: "/images/logo/logo_SMKN1Palasah.png",
    description:
      "Built strong foundations in computer networking, Linux & Windows Server administration, routing/switching, and active leadership in the school's IoT extracurricular club.",
    highlights: [
      "IT Network Systems Administration (LKS ITNSA)",
      "Cisco Routing, Switching & Server Infrastructure",
      "IoT Extracurricular Hardware & Web Projects",
    ],
  },
  {
    id: "pens",
    period: "2026 – Present",
    institution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    shortName: "PENS Surabaya",
    degree: "BASc, Internet Engineering Technology",
    location: "Surabaya, East Java",
    logo: "/images/logo/logo_PENS.png",
    description:
      "Undergraduate studies focusing on modern network infrastructure, digital systems, electronics instrumentation, and scalable web application engineering.",
    highlights: [
      "Internet Infrastructure & Network Protocols",
      "Digital Systems & Embedded Instrumentation",
      "Full-Stack Web & Cloud Engineering",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "pkl-palindo",
    period: "2025",
    role: "Network & ISP Technical Intern (PKL)",
    organization: "Pangkalan Lintas Data (PALINDO)",
    location: "Cirebon, ID",
    type: "Internship (PKL)",
    highlights: [
      "Assisted ISP field and NOC operations including network troubleshooting, customer connectivity checks, and router/CPE configuration.",
      "Supported network topology documentation, IP allocation, and link monitoring across PALINDO's Cirebon service area.",
    ],
  },
  {
    id: "iot-club-lead",
    period: "2024 – 2025",
    role: "IoT & Networking Lab Lead",
    organization: "Eskul IoT SMKN 1 Palasah",
    location: "Majalengka, ID",
    type: "Organization",
    logo: "/images/logo/logo_eskul_iot_skapal.png",
    highlights: [
      "Mentored peers on ESP32 microcontroller wiring, sensor integration, and local network telemetry.",
      "Built the club's official web showcase and documented hardware project blueprints.",
    ],
  },
  {
    id: "competition-engineer",
    period: "2025",
    role: "Systems & IoT Competition Engineer",
    organization: "LKS ITNSA & IONIC National Team",
    location: "Majalengka & Surabaya",
    type: "Competition",
    highlights: [
      "Engineered end-to-end Linux/Windows server services and multi-router topologies under timed constraints.",
      "Co-developed the E-Trashbin IoT prototype, earning 3rd Place at IONIC PENS National Competition.",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "lks-itnsa",
    year: "2025",
    title: "Juara 1 LKS ITNSA Kabupaten Majalengka",
    subtitle: "IT Network Systems Administration",
    organizer: "Lomba Kompetensi Siswa (LKS)",
    level: "Regency / Kabupaten",
    description:
      "First place in IT Network Systems Administration, covering Linux & Windows Server configuration, routing/switching, DNS, web services, and network security.",
    photo: "/images/achievements/Achievement_LKS_ITNSA_1.jpg",
    certificatePath: "/images/certificates/sertifikat_ITNSA.jpg",
  },
  {
    id: "ionic-pens",
    year: "2025",
    title: "Juara 3 IONIC IoT Tingkat Nasional di PENS",
    subtitle: "National IoT Innovation Competition",
    organizer: "Politeknik Elektronika Negeri Surabaya (PENS)",
    level: "National",
    description:
      "Third place nationally in the IONIC IoT competition hosted by PENS, presenting the E-Trashbin IoT automated waste sorting and real-time monitoring system.",
    photo: "/images/achievements/achievement_IONIC_1.jpg",
    certificatePath: "/images/certificates/certificate_IONIC.jpg",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "dicoding-spec-driven",
    title: "Spec-Driven Development & Modern Web Programming",
    issuer: "Dicoding Indonesia",
    year: "2025",
    category: "Web & IoT",
    credentialNote: "Verified Course Certificate (PDF)",
    verifyUrl: "/images/certificates/sertifikat_course_specDriven_dicoding.pdf",
    isPdf: true,
  },
  {
    id: "cert-lks-itnsa",
    title: "LKS ITNSA — IT Network Systems Administration (1st Place)",
    issuer: "Dinas Pendidikan Kab. Majalengka",
    year: "2025",
    category: "Competition",
    credentialNote: "Official Competition Certificate",
    verifyUrl: "/images/certificates/sertifikat_ITNSA.jpg",
  },
  {
    id: "cert-ionic-pens",
    title: "IONIC National IoT Innovation Competition (3rd Place)",
    issuer: "Politeknik Elektronika Negeri Surabaya",
    year: "2025",
    category: "Competition",
    credentialNote: "National Award Certificate",
    verifyUrl: "/images/certificates/certificate_IONIC.jpg",
  },
  {
    id: "network-address-basic-troubleshooting",
    title: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco Networking Academy",
    year: "2026",
    category: "Networking",
    credentialNote: "Cisco NetAcad Certificate",
    verifyUrl: "/images/certificates/Network_Addressing_and_Basic_Troubleshooting.pdf",
  },
  {
    id: "introduce-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2024",
    category: "Cybersecurity",
    credentialNote: "Cisco NetAcad Certificate",
    verifyUrl: "/images/certificates/Introduction_to_Cybersecurity.pdf",
  },
];

export const TECH_STACK: string[] = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Cisco Networking",
  "Mikrotik",
  "Routing / Switching",
  "Linux Server",
  "ESP32 / IoT",
  "PHP",
  "MySQL",
  "Supabase",
];
