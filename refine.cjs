const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src', 'components');

function processFile(filePath) {
  // Skip Terminal.jsx so it stays looking like a terminal
  if (filePath.includes('Terminal.jsx')) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;
  
  // Replace font-mono with font-sans
  content = content.replace(/font-mono/g, 'font-sans');
  
  // Remove glitch and scan animations for a more professional look
  content = content.replace(/animate-\[scan_2s_ease-in-out_infinite\]/g, 'transition-all duration-300');
  content = content.replace(/animate-ping/g, 'animate-pulse');
  content = content.replace(/neon-text/g, 'drop-shadow-lg');
  content = content.replace(/neon-border/g, 'shadow-lg');
  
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
console.log('Refinements complete.');
