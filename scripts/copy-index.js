const fs = require('node:fs');
const path = require('node:path');

const rootDirectory = path.resolve(__dirname, '..');
const outputDirectory = path.join(rootDirectory, 'dist');

fs.copyFileSync(
  path.join(rootDirectory, 'index.html'),
  path.join(outputDirectory, 'index.html')
);
