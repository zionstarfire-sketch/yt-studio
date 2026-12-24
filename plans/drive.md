# Google Drive workflow (B)

Claude reads the owner's Drive through the Google Drive connector (and `gdown` for big downloads).

| Folder | ID | Used for |
|---|---|---|
| Physiology (main) | 1OU7XfyXKWeoMKYYVqOlvjLf1qQ_e_6ZG | parent of everything below |
| Voice overs | 1Gaeke4k7dEASd3veKfh-OX0Yg9eS8Wus | owner's recordings (long takes, teleprompter zips, fix files) |
| V1-V40 | 1b0pm97kbdPLlH02bi80ea6odT04X1657 | Flow clips |
| Thumbnails | 1Bn6PxP25KL6NL3lzFvyIaiv7VBzyUfeF | thumbnails |
| Ready to upload (from Claude) | 1LyshM4bX-cRsnvCswLxvRTyQTSf_jhHN | Claude → owner: upload packages (Google Docs), thumbnails |

- **New files:** at each check-in Claude searches `'<folder>' in ancestors and modifiedTime > '<last check>'`, downloads new recordings into `videos/<f>/voice/raw/` (teleprompter zips unzip into `voice/raw/lines/`) and clips into `videos/<f>/clips/`, then runs align / installs clips. Last check time: `renders/state/drive-last-check` (not committed).
- **Name files so Claude knows the video:** `V5 water take1.m4a`, `V5 water lines.zip`, `V5 fix-vo07-3.m4a`. Clips: `V5 shot03.mp4`.
- **Limit:** the connector uploads only files up to ~7 MB, so finished videos and Shorts still come through chat; the Drive folder gets the text packages and thumbnails.
