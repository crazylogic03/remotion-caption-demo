import json
import re

# Input and output files
srt_file = "12.srt"      # your Whisper output file
json_file = "captions.json"

captions = []

with open(srt_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Split by blocks
blocks = re.split(r'\n\n', content.strip())

for block in blocks:
    lines = block.split('\n')
    if len(lines) >= 3:
        # lines[0] is index
        times = lines[1]
        start_time, end_time = times.split(' --> ')
        text = ' '.join(lines[2:])
        captions.append({
            'start': start_time,
            'end': end_time,
            'text': text
        })

# Save to JSON
with open(json_file, 'w', encoding='utf-8') as f:
    json.dump(captions, f, ensure_ascii=False, indent=2)

print(f"Converted {srt_file} to {json_file} ✅")

