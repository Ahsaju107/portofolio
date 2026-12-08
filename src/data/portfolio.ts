export type ProjectFilterCategory = "IoT" | "Networking" | "Web Dev";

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

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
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
      "Designed and built an automated smart waste bin capable of classifying metallic and non-metallic waste using embedded sensors and servo actuation. Telemetry data including bin capacity and sorting counts are streamed in real time to a web monitoring dashboard.",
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
    id: "website-eskul-iot",
    slug: "website-eskul-iot",
    title: "Website Eskul IoT Sekolah",
    category: "Frontend & Web Development",
    filterCategory: "Web Dev",
    year: "2025",
    role: "Lead Frontend Developer",
    summary:
      "Dedicated multi-page web platform for SMKN 1 Palasah's IoT extracurricular club featuring member showcase, projects, and activity logs.",
    description:
      "Built a clean, fast web portal for SMKN 1 Palasah's IoT extracurricular organization to document hardware prototypes, publish learning modules, and streamline student onboarding.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
    // Replace with "/images/projects/eskul-iot.jpg" once available
    image: null,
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
    id: "ctf-educational-platform",
    slug: "ctf-educational-platform",
    title: "CTF Educational Platform",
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
    period: "2023 – 2025",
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
    degree: "Internet Engineering Technology (IET)",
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
    period: "2024",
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
    period: "2024 – 2025",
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
    credentialNote: "Verified Course Certificate (PDF)",
    verifyUrl: "/images/certificates/sertifikat_course_specDriven_dicoding.pdf",
    isPdf: true,
  },
  {
    id: "cert-lks-itnsa",
    title: "LKS ITNSA — IT Network Systems Administration (1st Place)",
    issuer: "Dinas Pendidikan Kab. Majalengka",
    year: "2025",
    credentialNote: "Official Competition Certificate",
    verifyUrl: "/images/certificates/sertifikat_ITNSA.jpg",
  },
  {
    id: "cert-ionic-pens",
    title: "IONIC National IoT Innovation Competition (3rd Place)",
    issuer: "Politeknik Elektronika Negeri Surabaya",
    year: "2025",
    credentialNote: "National Award Certificate",
    verifyUrl: "/images/certificates/certificate_IONIC.jpg",
  },
  {
    id: "cert-networking-placeholder",
    title: "Networking & Linux Server Administration",
    issuer: "Cisco Networking Academy / Lab (Placeholder)",
    year: "2025",
    credentialNote: "Replace with credential URL when ready",
    verifyUrl: "#",
  },
];

export const TECH_STACK: string[] = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Cisco Networking",
  "Linux Server",
  "ESP32 / IoT",
  "PHP",
  "MySQL",
];
