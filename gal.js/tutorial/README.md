# gal.js 教程工程

四个可以直接打开、可以随便改的 `.galz` 工程。每个都带画布便签，边看边改。

| 关卡 | 文件 | 学什么 |
|---|---|---|
| 01 · 对话、选项与分支 | `01-basics.galz` | 节点、连线、选项、结局 |
| 02 · 变量与条件 | `02-variables.galz` | 变量、选项效果、条件分支 |
| 03 · 演出与 API | `03-presentation.galz` | 指令节点、`Gal.*` API、素材移动 |
| 04 · 选择历史与轮次 | `04-choices.galz` | 作用域/轮次/去重（自由聊天） |

## 怎么打开

**方式一：编辑器里**

1. 打开 `index.html`；
2. 顶部菜单 `≡ → 教程关卡…`；
3. 选一关 →「进入教程」。

**方式二：入口页**

部署到服务器后，直接打开 `tutorial/index.html`，点卡片进入。
卡片链接形如 `../index.html?tutorial=01`，编辑器启动时会自动载入对应工程。

**方式三：手动**

`≡ → 打开工程…` 选择本目录下的 `.galz` 即可。

> 直接双击 `file://` 打开时，浏览器会拦截 `fetch` 本地 `.galz`。
> 这时用「教程关卡」弹窗里的「选择本地 .galz」按钮即可，不受影响。

## 重新生成

教程工程由 `tools/make-tutorials.mjs` 程序化生成（占位美术也是代码画的）：

```bash
node gal.js/tools/make-tutorials.mjs
```

会重写 `tutorial/*.galz`、`manifest.json` 和入口页 `index.html`。
`manifest.json` 会被 esbuild 内联进 bundle，供编辑器里的教程弹窗使用。
