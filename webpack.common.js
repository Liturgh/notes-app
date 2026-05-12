const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/script/app.js', // File entry point
  output: {
    filename: 'bundle.js', // Nama file output
    path: path.resolve(__dirname, 'dist'), // Folder output
    clean: true, // Membersihkan folder dist sebelum build
  },
  module: {
    rules: [
      {
        test: /\.css$/, // Proses file CSS
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.js$/, // Proses file JavaScript dengan Babel
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html', 
    }),
  ],
};