import { TeamMember, Project, FutureProject, Event, MentorProfile } from '@/types'

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Fayick Suleiman",
    position: "Founder",
    image: "/mrFayick2.jpg",
    socialLinks: {
      instagram: "https://www.instagram.com/virulent1?igsh=ajV6cDMyNWFuOHVx&utm_source=qr",
      twitter: "https://x.com/virulent1?s=21&t=0UUhoMbTebN88YO0KsTLUg",
      linkedin: "https://linkedin.com/in/fayick-suleman-554571221",
    },
    bio: "Visionary founder passionate about connecting African talent globally and fostering collaborative growth through technology and innovation."
  },
  {
    id: 2,
    name: "Dr. Emmanuel Ahene",
    position: "Adviser",
    image: "/Dr. Ahene.jpg",
    socialLinks: {
      twitter: "#",
      linkedin: "https://linkedin.com/in/eahenecybersecurity",
    },
    bio: "Cybersecurity expert and academic advisor bringing years of experience in digital security and technology policy."
  },
  {
    id: 3,
    name: "Dr Mikidad Mohammed",
    position: "Adviser",
    image: "/Mikidadu.jpeg",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/mikidadu-mohammed-3458201ba",
    },
    bio: "Research-focused advisor with expertise in technology innovation and academic collaboration across African institutions."
  },
  {
    id: 4,
    name: "Rahima Sumani",
    position: "Platform Coordinator",
    image: "/Rahima.jpg",
    socialLinks: {
      instagram: "https://www.instagram.com/rahimasumani?igsh=MWRzdmFnejN5Z25pbA%3D%3D&utm_source=qr",
      linkedin: "https://linkedin.com/in/rahimasumani",
    },
    bio: "Platform coordinator ensuring seamless community engagement and coordinating global outreach initiatives."
  },
  {
    id: 5,
    name: "Kingsford Obeng",
    position: "Content Creator",
    image: "/kingsford3.jpg",
    socialLinks: {
      instagram: "https://www.instagram.com/nanaboadzi",
      twitter: "https://x.com/nanaboadzi",
      linkedin: "https://linkedin.com/in/kingsfordobeng",
    },
    bio: "Creative content strategist developing engaging multimedia content to showcase our community's impact and initiatives."
  },
  {
    id: 6,
    name: "Richmond Owusu Agyei",
    position: "Project Coordinator",
    image: "/Richmond.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/richmond-owusu-agyei-798819213",
    },
    bio: "Project management specialist coordinating technical initiatives and ensuring successful project delivery."
  },
  {
    id: 7,
    name: "Peter Jeffrey",
    position: "Global Outreach",
    image: "/peter.jpg",
    socialLinks: {
      twitter: "https://x.com/bernasko_peter?s=21",
      linkedin: "linkedin.com/in/peter-jeffery-bernasko-a617b6197",
    },
    bio: "Global outreach coordinator building international partnerships and expanding our community reach worldwide."
  },
  {
    id: 8,
    name: "Prince Acheampong",
    position: "Project Coordinator",
    image: "/prince2.jpg",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/prince-archie/",
    },
    bio: "Technical project coordinator with focus on software development initiatives and community-driven solutions."
  },
  {
    id: 9,
    name: "Alecia Thompson",
    position: "Operations & Communication",
    image: "/alecia7.jpg",
    socialLinks: {
      instagram: "https://www.instagram.com/alee__411?igsh=dXBqdjJhdDRybjc=",
      twitter: "linkedin.com/in/alecia-thompson-86501368",
      linkedin: "https://linkedin.com/in/alecia-thompson-86501368",
    },
    bio: "Operations specialist managing community communications and ensuring effective organizational workflows."
  },
  {
    id: 11,
    name: "Donkor Sam Joel",
    position: "Platform Coordinator",
    image: "/Joel.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/joelsamdonkor",
    },
    bio: "Platform technology coordinator developing and maintaining our digital infrastructure and community tools."
  },
  {
    id: 12,
    name: "Wuni Abdulai",
    position: "Mentorship Coordinator",
    image: "/wuni2.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/wuni-abdulai-2524052a7",
    },
    bio: "Mentorship program coordinator connecting mentors and mentees to foster professional and academic growth."
  },
  {
    id: 13,
    name: "Yaw Sampene Buadu",
    position: "Global Outreach-UK",
    image: "/sampene.jpeg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/yawsampenebuadu",
    },
    bio: "UK-based global outreach coordinator establishing partnerships and community presence in European markets."
  },
  {
    id: 14,
    name: "Mohammed Dayaen Abdul Wahab",
    position: "Platform Technology",
    image: "/mohammed.jpeg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/mohammeddayan29",
    },
    bio: "Technology specialist focusing on platform development and innovative technical solutions for community needs."
  },
  {
    id: 15,
    name: "Emmanuella Kwado",
    position: "Student Liaison",
    image: "/emmanuella.jpeg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/emmanuella-kwado-40b591161",
    },
    bio: "Student liaison coordinator facilitating communication between student communities and organizational initiatives."
  },
]

