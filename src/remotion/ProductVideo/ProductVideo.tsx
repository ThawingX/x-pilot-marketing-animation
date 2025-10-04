import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { loadFont, fontFamily } from "@remotion/google-fonts/Inter";
import { OpeningScene } from "./OpeningScene";
import { ProductIntro } from "./ProductIntro";
import { FeatureShowcase } from "./FeatureShowcase";
import { CallToAction } from "./CallToAction";

loadFont("normal", {
  subsets: ["latin"],
  weights: ["300", "400", "500", "600", "700", "800"],
});

export interface ProductVideoProps {
  productName: string;
  tagline: string;
  features: string[];
  brandColor: string;
}

export const ProductVideo: React.FC<ProductVideoProps> = ({
  productName,
  tagline,
  features,
  brandColor,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // 场景时长配置
  const openingDuration = 3 * fps; // 3秒开场
  const introDuration = 4 * fps; // 4秒产品介绍
  const featureDuration = 6 * fps; // 6秒功能展示
  const ctaDuration = 2 * fps; // 2秒行动号召

  return (
    <AbsoluteFill>
      {/* 开场动画 */}
      <Sequence durationInFrames={openingDuration}>
        <OpeningScene brandColor={brandColor} />
      </Sequence>

      {/* 产品介绍 */}
      <Sequence from={openingDuration} durationInFrames={introDuration}>
        <ProductIntro
          productName={productName}
          tagline={tagline}
          brandColor={brandColor}
        />
      </Sequence>

      {/* 功能展示 */}
      <Sequence
        from={openingDuration + introDuration}
        durationInFrames={featureDuration}
      >
        <FeatureShowcase features={features} brandColor={brandColor} />
      </Sequence>

      {/* 行动号召 */}
      <Sequence
        from={openingDuration + introDuration + featureDuration}
        durationInFrames={ctaDuration}
      >
        <CallToAction productName={productName} brandColor={brandColor} />
      </Sequence>
    </AbsoluteFill>
  );
};