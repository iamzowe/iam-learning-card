# 插图编辑说明

`card-to-ucard.md` 里的 25 张插图是 `figs/fig-01.svg` … `figs/fig-25.svg`。
它们都是可编辑的 SVG：文字是真正的 `<text>`，框和箭头是普通图形，颜色已经写成固定色值，不依赖任何外部样式。

改图有两种办法，任选其一。

## 办法一：直接改 SVG（改几个字时最快）

- **文本编辑器**（VS Code 等）：打开 `figs/fig-NN.svg`，搜索要改的文字，直接改 `<text>…</text>` 中间的内容。
  每个元素占一行；`<text>` 内部不换行，不要在里面加空格或换行，否则显示会多出空格。
- **Figma**：把 SVG 拖进画布，文字、形状都能单独选中修改，改完 Export → SVG 覆盖原文件。
- **Inkscape**：直接打开，用文字工具修改，另存为「普通 SVG」。

注意：直接改过的 SVG，如果之后又运行了下面的重建脚本，会被 `figs-src` 里的源码覆盖。
所以同一张图请只用一种办法维护；或者把改动同时写进对应的 JSX。

## 办法二：改 JSX 源码，再重建（改布局、批量改时更稳）

每张图的源码在 `figs-src/NN-<组件 id>.jsx`，`NN` 就是图号，例如 `figs-src/05-20ccf75e-80d1.jsx` 对应 `figs/fig-05.svg`。
源码里的坐标、宽高、文字都是常量，改完后在项目根目录运行：

```sh
./tools/build_svgs.sh          # 重建全部 25 张
./tools/build_svgs.sh 05 13    # 只重建第 5、13 张
```

需要本机有 `node` 和 `npx`；第一次运行会自动下载 esbuild。
脚本会把颜色变量换成浅色主题的固定色值，补上白色背景和中文字体，然后写回 `figs/fig-NN.svg`。

相关文件：

- `tools/build_svgs.sh`：编译 JSX 并调用渲染脚本。
- `tools/render.cjs`：把组件渲染成独立 SVG；颜色对照表也在这个文件开头。

## 本地改动不会同步回在线文档

这些 SVG 和 JSX 只是 Claude Docs 在线文档的本地副本。
在本地改图、改 Markdown，都**不会**改动在线文档；在线文档后来有更新，也不会自动同步到这里。

## 许可协议

本目录的脚本采用 MIT 协议，见 [LICENSE](LICENSE)。插图本身（`figs/`、`figs-src/`）采用 CC BY-NC-ND 4.0，见上级目录的 [LICENSE](../LICENSE)。
