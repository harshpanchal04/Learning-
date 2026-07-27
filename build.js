/**
 * build.js — generates a fully self-contained index.html
 * Run: node build.js
 * Output: index_standalone.html (open directly in any browser, no server needed)
 */

const fs = require('fs');
const path = require('path');

const BASE = __dirname;

// ── Content manifest ──────────────────────────────────────────────────────────
const NOTES = [
  { id: 'note-1',  num: '1',    title: 'Roadmap for Backend from First Principles',          file: '1. Roadmap for backend from first principles.md',                                         time: '20 min', phase: 'philosophy' },
  { id: 'note-2',  num: '2',    title: 'Walk the Path of a True Backend Engineer',            file: '2. Walk the path of a true backend engineer.md',                                         time: '10 min', phase: 'philosophy' },
  { id: 'note-3',  num: '3',    title: 'What is a Backend',                                   file: '3. What is a Backend, how do they work and why do we need them.md',                     time: '10 min', phase: 'philosophy' },
  { id: 'note-4',  num: '4',    title: 'Benefits of Learning from First Principles',          file: '4. Benefits of learning backend engineering from first principles.md',                   time: '5 min',  phase: 'philosophy' },
  { id: 'note-5',  num: '5',    title: 'Understanding HTTP — Where It All Starts',            file: '5. Understanding HTTP for backend engineers, where it all starts.md',                   time: '45 min', phase: 'foundation' },
  { id: 'note-6',  num: '6',    title: 'Routing — How Requests Find Their Way',               file: '6. What is Routing in Backend How Requests Find Their Way Home.md',                    time: '25 min', phase: 'foundation' },
  { id: 'note-7',  num: '7',    title: 'Serialization & Deserialization',                     file: '7. Serialization and Deserialization for backend engineers.md',                         time: '25 min', phase: 'foundation' },
  { id: 'note-8',  num: '8',    title: 'Authentication & Authorization',                      file: '8. Authentication and authorization for backend engineers.md',                          time: '45 min', phase: 'security'   },
  { id: 'note-9',  num: '9',    title: 'Validations & Transformations',                       file: '9. Validations and transformations for backend engineers.md',                           time: '25 min', phase: 'foundation' },
  { id: 'note-10', num: '10',   title: 'Controllers, Services, Repositories & Middlewares',  file: '10. What are controllers, services, repositories, middlewares and request context.md',  time: '30 min', phase: 'foundation' },
  { id: 'note-11', num: '11',   title: 'Complete REST API Design',                            file: '11. Complete REST API Design.md',                                                       time: '30 min', phase: 'foundation' },
  { id: 'note-12', num: '12',   title: 'Mastering Databases with Postgres',                   file: '12. Mastering Databases with Postgres.md',                                             time: '40 min', phase: 'foundation' },
  { id: 'note-13', num: '13',   title: 'Caching — The Secret Behind It All',                  file: '13. Caching, the secret behind it all.md',                                             time: '35 min', phase: 'production' },
  { id: 'note-14', num: '14',   title: 'Task Queues & Background Jobs',                       file: '14. Task queues and background jobs.md',                                               time: '30 min', phase: 'production' },
  { id: 'note-15', num: '15',   title: 'Full Text Search with Elasticsearch',                 file: '15. Full text search using Elasticsearch for blazingly fast search.md',                time: '30 min', phase: 'production' },
  { id: 'note-16', num: '16',   title: 'Error Handling & Fault Tolerant Systems',             file: '16. Error Handling and Building Fault Tolerant Systems.md',                            time: '40 min', phase: 'production' },
  { id: 'note-17', num: '17',   title: 'Production-grade Configuration Management',           file: '17. Production-grade Configuration Management.md',                                     time: '25 min', phase: 'production' },
  { id: 'note-18', num: '18',   title: 'Logging, Monitoring & Observability',                 file: '18. Logging, Monitoring and Observability.md',                                         time: '30 min', phase: 'production' },
  { id: 'note-19', num: '19',   title: 'Graceful Shutdown',                                   file: '19. Graceful Shutdown.md',                                                             time: '25 min', phase: 'production' },
  { id: 'note-20', num: '20',   title: 'Backend Security — Everything You Need',              file: '20. Backend Security - Everything You Need to Know.md',                                time: '50 min', phase: 'security'   },
  { id: 'note-21a',num: '21.1', title: 'Scaling & Performance Engineering — Pt 1',           file: '21.1. Backend Scaling and Performance Engineering - Part-1.md',                        time: '40 min', phase: 'scale'      },
  { id: 'note-21b',num: '21.2', title: 'Scaling & Performance Engineering — Pt 2',           file: '21.2. Backend Scaling and Performance Engineering - Part-2.md',                        time: '45 min', phase: 'scale'      },
  { id: 'note-22', num: '22',   title: 'Concurrency & Parallelism',                           file: '22. Concurrency & Parallelism - IO Bound vs CPU Bound.md',                            time: '50 min', phase: 'scale'      },
];

