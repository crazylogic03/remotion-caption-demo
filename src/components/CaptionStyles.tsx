import React from "react";
import { AbsoluteFill } from "remotion";

interface Props {
    captions: string[];
    preset: string;
    onChangePreset: (preset: string) => void;
}

const CaptionStyles: React.FC<Props> = ({ captions, preset, onChangePreset }) => {
    return (
        <AbsoluteFill>
            <div style={{ position: "absolute", top: 20, left: 20 }}>
                <select
                    value={preset}
                    onChange={(e) => onChangePreset(e.target.value)}
                    style={{ padding: "5px" }}
                >
                    <option value="bottom">Bottom Center</option>
                    <option value="top">Top Bar</option>
                    <option value="karaoke">Karaoke Style</option>
                </select>
            </div>

            {captions.map((line, i) => {
                if (preset === "bottom") {
                    return (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                bottom: 40,
                                width: "100%",
                                textAlign: "center",
                                fontSize: 32,
                                color: "white",
                                textShadow: "2px 2px 4px black",
                                fontFamily: "Noto Sans, Noto Sans Devanagari, sans-serif",
                            }}
                        >
                            {line}
                        </div>
                    );
                }

                if (preset === "top") {
                    return (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                top: 0,
                                width: "100%",
                                background: "rgba(0,0,0,0.6)",
                                color: "yellow",
                                padding: "10px",
                                fontSize: 24,
                                textAlign: "center",
                            }}
                        >
                            {line}
                        </div>
                    );
                }

                if (preset === "karaoke") {
                    return (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                bottom: 80,
                                width: "100%",
                                textAlign: "center",
                                fontSize: 36,
                                background: "linear-gradient(to right, #22c55e, #3b82f6)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                fontWeight: "bold",
                            }}
                        >
                            {line}
                        </div>
                    );
                }

                return null;
            })}
        </AbsoluteFill>
    );
};

export default CaptionStyles;
