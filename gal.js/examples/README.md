# 示例

| 文件 | 说明 |
|---|---|
| `demo.galz` | 可直接用编辑器「打开」载入的完整示例工程（含程序化生成的背景与立绘，无外部依赖） |
| `chapter-1.gals` | 同一个章节导出的 GALScript 文本，用来感受剧本长什么样 |
| `custom-component.js` | 自定义组件示例：好感度条 + 呼吸的点击提示 |

## 重新生成

```bash
node tools/make-demo.mjs
```

`demo.galz` 里的美术是用 `tools/make-demo.mjs` 里的极简 PNG 编码器画出来的
（渐变背景 + 剪影立绘），只为了演示素材管线，不代表美术水准。

## 载入

1. `npm start`；
2. 打开 `http://localhost:5180`；
3. 右上角「打开」→ 选 `examples/demo.galz`；
4. 点「运行」试玩，或在「剧本」里看它的 GALScript。

示例覆盖了：背景/立绘演出、三选一（其中一条带条件）、循环计数器、
好感度分支、好/普通结局、独立成页的特殊剧情。