export const futureProjects: FutureProject[] = [
  {
    id: 1,
    title: "Mansa AI Research Initiative",
    description: "Research program developing AI solutions for African-specific challenges in agriculture, healthcare, and education.",
    status: "Concept",
    participants: "TBD",
    location: "Multi-country",
    launchDate: "Q3 2025",
    imageUrl: "/ai.jpeg",
    tags: ["AI", "Research", "Innovation"]
  },
  {
    id: 2,
    title: "Digital Library Network",
    description: "Creating accessible digital libraries with African literature, research, and educational resources.",
    status: "Concept",
    participants: "Universities & Libraries",
    location: "Continental",
    launchDate: "Q2 2026",
    imageUrl: "/library2.jpeg",
    tags: ["Education", "Digital", "Literature"]
  },
  {
    id: 3,
    title: "Ghana Census Dashboard",
    description: "Interactive data visualization platform for Ghana's demographic and economic data, similar to DataUSA format.",
    status: "Planning",
    participants: "Data Scientists & Developers",
    location: "Ghana",
    launchDate: "Q3 2025",
    imageUrl: "/census3.jpeg",
    tags: ["Data Visualization", "Census", "Analytics"]
  },
  {
    id: 4,
    title: "Election & Voter Registration Dashboard",
    description: "Comprehensive dashboard for tracking elections, voter registration, and democratic participation across Africa.",
    status: "Concept",
    participants: "Civic Tech Team",
    location: "Pan-African",
    launchDate: "Q4 2025",
    imageUrl: "/election2.jpeg",
    tags: ["Democracy", "Elections", "Civic Tech"]
  },
  {
    id: 5,
    title: "Ghana Job Search Platform",
    description: "Database-driven job search platform specifically designed for students and young professionals in Ghana.",
    status: "Planning",
    participants: "Students & Employers",
    location: "Ghana",
    launchDate: "Q2 2025",
    imageUrl: "/job2.jpeg",
    tags: ["Employment", "Students", "Career"]
  },
  {
    id: 6,
    title: "Groundwater Resources Mapping",
    description: "GIS-based platform mapping groundwater sources and water resources across Ghana for sustainable management.",
    status: "Planning",
    participants: "Hydrologists & GIS Experts",
    location: "Ghana",
    launchDate: "Q3 2025",
    imageUrl: "/mapping.jpeg",
    tags: ["Water Resources", "GIS", "Environment"]
  },
  {
    id: 7,
    title: "GPS Digital Home Address System",
    description: "GPS-enabled digital addressing system providing precise location mapping for homes and businesses.",
    status: "Concept",
    participants: "Urban Planners",
    location: "Ghana",
    launchDate: "Q4 2025",
    imageUrl: "/map.jpeg",
    tags: ["GPS", "Addressing", "Urban Planning"]
  },
  {
    id: 8,
    title: "Mobility Trends Analytics",
    description: "Platform analyzing transportation and mobility patterns to improve urban planning and traffic management.",
    status: "Planning",
    participants: "Transport Analysts",
    location: "Major African Cities",
    launchDate: "Q2 2026",
    imageUrl: "/mobility.jpg",
    tags: ["Mobility", "Analytics", "Urban Planning"]
  },
  {
    id: 9,
    title: "Local Vendor & Artisan Directory",
    description: "Comprehensive digital directory connecting local vendors, artisans, and small businesses with customers.",
    status: "Concept",
    participants: "Local Businesses",
    location: "Ghana",
    launchDate: "Q1 2025",
    imageUrl: "/vendors.jpg",
    tags: ["Local Business", "Directory", "Commerce"]
  },
  {
    id: 10,
    title: "Disease Trends Monitoring System",
    description: "Public health platform tracking and analyzing disease patterns and health trends across communities.",
    status: "Planning",
    participants: "Health Organizations",
    location: "Ghana",
    launchDate: "Q3 2025",
    imageUrl: "/disease.jpeg",
    tags: ["Health", "Disease Monitoring", "Public Health"]
  },
  {
    id: 11,
    title: "Drug Authentication & Safety App",
    description: "QR code and image recognition app for verifying drug authenticity and providing medication information to combat fake drugs.",
    status: "Concept",
    participants: "Healthcare & Tech Teams",
    location: "Ghana",
    launchDate: "Q4 2025",
    imageUrl: "/drugs.jpg",
    tags: ["Healthcare", "Drug Safety", "QR Scanner"]
  },
  {
    id: 12,
    title: "Digital History Map of Africa",
    description: "Timeline-based interactive map showcasing African kingdoms, migrations, colonialism, and independence movements.",
    status: "Planning",
    participants: "Historians & Developers",
    location: "Continental",
    launchDate: "Q2 2026",
    imageUrl: "/africa.jpeg",
    tags: ["History", "Education", "Cultural Heritage"]
  },
  {
    id: 13,
    title: "The Mansa Archives",
    description: "Community-driven digital knowledge repository for academic resources, research papers, and professional materials.",
    status: "Concept",
    participants: "Academic Community",
    location: "Global",
    launchDate: "Q1 2026",
    imageUrl: "/archive.jpeg",
    tags: ["Knowledge Sharing", "Academic", "Community"]
  },
  {
    id: 14,
    title: "Smart Security & Access Control System",
    description: "IoT and computer vision-powered security system for enhanced monitoring and access control in organizations.",
    status: "Planning",
    participants: "Security & IoT Teams",
    location: "Ghana",
    launchDate: "Q3 2025",
    imageUrl: "/SECURITY.jpeg",
    tags: ["IoT", "Computer Vision", "Security"]
  }
]

