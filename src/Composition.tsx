import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
} from "remotion";
import React from "react";

const TitleScene: React.FC<{ title: string; subtitle: string }> = ({
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animate the title coming from bottom and fading in
  const titleY = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12 },
  });
  
  const titleOpacity = interpolate(frame, [10, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animate the subtitle finding in later
  const subtitleOpacity = interpolate(frame, [30, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0d1117",
        color: "white",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "120px",
          fontWeight: "bold",
          margin: 0,
          transform: `translateY(${interpolate(titleY, [0, 1], [50, 0])}px)`,
          opacity: titleOpacity,
          background: "linear-gradient(90deg, #79c0ff, #d2a8ff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </h1>
      <p
        style={{
          fontSize: "50px",
          color: "#8b949e",
          marginTop: "30px",
          opacity: subtitleOpacity,
          maxWidth: "80%",
          textAlign: "center",
        }}
      >
        {subtitle}
      </p>
    </AbsoluteFill>
  );
};

const FeatureScene: React.FC<{ feature: string; description: string }> = ({ feature, description }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 14 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0d1117",
        color: "white",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#161b22",
          border: "1px solid #30363d",
          borderRadius: "24px",
          padding: "80px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ fontSize: "100px", marginBottom: "20px" }}>🌟</div>
        <h2 style={{ fontSize: "80px", margin: "0 0 20px 0", color: "#e6edf3" }}>
          {feature}
        </h2>
        <p style={{ fontSize: "40px", color: "#8b949e", margin: 0, textAlign: "center", maxWidth: "800px", lineHeight: "1.4" }}>
          {description}
        </p>
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoY = spring({
    frame,
    fps,
    config: { damping: 10 },
  });

  const textOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0d1117",
        color: "white",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div 
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "200px",
          height: "200px",
          transform: `translateY(${interpolate(logoY, [0, 1], [100, 0])}px)`,
          backgroundColor: "white",
          borderRadius: "50%",
        }}
      >
        <Img
          src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
          alt="GitHub Logo"
          style={{
            width: "140px",
            height: "140px",
          }}
        />
      </div>
      <h2
        style={{
          fontSize: "60px",
          marginTop: "50px",
          opacity: textOpacity,
          color: "#c9d1d9",
        }}
      >
        Start building today!
      </h2>
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  const { fps } = useVideoConfig();
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117" }}>
      <Sequence durationInFrames={fps * 3}>
        <TitleScene 
          title="What is GitHub?" 
          subtitle="The home for all developers." 
        />
      </Sequence>
      
      <Sequence from={fps * 3} durationInFrames={fps * 3}>
        <FeatureScene 
          feature="Version Control" 
          description="Track every change to your code with Git, securely stored in the cloud." 
        />
      </Sequence>
      
      <Sequence from={fps * 6} durationInFrames={fps * 3}>
        <FeatureScene 
          feature="Collaboration" 
          description="Work together with millions of developers across the globe via Pull Requests." 
        />
      </Sequence>
      
      <Sequence from={fps * 9} durationInFrames={fps * 3}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
