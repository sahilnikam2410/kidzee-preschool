// Mock users for authentication
export const mockUsers = [
  { id: 1, email: 'admin@kidzee.com', password: 'admin123', name: 'Admin User', role: 'admin', avatar: '👨‍💼' },
  { id: 2, email: 'teacher@kidzee.com', password: 'teacher123', name: 'Priya Sharma', role: 'teacher', avatar: '👩‍🏫' },
  { id: 3, email: 'parent@kidzee.com', password: 'parent123', name: 'Rajesh Kumar', role: 'parent', avatar: '👨‍👧' },
];

// Students data
export const studentsData = [
  { id: 1, name: 'Aarav Sharma', age: 4, program: 'Kindergarten', class: 'KG-A', parentName: 'Rajesh Kumar', parentEmail: 'parent@kidzee.com', parentPhone: '+91 98765 43210', centre: 'Kidzee Koramangala', status: 'active', joinDate: '2025-06-15', avatar: '👦' },
  { id: 2, name: 'Ananya Patel', age: 3, program: 'Nursery', class: 'NUR-A', parentName: 'Sneha Patel', parentEmail: 'sneha@email.com', parentPhone: '+91 98765 43211', centre: 'Kidzee Koramangala', status: 'active', joinDate: '2025-07-01', avatar: '👧' },
  { id: 3, name: 'Vivaan Singh', age: 5, program: 'Kindergarten', class: 'KG-A', parentName: 'Amit Singh', parentEmail: 'amit@email.com', parentPhone: '+91 98765 43212', centre: 'Kidzee Andheri', status: 'active', joinDate: '2025-04-10', avatar: '👦' },
  { id: 4, name: 'Ishita Verma', age: 2, program: 'Playgroup', class: 'PG-A', parentName: 'Neha Verma', parentEmail: 'neha@email.com', parentPhone: '+91 98765 43213', centre: 'Kidzee Koramangala', status: 'active', joinDate: '2025-08-20', avatar: '👧' },
  { id: 5, name: 'Arjun Reddy', age: 3, program: 'Nursery', class: 'NUR-B', parentName: 'Suresh Reddy', parentEmail: 'suresh@email.com', parentPhone: '+91 98765 43214', centre: 'Kidzee Banjara Hills', status: 'active', joinDate: '2025-05-05', avatar: '👦' },
  { id: 6, name: 'Diya Nair', age: 4, program: 'Kindergarten', class: 'KG-B', parentName: 'Lakshmi Nair', parentEmail: 'lakshmi@email.com', parentPhone: '+91 98765 43215', centre: 'Kidzee Anna Nagar', status: 'inactive', joinDate: '2025-03-12', avatar: '👧' },
  { id: 7, name: 'Kabir Joshi', age: 2, program: 'Playgroup', class: 'PG-A', parentName: 'Rahul Joshi', parentEmail: 'rahul@email.com', parentPhone: '+91 98765 43216', centre: 'Kidzee Koramangala', status: 'active', joinDate: '2025-09-01', avatar: '👦' },
  { id: 8, name: 'Myra Gupta', age: 3, program: 'Nursery', class: 'NUR-A', parentName: 'Pooja Gupta', parentEmail: 'pooja@email.com', parentPhone: '+91 98765 43217', centre: 'Kidzee Gurgaon', status: 'active', joinDate: '2025-06-25', avatar: '👧' },
];

