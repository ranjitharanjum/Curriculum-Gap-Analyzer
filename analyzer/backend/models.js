import crypto from 'crypto';

const mockSubjects = [
  { _id: '1', name: 'Database Management Systems (DBMS)' },
  { _id: '2', name: 'Data Structures and Algorithms (DSA)' },
  { _id: '3', name: 'Operating Systems (OS)' },
  { _id: '4', name: 'Computer Networks (CN)' },
  { _id: '5', name: 'Object-Oriented Programming (OOP)' },
  { _id: '6', name: 'Software Engineering (SE)' },
  { _id: '7', name: 'Full Stack Web Development' },
  { _id: '8', name: 'Cloud Computing & DevOps' },
  { _id: '9', name: 'Python for Data Science' },
  { _id: '10', name: 'Cybersecurity Fundamentals' }
];

const mockTopics = [
  { subject: '1', name: 'Normalization', importance: 'High' },
  { subject: '1', name: 'SQL', importance: 'High' },
  { subject: '1', name: 'Relational Algebra', importance: 'High' },
  { subject: '1', name: 'Entity Relationship', importance: 'Medium' },
  { subject: '1', name: 'Indexing', importance: 'Medium' },
  { subject: '1', name: 'Transaction Management', importance: 'High' },
  { subject: '1', name: 'Concurrency Control', importance: 'High' },
  { subject: '1', name: 'Triggers', importance: 'Low' },
  { subject: '2', name: 'Arrays', importance: 'High' },
  { subject: '2', name: 'Linked Lists', importance: 'High' },
  { subject: '2', name: 'Trees', importance: 'High' },
  { subject: '2', name: 'Graphs', importance: 'High' },
  { subject: '2', name: 'Dynamic Programming', importance: 'High' },
  { subject: '2', name: 'Greedy Algorithms', importance: 'Medium' },
  { subject: '2', name: 'Segment Trees', importance: 'Low' },
  { subject: '3', name: 'Process Management', importance: 'High' },
  { subject: '3', name: 'Memory Management', importance: 'High' },
  { subject: '3', name: 'File Systems', importance: 'Medium' },
  { subject: '3', name: 'Deadlocks', importance: 'High' },
  { subject: '3', name: 'Threads', importance: 'High' },
  { subject: '3', name: 'Virtual Memory', importance: 'High' },
  { subject: '4', name: 'OSI Model', importance: 'High' },
  { subject: '4', name: 'TCP/IP', importance: 'High' },
  { subject: '4', name: 'Routing Algorithms', importance: 'High' },
  { subject: '4', name: 'IP Addressing', importance: 'High' },
  { subject: '4', name: 'DNS', importance: 'Medium' },
  { subject: '4', name: 'Cryptography', importance: 'Low' },
  { subject: '5', name: 'Classes and Objects', importance: 'High' },
  { subject: '5', name: 'Inheritance', importance: 'High' },
  { subject: '5', name: 'Polymorphism', importance: 'High' },
  { subject: '5', name: 'Encapsulation', importance: 'High' },
  { subject: '5', name: 'Abstraction', importance: 'High' },
  { subject: '5', name: 'Design Patterns', importance: 'Medium' },
  { subject: '6', name: 'SDLC', importance: 'High' },
  { subject: '6', name: 'Agile Methodology', importance: 'High' },
  { subject: '6', name: 'Software Testing', importance: 'High' },
  { subject: '6', name: 'Requirement Engineering', importance: 'Medium' },
  { subject: '6', name: 'UML Diagrams', importance: 'Medium' },
  { subject: '7', name: 'React Fundamentals', importance: 'High' },
  { subject: '7', name: 'State Management (Redux/Context)', importance: 'High' },
  { subject: '7', name: 'Node.js & Express', importance: 'High' },
  { subject: '7', name: 'RESTful API Design', importance: 'High' },
  { subject: '7', name: 'Responsive Design (CSS Grid/Flexbox)', importance: 'Medium' },
  { subject: '7', name: 'Database Integration (MongoDB/SQL)', importance: 'High' },
  { subject: '8', name: 'Docker Containerization', importance: 'High' },
  { subject: '8', name: 'Kubernetes Orchestration', importance: 'High' },
  { subject: '8', name: 'AWS Core Services (EC2, S3, RDS)', importance: 'High' },
  { subject: '8', name: 'CI/CD Pipelines (Jenkins/GitHub Actions)', importance: 'High' },
  { subject: '8', name: 'Infrastructure as Code (Terraform)', importance: 'Medium' },
  { subject: '9', name: 'Data Analysis with Pandas', importance: 'High' },
  { subject: '9', name: 'Scientific Computing with NumPy', importance: 'High' },
  { subject: '9', name: 'Machine Learning with Scikit-learn', importance: 'High' },
  { subject: '9', name: 'Data Visualization (Matplotlib/Seaborn)', importance: 'Medium' },
  { subject: '9', name: 'Exploratory Data Analysis (EDA)', importance: 'High' },
  { subject: '10', name: 'Network Security', importance: 'High' },
  { subject: '10', name: 'Ethical Hacking & Pentesting', importance: 'High' },
  { subject: '10', name: 'Identity & Access Management (IAM)', importance: 'High' },
  { subject: '10', name: 'OWASP Top 10 Web Vulnerabilities', importance: 'High' },
  { subject: '10', name: 'Cryptography & Data Encryption', importance: 'Medium' }
];

let mockAnalyses = [];

export const Subject = {
  find: async () => mockSubjects,
  findById: async (id) => mockSubjects.find(s => s._id === String(id))
};

export const StandardTopic = {
  find: async (query) => {
    if (query && query.subject) {
      return mockTopics.filter(t => t.subject === String(query.subject));
    }
    return mockTopics;
  }
};

export class Analysis {
  constructor(data) {
    Object.assign(this, data);
    this._id = crypto.randomUUID();
    this.createdAt = new Date();
  }
  async save() {
    mockAnalyses.push(this);
    return this;
  }
  static find() {
    return {
      sort: () => ({
        limit: async () => mockAnalyses.sort((a, b) => b.createdAt - a.createdAt).slice(0, 50)
      })
    };
  }
  static async findById(id) {
    return mockAnalyses.find(a => a._id === id);
  }
  static async findByIdAndDelete(id) {
    mockAnalyses = mockAnalyses.filter(a => a._id !== id);
    return true;
  }
}
