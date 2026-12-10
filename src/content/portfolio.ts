export const profile = {
  name: "Dr. Jobi Babu",
  role: "Assistant Professor of Social Work",
  institution: "Marian College Kuttikkanam",
  focus: "Teaching, student fieldwork, and community health research.",
  email: null as string | null,
};

export const navigation = [
  { label: "Research", href: "#research" },
  { label: "Teaching", href: "#teaching" },
  { label: "Community work", href: "#community" },
  { label: "Background", href: "#background" },
];

export const portfolioAreas = [
  {
    title: "Research and publications",
    href: "#research",
    image: "/assets/research-illustration.webp",
  },
  {
    title: "Teaching and supervision",
    href: "#teaching",
    image: "/assets/teaching-illustration.webp",
  },
  {
    title: "Community work",
    href: "#community",
    image: "/assets/community-illustration.webp",
  },
];

type Publication = {
  year: number;
  title: string;
  venue: string;
  href?: string;
};

export const featuredBook = {
  year: 2018,
  title: "Reproductive Health of Tribal Women",
  subtitle: "Social Determinants and Interventions",
  venue: "Authors Press",
  description: "His doctoral research examined the social determinants of reproductive health among tribal women in Wayanad, Kerala.",
};

export const publications: Publication[] = [
  {
    year: 2025,
    title: "Impact of RISE Model on Scholastic and Holistic Development of Undergraduate Social Work Students: A SoTL Study",
    venue: "Journal of Teaching in Social Work",
  },
  {
    year: 2025,
    title: "Menstrual Health Awareness and Practices of Women: A Comparative & Intervention Study",
    venue: "Istanbul Gelisim University Press · with Ashifa K M",
  },
  {
    year: 2021,
    title: "Reflections on Professional Social Work Practice: An Indian Perspective",
    venue: "Authors Press · with Ipe Varughese and Anish K R",
  },
];

export const researchProjects = [
  "a study of menstrual health practices in southern Tamil Nadu",
  "a study of financial stability and reproductive health among women from particularly vulnerable tribal groups in Kerala",
];

export const teaching = [
  {
    title: "Social work education",
    description: "He teaches social work at Marian College Kuttikkanam and previously taught undergraduate and postgraduate students at the Madurai Institute of Social Sciences.",
  },
  {
    title: "Fieldwork and dissertations",
    description: "He supervises fieldwork, guides dissertations, and mentors students. He is an approved doctoral research guide at the Social Work Research Centre affiliated with Mahatma Gandhi University.",
  },
  {
    title: "Research workshops",
    description: "He has led sessions on research methods, SPSS, and academic writing for students and faculty.",
  },
];

export const communityWork = [
  {
    place: "Wayanad",
    description: "His doctoral work examined the social conditions that shape reproductive health for tribal women in the district.",
  },
  {
    place: "Idukki",
    description: "He contributed to a study of families affected by flooding in Vandiperiyar and served as a resource person for Kudumbashree’s Snehitha training in Idukki in 2025.",
  },
  {
    place: "Kerala",
    description: "He served as a National Service Scheme programme officer at Marian College and received the Kerala State Best NSS Programme Officer award in 2016.",
  },
];

export const appointments = [
  { title: "Assistant Professor", institution: "Marian College Kuttikkanam", period: "From 2021" },
  { title: "Assistant Professor", institution: "Madurai Institute of Social Sciences", period: "2018–2021" },
  { title: "Assistant Professor", institution: "Marian College Kuttikkanam", period: "2013–2018" },
  { title: "Lecturer", institution: "St. Joseph’s College, Devagiri", period: "2010–2011" },
];

export const education = [
  { title: "PhD in Social Work", institution: "Gandhigram Rural Institute", period: "2016" },
  { title: "MA in Sociology", institution: "Indira Gandhi National Open University", period: "2013" },
  { title: "MA in Public Administration", institution: "Indira Gandhi National Open University", period: "2011" },
  { title: "Master of Social Work", institution: "Rajagiri College of Social Sciences, affiliated with Mahatma Gandhi University", period: "2010" },
];
