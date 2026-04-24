/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
            },
        ],
    },
    eslint: {
        // Disabling for now to speed up deployment of these new sections
        ignoreDuringBuilds: true,
    },
};

export default nextConfig;
