const { withPodfile } = require('@expo/config-plugins');

const watermelonPods = `
  # Uncomment this line if you're not using auto-linking or if auto-linking causes trouble
  # pod 'WatermelonDB', path: '../node_modules/@nozbe/watermelondb'
  # WatermelonDB dependency, should not be needed on modern React Native
  # (please file an issue if this causes issues for you)
  # pod 'React-jsi', path: '../node_modules/react-native/ReactCommon/jsi', modular_headers: true
  # WatermelonDB dependency
  pod 'simdjson', path: '../node_modules/@nozbe/simdjson', modular_headers: true
`;

module.exports = function withWatermelonDB(config) {
  return withPodfile(config, config => {
    const podfile = config.modResults.contents;
    if (podfile.includes("pod 'simdjson'")) return config;

    const anchor = '  use_expo_modules!\n';
    if (!podfile.includes(anchor)) {
      throw new Error('withWatermelonDB could not find the Expo modules section in the Podfile.');
    }

    config.modResults.contents = podfile.replace(anchor, `${anchor}${watermelonPods}`);
    return config;
  });
};
