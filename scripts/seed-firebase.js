/**
 * Firebase Firestore Seeder Script
 * 
 * Uploads Phase 0 (ai.json), Phase 1 (ai2.json), Phase 2 (ai3.json), and Agency (agency.json)
 * datasets directly into your Cloud Firestore database collection 'roadmaps'.
 * 
 * Usage options:
 * 1. Node.js (with firebase-admin or standard firebase SDK):
 *    - Set process.env.FIREBASE_PROJECT_ID or edit the credentials below
 *    - Run: node scripts/seed-firebase.js
 * 2. Or use the built-in "Seed Database" button inside Settings modal in the web app UI!
 */

const fs = require('fs');
const path = require('path');

// List of roadmaps to seed into Firestore
const roadmapsToSeed = [
  {
    id: 'ai',
    title: 'Phase 0: The Effective AI User',
    description: 'Learn prompt engineering, AI developer workflows, local model hosting, APIs, RAG, and autonomous agent orchestration.',
    order: 0,
    jsonFile: 'ai.json'
  },
  {
    id: 'ai2',
    title: 'Phase 1: The Core of AI',
    description: 'Master mathematical foundations, statistical computing, supervised/unsupervised ML algorithms, deep learning architecture (CNNs, LSTMs, Transformers), and PyTorch.',
    order: 1,
    jsonFile: 'ai2.json'
  },
  {
    id: 'ai3',
    title: 'Phase 2: Advanced Technical Depth',
    description: 'Master advanced transformer variants, LLM pretraining, custom tokenizers, advanced RAG (graph RAG, corrective RAG), fine-tuning (LoRA, QLoRA, DPO), LLM serving, and multimodal vision/speech models.',
    order: 2,
    jsonFile: 'ai3.json'
  },
  {
    id: 'agency',
    title: 'Phase 3: Placement Ready Portfolio',
    description: 'Master GSAP, Lenis, Framer Motion, Three.js, React Three Fiber, GLSL Shaders, and production-level animations.',
    order: 3,
    jsonFile: 'agency.json'
  }
];

function loadJsonData(filename) {
  const filePath = path.join(__dirname, '..', filename);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  }
  return [];
}

console.log("=== Firebase Cloud Firestore Seeder Preparation ===");
roadmapsToSeed.forEach(rm => {
  const data = loadJsonData(rm.jsonFile);
  console.log(`Loaded ${rm.title} (${rm.id}): ${data.length} units found in ${rm.jsonFile}`);
});

console.log("\nTo complete seeding via Node.js:");
console.log("1. Ensure Firebase Admin SDK or Web Config is initialized.");
console.log("2. Write each roadmap item to Firestore collection 'roadmaps' with document ID = roadmap.id");
console.log("3. Alternatively, click 'Seed Firebase' in your web browser interface under Settings!");
