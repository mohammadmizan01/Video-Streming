const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv = require("dotenv-webpack");

module.exports = (env, argv) => {
  return {
    entry: "./src/index.js",

    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "bundle.js",
      clean: true,
      assetModuleFilename: "assets/[name].[contenthash][ext][query]",
    },

    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
            options: {
              babelrc: true,
              presets: [
                "@babel/preset-env",
                ["@babel/preset-react", { runtime: "automatic" }],
              ],
            },
          },
        },

        {
          test: /\.css$/,
          use: ["style-loader", "css-loader", "postcss-loader"],
        },

        {
          test: /\.(png|jpe?g|gif|svg)$/i,
          type: "asset/resource",
        },

        {
          test: /\.(mp4|webm|ogg)$/i,
          type: "asset/resource",
        },

        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: "asset/resource",
        },
      ],
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: "./src/index.html",
      }),

      new Dotenv({
        systemvars: true,
        silent: true,
      }),
    ],

    devServer: {
      static: {
        directory: path.join(__dirname, "dist"),
      },
      compress: true,
      port: 3000,
      open: true,
      historyApiFallback: true,
    },

    resolve: {
      extensions: [".js", ".jsx"],
    },

    optimization:
      argv.mode === "production"
        ? {
            splitChunks: {
              chunks: "all",
            },
          }
        : {},

    mode: argv.mode || "development",
  };
};