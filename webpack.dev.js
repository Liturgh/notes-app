const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'development', // Mode development
  devtool: 'inline-source-map', // Source map untuk debugging
  devServer: {
    static: './dist', // Folder yang dilayani oleh dev server
    hot: true, // Hot module replacement
    open: true, // Buka browser otomatis
  },
});