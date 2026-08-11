import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const datasets = [
  {
    id: 'ai',
    title: 'Phase 0: The Effective AI User',
    description: 'Learn prompt engineering, AI developer workflows, local model hosting, APIs, RAG, and autonomous agent orchestration.',
    order: 0,
    file: 'ai.json'
  },
  {
    id: 'ai2',
    title: 'Phase 1: The Core of AI',
    description: 'Master mathematical foundations, statistical computing, supervised/unsupervised ML algorithms, deep learning architecture (CNNs, LSTMs, Transformers), and PyTorch.',
    order: 1,
    file: 'ai2.json'
  },
  {
    id: 'ai3',
    title: 'Phase 2: Advanced Technical Depth',
    description: 'Master advanced transformer variants, LLM pretraining, custom tokenizers, advanced RAG (graph RAG, corrective RAG), fine-tuning (LoRA, QLoRA, DPO), LLM serving, and multimodal vision/speech models.',
    order: 2,
    file: 'ai3.json'
  },
  {
    id: 'agency',
    title: 'Phase 3: Placement Ready Portfolio',
    description: 'Master GSAP, Lenis, Framer Motion, Three.js, React Three Fiber, GLSL Shaders, and production-level animations.',
    order: 3,
    file: 'agency.json'
  },
  {
    id: 'phase0',
    title: 'Phase 0 (Curated Starter)',
    description: 'Core starter units for fast onboarding.',
    order: 4,
    file: 'phase0.json'
  },
  {
    id: 'stay_relevent',
    title: 'Stay Relevant: Practical AI Foundation',
    description: 'Master core AI concepts, key mathematical intuition, model training mechanics, neural networks, and modern AI application frameworks.',
    order: 5,
    file: 'stay_relevent.json'
  }
];

async function uploadAll() {
  console.log("=== Uploading Datasets to Firebase Realtime Database ===");
  let uploadedCount = 0;

  for (const item of datasets) {
    const filePath = path.join(__dirname, '..', item.file);
    if (!fs.existsSync(filePath)) {
      console.warn(`File ${item.file} not found, skipping.`);
      continue;
    }

    const raw = fs.readFileSync(filePath, 'utf8');
    let units = [];
    try {
      units = JSON.parse(raw);
    } catch (e) {
      console.error(`Invalid JSON in ${item.file}:`, e.message);
      continue;
    }

    if (!Array.isArray(units) || units.length === 0) {
      console.log(`Skipping empty local file ${item.file}`);
      continue;
    }

    const payload = {
      id: item.id,
      title: item.title,
      description: item.description,
      order: item.order,
      units: units,
      updatedAt: new Date().toISOString()
    };

    console.log(`Uploading ${item.id} (${item.title}) - ${units.length} units...`);
    const url = `https://notionbay-e5aa5-default-rtdb.firebaseio.com/roadmaps/${item.id}.json`;
    
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      console.log(`✅ Successfully uploaded ${item.id} (${item.file}) to Firebase Realtime Database!`);
      uploadedCount++;
    } else {
      const errText = await res.text();
      console.error(`❌ Failed to upload ${item.id}: Status ${res.status}`, errText);
    }
  }

  console.log(`\n🎉 Upload Routine Complete!`);
}

uploadAll();
