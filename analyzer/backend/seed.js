import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Subject, StandardTopic } from './models.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/syllabus-analyzer';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for seeding');

    await Subject.deleteMany({});
    await StandardTopic.deleteMany({});

    const dbms = new Subject({ name: 'Database Management Systems (DBMS)' });
    await dbms.save();

    const dsa = new Subject({ name: 'Data Structures and Algorithms (DSA)' });
    await dsa.save();

    const os = new Subject({ name: 'Operating Systems (OS)' });
    await os.save();

    const cn = new Subject({ name: 'Computer Networks (CN)' });
    await cn.save();

    const oop = new Subject({ name: 'Object-Oriented Programming (OOP)' });
    await oop.save();

    const softwareEngineering = new Subject({ name: 'Software Engineering (SE)' });
    await softwareEngineering.save();

    const webDev = new Subject({ name: 'Full Stack Web Development' });
    await webDev.save();

    const cloudDevOps = new Subject({ name: 'Cloud Computing & DevOps' });
    await cloudDevOps.save();

    const pythonDS = new Subject({ name: 'Python for Data Science' });
    await pythonDS.save();

    const cybersecurity = new Subject({ name: 'Cybersecurity Fundamentals' });
    await cybersecurity.save();

    const topicsToSeed = [
      { subject: dbms._id, name: 'Normalization', importance: 'High' },
      { subject: dbms._id, name: 'SQL', importance: 'High' },
      { subject: dbms._id, name: 'Relational Algebra', importance: 'High' },
      { subject: dbms._id, name: 'Entity Relationship', importance: 'Medium' },
      { subject: dbms._id, name: 'Indexing', importance: 'Medium' },
      { subject: dbms._id, name: 'Transaction Management', importance: 'High' },
      { subject: dbms._id, name: 'Concurrency Control', importance: 'High' },
      { subject: dbms._id, name: 'Triggers', importance: 'Low' },
      { subject: dsa._id, name: 'Arrays', importance: 'High' },
      { subject: dsa._id, name: 'Linked Lists', importance: 'High' },
      { subject: dsa._id, name: 'Trees', importance: 'High' },
      { subject: dsa._id, name: 'Graphs', importance: 'High' },
      { subject: dsa._id, name: 'Dynamic Programming', importance: 'High' },
      { subject: dsa._id, name: 'Greedy Algorithms', importance: 'Medium' },
      { subject: dsa._id, name: 'Segment Trees', importance: 'Low' },
      { subject: os._id, name: 'Process Management', importance: 'High' },
      { subject: os._id, name: 'Memory Management', importance: 'High' },
      { subject: os._id, name: 'File Systems', importance: 'Medium' },
      { subject: os._id, name: 'Deadlocks', importance: 'High' },
      { subject: os._id, name: 'Threads', importance: 'High' },
      { subject: os._id, name: 'Virtual Memory', importance: 'High' },
      { subject: cn._id, name: 'OSI Model', importance: 'High' },
      { subject: cn._id, name: 'TCP/IP', importance: 'High' },
      { subject: cn._id, name: 'Routing Algorithms', importance: 'High' },
      { subject: cn._id, name: 'IP Addressing', importance: 'High' },
      { subject: cn._id, name: 'DNS', importance: 'Medium' },
      { subject: cn._id, name: 'Cryptography', importance: 'Low' },
      { subject: oop._id, name: 'Classes and Objects', importance: 'High' },
      { subject: oop._id, name: 'Inheritance', importance: 'High' },
      { subject: oop._id, name: 'Polymorphism', importance: 'High' },
      { subject: oop._id, name: 'Encapsulation', importance: 'High' },
      { subject: oop._id, name: 'Abstraction', importance: 'High' },
      { subject: oop._id, name: 'Design Patterns', importance: 'Medium' },
      { subject: softwareEngineering._id, name: 'SDLC', importance: 'High' },
      { subject: softwareEngineering._id, name: 'Agile Methodology', importance: 'High' },
      { subject: softwareEngineering._id, name: 'Software Testing', importance: 'High' },
      { subject: softwareEngineering._id, name: 'Requirement Engineering', importance: 'Medium' },
      { subject: softwareEngineering._id, name: 'UML Diagrams', importance: 'Medium' },
      { subject: webDev._id, name: 'React Fundamentals', importance: 'High' },
      { subject: webDev._id, name: 'State Management (Redux/Context)', importance: 'High' },
      { subject: webDev._id, name: 'Node.js & Express', importance: 'High' },
      { subject: webDev._id, name: 'RESTful API Design', importance: 'High' },
      { subject: webDev._id, name: 'Responsive Design (CSS Grid/Flexbox)', importance: 'Medium' },
      { subject: webDev._id, name: 'Database Integration (MongoDB/SQL)', importance: 'High' },
      { subject: cloudDevOps._id, name: 'Docker Containerization', importance: 'High' },
      { subject: cloudDevOps._id, name: 'Kubernetes Orchestration', importance: 'High' },
      { subject: cloudDevOps._id, name: 'AWS Core Services (EC2, S3, RDS)', importance: 'High' },
      { subject: cloudDevOps._id, name: 'CI/CD Pipelines (Jenkins/GitHub Actions)', importance: 'High' },
      { subject: cloudDevOps._id, name: 'Infrastructure as Code (Terraform)', importance: 'Medium' },
      { subject: pythonDS._id, name: 'Data Analysis with Pandas', importance: 'High' },
      { subject: pythonDS._id, name: 'Scientific Computing with NumPy', importance: 'High' },
      { subject: pythonDS._id, name: 'Machine Learning with Scikit-learn', importance: 'High' },
      { subject: pythonDS._id, name: 'Data Visualization (Matplotlib/Seaborn)', importance: 'Medium' },
      { subject: pythonDS._id, name: 'Exploratory Data Analysis (EDA)', importance: 'High' },
      { subject: cybersecurity._id, name: 'Network Security', importance: 'High' },
      { subject: cybersecurity._id, name: 'Ethical Hacking & Pentesting', importance: 'High' },
      { subject: cybersecurity._id, name: 'Identity & Access Management (IAM)', importance: 'High' },
      { subject: cybersecurity._id, name: 'OWASP Top 10 Web Vulnerabilities', importance: 'High' },
      { subject: cybersecurity._id, name: 'Cryptography & Data Encryption', importance: 'Medium' }
    ];

    await StandardTopic.insertMany(topicsToSeed);

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding DB', err);
    process.exit(1);
  }
};

seedData();
