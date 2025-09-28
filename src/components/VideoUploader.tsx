import React, { ChangeEvent } from "react";

interface Props {
    onUpload: (file: File) => void; // <- must match File type
}

const VideoUploader: React.FC<Props> = ({ onUpload }) => {
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]); // send File, not string
        }
    };

    return (
        <div style={{ textAlign: "center", margin: 20 }}>
            <input type="file" accept="video/*" onChange={handleFileChange} />
        </div>
    );
};

export default VideoUploader;
