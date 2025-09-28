// src/Root.tsx
import { Composition } from "remotion";
import MyVideo from "./Video";


export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CaptionDemo"
        component={MyVideo}
        durationInFrames={300} // 10 seconds at 30 FPS
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
