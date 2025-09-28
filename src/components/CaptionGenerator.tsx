import React, { useEffect } from "react";

interface Caption {
    start: number;
    end: number;
    text: string;
}

interface Props {
    videoFile: File;
    onCaptions: (captions: Caption[]) => void; // now passes Caption[]
}

const CaptionGenerator: React.FC<Props> = ({ videoFile, onCaptions }) => {
    useEffect(() => {
        const formData = new FormData();
        formData.append("file", videoFile);

        fetch("http://localhost:3001/api/captions", {
            method: "POST",
            body: formData,
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.captions && Array.isArray(data.captions)) {
                    onCaptions(data.captions); // pass full array
                }
            })
            .catch((err) => console.error("Error fetching captions:", err));
    }, [videoFile, onCaptions]);

    return null;
};

export default CaptionGenerator;
