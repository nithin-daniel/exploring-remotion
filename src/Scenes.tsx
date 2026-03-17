import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import React from "react";

// Helper for typewriter text
const AnimatedText: React.FC<{ text: string, delay?: number }> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const charactersToShow = Math.floor(
    interpolate(frame - delay, [0, 30], [0, text.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  return <span>{text.slice(0, charactersToShow)}</span>;
};

// HELPER FOR SCENE TITLE
const SceneTitle: React.FC<{ title: string, delay?: number, color?: string }> = ({ title, delay = 0, color = "#58a6ff" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <h2 style={{
      fontSize: "80px",
      fontWeight: "bold",
      position: "absolute",
      top: "100px",
      color,
      opacity,
      transform: `translateY(${interpolate(y, [0, 1], [50, 0])}px)`
    }}>
      {title}
    </h2>
  );
};

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const titleOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subtitleOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const logoScale = spring({ frame: frame - 120, fps, config: { damping: 10 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{
        fontSize: "140px",
        fontWeight: "bold",
        margin: 0,
        transform: `translateY(${interpolate(titleY, [0, 1], [50, 0])}px)`,
        opacity: titleOpacity,
        background: "linear-gradient(90deg, #79c0ff, #d2a8ff)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }}>
        What is GitHub?
      </h1>
      <p style={{
        fontSize: "60px",
        color: "#8b949e",
        marginTop: "30px",
        opacity: subtitleOpacity,
      }}>
        <AnimatedText text="The home for all developers" delay={60} />
      </p>
      <div style={{
        marginTop: "80px",
        transform: `scale(${logoScale})`,
        opacity: interpolate(frame, [120, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        backgroundColor: "white",
        borderRadius: "50%",
        padding: "10px",
        display: "flex",
      }}>
        <Img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" style={{ width: "200px", height: "200px" }} />
      </div>
    </AbsoluteFill>
  );
};

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const box1Y = spring({ frame: frame - 60, fps, config: { damping: 12 } });
  const box2Y = spring({ frame: frame - 120, fps, config: { damping: 12 } });
  const box3Y = spring({ frame: frame - 180, fps, config: { damping: 12 } });
  const explosionScale = spring({ frame: frame - 300, fps, config: { damping: 8, mass: 1.5, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <SceneTitle title="Working Without Version Control..." color="#ff7b72" delay={10} />
      
      <div style={{ display: "flex", gap: "50px", marginTop: "100px" }}>
        <FileBox text="project_final.zip" y={box1Y} />
        <FileBox text="project_final_v2.zip" y={box2Y} />
        <FileBox text="project_USE_THIS.zip" y={box3Y} />
      </div>

      <div style={{
        position: "absolute",
        bottom: "150px",
        fontSize: "200px",
        transform: `scale(${explosionScale})`,
        opacity: interpolate(frame, [300, 310], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        textShadow: "0 0 50px rgba(255, 123, 114, 0.8)",
      }}>
        💥 Chaos! 💥
      </div>
    </AbsoluteFill>
  );
};

const FileBox: React.FC<{ text: string, y: number }> = ({ text, y }) => (
  <div style={{
    width: "350px",
    height: "250px",
    backgroundColor: "#161b22",
    border: "2px solid #30363d",
    borderRadius: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "30px",
    fontWeight: "bold",
    color: "#c9d1d9",
    transform: `translateY(${interpolate(y, [0, 1], [100, 0])}px)`,
    opacity: y,
    textAlign: "center",
    padding: "20px",
  }}>
    {text}
  </div>
);

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame: frame - 30, fps, config: { damping: 14 } });
  
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <SceneTitle title="The Solution: Git" color="#3fb950" delay={10} />
      
      <div style={{
        transform: `scale(${scale})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#161b22",
        border: "1px solid #30363d",
        borderRadius: "24px",
        padding: "80px",
        marginTop: "100px",
      }}>
        <div style={{ fontSize: "150px" }}>📸</div>
        <p style={{ fontSize: "60px", color: "#e6edf3", textAlign: "center", maxWidth: "800px" }}>
          Git takes snapshots of your project over time.
        </p>
      </div>
    </AbsoluteFill>
  );
};

export const CloudScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame: frame - 30, fps, config: { damping: 14 } });
  const floatY = Math.sin(frame / 15) * 20;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <SceneTitle title="Enter GitHub..." color="#a371f7" delay={10} />
      
      <div style={{
        transform: `scale(${scale}) translateY(${floatY}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#161b22",
        border: "1px solid #30363d",
        borderRadius: "24px",
        padding: "80px",
        marginTop: "100px",
        boxShadow: "0 0 100px rgba(163, 113, 247, 0.2)",
      }}>
        <div style={{ fontSize: "150px" }}>☁️</div>
        <p style={{ fontSize: "60px", color: "#e6edf3", textAlign: "center", maxWidth: "800px" }}>
          GitHub hosts your Git repositories in the cloud.
        </p>
      </div>
    </AbsoluteFill>
  );
};

export const RepoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconScale = spring({ frame: frame - 60, fps, config: { damping: 10 } });
  
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <SceneTitle title="Key Concept: Repositories" color="#58a6ff" delay={10} />
      <div style={{ width: "80%", display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "100px" }}>
        <div style={{ fontSize: "300px", transform: `scale(${iconScale})` }}>🗂️</div>
        <div style={{ width: "50%", fontSize: "50px", color: "#8b949e" }}>
          <p><AnimatedText text="A repository (or repo) is your project folder." delay={90} /></p>
          <p><AnimatedText text="It contains all files, folders, and history." delay={150} /></p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BranchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mainBranchX = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const sideBranchY = spring({ frame: frame - 120, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <SceneTitle title="Key Concept: Branches" color="#3fb950" delay={10} />
      
      <div style={{ position: "relative", width: "1000px", height: "400px", marginTop: "150px" }}>
        {/* Main Branch */}
        <div style={{
          position: "absolute", top: "50%", left: 0, width: `${interpolate(mainBranchX, [0, 1], [0, 1000])}px`,
          height: "20px", backgroundColor: "#58a6ff", borderRadius: "10px",
        }} />
        <div style={{ position: "absolute", top: "40%", left: "950px", fontSize: "40px", color: "#58a6ff", opacity: mainBranchX }}>main</div>
        
        {/* Side Branch */}
        <div style={{
          position: "absolute", top: "50%", left: "300px", width: "400px", height: "20px",
          backgroundColor: "#3fb950", borderRadius: "10px", transformOrigin: "left",
          transform: `rotate(-30deg) scaleX(${sideBranchY})`, opacity: sideBranchY
        }} />
        <div style={{ position: "absolute", top: "10%", left: "650px", fontSize: "40px", color: "#3fb950", opacity: sideBranchY }}>feature-branch</div>
      </div>
      
      <p style={{ fontSize: "50px", color: "#8b949e", position: "absolute", bottom: "100px", opacity: interpolate(frame, [180, 200], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        Work on new features safely without breaking the main code.
      </p>
    </AbsoluteFill>
  );
};

export const PRScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prScale = spring({ frame: frame - 30, fps, config: { damping: 14 } });
  
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <SceneTitle title="Pull Requests (PRs)" color="#a371f7" delay={10} />
      
      <div style={{
        transform: `scale(${prScale})`,
        backgroundColor: "#161b22",
        border: "1px solid #30363d",
        borderRadius: "24px",
        padding: "60px",
        marginTop: "100px",
        width: "900px"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "30px" }}>
          <div style={{ color: "#3fb950", fontSize: "50px" }}>✅</div>
          <h3 style={{ margin: 0, fontSize: "50px" }}>Add new login page</h3>
        </div>
        <div style={{ backgroundColor: "#21262d", padding: "30px", borderRadius: "10px", color: "#8b949e", fontSize: "40px" }}>
          <AnimatedText text="Hey team, I've built the new login page. Please review my code!" delay={60} />
        </div>
        <div style={{ display: "flex", gap: "20px", marginTop: "40px" }}>
          <div style={{ padding: "20px 40px", backgroundColor: "#238636", color: "white", borderRadius: "10px", fontSize: "30px", fontWeight: "bold" }}>Review Changes</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const OpenSourceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <SceneTitle title="Open Source Community" color="#f1e05a" delay={10} />
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "50px", marginTop: "150px" }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{
            width: "300px", height: "150px", backgroundColor: "#161b22", borderRadius: "15px",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "60px",
            transform: `scale(${spring({ frame: frame - (60 + i * 15), fps, config: { damping: 12 } })})`
          }}>
            {["🌍", "👩‍💻", "👨‍💻", "🚀"][i]}
          </div>
        ))}
      </div>
      
      <p style={{ fontSize: "50px", color: "#8b949e", position: "absolute", bottom: "100px", opacity: interpolate(frame, [150, 170], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        Collaborate with millions of developers globally.
      </p>
    </AbsoluteFill>
  );
};

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoY = spring({ frame, fps, config: { damping: 10 } });
  const textOpacity = interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", fontFamily: "system-ui, sans-serif" }}>
      <div style={{
        display: "flex", justifyContent: "center", alignItems: "center",
        width: "300px", height: "300px",
        transform: `translateY(${interpolate(logoY, [0, 1], [150, 0])}px)`,
        backgroundColor: "white", borderRadius: "50%",
      }}>
        <Img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" style={{ width: "220px", height: "220px" }} />
      </div>
      <h2 style={{ fontSize: "100px", marginTop: "80px", opacity: textOpacity, color: "#c9d1d9", fontWeight: "bold" }}>
        Start building today!
      </h2>
      <p style={{ fontSize: "40px", marginTop: "20px", opacity: textOpacity, color: "#8b949e" }}>
        github.com
      </p>
    </AbsoluteFill>
  );
};
