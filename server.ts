import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import { execFile } from "child_process";
import path from "path";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });
app.use(cors());

app.post("/api/captions", upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const tempFilePath = path.join(__dirname, `temp-${Date.now()}.mp4`);
    fs.writeFileSync(tempFilePath, req.file.buffer);

    execFile("./whisper.cpp/main", ["-f", tempFilePath, "-otxt"], (err, stdout, stderr) => {
        fs.unlinkSync(tempFilePath);

        if (err) {
            console.error("Error generating captions:", err);
            return res.status(500).json({ error: "Failed to generate captions" });
        }

        const lines = stdout
            .split(/\n/)
            .map(line => line.trim())
            .filter(Boolean);

        res.json({ captions: lines });
    });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
