/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // IMPORTANT for AWS Amplify server functions
  experimental: {
    appDir: true,        // needed because you are using /app/
  },
};

export default nextConfig;
