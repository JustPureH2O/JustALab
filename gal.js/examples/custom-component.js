// 自定义组件示例：好感度条 + 一个会呼吸的「点击提示」。
//
// 用法：
//   1. 在预览/游戏页面加载本文件（或在你的入口脚本里 import）；
//   2. 界面编辑器 → ＋组件 → 自定义组件 → 模块名填 `affection-bar`；
//   3. 剧本里需要刷新时调用 `api custom.affection-bar()`。
//
// 约定：
//   - create() 必须同步返回一个 DOM 节点，且填满父容器；
//   - update() 可选，首次挂载与每次 custom 调用时触发；
//   - run(api, ...args) 可选，处理 `custom.<name>(...)` 指令。

const Gal = globalThis.Gal;

Gal.registerComponent('affection-bar', {
  create({ comp }) {
    const wrap = document.createElement('div');
    wrap.style.cssText =
      'width:100%;height:100%;display:flex;align-items:center;gap:10px;' +
      'padding:0 10px;box-sizing:border-box;font-family:inherit;';

    const label = document.createElement('span');
    label.textContent = comp.props?.data?.label || '好感度';
    label.style.cssText = 'font-size:14px;color:#cfe0ff;letter-spacing:1px;opacity:.85;white-space:nowrap;';

    const track = document.createElement('div');
    track.style.cssText =
      'flex:1;height:10px;border-radius:6px;overflow:hidden;' +
      'background:rgba(255,255,255,.12);box-shadow:inset 0 1px 3px rgba(0,0,0,.4);';

    const fill = document.createElement('div');
    fill.style.cssText =
      'height:100%;width:0%;border-radius:6px;' +
      'background:linear-gradient(90deg,#6d8dff,#ff9ec7);' +
      'transition:width .45s cubic-bezier(.22,.61,.36,1);';
    track.appendChild(fill);

    const value = document.createElement('span');
    value.style.cssText = 'font-size:13px;color:#ffc2dc;font-family:monospace;width:34px;text-align:right;';

    wrap.append(label, track, value);
    wrap._fill = fill;
    wrap._value = value;
    return wrap;
  },

  update(el) {
    const raw = Number(Gal.var.get('affection') || 0);
    const max = 20;
    const pct = Math.max(0, Math.min(100, (raw / max) * 100));
    if (el._fill) el._fill.style.width = `${pct}%`;
    if (el._value) el._value.textContent = String(raw);
  },

  run(api, delta) {
    if (delta !== undefined) Gal.var.add('affection', Number(delta) || 0);
    return true;
  },
});

Gal.registerComponent('click-hint', {
  create({ comp }) {
    const el = document.createElement('div');
    el.textContent = comp.props?.data?.text || '▼ 点击继续';
    el.style.cssText = `
      width:100%;height:100%;display:flex;align-items:center;justify-content:center;
      color:rgba(220,232,255,.75);font-size:14px;letter-spacing:2px;
      animation: gal-click-hint 1.6s ease-in-out infinite;
    `;
    // 组件是独立的 DOM 子树，样式可以直接内联注入
    if (!document.getElementById('gal-click-hint-style')) {
      const style = document.createElement('style');
      style.id = 'gal-click-hint-style';
      style.textContent = '@keyframes gal-click-hint { 0%,100%{opacity:.35;transform:translateY(0)} 50%{opacity:.9;transform:translateY(3px)} }';
      document.head.appendChild(style);
    }
    return el;
  },
});

// 把示例也挂到全局，方便在控制台手动试：
//   Gal.component('c_affection') 之类
globalThis.GalDemoComponents = ['affection-bar', 'click-hint'];
