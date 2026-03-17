import "./index.css";
import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { MyComposition } from "./Composition";
import { getAudioDuration } from "./get-audio-duration";

export type MyCompProps = {
  durations: number[];
};

export const RemotionRoot: React.FC = () => {
  const calculateMetadata: CalculateMetadataFunction<MyCompProps> = async ({
    props,
  }) => {
    const audioFiles = [
      "voices/SC1.mp3",
      "voices/SC2.mp3",
      "voices/SC3.mp3",
      "voices/SC4.mp3",
      "voices/SC5.mp3",
      "voices/SC6.mp3",
      "voices/SC7.mp3",
      "voices/SC8.mp3",
      "voices/SC9.mp3",
    ];

    const metadataPromises = audioFiles.map((file) =>
      getAudioDuration(staticFile(file)),
    );
    const allMetadata = await Promise.all(metadataPromises);

    // Read exactly the metadata duration + 30 frame comfortable buffer for each scene
    const finalDurations = allMetadata.map(dur => Math.ceil(dur * 30) + 30);
    const totalFrames = finalDurations.reduce((a, b) => a + b, 0);

    return {
      durationInFrames: totalFrames,
      props: {
        ...props,
        durations: finalDurations,
      },
    };
  };

  return (
    <>
      <Composition
        id="WhatIsGitHub"
        component={MyComposition}
        durationInFrames={5400}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          durations: [450, 600, 600, 600, 750, 750, 750, 450, 450],
        }}
        calculateMetadata={calculateMetadata}
      />
    </>
  );
};

