import path from 'path';
import { Configuration } from 'webpack';

const config: Configuration = {
  entry: './src/adminIndex.tsx', // Update the path as needed
  output: {
    path: path.resolve(__dirname, 'dist'), // Output directory
    filename: 'bundle.js',
  },
};

export default config;
