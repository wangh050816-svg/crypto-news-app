# 第三方技能來源（2026-12 匯入）

| 技能資料夾 | 來源 | 授權 |
|---|---|---|
| hyperframes、hyperframes-cli、hyperframes-registry、media-use、style-sampling、reverse-any-video、slideshow、figma、remotion-to-hyperframes、agent-wrapped、hf-*（motion-doctrine、captions-overlay、seam-craft、cut-the-curve、changelog-video、oversized-cursor） | github.com/heygen-com/hyperframes | Apache 2.0（style-sampling、reverse-any-video 需 HyperFrames Pro） |
| remotion-* | github.com/remotion-dev/skills | Remotion 授權：個人／3 人以下公司免費，以上需 Company License |
| video-use、manim-video | github.com/browser-use/video-use | MIT（轉錄預設用 ElevenLabs，可改本機 Whisper） |
| video-shotcraft | github.com/Vincentwei1021/video-shotcraft | Apache 2.0；附剪映（CapCut 中國版）工程匯出 |

沒有匯入：video-shotcraft 的 Mixkit BGM（授權不允許再散布）、demo/gallery 影片；模板音效 mp3 已 gitignore（多數授權待查，發布前請換成可查來源）。
hyperframes 技能啟動時會送一則使用紀錄到 HeyGen：未經使用者同意不要送。

## 2026-12-29 加入（來源：理工威森〈5 個 skill，讓 Claude 變成你的剪輯師〉、雲溪〈做视频，装这 6 个 Skills 就够了〉）

| 技能 | 來源 | 授權 | 是否進 git |
|---|---|---|---|
| `ffmpeg-skill` | npm `ffmpeg-skill`（kajisho5/ffmpeg-skill）5.5.2 | MIT（LICENSE 附在資料夾） | ✅ 只放 SKILL.md；程式用 `npx -y ffmpeg-skill` 執行時下載 |
| `watch` | bradautomates/claude-video `skills/watch` 0.3.2 | MIT（LICENSE 附在資料夾） | ✅ |
| `best-take`、`style-copy`、`wai`、`wilson-kit-extras` | 理工威森學員包 edit-skills-kit-v2.zip | 未標授權 | ❌ 不轉散布；跑 `shorts/tools/fetch-wilson-kit.sh` 從原作者網站下載 |

沒裝：**OpenMontage**（AGPL-3.0，要串多家付費服務，功能和 cine_render 重疊）。注意 GitHub 上有名稱相近的「OpenMontage-desktop」下載倉庫，非官方，不要用。
