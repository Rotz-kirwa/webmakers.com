export type TestimonialIndustry =
  | "Education & E-Learning"
  | "Legal Services"
  | "Healthcare & Medical Services"
  | "E-Commerce & Entrepreneurship"
  | "Fitness & Wellness"
  | "Education"
  | "Automotive & Mechanical Services";

export interface ClientTestimonial {
  id: string;
  name: string;
  roleOrTitle: string;
  image: string | null;
  imageAlt: string;
  imageOrientation?: "landscape" | "portrait";
  initials: string;
  project: string;
  industry: TestimonialIndustry;
  storyLabel: "Website Project" | "Client Story";
  projectDescription: string;
  quote: string;
  verificationLabel: string;
  ratingLabel: string;
  highlights: readonly string[];
}

export const clientTestimonials: readonly ClientTestimonial[] = [
  {
    id: "education-online-group",
    name: "Education Online Group",
    roleOrTitle: "Business Partners & Co-Founders",
    image: "https://i.pinimg.com/736x/61/f2/62/61f2628caf1f12500fbfcfe5bc015cce.jpg",
    imageAlt:
      "Education Online Group business partners collaborating on an enterprise e-learning platform",
    imageOrientation: "landscape",
    initials: "EO",
    project: "Enterprise Education Website",
    industry: "Education & E-Learning",
    storyLabel: "Client Story",
    projectDescription:
      "WebMakers developed an enterprise education website for Education Online Group that allows students to access online learning materials and educational resources.",
    quote:
      "WebMakers delivered an enterprise learning platform that presents Education Online Group professionally while making online study materials effortless for students to navigate and access across devices.",
    verificationLabel: "Confirmed Client Review",
    ratingLabel: "5.0 Client Rating",
    highlights: [
      "Structured learning resource access",
      "Intuitive student navigation",
      "Enterprise-grade visual credibility",
    ],
  },
  {
    id: "faith-momanyi-legal",
    name: "Faith Momanyi",
    roleOrTitle: "Principal Advocate",
    image: "https://i.pinimg.com/1200x/39/82/25/398225a88d6d67087749afbdbf7c32a7.jpg",
    imageAlt: "Faith Momanyi, Principal Advocate for legal services website",
    initials: "FM",
    project: "Professional Advocate Website",
    industry: "Legal Services",
    storyLabel: "Website Project",
    projectDescription:
      "WebMakers created a professional website for her legal practice, establishing a credible online presence and making it easier for potential clients to discover her services.",
    quote:
      "The refined design and clear structure elevated our legal practice online, making our practice areas immediately clear and giving prospective clients confidence before their first consultation.",
    verificationLabel: "Confirmed Client Review",
    ratingLabel: "5.0 Client Rating",
    highlights: [
      "Authoritative legal presentation",
      "Clear practice-area visibility",
      "Polished execution & delivery",
    ],
  },
  {
    id: "dr-ben-zion-hospital",
    name: "Dr. Ben",
    roleOrTitle: "Medical Director, Zion Hospital",
    image: "https://i.pinimg.com/736x/ab/a9/00/aba900e82856fe2f8f16e96b5920b1a6.jpg",
    imageAlt: "Dr. Ben, Medical Director at Zion Hospital",
    initials: "DB",
    project: "Zion Hospital Website",
    industry: "Healthcare & Medical Services",
    storyLabel: "Client Story",
    projectDescription:
      "WebMakers developed a professional hospital website for Zion Hospital, providing an online platform for presenting healthcare services, medical information, and hospital details.",
    quote:
      "WebMakers gave Zion Hospital a modern, trustworthy digital home where patients can easily review our clinical services, medical guidance, and hospital information with clarity.",
    verificationLabel: "Confirmed Client Review",
    ratingLabel: "5.0 Client Rating",
    highlights: [
      "Accessible healthcare service directory",
      "Patient-first information architecture",
      "Clean, reliable medical design",
    ],
  },
  {
    id: "lemuel-ecommerce",
    name: "Lemuel",
    roleOrTitle: "E-Commerce Entrepreneur",
    image: "https://i.pinimg.com/736x/0d/81/29/0d8129117fc06f0c440d64758b7d7655.jpg",
    imageAlt: "Lemuel, e-commerce founder and entrepreneur",
    initials: "LM",
    project: "Enterprise E-Commerce Website",
    industry: "E-Commerce & Entrepreneurship",
    storyLabel: "Website Project",
    projectDescription:
      "WebMakers built an enterprise-grade e-commerce website designed to support online product discovery, shopping experiences, and business growth.",
    quote:
      "From smooth product discovery to a storefront engineered for scale, WebMakers built digital infrastructure that presents our brand seriously and supports continuous business growth.",
    verificationLabel: "Confirmed Client Review",
    ratingLabel: "5.0 Client Rating",
    highlights: [
      "Streamlined product discovery",
      "Conversion-focused storefront UX",
      "Scalable commerce foundation",
    ],
  },
  {
    id: "raphael-gym",
    name: "Raphael",
    roleOrTitle: "Gym Founder & Head Coach",
    image: "https://i.pinimg.com/736x/39/7f/a1/397fa1d4ddb0e4d95530f1aea702f64e.jpg",
    imageAlt: "Raphael, fitness studio and gym founder",
    initials: "RP",
    project: "Gym Website",
    industry: "Fitness & Wellness",
    storyLabel: "Website Project",
    projectDescription:
      "WebMakers created a professional website for his gym, giving the business a stronger online presence and a platform to showcase its fitness services.",
    quote:
      "The modern layout and focused presentation of our training programs gave the gym an immediate boost in professionalism and how prospective members discover our services online.",
    verificationLabel: "Confirmed Client Review",
    ratingLabel: "5.0 Client Rating",
    highlights: [
      "Energetic modern fitness branding",
      "Clear training program showcase",
      "Stronger local digital visibility",
    ],
  },
  {
    id: "madam-grace-school",
    name: "Madam Grace",
    roleOrTitle: "School Director",
    image: "https://i.pinimg.com/1200x/f4/25/64/f425649ce8c9cfac2aa6b3f4eca44632.jpg",
    imageAlt: "Madam Grace, School Director",
    initials: "MG",
    project: "School Website",
    industry: "Education",
    storyLabel: "Client Story",
    projectDescription:
      "WebMakers developed a professional school website for the institution where she serves as director, helping present the school's identity, educational offerings, and information to parents and prospective students.",
    quote:
      "Our school website reflects our institution's identity with warmth and clarity, making it simple for parents and prospective students to explore our programs and key school updates.",
    verificationLabel: "Confirmed Client Review",
    ratingLabel: "5.0 Client Rating",
    highlights: [
      "Cohesive institutional branding",
      "Parent & admissions clarity",
      "Accessible academic information",
    ],
  },
  {
    id: "elvis-automotive",
    name: "Elvis",
    roleOrTitle: "Auto Mechanic & Workshop Owner",
    image: "https://i.pinimg.com/736x/eb/0d/b4/eb0db49c712dd569012b09817e82965c.jpg",
    imageAlt: "Elvis, automotive mechanic and workshop owner",
    initials: "EL",
    project: "Auto Service & Booking Website",
    industry: "Automotive & Mechanical Services",
    storyLabel: "Website Project",
    projectDescription:
      "WebMakers built a dedicated mechanic and auto-service website for Elvis to help him manage service bookings, digital marketing, and customer interactions as his business grows.",
    quote:
      "Having a dedicated website transformed how motorists book servicing and contact our workshop—managing appointments, marketing our mechanical services, and handling customer inquiries in one place has helped the business grow.",
    verificationLabel: "Confirmed Client Review",
    ratingLabel: "5.0 Client Rating",
    highlights: [
      "Streamlined online service bookings",
      "Stronger local marketing presence",
      "Organized customer interactions",
    ],
  },
];

export const trustIndustries = [
  {
    name: "Education & E-Learning",
    summary: "Institutional portals, admissions hubs, and structured online learning platforms.",
  },
  {
    name: "Healthcare & Hospitals",
    summary:
      "Patient-centered hospital websites, clinical directories, and trustworthy care portals.",
  },
  {
    name: "Legal Services",
    summary:
      "Authoritative digital presences built for advocates, chambers, and advisory practices.",
  },
  {
    name: "E-Commerce",
    summary: "High-converting digital storefronts engineered for product discovery and scale.",
  },
  {
    name: "Fitness & Wellness",
    summary: "Modern gym and training platforms built to turn visitors into committed members.",
  },
  {
    name: "Entrepreneurship",
    summary: "Custom digital foundations empowering ambitious founders to compete and grow.",
  },
] as const;
