import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { Subject, StandardTopic, Analysis } from './models.js';
import natural from 'node-nlp'; // We'll keep a simple basic processor

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

const upload = multer({ storage: multer.memoryStorage() });

// mongoose.connect removed for mock data

app.get('/api/subjects', async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/standard-topics/:subjectId', async (req, res) => {
  try {
    const topics = await StandardTopic.find({ subject: req.params.subjectId });
    res.json(topics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Simple helper to normalize string
const normalizeText = (text) => text.toLowerCase().replace(/[^\w\s]/g, ' ').split(/\s+/).filter(w => w.length > 2);

// --- Analysis Helper ---
async function performAnalysis(syllabusText, subjectId) {
  if (!syllabusText) throw new Error('No syllabus text provided.');
  if (!subjectId) throw new Error('No subject ID provided.');

  const standardTopics = await StandardTopic.find({ subject: subjectId });
  const syllabusWords = normalizeText(syllabusText);
  const syllabusWordSet = new Set(syllabusWords);

  const covered_topics = [];
  const missing_topics = [];
  const severity_summary = { High: 0, Medium: 0, Low: 0 };

  for (const st of standardTopics) {
    const topicWords = normalizeText(st.name);
    const isCovered = syllabusText.toLowerCase().includes(st.name.toLowerCase()) || 
      topicWords.every(word => syllabusWordSet.has(word));

    if (isCovered) {
      covered_topics.push(st.name);
    } else {
      missing_topics.push({ topic: st.name, severity: st.importance });
      severity_summary[st.importance]++;
    }
  }

  const completeness = Math.round((covered_topics.length / standardTopics.length) * 100) || 0;
  const subjectDoc = await Subject.findById(subjectId);
  
  // Save analysis to history
  let savedAnalysisId = null;
  try {
    const analysis = new Analysis({
      subject: subjectId,
      subjectName: subjectDoc?.name || 'Unknown',
      syllabusText,
      covered_topics,
      missing_topics,
      completeness,
      severity_summary
    });
    const savedDoc = await analysis.save();
    savedAnalysisId = savedDoc._id;
  } catch (saveErr) {
    console.error('History save failure:', saveErr);
  }

  return {
    _id: savedAnalysisId,
    covered_topics,
    missing_topics,
    completeness,
    severity_summary,
    actual_syllabus_text: syllabusText
  };
}

// --- Analysis Routes ---
app.post('/api/analyze/text', async (req, res) => {
  try {
    const { text, subjectId } = req.body;
    const results = await performAnalysis(text, subjectId);
    res.json(results);
  } catch (err) {
    console.error('Text Analysis Error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/analyze/file', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });
    
    const syllabusText = req.file.buffer.toString('utf-8');
    const subjectId = req.body.subjectId;
    
    const results = await performAnalysis(syllabusText, subjectId);
    res.json(results);
  } catch (err) {
    console.error('File Analysis Error:', err);
    res.status(500).json({ error: err.message });
  }
});

// --- History Endpoints ---
app.get('/api/history', async (req, res) => {
  try {
    const analyses = await Analysis.find().sort({ createdAt: -1 }).limit(50);
    console.log(`Fetched ${analyses.length} history items`);
    res.json(analyses);
  } catch (err) {
    console.error('Error in /api/history:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/history/:id', async (req, res) => {
  try {
    const analysis = await Analysis.findById(req.params.id);
    if (!analysis) return res.status(404).json({ error: 'Analysis not found' });
    res.json(analysis);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/history/:id', async (req, res) => {
  try {
    await Analysis.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;

// Global error handlers to prevent silent crashes
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
});

let server;

server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on public interface: http://0.0.0.0:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please kill the ghost process or use another port.`);
  } else {
    console.error('Server startup error:', err);
  }
  process.exit(1);
});
