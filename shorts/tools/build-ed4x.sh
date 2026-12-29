#!/usr/bin/env bash
# 重建 ed-intro 用的拼接原片 shorts/src/ed4x.mp4（需要 shorts/src/ed4.mp4、ed3.mp4）
set -e; cd "$(dirname "$0")/../src"; T=$(mktemp -d); E="-c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -ac 2"
ffmpeg -v error -y -ss 75 -i ed4.mp4 -frames:v 1 $T/p.png; ffmpeg -v error -y -ss 100 -i ed4.mp4 -frames:v 1 $T/e.png
ffmpeg -v error -y -loop 1 -i $T/p.png -f lavfi -i anullsrc=r=48000:cl=stereo -t 10 $E $T/0.mp4
ffmpeg -v error -y -i ed4.mp4 -t 143.2 $E $T/1.mp4
ffmpeg -v error -y -ss 25 -i ed3.mp4 -t 40 $E $T/2.mp4
ffmpeg -v error -y -ss 160 -i ed3.mp4 -t 25 $E $T/3.mp4
ffmpeg -v error -y -loop 1 -i $T/e.png -f lavfi -i anullsrc=r=48000:cl=stereo -t 7 $E $T/4.mp4
for i in 0 1 2 3 4; do echo "file '$T/$i.mp4'"; done > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy ed4x.mp4; rm -rf $T
