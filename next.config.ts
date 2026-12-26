import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 纯静态导出：部署到 GitHub Pages 项目站 https://chengfan440-glitch.github.io/relay/
  output: "export",
  basePath: "/relay",
  // 导出为 workspace/index.html 而非 workspace.html：任意静态服务（含本地验证）都能按目录解析
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
