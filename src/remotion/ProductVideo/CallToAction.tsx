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

interface CallToActionProps {
  productName: string;
  brandColor: string;
}

export const CallToAction: React.FC<CallToActionProps> = ({
  productName,
  brandColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 主要动画
  const mainSpring = spring({
    fps,
    frame,
    config: {
      damping: 100,
      stiffness: 200,
    },
    durationInFrames: 40,
  });

  // 按钮动画
  const buttonSpring = spring({
    fps,
    frame: frame - 15,
    config: {
      damping: 80,
      stiffness: 150,
    },
    durationInFrames: 30,
  });

  // 脉冲效果
  const pulseScale = interpolate(
    frame,
    [0, 15, 30, 45, 60],
    [1, 1.05, 1, 1.05, 1],
    {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }
  );

  // 背景粒子动画
  const particleAnimation = interpolate(
    frame,
    [0, 60],
    [0, 360],
    {
      easing: Easing.linear,
    }
  );

  // 生成背景粒子
  const particles = Array.from({ length: 15 }, (_, i) => {
    const angle = (i / 15) * 360 + particleAnimation;
    const radius = 300 + Math.sin(frame * 0.1 + i) * 50;
    const x = 640 + Math.cos((angle * Math.PI) / 180) * radius;
    const y = 360 + Math.sin((angle * Math.PI) / 180) * radius;
    
    return { x, y, delay: i * 2 };
  });

  return (
    <AbsoluteFill>
      {/* 渐变背景 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, 
            ${brandColor}20 0%, 
            ${brandColor}10 40%, 
            #f8fafc 100%)`,
        }}
      />

      {/* 动态粒子背景 */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: particle.x,
            top: particle.y,
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: `linear-gradient(45deg, ${brandColor}, white)`,
            opacity: mainSpring * 0.4,
            transform: `scale(${mainSpring})`,
          }}
        />
      ))}

      {/* 主要内容 */}
      <AbsoluteFill className="flex flex-col items-center justify-center text-center px-16">
        {/* 主标题 */}
        <div
          style={{
            transform: `translateY(${(1 - mainSpring) * 40}px)`,
            opacity: mainSpring,
            fontFamily,
          }}
        >
          <h1
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#1e293b",
              margin: 0,
              marginBottom: 24,
              lineHeight: 1.1,
            }}
          >
            开始使用 {productName}
          </h1>
        </div>

        {/* 副标题 */}
        <div
          style={{
            transform: `translateY(${(1 - mainSpring) * 30}px)`,
            opacity: mainSpring,
            fontFamily,
          }}
        >
          <p
            style={{
              fontSize: 28,
              fontWeight: 400,
              color: "#475569",
              margin: 0,
              marginBottom: 48,
              maxWidth: 600,
              lineHeight: 1.4,
            }}
          >
            立即体验革命性的产品功能，开启全新的工作方式
          </p>
        </div>

        {/* CTA 按钮 */}
        <div
          style={{
            transform: `scale(${buttonSpring * pulseScale}) translateY(${(1 - buttonSpring) * 20}px)`,
            opacity: buttonSpring,
          }}
        >
          <div
            style={{
              padding: "20px 48px",
              borderRadius: 50,
              background: `linear-gradient(135deg, ${brandColor}, ${brandColor}dd)`,
              color: "white",
              fontSize: 24,
              fontWeight: 600,
              fontFamily,
              cursor: "pointer",
              boxShadow: `0 10px 30px ${brandColor}40`,
              border: "none",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* 按钮光效 */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: interpolate(
                  frame,
                  [20, 60],
                  [-100, 200],
                  {
                    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
                  }
                ),
                width: 100,
                height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                transform: "skewX(-20deg)",
              }}
            />
            <span style={{ position: "relative", zIndex: 1 }}>
              免费试用
            </span>
          </div>
        </div>

        {/* 附加信息 */}
        <div
          style={{
            transform: `translateY(${(1 - buttonSpring) * 15}px)`,
            opacity: buttonSpring * 0.8,
            fontFamily,
            marginTop: 32,
          }}
        >
          <p
            style={{
              fontSize: 16,
              color: "#64748b",
              margin: 0,
            }}
          >
            无需信用卡 • 30天免费试用 • 随时取消
          </p>
        </div>
      </AbsoluteFill>

      {/* 底部装饰 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 100,
          background: `linear-gradient(to top, ${brandColor}15, transparent)`,
          opacity: mainSpring,
        }}
      />

      {/* 闪烁效果 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, 
            transparent 0%, 
            transparent 70%, 
            rgba(255, 255, 255, ${Math.sin(frame * 0.2) * 0.1 + 0.1}) 85%, 
            transparent 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};