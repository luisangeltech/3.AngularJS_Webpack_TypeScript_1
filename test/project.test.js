const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const webpack = require('webpack');

const rootDirectory = path.resolve(__dirname, '..');
const project = require('../package.json');
const webpackConfig = require('../webpack.config');

test('usa dependencias mantenidas y limita el servidor de desarrollo a localhost', () => {
  assert.match(project.dependencies.angular, /@brickhouse-tech\/angular-lts/);
  assert.equal(project.dependencies['@uirouter/angularjs'], '^1.1.2');
  assert.equal(webpackConfig.devServer.host, '127.0.0.1');
  assert.deepEqual(webpackConfig.devServer.allowedHosts, ['localhost']);
});

test('compila TypeScript, plantillas y estilos de la aplicación', async () => {
  const outputDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'angular-mongodb-webpack-test-'));
  const compiler = webpack({
    ...webpackConfig,
    context: rootDirectory,
    mode: 'production',
    output: {
      ...webpackConfig.output,
      path: outputDirectory
    }
  });

  try {
    const stats = await new Promise((resolve, reject) => {
      compiler.run((error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (result.hasErrors()) {
          reject(new Error(result.toString({ all: false, errors: true })));
          return;
        }

        resolve(result);
      });
    });

    assert.equal(stats.hasErrors(), false);
    assert.ok(fs.statSync(path.join(outputDirectory, 'app.bundle.js')).isFile());
    assert.ok(fs.statSync(path.join(outputDirectory, 'app.css')).isFile());
    assert.ok(fs.statSync(path.join(rootDirectory, 'index.html')).isFile());
  } finally {
    await new Promise((resolve, reject) => {
      compiler.close((error) => (error ? reject(error) : resolve()));
    });
    fs.rmSync(outputDirectory, { recursive: true, force: true });
  }
});
