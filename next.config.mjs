/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  outputFileTracingIncludes: {
    "/*": ["./data/rates/**/*", "./migrations/**/*"],
  },
};

export default nextConfig;
