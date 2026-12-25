# 南师随园 · 秋去雪来

[进入三维校园](https://changzhuo0200.github.io/nnu-suiyuan/)　·　[横版短片](https://changzhuo0200.github.io/nnu-suiyuan/随园·循环播放.html?layout=wide)　·　[竖版短片](https://changzhuo0200.github.io/nnu-suiyuan/随园·循环播放.html?layout=portrait)　·　[查找楼栋](https://changzhuo0200.github.io/nnu-suiyuan/平面核对.html)　·　[下载源码与离线版](https://github.com/changzhuo0200/nnu-suiyuan/archive/refs/heads/main.zip)

[![南师随园，秋去雪来](docs/cover.jpg)](https://changzhuo0200.github.io/nnu-suiyuan/)

从宁海路走进一号门，穿过银杏下的大草坪，绕到 100 号楼背后的德风园。试着在同一个机位等到雪落、窗灯亮起。这里用 Three.js、GLSL 和 Web Audio 重建了南京师范大学随园校区的室外空间。个人作品，供体验与建模学习，未经学校官方认证。

| [校训石 · 灯影](https://changzhuo0200.github.io/nnu-suiyuan/#view=44) | [德风园 · 檐上](https://changzhuo0200.github.io/nnu-suiyuan/#view=45) | [银杏树下](https://changzhuo0200.github.io/nnu-suiyuan/#view=46) |
|---|---|---|
| ![雪夜的校训石](docs/view13.jpg) | ![从屋檐俯看池塘](docs/view14.jpg) | ![银杏下望向100号楼](docs/view15.jpg) |

影片开场沿一号门到大草坪连续飞行 15 秒。可在网页中停留于 [梧桐灯火](https://changzhuo0200.github.io/nnu-suiyuan/#view=47)、[林荫秋径](https://changzhuo0200.github.io/nnu-suiyuan/#view=48) 或 [校训初雪](https://changzhuo0200.github.io/nnu-suiyuan/#view=49)。这三个机位自带光照和季节预设，落位后仍可手动调整。

## 离线体验

解压下载的 ZIP，双击根目录的 `index.html`。需支持 WebGL 2 的浏览器，建议开启硬件加速。场景、音乐与笔画材质已打包，无需联网或安装开发工具。声音默认关闭。性能较低时可缩小窗口或打开 [无树模式](https://changzhuo0200.github.io/nnu-suiyuan/?buildings)。影片、配乐与海报可按 [制作说明](film/README.md) 重新渲染。

## 复查西区

从地点菜单选「西区 · 俯瞰」，可直接看上方的跑道与球场、左侧的田家炳楼群和右侧的二号门。也可跳至 [西区俯瞰](https://changzhuo0200.github.io/nnu-suiyuan/#view=35)、[田家炳楼群](https://changzhuo0200.github.io/nnu-suiyuan/#view=32)、[二号门](https://changzhuo0200.github.io/nnu-suiyuan/#view=33)、[电教楼篮球场](https://changzhuo0200.github.io/nnu-suiyuan/#view=23) 或 [体育区](https://changzhuo0200.github.io/nnu-suiyuan/#view=34)。靠近并面向建筑时会短暂浮现名称。场景下方的菜单保留上一次选择的地点。

[公开轮廓数据](公开轮廓核对/data/campus.geojson) 保留原始地理坐标，可在 QGIS 中单独加载，和示意图分开比对。地图数据来自 [© OpenStreetMap contributors，ODbL 1.0](https://www.openstreetmap.org/copyright)，地形参考 [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)。

## 先走一遍

右下角的导览从宁海路一号门出发，经梧桐大道、大草坪北边、红廊和德风园折桥，沿中轴上台阶，抵达文学院。沿途在随园石、旧址碑、校训石、草坪、红廊、池畔、临水面和文学院前停看。按暂停、人形、拖动视野或按移动键可随时接管。按「继续」回到刚才的路线位置，再从那里走。路线沿模型路径设计，约 408 米，不用于实地导航。

点击人形按钮或按 F 切换第一人称。拖动环顾，WASD 或方向键行走，Shift 加速，滚轮可向前后微移。触屏用左下摇杆移动，另一只手拖动画面。按 Esc 或再次点击人形按钮回到环绕模式。用地点菜单跳转到另一个位置后可以重新进入步行。

### 两季展示

在任意视角点右上角的摄像机，保留当前机位看深秋与初雪交替。点「运镜」沿一号门、梧桐大道、校训石、大草坪、红廊、池心、100 号楼背面、文苑石阶、文学院和草坪上空依次看十个镜头。展示时静置三秒隐藏控件，移动指针可唤回，拖动或按 Esc 可结束。

导览、步行或展示时，点击右上角倍速可在 1×、1.25×、1.5×、2× 间循环。音乐有独立节拍，初雪时节奏放缓，高音泛音更明显。右上角点声波图标开始或停止音乐。

[入口随园石](https://changzhuo0200.github.io/nnu-suiyuan/#view=36) · [校训石](https://changzhuo0200.github.io/nnu-suiyuan/#view=37) · [池心小亭](https://changzhuo0200.github.io/nnu-suiyuan/#view=38) · [临水面](https://changzhuo0200.github.io/nnu-suiyuan/#view=39) · [体育馆](https://changzhuo0200.github.io/nnu-suiyuan/#view=40) · [四号门生活区](https://changzhuo0200.github.io/nnu-suiyuan/#view=41) · [书友坊](https://changzhuo0200.github.io/nnu-suiyuan/#view=42) · [文学院坡道](https://changzhuo0200.github.io/nnu-suiyuan/#view=43)

## 按图查看

[平面核对](https://changzhuo0200.github.io/nnu-suiyuan/平面核对.html) 把建筑主体轮廓叠在根据模型数据绘制的道路和场地底图上，可以搜索楼号、点选位置、开关轮廓、查看导览线与主要梯段，再跳转到三维场景。勾选「隐藏树木」可先检查建筑和道路。请将两个 HTML 放在同一目录。

[校区对照表](校区对照表.md) 列出 115 个位置，包含楼栋、附楼、校门、园林和场地。部分无名建筑按相对位置标识。示意图以北向上，卡通图以西向上，三维空间以一号门至 100 号楼的方向为纵轴。位置按 1585 像素宽的校区平面图描取，用另一张校区图的比例尺估算距离。卡通图主要用来复核楼群关系和体量。

## 漫游

- 左下角可选 50 个视角，输入楼号或名称可搜索更多位置。全景中点选校园可以飞到附近。右下角指南针返回大草坪。
- 拖动旋转，右键拖动平移，滚轮向指针所在位置靠近，双击聚焦。触屏可单指旋转、双指缩放或平移。
- 轻扫落叶或枝叶，试试不同方向与速度。在德风园点水面看涟漪，点草坪惊起鸟群，点建筑立面改变附近窗光。
- 底部切换深秋和初雪。右上角可切换暮色、音乐和全屏。环绕时用左右键选择地点，Home 复位，S 换季，R 重播生长，M 控制音乐。

## 资料与取舍

[实景核对](实景核对.md) 记录了照片、航拍与全景录屏中的主要线索和时间点。相对标高以影像里的坡向、平台和公开地形样本估算。以大草坪为零，模型中一号门为 −3.25 米，中大楼平台为 +10.07 米，西大楼为 +14.47 米。初雪保留完整叶冠。校训石使用照片中分离的原笔迹，配以暗红色。正门题字从所给的照片中提取笔画遮罩，改用低饱和度浅金色。其余主要牌匾优先调用本机楷体，无楷体时字体外观会有差异。

一号门、大草坪、100 号楼、文学院、连廊、紫藤阁和池岸等主要参照用户提供的近景照片。定位参照[校区图](https://www.njnu.edu.cn/images/suiyuan-map.png)，核对页由代码重绘。历史楼群与地点另参照[江苏广电对随园修缮的报道](https://news.jstv.com/a/20220909/615a0eabd97b469383a76ebc8a0352fb.shtml)、[大草坪与 100 号楼报道](https://news.jstv.com/a/20200910/d718f037da514bbb85a0d3b11c995cfa.shtml)和[南师学工的校园游览路线](https://xyh.univs.cn/a/xyh_xyh_nsxg/250411/1999130.shtml)。

这是一件校园外景作品。未逐栋取得实测尺寸和四面照片。田家炳教育书院、新传院和心理学院重点参照临路门面。食堂、宿舍和配楼等的层数、开窗和立面仍有推演，部分历史楼共用构件。道路宽度、连廊细部、树种和地形也有简化。校界外远景作为背景处理。未制作室内空间。步行会避让主要楼体、池面和校界墙、树干和亭柱，绿篱、矮栏和部分附属构件仍可能穿过。测试使用桌面 Chrome 和窄屏模拟，未在实体手机上测性能。

## 代码和复查

使用 Node.js，在本目录运行 `npm ci`，然后运行 `npm run build` 生成两个离线网页。也可运行 `npm start` 后打开 http://127.0.0.1:4173 。

- `src/catalog.js` 为建筑、校门与地点坐标，`src/roads.js` 与 `src/plan.js` 为道路和场地。先建立楼体与运动场，再按建筑边界和道路分布筛选树位。校界与门端点共用 src/perimeter.js。地址加 `?buildings` 可跳过树木生成。
- `src/architecture.js`、`src/landmarks.js`、`src/colleges.js`、`src/grounds.js` 和 `src/gardens.js` 生成建筑、园林和场地。
- `src/trees.js`、`src/air.js`、`src/water.js` 和 `src/world.js` 处理植被、天气、倒影与光影。多重采样按屏宽和设备能力选择，桌面上限 4×，窄屏上限 2×。阴影贴图为 3072 × 3072。
- `src/main.js` 和 `src/navigation.js` 处理镜头、触碰、季节与生长。鸟群和 Web Audio 音乐分别在 `src/birds.js` 和 `src/sound.js`。
- `node test/audit.mjs` 检查索引、矩形主体重叠、六处门洞和场地标高，更新校区对照表。它不检测屋檐、台阶和连廊。
- `node test/see.mjs 4900 shells 8 15` 在本机 Chrome 截取无树的教科院和全景。将 shells 换为 study 可看完整画面。编号从 0 开始。
- `node test/see.mjs 4900 final` 实测旋转、缩放、落叶、地点切换、暮色、水面、手机宽度下的初雪与核对页跳转，更新 preview.jpg。

- `src/land.js` 计算相对高度与步行接触面，`src/paths.js` 建立石路、梯段和围墙。`src/route.js` 提供核对页与导览共用的路线，`src/walk.js` 处理步行和接管。
- `node test/see.mjs 4900 walk` 以加速导览检查路径，测试键盘登阶、环顾、退出、初雪和窄屏摇杆。浏览器测试需要本机安装 Chrome。

- `node test/see.mjs 4900 west` 检查西区、二号门、两组球场、田楼和外院提示。

- `src/district.js` 单独建立生活区、体育馆和南大楼旁的楼群。`src/inscribed.js` 生成两处刻石，`src/waterside.js` 处理池心梁架、水生植物、浮屋和水鸟。
- `src/clearance.js` 将底图道路和三维步道登记到同一网格，`src/safety.js` 处理通行与镜头避碰，`src/cinema.js` 保存展示镜头。
- `node test/see.mjs 4900 modes` 测试两季变换、运镜、倍速、自由接管与续走。
- `node test/see.mjs 4900 avoid` 逐项检查路面树干、门洞和主要楼体，测试近距离缩放、旋转和田家炳楼前登阶。检验使用简化碰撞体，无法覆盖所有装饰构件或手动操作组合。

## 给继续建模的同学

1. 在 [校区对照表](校区对照表.md) 找到目标，先核对图上中心、正门朝向和相邻道路。参照 [实景笔记](实景核对.md) 与[航拍视频](https://www.bilibili.com/video/BV1Ww411b7yh/) 确定哪些结构能从影像确认。
2. 先改 `src/catalog.js` 里的位置与尺寸。保留已有地点顺序，影片标注与链接按序号引用。用 `src/land.js` 的转换函数在平面图坐标和三维空间之间换算。调整立面时优先修改生成构件的函数。
3. 执行 `node test/audit.mjs` 与 `npm run build`。先看核对页和无树场景，再回到步行高度检查台阶、屋檐和路口。请勿直接编辑构建产物。发布到 Pages 时一并提交两个更新后的 HTML。
4. 欢迎提交 Issue 或 PR，注明楼号、观察方向和时间。如有两季对照图、可公开的实测尺寸或可复现的穿模路径，也请附上。请勿上传无授权照片或带有他人个人信息的材料。

## 工具、Skills 与素材

- 网页使用 [Three.js](https://threejs.org/) 和浏览器原生接口，构建使用 [esbuild](https://esbuild.github.io/)，版本见 [package-lock.json](package-lock.json)。[Playwright](https://playwright.dev/) 负责浏览器测试和离线拍摄，[FFmpeg](https://ffmpeg.org/) 负责封装与转码。
- 地图核对工具 [interactive-map-builder](https://github.com/xlbaoxl/interactive-map-builder) 对应 [地图配置](公开轮廓核对/map_spec.json) 和同目录的 data 文件夹。[Pocket City](https://april-zhu.com/pocketcity/skill/pocket-city.tar.gz) 是可选的城市建模参考。发布环节使用 gh 技能与 [GitHub CLI](https://cli.github.com/)。这些工具各自授权，仓库不打包第三方技能，浏览和构建无需安装它们。
- 校门与校训用 [校名](assets/gate.png)、[校训](assets/motto.png) 两张笔画遮罩。原始照片、卫星截图、学校原图、私人全景及航拍文件未分发。字体调用系统字体。承载题字的几何、池水、树叶、建筑和配乐均可在源码中查看。

## 署名与许可

原作 [@changzhuo0200](https://github.com/changzhuo0200)。欢迎各位老师和同学们fork或者star本作品继续搭建南师大随园校区，请保留作者和项目出处。
本作作者（联系方式：frosttay@126.com;changzhuo02@gmail.com）并无代码或计算机背景，制作此作品纯属雪天的偶然+对于6.3astra的好奇+南师大本科毕业生的身份叠加，如有错误，大家批评指正、优化修改！好的建模作品需要一起创造，无限进步～

- 原创程序按 [MIT](LICENSE) 开源。复制或分发实质部分时须保留版权与许可声明。离线主页面已内嵌本项目及 Three.js 的许可。
- 原创场景美术、文档、配乐、渲染图和影片的原创部分采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。分享或改编请在作品说明或片尾等合理位置注明作者、来源、许可和改动情况。
- 上述授权不涵盖第三方代码、校名书法、校训题字、标识、地图及其他第三方权利。两张笔画遮罩不单独再授权。另行使用请自行确认授权或替换。公开地理数据请保留 © OpenStreetMap contributors 和 [ODbL 1.0](https://www.openstreetmap.org/copyright) 说明。高程来源见 [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)。

可复制的署名示例

> 《南师随园 · 秋去雪来》原作 [@changzhuo0200](https://github.com/changzhuo0200/nnu-suiyuan)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本版调整了机位与配色。

## 致谢 · Acknowledgements

感谢 [@hyjcde](https://github.com/hyjcde) 的开源贡献（2026.12.26），
通过 [PR #1](https://github.com/changzhuo0200/nnu-suiyuan/pull/1)
为项目带来了渲染性能、场景建模及移动端交互等方面的优化。

感谢每一份关注与用心，让这座数字随园在共同的记忆与创作中继续生长。
