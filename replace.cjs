const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src', 'components');
const appPath = path.join(__dirname, 'src', 'App.jsx');

const replacements = [
  { search: /#00FF41/g, replace: '#3B82F6' },
  { search: /#00E5FF/g, replace: '#6366F1' },
  { search: /#FF003C/g, replace: '#14B8A6' },
  { search: /GLOBAL_THREAT_INTEL/g, replace: 'GLOBAL_ANALYTICS' },
  { search: /SYSTEM_CORE/g, replace: 'CORE_TECHNOLOGIES' },
  { search: /COMMAND_LINE/g, replace: 'INTERACTIVE_SHELL' },
  { search: /VISION_ANALYSIS/g, replace: 'IMAGE_PROCESSING' },
  { search: /SOC_AI_ASSISTANT/g, replace: 'VIRTUAL_ASSISTANT' },
  { search: /TACTICAL_SKILLS/g, replace: 'TECHNICAL_SKILLS' },
  { search: /MISSION_LOGS/g, replace: 'PORTFOLIO_PROJECTS' },
  { search: /SOC Terminal v2.4.1 initialized./g, replace: 'Interactive Shell v3.0 initialized.' },
  { search: /bash - root@soc-dashboard/g, replace: 'bash - admin@portfolio' },
  { search: /root@ashaikh/g, replace: 'admin@portfolio' },
  { search: /LIVE CYBER ATTACK MAP/g, replace: 'GLOBAL TRAFFIC ANALYTICS' },
  { search: /ACTIVE THREATS/g, replace: 'ACTIVE VISITORS' },
  { search: /Critical/g, replace: 'High Traffic' },
  { search: /Warning/g, replace: 'Medium Traffic' },
  { search: /Secure/g, replace: 'Standard' }
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;
  
  replacements.forEach(({ search, replace }) => {
    content = content.replace(search, replace);
  });
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

function processDirectory(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      processFile(fullPath);
    }
  });
}

processDirectory(directoryPath);
if (fs.existsSync(appPath)) {
  processFile(appPath);
}

console.log('Replacements complete.');
