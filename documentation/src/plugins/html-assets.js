module.exports = function htmlAssetsPlugin() {
  return {
    name: 'html-assets',

    configureWebpack() {
      return {
        module: {
          rules: [
            {
              test: /\.html$/i,
              type: 'asset/resource',
              generator: {
                filename: 'assets/attachments/[name].[contenthash:8][ext]',
              },
            },
          ],
        },
      };
    },
  };
};