// Teachers data
export const teachersData = [
  { id: 1, name: 'Priya Sharma', email: 'teacher@kidzee.com', phone: '+91 98765 11111', qualification: 'B.Ed, M.A. Child Psychology', experience: '8 years', centre: 'Kidzee Koramangala', classes: ['KG-A', 'KG-B'], specialization: 'Kindergarten', status: 'active', joinDate: '2020-04-01', avatar: '👩‍🏫' },
  { id: 2, name: 'Meena Iyer', email: 'meena@kidzee.com', phone: '+91 98765 22222', qualification: 'B.Ed, Montessori Certified', experience: '5 years', centre: 'Kidzee Koramangala', classes: ['NUR-A'], specialization: 'Nursery', status: 'active', joinDate: '2021-06-15', avatar: '👩‍🏫' },
  { id: 3, name: 'Sunita Devi', email: 'sunita@kidzee.com', phone: '+91 98765 33333', qualification: 'M.Ed, Early Childhood', experience: '12 years', centre: 'Kidzee Andheri', classes: ['KG-A', 'NUR-A'], specialization: 'All Programs', status: 'active', joinDate: '2018-01-10', avatar: '👩‍🏫' },
  { id: 4, name: 'Rekha Menon', email: 'rekha@kidzee.com', phone: '+91 98765 44444', qualification: 'B.Ed, Play Therapy', experience: '3 years', centre: 'Kidzee Koramangala', classes: ['PG-A'], specialization: 'Playgroup', status: 'active', joinDate: '2023-03-20', avatar: '👩‍🏫' },
  { id: 5, name: 'Anjali Das', email: 'anjali@kidzee.com', phone: '+91 98765 55555', qualification: 'B.Ed, Special Education', experience: '6 years', centre: 'Kidzee Banjara Hills', classes: ['NUR-B', 'KG-A'], specialization: 'Nursery & KG', status: 'active', joinDate: '2022-07-01', avatar: '👩‍🏫' },
];

// Attendance data (for current month)
export const attendanceData = [
  { studentId: 1, date: '2026-03-18', status: 'present' },
  { studentId: 1, date: '2026-03-17', status: 'present' },
  { studentId: 1, date: '2026-03-14', status: 'absent' },
  { studentId: 1, date: '2026-03-13', status: 'present' },
  { studentId: 1, date: '2026-03-12', status: 'present' },
  { studentId: 1, date: '2026-03-11', status: 'late' },
  { studentId: 1, date: '2026-03-10', status: 'present' },
  { studentId: 2, date: '2026-03-18', status: 'present' },
  { studentId: 2, date: '2026-03-17', status: 'absent' },
  { studentId: 2, date: '2026-03-14', status: 'present' },
  { studentId: 3, date: '2026-03-18', status: 'present' },
  { studentId: 3, date: '2026-03-17', status: 'present' },
  { studentId: 4, date: '2026-03-18', status: 'absent' },
];

// Enquiries
export const enquiriesData = [
  { id: 1, parentName: 'Vikram Mehta', email: 'vikram@email.com', phone: '+91 99887 76655', childName: 'Arya', childAge: '2.5 years', program: 'Nursery', city: 'Bangalore', message: 'Looking for admission in April', status: 'new', date: '2026-03-19' },
  { id: 2, parentName: 'Kavita Roy', email: 'kavita@email.com', phone: '+91 99887 76656', childName: 'Rohan', childAge: '4 years', program: 'Kindergarten', city: 'Mumbai', message: 'Want to visit the centre', status: 'contacted', date: '2026-03-18' },
  { id: 3, parentName: 'Deepak Jain', email: 'deepak@email.com', phone: '+91 99887 76657', childName: 'Siya', childAge: '1.5 years', program: 'Playgroup', city: 'Delhi', message: 'What are the fees?', status: 'new', date: '2026-03-17' },
  { id: 4, parentName: 'Anita Sinha', email: 'anita@email.com', phone: '+91 99887 76658', childName: 'Kian', childAge: '3 years', program: 'Nursery', city: 'Pune', message: 'Transfer from another city', status: 'converted', date: '2026-03-15' },
  { id: 5, parentName: 'Manoj Pillai', email: 'manoj@email.com', phone: '+91 99887 76659', childName: 'Aisha', childAge: '5 years', program: 'Kindergarten', city: 'Chennai', message: 'Need daycare facility too', status: 'contacted', date: '2026-03-14' },
];

