# SELENE 月面漫游

本目录为 website-showcase-sites 合集内的静态子站，无独立仓库。

- index.html：直接可托管的成品。
- source/：完整可编辑源码。运行 npm install、npm run build 后，将 source/dist/ 内容更新到本目录。
- cover.png：实际页面截图。

## 出处

- 题目不是自己出的，来自数字生命卡兹克的文章[《实测GPT-6 Astra：曾经的那个OpenAI，回来了》](https://www.huxiu.com/article/4888844.html)（虎嗅，2026-09-05），版权归原作者。页面由 AI 编程助手 Codex 写成。
- 唯一的外来素材是 `assets/earth.jpg`：和 three.js 示例 `examples/textures/planets/earth_atmos_2048.jpg` 逐字节相同。
- 打包进来的 three.js r180 是 MIT 许可，许可原文在 `assets/three-LICENSE.txt`（打包时把文件头里的许可声明删掉了，所以单独放一份）。
- 页脚和探索指南里的出处是直接写在 `index.html` 里的，下次重新构建要带上。

模型和地形为程序化三维场景。已验证旋转、缩放、暂停、三种视角和手机布局。
