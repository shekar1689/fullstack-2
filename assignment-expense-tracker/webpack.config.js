const path = require("path");

module.exports = {
  entry: "./src/index.ts", // Ensure correct entry file
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"), // Output in 'dist' folder
    publicPath: "/", // Serve files from root
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  devServer: {
    static: {
      directory: path.join(__dirname, "public"), // Serve from 'public'
    },
    compress: true,
    port: 8080,
    hot: true,
  },
  mode: "development",
};
