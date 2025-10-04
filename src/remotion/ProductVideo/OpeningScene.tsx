import React from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

interface OpeningSceneProps {
  brandColor: string;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({ brandColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 动画参数
  const logoScale = spring({
    fps,
    frame,
    config: {
      damping: 100,
      stiffness: 200,
    },
    durationInFrames: 60,
  });

  const particleOpacity = interpolate(
    frame,
    [0, 30, 60, 90],
    [0, 1, 1, 0],
    {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }
  );

  const backgroundGradient = interpolate(
    frame,
    [0, 45, 90],
    [0, 0.8, 1],
    {
      easing: Easing.out(Easing.quad),
    }
  );

  // 粒子动画
  const particles = Array.from({ length: 20 }, (_, i) => {
    const delay = i * 2;
    const particleFrame = Math.max(0, frame - delay);
    
    const x = interpolate(
      particleFrame,
      [0, 60],
      [Math.random() * 1280, Math.random() * 1280],
      {
        easing: Easing.out(Easing.quad),
      }
    );
    
    const y = interpolate(
      particleFrame,
      [0, 60],
      [Math.random() * 720, Math.random() * 720],
      {
        easing: Easing.out(Easing.quad),
      }
    );

    return { x, y, delay };
  });

  return (
    <AbsoluteFill>
      {/* 渐变背景 */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, 
            rgba(0, 0, 0, ${0.9 - backgroundGradient * 0.3}) 0%, 
            ${brandColor}${Math.round(backgroundGradient * 255).toString(16).padStart(2, '0')} 100%)`,
        }}
      />

      {/* 动态粒子 */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: particle.x,
            top: particle.y,
            width: 4,
            height: 4,
            borderRadius: "50%",
            backgroundColor: "white",
            opacity: particleOpacity * 0.6,
            transform: `scale(${logoScale})`,
          }}
        />
      ))}

      {/* 中心Logo区域 */}
      <AbsoluteFill className="flex items-center justify-center">
        <div
          style={{
            transform: `scale(${logoScale})`,
            opacity: logoScale,
          }}
          className="text-center"
        >
          {/* Logo占位符 - 可以替换为实际的Logo */}
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: `linear-gradient(45deg, white, ${brandColor})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 20px 40px rgba(0, 0, 0, 0.3)`,
            }}
          >
            <div
              style={{
                fontSize: 48,
                fontWeight: "bold",
                color: brandColor,
              }}
            >
              ✨
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* 光晕效果 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, 
            transparent 0%, 
            transparent 40%, 
            rgba(255, 255, 255, ${logoScale * 0.1}) 70%, 
            transparent 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};