/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Module Federation configuration for micro-frontends
    if (!isServer) {
      config.plugins.push(
        new (require('webpack').container.ModuleFederationPlugin)({
          name: 'shell',
          remotes: {
            'tutor-physics': 'tutor-physics@http://localhost:3001/remoteEntry.js',
            'sim-circuit': 'sim-circuit@http://localhost:3002/remoteEntry.js',
            'media-player': 'media-player@http://localhost:3003/remoteEntry.js',
            'content-viewer': 'content-viewer@http://localhost:3004/remoteEntry.js',
          },
          shared: {
            react: { singleton: true, requiredVersion: false },
            'react-dom': { singleton: true, requiredVersion: false },
          },
        })
      );
    }
    return config;
  },
};

module.exports = nextConfig;
