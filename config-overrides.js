const { override, addBabelPlugin } = require('customize-cra');

const disableSvgrSvgo = () => (config) => {
  // CRA 5 runs @svgr/webpack for SVGs; svgo+css-tree crashes on some envs.
  // Disabling SVGO keeps SVG imports working (both url and ReactComponent).
  const rules = config?.module?.rules ?? [];

  rules.forEach((rule) => {
    const oneOf = rule.oneOf;

    if (!Array.isArray(oneOf)) {
      return;
    }

    oneOf.forEach((oneOfRule) => {
      if (!oneOfRule || !oneOfRule.use) {
        return;
      }

      // `use` can be an array of strings/objects or a single entry.
      const uses = Array.isArray(oneOfRule.use)
        ? oneOfRule.use
        : [oneOfRule.use];

      uses.forEach((useEntry, idx) => {
        if (typeof useEntry === 'string') {
          if (useEntry.includes('@svgr/webpack')) {
            uses[idx] = {
              loader: useEntry,
              options: { svgo: false }
            };
          }

          return;
        }

        const loader = useEntry?.loader;

        if (loader && loader.includes('@svgr/webpack')) {
          useEntry.options = { ...(useEntry.options || {}), svgo: false };
        }
      });

      oneOfRule.use = Array.isArray(oneOfRule.use) ? uses : uses[0];
    });
  });

  return config;
};

module.exports = override(
  addBabelPlugin(['babel-plugin-styled-components']),
  disableSvgrSvgo()
);
