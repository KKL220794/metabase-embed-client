const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.mode = "development";
      
      // Set public path to ensure chunks are loaded from the correct server
      webpackConfig.output.publicPath = "http://localhost:3001/";
      
      webpackConfig.plugins.push(
        new ModuleFederationPlugin({
          name: "metabase_embed",
          filename: "remoteEntry.js",
          exposes: {
            "./MetabaseEmbed": "./src/app",
          },
          shared: {
            react: {
              singleton: true,
              requiredVersion: "^18.2.0",
              eager: false,
            },
            "react-dom": {
              singleton: true,
              requiredVersion: "^18.2.0",
              eager: false,
            },
          },
        })
      );
      return webpackConfig;
    },
  },
  devServer: {
    port: 3001,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    static: {
      directory: './build',
    },
    historyApiFallback: true,
  },
};
