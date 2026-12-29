#!/usr/bin/env bash
# 重建 ed-intro 用的拼接原片 shorts/src/ed1x.mp4（需要 shorts/src/ed1.mp4、ed3.mp4）
#   0–9（之後全部 −1）開場：ed1 157s 那格靜止，無聲（創始人卡）
#   10–46    ed1 60–96s
#   46–106   ed1 96–156s 的聲音＋157s 那格完整盤面（原片這段盤面被捲到最上面）
#   106–120  ed1 156–170s
#   120–155  ed3 30–65s（三買、一二三買各針對什麼）
#   154–160.2 結尾：同一格靜止，無聲（致敬卡）
# 時間換算：ed1 秒數 −51；ed3 秒數 +89
set -e; cd "$(dirname "$0")/../src"; T=$(mktemp -d); E="-c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -ac 2"
ffmpeg -v error -y -ss 157 -i ed1.mp4 -frames:v 1 $T/s.png
ffmpeg -v error -y -loop 1 -i $T/s.png -f lavfi -i anullsrc=r=48000:cl=stereo -t 9 $E $T/0.mp4
ffmpeg -v error -y -ss 60 -i ed1.mp4 -t 36 $E $T/1a.mp4
ffmpeg -v error -y -loop 1 -i $T/s.png -ss 96 -i ed1.mp4 -map 0:v -map 1:a -t 60 $E $T/1b.mp4
ffmpeg -v error -y -ss 156 -i ed1.mp4 -t 14 $E $T/1c.mp4
ffmpeg -v error -y -ss 30 -i ed3.mp4 -t 35 -vf "drawbox=x=950:y=186:w=572:h=126:color=0x292C37:t=fill,drawbox=x=650:y=344:w=268:h=48:color=0x292C37:t=fill,drawbox=x=276:y=214:w=92:h=54:color=0x292C37:t=fill" $E $T/2.mp4   # 蓋掉浮動工具列和「(類二買)」標題
ffmpeg -v error -y -loop 1 -i $T/s.png -f lavfi -i anullsrc=r=48000:cl=stereo -t 6.2 $E $T/3.mp4
for i in 0 1a 1b 1c 2 3; do echo "file '$T/$i.mp4'"; done > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy ed1x.mp4; rm -rf $T
