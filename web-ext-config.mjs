// Read by every web-ext command (lint, build, sign). ignoreFiles keeps
// repository-only files out of the package.
export default {
  ignoreFiles: [
    '.github',
    'store',
    'tools',
    'web-ext-artifacts',
    'web-ext-config.mjs',
    'CHANGELOG.md',
    'README.md',
    '*.gif',
  ],
};
