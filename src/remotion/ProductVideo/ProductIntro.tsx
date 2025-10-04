import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { fontFamily } from "@remotion/google-fonts/Inter";

interface ProductIntroProps {
  productName: string;
  tagline: string;
  brandColor: string;
}

export const ProductIntro: React.FC<ProductIntroProps> = ({
  productName,
  tagline,
  brandColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 文字入场动画
  const titleSpring = spring({
    fps,
    frame,
    config: {
      damping: 100,
      stiffness: 200,
    },
    durationInFrames: 45,
  });

  const taglineSpring = spring({
    fps,
    frame: frame - 20,
    config: {
      damping: 100,
      stiffness: 200,
    },
    durationInFrames: 45,
  });

  // 背景动画
  const backgroundShift = interpolate(
    frame,
    [0, 120],
    [0, 100],
    {
      easing: Easing.inOut(Easing.quad),
    }
  );

  // 装饰元素动画
  const decorOpacity = interpolate(
    frame,
    [30, 60, 90, 120],
    [0, 1, 1, 0.8],
    {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }
  );

  return (
    <AbsoluteFill>
      {/* 动态背景 */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(${135 + backgroundShift * 0.5}deg, 
            #f8fafc 0%, 
            #e2e8f0 50%, 
            ${brandColor}20 100%)`,
        }}
      />

      {/* 装饰性几何图形 */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: `linear-gradient(45deg, ${brandColor}30, transparent)`,
          opacity: decorOpacity,
          transform: `rotate(${backgroundShift}deg) scale(${titleSpring})`,
        }}
      />
      
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "5%",
          width: 150,
          height: 150,
          background: `linear-gradient(135deg, ${brandColor}20, transparent)`,
          borderRadius: "20px",
          opacity: decorOpacity * 0.7,
          transform: `rotate(${-backgroundShift * 0.5}deg) scale(${taglineSpring})`,
        }}
      />

      {/* 主要内容区域 */}
      <AbsoluteFill className="flex flex-col items-center justify-center text-center px-16">
        {/* 产品名称 */}
        <div
          style={{
            transform: `translateY(${(1 - titleSpring) * 50}px)`,
            opacity: titleSpring,
            fontFamily,
          }}
        >
          <h1
            style={{
              fontSize: 96,
              fontWeight: 800,
              background: `linear-gradient(135deg, #1e293b, ${brandColor})`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              margin: 0,
              lineHeight: 1.1,
              textShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            }}
          >
            {productName}
          </h1>
        </div>

        {/* 标语 */}
        <div
          style={{
            transform: `translateY(${(1 - taglineSpring) * 30}px)`,
            opacity: taglineSpring,
            fontFamily,
            marginTop: 32,
          }}
        >
          <p
            style={{
              fontSize: 32,
              fontWeight: 400,
              color: "#475569",
              margin: 0,
              maxWidth: 800,
              lineHeight: 1.4,
            }}
          >
            {tagline}
          </p>
        </div>

        {/* 装饰线条 */}
        <div
          style={{
            width: interpolate(taglineSpring, [0, 1], [0, 200]),
            height: 4,
            background: `linear-gradient(90deg, transparent, ${brandColor}, transparent)`,
            marginTop: 48,
            borderRadius: 2,
            opacity: taglineSpring,
          }}
        />
      </AbsoluteFill>

      {/* 光效 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, 
            transparent 0%, 
            transparent 60%, 
            rgba(255, 255, 255, ${titleSpring * 0.3}) 80%, 
            transparent 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};