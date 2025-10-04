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

interface FeatureShowcaseProps {
  features: string[];
  brandColor: string;
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({
  features,
  brandColor,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // 每个功能的显示时长
  const featureDisplayDuration = Math.floor(durationInFrames / features.length);

  // 当前显示的功能索引
  const currentFeatureIndex = Math.min(
    Math.floor(frame / featureDisplayDuration),
    features.length - 1
  );

  // 当前功能的帧数
  const currentFeatureFrame = frame % featureDisplayDuration;

  // 功能卡片动画
  const cardSpring = spring({
    fps,
    frame: currentFeatureFrame,
    config: {
      damping: 100,
      stiffness: 200,
    },
    durationInFrames: 30,
  });

  // 图标动画
  const iconRotation = interpolate(
    currentFeatureFrame,
    [0, featureDisplayDuration],
    [0, 360],
    {
      easing: Easing.linear,
    }
  );

  // 背景波浪动画
  const waveOffset = interpolate(
    frame,
    [0, durationInFrames],
    [0, 400],
    {
      easing: Easing.linear,
    }
  );

  // 功能图标映射
  const featureIcons = ["🚀", "⚡", "🎯", "💎", "🔥", "✨"];

  return (
    <AbsoluteFill>
      {/* 动态背景 */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, 
            #f1f5f9 0%, 
            #e2e8f0 50%, 
            ${brandColor}15 100%)`,
        }}
      />

      {/* 背景装饰波浪 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "120%",
          height: "100%",
          background: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 50px,
            ${brandColor}08 50px,
            ${brandColor}08 100px
          )`,
          transform: `translateX(${-waveOffset}px)`,
          opacity: 0.5,
        }}
      />

      {/* 主要内容区域 */}
      <AbsoluteFill className="flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl px-16">
          {/* 左侧：当前功能展示 */}
          <div className="flex flex-col justify-center">
            <div
              style={{
                transform: `scale(${cardSpring}) translateY(${(1 - cardSpring) * 20}px)`,
                opacity: cardSpring,
              }}
            >
              {/* 功能图标 */}
              <div
                style={{
                  fontSize: 120,
                  textAlign: "center",
                  marginBottom: 32,
                  transform: `rotate(${iconRotation * 0.1}deg)`,
                }}
              >
                {featureIcons[currentFeatureIndex % featureIcons.length]}
              </div>

              {/* 功能标题 */}
              <h2
                style={{
                  fontSize: 48,
                  fontWeight: 700,
                  color: "#1e293b",
                  textAlign: "center",
                  margin: 0,
                  fontFamily,
                  lineHeight: 1.2,
                }}
              >
                {features[currentFeatureIndex]}
              </h2>

              {/* 装饰线条 */}
              <div
                style={{
                  width: interpolate(cardSpring, [0, 1], [0, 120]),
                  height: 4,
                  background: brandColor,
                  margin: "24px auto",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>

          {/* 右侧：功能列表 */}
          <div className="flex flex-col justify-center space-y-6">
            {features.map((feature, index) => {
              const isActive = index === currentFeatureIndex;
              const itemOpacity = interpolate(
                currentFeatureFrame,
                [0, 15, featureDisplayDuration - 15, featureDisplayDuration],
                [0.4, 1, 1, 0.4],
                {
                  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
                }
              );

              return (
                <div
                  key={index}
                  style={{
                    padding: "16px 24px",
                    borderRadius: 12,
                    background: isActive
                      ? `linear-gradient(135deg, ${brandColor}20, ${brandColor}10)`
                      : "rgba(255, 255, 255, 0.5)",
                    border: isActive
                      ? `2px solid ${brandColor}`
                      : "2px solid transparent",
                    transform: isActive
                      ? `scale(${1 + cardSpring * 0.05})`
                      : "scale(1)",
                    opacity: isActive ? itemOpacity : 0.6,
                    transition: "all 0.3s ease",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      style={{
                        fontSize: 24,
                        transform: isActive ? `rotate(${iconRotation * 0.05}deg)` : "none",
                      }}
                    >
                      {featureIcons[index % featureIcons.length]}
                    </div>
                    <span
                      style={{
                        fontSize: 20,
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? "#1e293b" : "#475569",
                        fontFamily,
                      }}
                    >
                      {feature}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>

      {/* 进度指示器 */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 8,
        }}
      >
        {features.map((_, index) => (
          <div
            key={index}
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: index === currentFeatureIndex ? brandColor : "#cbd5e1",
              transform: index === currentFeatureIndex ? `scale(${1 + cardSpring * 0.3})` : "scale(1)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};