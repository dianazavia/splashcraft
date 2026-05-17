const fs = require('fs');
const path = require('path');

const copyImages = (srcFolder, destFolder) => {
  const srcDir = path.join(__dirname, '..', srcFolder);
  const destDir = path.join(__dirname, 'public', 'images', destFolder);

  // Create destDir if it doesn't exist
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  for (let i = 1; i <= 120; i++) {
    const paddedNum = i.toString().padStart(3, '0');
    const srcFile = path.join(srcDir, `ezgif-frame-${paddedNum}.jpg`);
    const destFile = path.join(destDir, `${i}.jpg`);
    
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, destFile);
    } else {
      console.log(`Missing file: ${srcFile}`);
    }
  }
  console.log(`Done copying images for ${destFolder}`);
};

copyImages('chocolate', 'chocolate');
copyImages('pomogrenate', 'pomegranate');
