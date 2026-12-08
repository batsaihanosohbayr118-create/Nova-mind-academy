const appJson = require('./app.json');

module.exports = ({ config }) => {
  const baseConfig = config ?? appJson.expo;

  return {
    ...baseConfig,
    android: {
      ...baseConfig.android,
      // Keep the Firebase client config out of Git. Locally this uses the
      // ignored file; on EAS, GOOGLE_SERVICES_JSON should be a file variable.
      googleServicesFile:
        process.env.GOOGLE_SERVICES_JSON || './google-services.json',
    },
  };
};
