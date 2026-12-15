# 南师随园 · 秋去雪来

95 秒，30 fps，2850 帧。配乐为 38 小节的 6/8 拍。打开根目录的「随园·循环播放.html」循环播放。M 切换声音，F 切换全屏。线上使用 docs/film.mp4 轻量预览，离线优先查找根目录的 4K 和 1080p 影片。

- 0–10 秒，一号门由秋晨转入雪夜。
- 10–30 秒，从草坪上空到校训石和灯影，再从银杏枝下看 100 号楼与飞鸟。
- 30–42.5 秒，绕过 100 号楼正面并升高。
- 42.5–57.5 秒，越过屋檐俯瞰德风园，临水看折桥、水鸟与建筑倒影。
- 57.5–75 秒，中轴向西扫过，转至北向全景。标注从三维坐标投影。
- 75–87.5 秒，从全景连续下降到一号门。
- 87.5–95 秒，回到秋晨，衔接第一帧。

## 重新导出

在项目根目录执行。需要 Node.js、本机安装的 Chrome、支持 WebGL 2 和 WebCodecs H.264 编码的图形环境、带 libx264 的 FFmpeg。建议先试拍，再渲染全片。脚本会覆盖同名产物，中间文件存入 film/work。建议预留 4 GB 以上空间。

```sh
npm ci
node film/render.mjs proof 1 0 15 29 43 55 70 75 81 87.5 94.966
node film/render.mjs nnu 3
node film/music.mjs
FFMPEG=ffmpeg sh film/finish.sh
node film/render.mjs posters 3
node film/check.mjs
```

`track.js` 控制镜头、季节和标注，`shot.js` 驱动模型，`composite.js` 合成界面与输出帧，`posters.js` 提供 18 张场景与 6 款封面。倍率 3 对应横版 3840 × 2160。需要替换线上预览时可执行以下命令。

```sh
ffmpeg -i 南师随园·秋去雪来-1080p.mp4 -vf scale=960:540:flags=lanczos -c:v libx264 -crf 24 -maxrate 1800k -bufsize 3600k -c:a aac -b:a 128k -movflags +faststart docs/film.mp4
```

原作 [@changzhuo0200](https://github.com/changzhuo0200/nnu-suiyuan)。署名与第三方材料范围见 [项目许可说明](../README.md#署名与许可)。
