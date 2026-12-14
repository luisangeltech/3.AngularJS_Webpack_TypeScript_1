const path = require('node:path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const outputDirectory = path.resolve(__dirname, 'dist');

module.exports = {
  entry: './app/app.ts',
  output: {
    filename: 'app.bundle.js',
    path: outputDirectory,
    publicPath: '/',
    clean: true
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/i,
        use: 'ts-loader',
        exclude: /node_modules/
      },
      {
        test: /\.html$/i,
        type: 'asset/source'
      },
      {
        test: /\.css$/i,
        use: [MiniCssExtractPlugin.loader, 'css-loader']
      }
    ]
  },
  plugins: [
    new MiniCssExtractPlugin({ filename: 'app.css' })
  ],
  devServer: {
    host: '127.0.0.1',
    port: 9002,
    allowedHosts: ['localhost'],
    static: {
      directory: __dirname
    },
    compress: true,
    hot: true
  }
};
