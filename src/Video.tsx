import React, { useState, useEffect, useRef } from "react";
import { AbsoluteFill, Video } from "remotion";
import VideoUploader from "./components/VideoUploader";
import CaptionGenerator from "./components/CaptionGenerator";

// Load your JSON transcription
const rawData = require("../12.json");

// Convert segments to { start, end, text } format
const captionData = rawData.segments.map((s: any) => ({
    start: s.start,
    end: s.end,
    text: s.text.trim(),
}));

interface Caption {
    start: number; // in seconds
    end: number;   // in seconds
    text: string;
}

const MyVideo: React.FC = () => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [captions, setCaptions] = useState<Caption[]>([]);
    const [currentCaption, setCurrentCaption] = useState<string>("");
    const videoRef = useRef<HTMLVideoElement | null>(null);

    // Initialize captions from JSON
    useEffect(() => {
        if (captionData.length) setCaptions(captionData);
    }, []);

    // Sync captions with video time
    useEffect(() => {
        if (!videoRef.current) return;

        const interval = setInterval(() => {
            const currentTime = videoRef.current?.currentTime || 0;
            const activeCaption = captions.find(
                (c) => currentTime >= c.start && currentTime <= c.end
            );
            setCurrentCaption(activeCaption ? activeCaption.text : "");
        }, 200); // check every 200ms

        return () => clearInterval(interval);
    }, [captions]);

    return (
        <AbsoluteFill
            className="bg-black items-center justify-center"
            style={{ position: "relative" }}
        >
            {!videoFile ? (
                <VideoUploader onUpload={setVideoFile} />
            ) : (
                <>
                    <Video
                        ref={videoRef}
                        src={URL.createObjectURL(videoFile)}
                        style={{
                            width: "80%",
                            height: "auto",
                            zIndex: 1,
                            position: "relative",
                        }}
                    />

                    {/* Caption overlay */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: 50,
                            width: "100%",
                            textAlign: "center",
                            fontSize: 24,
                            fontFamily: "Noto Sans, Arial, sans-serif",
                            color: "limegreen",
                            textShadow: "2px 2px 4px black",
                            padding: "0 20px",
                            zIndex: 2,
                        }}
                    >
                        {currentCaption}
                    </div>

                    {/* CaptionGenerator button/trigger */}
                    <div style={{ position: "absolute", top: 10, right: 10, zIndex: 3 }}>
                        <CaptionGenerator videoFile={videoFile} onCaptions={setCaptions} />
                    </div>
                </>
            )}
        </AbsoluteFill>
    );
};

export default MyVideo;
