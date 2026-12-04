'use strict';

const path = require('path');

const config = {
  // the build script passes --mode=production, which takes precedence over this
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist')
  },
  experiments: { topLevelAwait: true },
  target: 'node',
  module: {
    rules: [
      {
        test: /\.node$/i,
        loader: 'node-loader'
      }
    ]
  },
  resolve: {
    extensions: ['.js', '...', '.node'],
    fallback: { crypto: false }
  }
};

module.exports = config;
