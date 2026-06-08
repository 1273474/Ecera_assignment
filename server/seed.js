require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Course = require('./models/Course');
const Coupon = require('./models/Coupon');
const Payment = require('./models/Payment');
const Enrollment = require('./models/Enrollment');

const connectDB = require('./config/db');

const courses = [
  {
    title: 'Complete Web Development Bootcamp',
    description: 'Learn HTML, CSS, JavaScript, React and Node.js from scratch. Build real projects and get job ready.',
    category: 'Web Development',
    instructorName: 'Rahul Sharma',
    duration: '40 hours',
    price: 2999,
    thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=400'
  },
  {
    title: 'Data Structures & Algorithms in JavaScript',
    description: 'Master DSA concepts with JavaScript. Arrays, Trees, Graphs, Dynamic Programming and more.',
    category: 'Data Structures',
    instructorName: 'Priya Patel',
    duration: '30 hours',
    price: 1999,
    thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400'
  },
  {
    title: 'Machine Learning with Python',
    description: 'Build ML models using scikit-learn, pandas and numpy. Covers regression, classification, clustering.',
    category: 'Machine Learning',
    instructorName: 'Dr. Amit Kumar',
    duration: '35 hours',
    price: 3499,
    thumbnail: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=400'
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    description: 'Introduction to AI concepts, neural networks, deep learning and practical applications.',
    category: 'AI',
    instructorName: 'Dr. Sneha Gupta',
    duration: '28 hours',
    price: 3999,
    thumbnail: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400'
  },
  {
    title: 'AWS Cloud Practitioner',
    description: 'Learn Amazon Web Services from basics. EC2, S3, RDS, Lambda and cloud architecture.',
    category: 'Cloud',
    instructorName: 'Vikram Singh',
    duration: '22 hours',
    price: 2499,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400'
  },
  {
    title: 'React.js Complete Guide',
    description: 'Master React hooks, context, Redux, React Router. Build production-ready apps.',
    category: 'Web Development',
    instructorName: 'Neha Joshi',
    duration: '25 hours',
    price: 1799,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400'
  },
  {
    title: 'Python for Data Science',
    description: 'Python basics to advanced data science. Pandas, NumPy, Matplotlib, Seaborn.',
    category: 'Machine Learning',
    instructorName: 'Rohan Mehta',
    duration: '32 hours',
    price: 2299,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400'
  },
  {
    title: 'Node.js and Express Backend Development',
    description: 'Build scalable REST APIs with Node.js and Express. MongoDB, authentication, deployment.',
    category: 'Web Development',
    instructorName: 'Ankit Verma',
    duration: '20 hours',
    price: 1599,
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400'
  },
  {
    title: 'Google Cloud Associate Engineer',
    description: 'Prepare for GCP associate engineer exam. Compute, storage, networking on Google Cloud.',
    category: 'Cloud',
    instructorName: 'Divya Rao',
    duration: '26 hours',
    price: 2799,
    thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400'
  },
  {
    title: 'System Design Interview Prep',
    description: 'Learn how to design scalable systems. Covers load balancing, caching, databases, microservices.',
    category: 'Other',
    instructorName: 'Sanjay Reddy',
    duration: '18 hours',
    price: 2199,
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400'
  }
];

const coupons = [
  { code: 'SAVE10', discountPercentage: 10, expiryDate: new Date('2025-12-31'), active: true },
  { code: 'FLAT20', discountPercentage: 20, expiryDate: new Date('2025-11-30'), active: true },
  { code: 'WELCOME30', discountPercentage: 30, expiryDate: new Date('2025-10-31'), active: true },
  { code: 'STUDENT15', discountPercentage: 15, expiryDate: new Date('2025-09-30'), active: true },
  { code: 'EXPIRED50', discountPercentage: 50, expiryDate: new Date('2023-01-01'), active: false }
];

const sampleNames = [
  'Aakash Mehta', 'Bhavna Singh', 'Chirag Patel', 'Deepika Rao',
  'Eshan Kumar', 'Farah Khan', 'Gaurav Joshi', 'Hema Sharma',
  'Ishaan Verma', 'Jyoti Nair'
];

const seed = async () => {
  await connectDB();

  // clear existing data
  await User.deleteMany({});
  await Course.deleteMany({});
  await Coupon.deleteMany({});
  await Payment.deleteMany({});
  await Enrollment.deleteMany({});

  console.log('cleared existing data');

  // create admin
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin@123',
    phone: '9000000001',
    role: 'admin'
  });

  // create main student
  const mainStudent = await User.create({
    name: 'Student User',
    email: 'student@example.com',
    password: 'Student@123',
    phone: '9000000002',
    role: 'student'
  });

  // create 10 sample users
  const sampleUsers = [];
  for (let i = 0; i < sampleNames.length; i++) {
    const user = await User.create({
      name: sampleNames[i],
      email: `user${i + 1}@example.com`,
      password: 'User@123',
      phone: `900000000${i + 3}`,
      role: 'student'
    });
    sampleUsers.push(user);
  }

  console.log('created users');

  // create courses
  const createdCourses = await Course.insertMany(courses);
  console.log('created courses');

  // create coupons
  await Coupon.insertMany(coupons);
  console.log('created coupons');

  // create 10 sample payments and enrollments
  const paymentStatuses = ['success', 'success', 'success', 'failed', 'success', 'success', 'pending', 'success', 'success', 'failed'];
  for (let i = 0; i < 10; i++) {
    const student = i < 5 ? mainStudent : sampleUsers[i - 5];
    const course = createdCourses[i];
    const status = paymentStatuses[i];

    const payment = await Payment.create({
      userId: student._id,
      courseId: course._id,
      amount: course.price,
      couponCode: i % 3 === 0 ? 'SAVE10' : '',
      discountAmount: i % 3 === 0 ? course.price * 0.1 : 0,
      finalAmount: i % 3 === 0 ? course.price * 0.9 : course.price,
      paymentId: `pay_sample_${i + 1}`,
      orderId: `order_sample_${i + 1}`,
      paymentStatus: status,
      paymentMethod: 'mock'
    });

    if (status === 'success') {
      await Enrollment.create({
        userId: student._id,
        courseId: course._id
      });
    }
  }

  console.log('created payments and enrollments');
  console.log('\n--- seed completed ---');
  console.log('Admin: admin@example.com / Admin@123');
  console.log('Student: student@example.com / Student@123');

  process.exit(0);
};

seed().catch(err => {
  console.error('seed failed:', err);
  process.exit(1);
});
