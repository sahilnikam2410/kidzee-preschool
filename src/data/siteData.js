import { FaChild, FaBook, FaMusic, FaPaintBrush, FaRunning, FaGlobe, FaHeart, FaUsers, FaStar, FaShieldAlt, FaGraduationCap, FaSmile } from 'react-icons/fa';

export const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'About Us', path: '/about',
    submenu: [
      { name: 'Our Story', path: '/about' },
      { name: 'Vision & Mission', path: '/about#vision' },
      { name: 'Our Pedagogy', path: '/about#pedagogy' },
      { name: 'Leadership', path: '/about#leadership' },
    ]
  },
  {
    name: 'Programs', path: '/programs',
    submenu: [
      { name: 'Playgroup (1.5 - 2.5 yrs)', path: '/programs#playgroup' },
      { name: 'Nursery (2.5 - 3.5 yrs)', path: '/programs#nursery' },
      { name: 'Kindergarten (3.5 - 5.5 yrs)', path: '/programs#kindergarten' },
      { name: 'Daycare', path: '/programs#daycare' },
    ]
  },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Centre Locator', path: '/centres' },
  { name: 'Franchise', path: '/franchise' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export const heroSlides = [
  {
    id: 1,
    title: "Where Little Minds Bloom & Grow",
    subtitle: "India's leading preschool chain nurturing young minds with love, care, and world-class education",
    cta: "Enroll Now",
    ctaLink: "/admissions",
    bgColor: "from-orange-100 to-yellow-50",
    emoji: "🌟",
  },
  {
    id: 2,
    title: "Learning Through Play & Discovery",
    subtitle: "Our unique Pedilab methodology combines fun activities with structured learning for holistic development",
    cta: "Explore Programs",
    ctaLink: "/programs",
    bgColor: "from-purple-100 to-pink-50",
    emoji: "🎨",
  },
  {
    id: 3,
    title: "A Safe & Nurturing Environment",
    subtitle: "CCTV monitored, child-safe infrastructure with trained caregivers ensuring your child's safety",
    cta: "Find a Centre",
    ctaLink: "/centres",
    bgColor: "from-green-100 to-blue-50",
    emoji: "🏫",
  },
];

export const programs = [
  {
    id: 'playgroup',
    name: 'Playgroup',
    age: '1.5 - 2.5 Years',
    description: 'A gentle introduction to the world of learning through sensory play, music, and movement. Children explore their surroundings in a safe, stimulating environment.',
    color: 'bg-light-orange',
    borderColor: 'border-primary',
    icon: '🧸',
    features: ['Sensory exploration', 'Social interaction', 'Motor skill development', 'Language building', 'Creative play'],
  },
  {
    id: 'nursery',
    name: 'Nursery',
    age: '2.5 - 3.5 Years',
    description: 'Building foundational skills through structured activities that encourage curiosity, creativity, and communication in a fun-filled learning environment.',
    color: 'bg-light-purple',
    borderColor: 'border-secondary',
    icon: '📚',
    features: ['Pre-reading skills', 'Number concepts', 'Art & craft', 'Story telling', 'Outdoor play'],
  },
  {
    id: 'kindergarten',
    name: 'Kindergarten',
    age: '3.5 - 5.5 Years',
    description: 'Preparing children for formal schooling with a comprehensive curriculum that balances academics with creative expression and physical development.',
    color: 'bg-light-green',
    borderColor: 'border-green',
    icon: '🎓',
    features: ['Reading & writing', 'Math fundamentals', 'Science exploration', 'Computer basics', 'Public speaking'],
  },
  {
    id: 'daycare',
    name: 'Daycare',
    age: '6 months - 5 Years',
    description: 'A home-away-from-home where children receive personalized care, nutritious meals, and engaging activities throughout the day.',
    color: 'bg-light-pink',
    borderColor: 'border-pink',
    icon: '🏠',
    features: ['Flexible timings', 'Nutritious meals', 'Nap time', 'Activity-based learning', 'Individual attention'],
  },
];

export const stats = [
  { number: 1900, suffix: '+', label: 'Centres', icon: '🏫' },
  { number: 750, suffix: '+', label: 'Cities', icon: '🌆' },
  { number: 500000, suffix: '+', label: 'Students', icon: '👧' },
  { number: 30, suffix: '+', label: 'Years of Trust', icon: '⭐' },
];

export const whyChooseUs = [
  { title: 'Proven Pedagogy', description: 'Our Pedilab methodology is research-backed and designed for holistic child development.', icon: '📖', color: 'bg-light-orange' },
  { title: 'Trained Teachers', description: 'All our educators undergo rigorous training in early childhood education.', icon: '👩‍🏫', color: 'bg-light-purple' },
  { title: 'Safe Environment', description: 'CCTV surveillance, child-proof furniture, and hygienic spaces for your child.', icon: '🛡️', color: 'bg-light-green' },
  { title: 'Parent Connect', description: 'Regular updates, parent-teacher meetings, and a dedicated app to track progress.', icon: '📱', color: 'bg-light-blue' },
  { title: 'Holistic Growth', description: 'Focus on cognitive, emotional, social, and physical development of every child.', icon: '🌱', color: 'bg-light-pink' },
  { title: 'Pan India Network', description: 'With 1900+ centres, find quality preschool education near you anywhere in India.', icon: '🗺️', color: 'bg-light-orange' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Parent of Aarav, Age 4',
    text: 'Kidzee has been an incredible journey for Aarav. The teachers are so caring and the activities keep him excited about learning every single day.',
    rating: 5,
    avatar: '👩',
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    role: 'Parent of Ananya, Age 3',
    text: 'We were worried about sending our daughter to preschool, but Kidzee made the transition so smooth. She now looks forward to school every morning!',
    rating: 5,
    avatar: '👨',
  },
  {
    id: 3,
    name: 'Sneha Patel',
    role: 'Parent of Vivaan, Age 5',
    text: 'The holistic approach at Kidzee is remarkable. Vivaan has developed so much confidence, creativity, and social skills since joining.',
    rating: 5,
    avatar: '👩',
  },
  {
    id: 4,
    name: 'Amit Verma',
    role: 'Parent of Ishita, Age 2',
    text: 'The daycare facility is excellent. Clean, safe, and the staff treats every child like family. Best decision we made for Ishita.',
    rating: 5,
    avatar: '👨',
  },
];

export const blogPosts = [
  {
    id: 1,
    title: '10 Fun Activities to Boost Your Child\'s Creativity',
    excerpt: 'Discover exciting ways to nurture your little one\'s imagination and creative thinking at home.',
    category: 'Parenting Tips',
    date: 'March 15, 2026',
    image: '🎨',
    slug: 'fun-activities-boost-creativity',
  },
  {
    id: 2,
    title: 'Why Early Childhood Education Matters',
    excerpt: 'Research shows that the first 6 years are critical for brain development. Learn why preschool is essential.',
    category: 'Education',
    date: 'March 10, 2026',
    image: '📖',
    slug: 'why-early-childhood-education-matters',
  },
  {
    id: 3,
    title: 'Preparing Your Toddler for Preschool',
    excerpt: 'Simple tips and tricks to make the preschool transition smooth and exciting for your little one.',
    category: 'School Readiness',
    date: 'March 5, 2026',
    image: '🎒',
    slug: 'preparing-toddler-for-preschool',
  },
  {
    id: 4,
    title: 'The Power of Play-Based Learning',
    excerpt: 'How structured play activities contribute to cognitive, social, and emotional development in young children.',
    category: 'Learning',
    date: 'February 28, 2026',
    image: '🧩',
    slug: 'power-of-play-based-learning',
  },
  {
    id: 5,
    title: 'Nutrition Guide for Growing Kids',
    excerpt: 'Essential dietary tips to ensure your child gets the right nutrition for healthy growth and development.',
    category: 'Health',
    date: 'February 20, 2026',
    image: '🍎',
    slug: 'nutrition-guide-growing-kids',
  },
  {
    id: 6,
    title: 'Building Social Skills in Young Children',
    excerpt: 'Help your child develop empathy, sharing, and communication skills from an early age.',
    category: 'Development',
    date: 'February 15, 2026',
    image: '🤝',
    slug: 'building-social-skills-young-children',
  },
];

export const centres = [
  { id: 1, name: 'Kidzee Koramangala', city: 'Bangalore', state: 'Karnataka', address: '123 4th Block, Koramangala, Bangalore - 560034', phone: '+91 98765 43210', programs: ['Playgroup', 'Nursery', 'Kindergarten'] },
  { id: 2, name: 'Kidzee Andheri West', city: 'Mumbai', state: 'Maharashtra', address: '45 Link Road, Andheri West, Mumbai - 400053', phone: '+91 98765 43211', programs: ['Playgroup', 'Nursery', 'Kindergarten', 'Daycare'] },
  { id: 3, name: 'Kidzee Gurgaon', city: 'Gurgaon', state: 'Haryana', address: '67 Sector 56, Gurgaon - 122011', phone: '+91 98765 43212', programs: ['Playgroup', 'Nursery', 'Kindergarten'] },
  { id: 4, name: 'Kidzee Whitefield', city: 'Bangalore', state: 'Karnataka', address: '89 ITPL Road, Whitefield, Bangalore - 560066', phone: '+91 98765 43213', programs: ['Nursery', 'Kindergarten', 'Daycare'] },
  { id: 5, name: 'Kidzee Banjara Hills', city: 'Hyderabad', state: 'Telangana', address: '12 Road No. 10, Banjara Hills, Hyderabad - 500034', phone: '+91 98765 43214', programs: ['Playgroup', 'Nursery', 'Kindergarten'] },
  { id: 6, name: 'Kidzee Salt Lake', city: 'Kolkata', state: 'West Bengal', address: '34 Sector V, Salt Lake City, Kolkata - 700091', phone: '+91 98765 43215', programs: ['Playgroup', 'Nursery', 'Kindergarten', 'Daycare'] },
  { id: 7, name: 'Kidzee Anna Nagar', city: 'Chennai', state: 'Tamil Nadu', address: '56 2nd Avenue, Anna Nagar, Chennai - 600040', phone: '+91 98765 43216', programs: ['Playgroup', 'Nursery', 'Kindergarten'] },
  { id: 8, name: 'Kidzee Gomti Nagar', city: 'Lucknow', state: 'Uttar Pradesh', address: '78 Vibhuti Khand, Gomti Nagar, Lucknow - 226010', phone: '+91 98765 43217', programs: ['Nursery', 'Kindergarten'] },
  { id: 9, name: 'Kidzee Aundh', city: 'Pune', state: 'Maharashtra', address: '90 DP Road, Aundh, Pune - 411007', phone: '+91 98765 43218', programs: ['Playgroup', 'Nursery', 'Kindergarten', 'Daycare'] },
  { id: 10, name: 'Kidzee Dwarka', city: 'Delhi', state: 'Delhi', address: '23 Sector 12, Dwarka, New Delhi - 110075', phone: '+91 98765 43219', programs: ['Playgroup', 'Nursery', 'Kindergarten'] },
  { id: 11, name: 'Kidzee Vaishali Nagar', city: 'Jaipur', state: 'Rajasthan', address: '45 Vaishali Nagar, Jaipur - 302021', phone: '+91 98765 43220', programs: ['Playgroup', 'Nursery', 'Kindergarten'] },
  { id: 12, name: 'Kidzee Navrangpura', city: 'Ahmedabad', state: 'Gujarat', address: '67 CG Road, Navrangpura, Ahmedabad - 380009', phone: '+91 98765 43221', programs: ['Nursery', 'Kindergarten', 'Daycare'] },
];

export const franchiseFeatures = [
  { title: 'Low Investment', description: 'Start with minimal investment and get maximum returns with our proven business model.', icon: '💰' },
  { title: 'Brand Recognition', description: 'Leverage the power of India\'s most trusted preschool brand with 30+ years of legacy.', icon: '🏆' },
  { title: 'Complete Support', description: 'From setup to operations, our team provides end-to-end support at every step.', icon: '🤝' },
  { title: 'Training Program', description: 'Comprehensive training for you and your staff on our curriculum and operations.', icon: '📋' },
  { title: 'Marketing Support', description: 'National and local marketing campaigns to drive admissions to your centre.', icon: '📣' },
  { title: 'Technology Platform', description: 'State-of-the-art ERP and parent app to manage your centre efficiently.', icon: '💻' },
];

export const leadershipTeam = [
  { name: 'Dr. Amrita Vohra', role: 'Founder & Chairperson', bio: 'With over 35 years in early childhood education, Dr. Vohra founded Kidzee with a vision to transform preschool education in India.', avatar: '👩‍💼' },
  { name: 'Rajiv Menon', role: 'CEO', bio: 'A seasoned business leader with 20+ years of experience in education sector, driving Kidzee\'s expansion across India.', avatar: '👨‍💼' },
  { name: 'Dr. Sunita Rao', role: 'Head of Curriculum', bio: 'An expert in child psychology and pedagogy, Dr. Rao designs our innovative Pedilab curriculum methodology.', avatar: '👩‍🔬' },
  { name: 'Vikram Singh', role: 'COO', bio: 'Overseeing operations of 1900+ centres, ensuring consistent quality and excellence across the network.', avatar: '👨‍💼' },
];
