module.exports = function attachmentAssetsPlugin() {
    return {
        name: 'attachment-assets',

        configureWebpack() {
            return {
                module: {
                    rules: [
                        {
                            test: /\.(html|htm|doc|docx|docm|dotx|xls|xlsx|xlsm|xltx|ppt|pptx|pptm|potx|odt|ods|odp|ott|ots|otp|rtf|csv|tsv|txt|epub|zip|7z)$/i,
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