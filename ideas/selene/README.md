# SELENE 月面漫游

本目录为 website-showcase-sites 合集内的静态子站，无独立仓库。

- index.html：直接可托管的成品。
- source/：完整可编辑源码。运行 npm install、npm run build 后，将 source/dist/ 内容更新到本目录。
- cover.png：实际页面截图。

模型和地形为程序化三维场景。唯一的外来素材是 `assets/earth.jpg`：和 three.js 示例 `examples/textures/planets/earth_atmos_2048.jpg` 逐字节相同（three.js 仓库 MIT）。页脚和探索指南里的出处是直接写在 `index.html` 里的，下次重新构建要带上。已验证旋转、缩放、暂停、三种视角和手机布局。