export const mentors: MentorProfile[] = [
  {
    id: "1",
    name: "Dr. Emmanuel Ahene",
    expertise: ["Cybersecurity", "Academic Research", "Technology Policy"],
    bio: "Cybersecurity expert with over 10 years of experience in digital security and academic leadership.",
    experience: "10+ years",
    imageUrl: "/Dr. Ahene.jpg",
    linkedinUrl: "https://linkedin.com/in/eahenecybersecurity",
    availability: true
  },
  {
    id: "2",
    name: "Fayick Suleiman",
    expertise: ["Entrepreneurship", "Community Building", "Technology Innovation"],
    bio: "Founder and entrepreneur passionate about connecting African talent and fostering global collaboration.",
    experience: "8+ years",
    imageUrl: "/mrFayick2.jpg",
    linkedinUrl: "https://linkedin.com/in/fayick-suleman-554571221",
    availability: true
  },
]

export const navigationItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  {
    name: 'Programs',
    href: '/programs',
    children: [
      { name: 'Mentorship Hub', href: '/mentorship' },
      { name: 'Projects', href: '/programs' },
      { name: 'Events', href: '/events' },
      { name: 'Platform & Resources', href: '/resources' },
    ]
  },
  { name: 'Community', href: '/community' },
  { name: 'News & Stories', href: '/news' },
  { name: 'Contact', href: '/contact' },
]

export const socialLinks = {
  twitter: 'https://twitter.com/mansatomansa',
  linkedin: 'https://linkedin.com/company/mansa-to-mansa',
  instagram: 'https://instagram.com/mansatomansa',
  github: 'https://github.com/mansa-to-mansa',
  email: 'info@mansatomansa.org'
}