// Fees data
export const feesData = [
  { id: 1, studentId: 1, type: 'Tuition Fee', amount: 8500, dueDate: '2026-04-05', status: 'pending', month: 'April 2026' },
  { id: 2, studentId: 1, type: 'Tuition Fee', amount: 8500, dueDate: '2026-03-05', status: 'paid', month: 'March 2026', paidDate: '2026-03-03' },
  { id: 3, studentId: 1, type: 'Tuition Fee', amount: 8500, dueDate: '2026-02-05', status: 'paid', month: 'February 2026', paidDate: '2026-02-04' },
  { id: 4, studentId: 1, type: 'Annual Fee', amount: 15000, dueDate: '2025-06-15', status: 'paid', month: 'Annual 2025-26', paidDate: '2025-06-15' },
  { id: 5, studentId: 1, type: 'Activity Fee', amount: 3000, dueDate: '2026-01-10', status: 'paid', month: 'Q4 2025-26', paidDate: '2026-01-08' },
];

// Progress reports
export const progressData = [
  { studentId: 1, term: 'Term 1 (Jul-Sep 2025)', subjects: [
    { name: 'Language & Literacy', grade: 'A', remarks: 'Excellent reading and vocabulary skills' },
    { name: 'Numeracy', grade: 'A', remarks: 'Strong number sense, can count to 100' },
    { name: 'Science & EVS', grade: 'B+', remarks: 'Curious and observant, good participation' },
    { name: 'Art & Craft', grade: 'A+', remarks: 'Very creative, loves painting' },
    { name: 'Physical Development', grade: 'A', remarks: 'Good motor skills and coordination' },
    { name: 'Social Skills', grade: 'A', remarks: 'Friendly, shares well with peers' },
  ]},
  { studentId: 1, term: 'Term 2 (Oct-Dec 2025)', subjects: [
    { name: 'Language & Literacy', grade: 'A+', remarks: 'Reading simple sentences independently' },
    { name: 'Numeracy', grade: 'A', remarks: 'Addition and subtraction basics mastered' },
    { name: 'Science & EVS', grade: 'A', remarks: 'Improved curiosity, asks great questions' },
    { name: 'Art & Craft', grade: 'A+', remarks: 'Outstanding creativity and fine motor skills' },
    { name: 'Physical Development', grade: 'A', remarks: 'Active in sports, great balance' },
    { name: 'Social Skills', grade: 'A+', remarks: 'Shows leadership qualities' },
  ]},
];

// Messages
export const messagesData = [
  { id: 1, from: 'Priya Sharma', fromRole: 'teacher', to: 'Rajesh Kumar', toRole: 'parent', subject: 'Aarav\'s progress update', body: 'Aarav has been doing exceptionally well in class. His reading skills have improved significantly.', date: '2026-03-19', read: false },
  { id: 2, from: 'Admin', fromRole: 'admin', to: 'All Parents', toRole: 'parent', subject: 'Annual Day celebration - March 28', body: 'We are pleased to invite you to our Annual Day celebration. Please confirm your attendance.', date: '2026-03-18', read: true },
  { id: 3, from: 'Rajesh Kumar', fromRole: 'parent', to: 'Priya Sharma', toRole: 'teacher', subject: 'Leave request for Aarav', body: 'Aarav will be absent on March 25th due to a family function.', date: '2026-03-17', read: true },
  { id: 4, from: 'Admin', fromRole: 'admin', to: 'All Teachers', toRole: 'teacher', subject: 'Staff meeting - March 22', body: 'Reminder: Staff meeting scheduled for Saturday at 10 AM in the conference room.', date: '2026-03-16', read: true },
  { id: 5, from: 'Meena Iyer', fromRole: 'teacher', to: 'Sneha Patel', toRole: 'parent', subject: 'Ananya\'s art project', body: 'Ananya created a beautiful art project today. She is very talented!', date: '2026-03-15', read: true },
];

