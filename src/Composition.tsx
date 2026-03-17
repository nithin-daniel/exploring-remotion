import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import {
  IntroScene,
  ProblemScene,
  SolutionScene,
  CloudScene,
  RepoScene,
  BranchScene,
  PRScene,
  OpenSourceScene,
  OutroScene,
} from "./Scenes";

export const MyComposition = ({ durations }: { durations: number[] }) => {
  const scenes = [
    { component: IntroScene, frames: durations[0], audio: "voices/SC1.mp3" },
    { component: ProblemScene, frames: durations[1], audio: "voices/SC2.mp3" },
    { component: SolutionScene, frames: durations[2], audio: "voices/SC3.mp3" },
    { component: CloudScene, frames: durations[3], audio: "voices/SC4.mp3" },
    { component: RepoScene, frames: durations[4], audio: "voices/SC5.mp3" },
    { component: BranchScene, frames: durations[5], audio: "voices/SC6.mp3" },
    { component: PRScene, frames: durations[6], audio: "voices/SC7.mp3" },
    { component: OpenSourceScene, frames: durations[7], audio: "voices/SC8.mp3" },
    { component: OutroScene, frames: durations[8], audio: "voices/SC9.mp3" },
  ];

  let currentStart = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117" }}>
      {scenes.map((scene, i) => {
        const start = currentStart;
        currentStart += scene.frames;
        const SceneComponent = scene.component;
        return (
          <Sequence key={i} from={start} durationInFrames={scene.frames}>
            <SceneComponent />
            <Audio src={staticFile(scene.audio)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