const MODULES = [
  { id: 'mod-1',  num: '1',  title: 'The First Footprint — Infrastructure & DNS',        file: 'module_01_first_footprint.md',    time: '3 hrs',  phase: 'foundation' },
  { id: 'mod-2',  num: '2',  title: 'The Soft Metal — Raw Node.js & HTTP',               file: 'module_02_soft_metal.md',         time: '5 hrs',  phase: 'foundation' },
  { id: 'mod-3',  num: '3',  title: 'The API Economy — Express, TypeScript & Postgres',  file: 'module_03_api_economy.md',        time: '6 hrs',  phase: 'foundation' },
  { id: 'mod-4',  num: '4',  title: 'The Secure Gatekeeper — Auth & Security',           file: 'module_04_secure_gatekeeper.md',  time: '6 hrs',  phase: 'security'   },
  { id: 'mod-5',  num: '5',  title: 'The Interactive Client — React & UI',               file: 'module_05_interactive_client.md', time: '5 hrs',  phase: 'fullstack'  },
  { id: 'mod-6',  num: '6',  title: 'Full-Stack Symbiosis — Next.js',                    file: 'module_06_full_stack_symbiosis.md',time: '6 hrs', phase: 'fullstack'  },
  { id: 'mod-7',  num: '7',  title: 'The Real-Time Fabric — WebSockets & Redis',         file: 'module_07_real_time_fabric.md',   time: '8 hrs',  phase: 'scale'      },
  { id: 'mod-8',  num: '8',  title: 'The Cognitive Layer — AI & Agents',                 file: 'module_08_cognitive_layer.md',    time: '6 hrs',  phase: 'ai'         },
  { id: 'mod-9',  num: '9',  title: 'Production Engineering — Docker & AWS',              file: 'module_09_production_engineering.md', time: '8 hrs', phase: 'production'},
  { id: 'mod-10', num: '10', title: 'Capstone — The Gauntlet',                            file: 'module_10_capstone.md',           time: '35 hrs', phase: 'capstone'   },
];

// ── Read file helper ──────────────────────────────────────────────────────────
function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    console.warn(`  ⚠ Could not read: ${filePath}`);
    return `# File not found\n\nCould not load \`${path.basename(filePath)}\`.\n\nMake sure this file exists at: \`${filePath}\``;
  }
}

// Escape backticks, ${}, and script tags for JS template literals
function escapeForTemplateLiteral(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${')
    .replace(/<\/script>/gi, '<\\/script>');
}

// ── Load all content ──────────────────────────────────────────────────────────
console.log('\n📖 Reading notes...');
const notesContent = {};
for (const note of NOTES) {
  const filePath = path.join(BASE, 'notes', note.file);
  notesContent[note.id] = escapeForTemplateLiteral(readFile(filePath));
  console.log(`  ✓ ${note.file}`);
}

console.log('\n🔨 Reading M2M modules...');
const modulesContent = {};
for (const mod of MODULES) {
  const filePath = path.join(BASE, 'metal to mind', mod.file);
  modulesContent[mod.id] = escapeForTemplateLiteral(readFile(filePath));
  console.log(`  ✓ ${mod.file}`);
}

// ── Read the app template ─────────────────────────────────────────────────────
const templatePath = path.join(BASE, 'index.html');
console.log('\n🎨 Reading app template...');
const template = fs.readFileSync(templatePath, 'utf-8');

// ── Build the CONTENT_DATA JS object ─────────────────────────────────────────
const allIds = [...NOTES.map(n => n.id), ...MODULES.map(m => m.id)];

let contentDataJS = 'const CONTENT_DATA = {\n';
for (const id of allIds) {
  const content = notesContent[id] || modulesContent[id] || '';
  contentDataJS += `  '${id}': \`${content}\`,\n`;
}
contentDataJS += '};\n';

// ── Inject into template ──────────────────────────────────────────────────────
// Find the fetchContent block and replace it entirely
const REPLACE_START = '// CONTENT CACHE & FETCHING';
const REPLACE_END = '// MARKDOWN RENDERING';

const startIdx = template.indexOf(REPLACE_START);
const endIdx = template.indexOf(REPLACE_END);

if (startIdx === -1 || endIdx === -1) {
  console.error('❌ Could not find injection markers in index.html');
  console.error('   Looking for:', JSON.stringify(REPLACE_START));
  console.error('   Template snippet around expected location:');
  const searchIdx = template.indexOf('contentCache');
  if (searchIdx !== -1) console.error('  ', JSON.stringify(template.substring(searchIdx - 50, searchIdx + 100)));
  process.exit(1);
}

const standaloneFetchFn = `// CONTENT DATA — ALL FILES EMBEDDED
// ============================================
${contentDataJS}

async function fetchContent(file) {
  for (const item of ALL_ITEMS) {
    if (item.file === file) {
      return CONTENT_DATA[item.id] || '# Content not found';
    }
  }
  return '# Content not found\\n\\n> This content is not in the embedded bundle.';
}

// ============================================
`;

const output = template.substring(0, startIdx) + standaloneFetchFn + template.substring(endIdx);

// ── Write output ──────────────────────────────────────────────────────────────
const outputPath = path.join(BASE, 'index_standalone.html');
fs.writeFileSync(outputPath, output, 'utf-8');

const stats = fs.statSync(outputPath);
const sizeKB = Math.round(stats.size / 1024);

console.log(`\n✅ Done!`);
console.log(`📄 Output: index_standalone.html`);
console.log(`📦 Size: ${sizeKB} KB`);
console.log(`\nOpen index_standalone.html directly in any browser — no server needed.\n`);
