import { Composition } from "remotion";
import { Main } from "./MyComp/Main";
import {
  COMP_NAME,
  defaultMyCompProps,
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  defaultProductVideoProps,
  PRODUCT_VIDEO_DURATION,
  PRODUCT_VIDEO_WIDTH,
  PRODUCT_VIDEO_HEIGHT,
} from "../../types/constants";
import { NextLogo } from "./MyComp/NextLogo";
import { ProductVideo } from "./ProductVideo/ProductVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={COMP_NAME}
        component={Main}
        durationInFrames={DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultMyCompProps}
      />
      <Composition
        id="NextLogo"
        component={NextLogo}
        durationInFrames={300}
        fps={30}
        width={140}
        height={140}
        defaultProps={{
          outProgress: 0,
        }}
      />
      <Composition
        id="ProductVideo"
        component={ProductVideo}
        durationInFrames={PRODUCT_VIDEO_DURATION}
        fps={VIDEO_FPS}
        width={PRODUCT_VIDEO_WIDTH}
        height={PRODUCT_VIDEO_HEIGHT}
        defaultProps={defaultProductVideoProps}
      />
    </>
  );
};
