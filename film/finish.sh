#!/bin/sh
set -eu
F=${FFMPEG:-film/work/node_modules/@ffmpeg-installer/darwin-arm64/ffmpeg}
name=南师随园·秋去雪来
"$F" -hide_banner -loglevel error -y -framerate 30 -i film/work/nnu.264 -f f32le -ar 48000 -ac 2 -i film/work/score.f32 -c:v copy -video_track_timescale 30000 -c:a aac -b:a 256k -metadata title="$name · 随园校区" -movflags +faststart "$name-4K.mp4"
"$F" -hide_banner -loglevel error -y -i "$name-4K.mp4" -vf scale=1920:1080:flags=lanczos -c:v libx264 -crf 16 -preset fast -threads 7 -pix_fmt yuv420p -video_track_timescale 30000 -c:a copy -movflags +faststart "$name-1080p.mp4"
