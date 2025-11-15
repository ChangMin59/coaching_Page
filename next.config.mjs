/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // GitHub Pages에서 리포지토리 이름이 basePath인 경우 아래 주석 해제
  // basePath: '/리포지토리이름',
  // assetPrefix: '/리포지토리이름',
};

export default nextConfig;