// Schedule/Timetable
export const scheduleData = [
  { day: 'Monday', slots: [
    { time: '8:30 - 9:00', activity: 'Welcome & Free Play', class: 'All' },
    { time: '9:00 - 9:30', activity: 'Circle Time', class: 'KG-A' },
    { time: '9:30 - 10:15', activity: 'Language & Literacy', class: 'KG-A' },
    { time: '10:15 - 10:45', activity: 'Snack & Outdoor Play', class: 'All' },
    { time: '10:45 - 11:30', activity: 'Numeracy', class: 'KG-A' },
    { time: '11:30 - 12:15', activity: 'Art & Craft', class: 'KG-B' },
    { time: '12:15 - 12:30', activity: 'Story & Goodbye', class: 'All' },
  ]},
  { day: 'Tuesday', slots: [
    { time: '8:30 - 9:00', activity: 'Welcome & Free Play', class: 'All' },
    { time: '9:00 - 9:30', activity: 'Circle Time', class: 'KG-B' },
    { time: '9:30 - 10:15', activity: 'Science & EVS', class: 'KG-A' },
    { time: '10:15 - 10:45', activity: 'Snack & Outdoor Play', class: 'All' },
    { time: '10:45 - 11:30', activity: 'Music & Movement', class: 'All' },
    { time: '11:30 - 12:15', activity: 'Language & Literacy', class: 'KG-B' },
    { time: '12:15 - 12:30', activity: 'Story & Goodbye', class: 'All' },
  ]},
  { day: 'Wednesday', slots: [
    { time: '8:30 - 9:00', activity: 'Welcome & Free Play', class: 'All' },
    { time: '9:00 - 9:30', activity: 'Circle Time', class: 'NUR-A' },
    { time: '9:30 - 10:15', activity: 'Numeracy', class: 'KG-B' },
    { time: '10:15 - 10:45', activity: 'Snack & Outdoor Play', class: 'All' },
    { time: '10:45 - 11:30', activity: 'Physical Education', class: 'All' },
    { time: '11:30 - 12:15', activity: 'Computer Basics', class: 'KG-A' },
    { time: '12:15 - 12:30', activity: 'Story & Goodbye', class: 'All' },
  ]},
  { day: 'Thursday', slots: [
    { time: '8:30 - 9:00', activity: 'Welcome & Free Play', class: 'All' },
    { time: '9:00 - 9:30', activity: 'Circle Time', class: 'KG-A' },
    { time: '9:30 - 10:15', activity: 'Art & Craft', class: 'KG-A' },
    { time: '10:15 - 10:45', activity: 'Snack & Outdoor Play', class: 'All' },
    { time: '10:45 - 11:30', activity: 'Language & Literacy', class: 'NUR-A' },
    { time: '11:30 - 12:15', activity: 'Music & Dance', class: 'All' },
    { time: '12:15 - 12:30', activity: 'Story & Goodbye', class: 'All' },
  ]},
  { day: 'Friday', slots: [
    { time: '8:30 - 9:00', activity: 'Welcome & Free Play', class: 'All' },
    { time: '9:00 - 9:30', activity: 'Show & Tell', class: 'All' },
    { time: '9:30 - 10:15', activity: 'Special Activity', class: 'All' },
    { time: '10:15 - 10:45', activity: 'Snack & Outdoor Play', class: 'All' },
    { time: '10:45 - 11:30', activity: 'Review & Fun Games', class: 'All' },
    { time: '11:30 - 12:15', activity: 'Free Choice Activity', class: 'All' },
    { time: '12:15 - 12:30', activity: 'Weekly Wrap-up', class: 'All' },
  ]},
];

// Events / Announcements
export const eventsData = [
  { id: 1, title: 'Annual Day Celebration', date: '2026-03-28', type: 'event', description: 'Join us for songs, dances, and performances by our little stars!' },
  { id: 2, title: 'Parent-Teacher Meeting', date: '2026-04-05', type: 'meeting', description: 'Discuss your child\'s progress with their teachers.' },
  { id: 3, title: 'Summer Camp Registration', date: '2026-04-15', type: 'announcement', description: 'Register your child for our exciting summer camp program.' },
  { id: 4, title: 'Earth Day Activity', date: '2026-04-22', type: 'event', description: 'Plantation drive and environmental awareness activities.' },
  { id: 5, title: 'Holiday - Good Friday', date: '2026-04-03', type: 'holiday', description: 'Centre will remain closed.' },
];
