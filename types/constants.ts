import { z } from "zod";
export const COMP_NAME = "MyComp";

export const CompositionProps = z.object({
  title: z.string(),
});

export const defaultMyCompProps: z.infer<typeof CompositionProps> = {
  title: "Next.js and Remotion",
};

// 产品视频配置
export const ProductVideoProps = z.object({
  productName: z.string(),
  tagline: z.string(),
  features: z.array(z.string()),
  brandColor: z.string(),
});

export const defaultProductVideoProps: z.infer<typeof ProductVideoProps> = {
  productName: "SnapSnap",
  tagline: "革命性的智能工作平台，让创意无限可能",
  features: [
    "智能自动化工作流",
    "实时协作与同步",
    "AI驱动的数据分析",
    "无缝集成第三方工具",
    "企业级安全保护"
  ],
  brandColor: "#3b82f6",
};

export const DURATION_IN_FRAMES = 200;
export const VIDEO_WIDTH = 1280;
export const VIDEO_HEIGHT = 720;
export const VIDEO_FPS = 30;

// 产品视频参数
export const PRODUCT_VIDEO_DURATION = 15 * VIDEO_FPS; // 15秒
export const PRODUCT_VIDEO_WIDTH = 1920;
export const PRODUCT_VIDEO_HEIGHT = 1080;
