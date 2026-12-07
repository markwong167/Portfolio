/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // each page exports as /work/<slug>/index.html, which Firebase Hosting serves directly
  trailingSlash: true,
  distDir: "build",
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              svgo: true,
              svgoConfig: {
                plugins: [{ name: "removeViewBox", active: false }],
              },
            },
          },
        ],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
