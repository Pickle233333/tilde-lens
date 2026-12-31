# Tilde Lens · 西语语境检索

[打开工具 ↗](https://pickle233333.github.io/tilde-lens/)　/　[Pickle 的其他项目](https://pickle233333.github.io/Pickle233333/)

在原文里查一个词的所有用法。保留 ñ 和 n 的区别，按词形导出频次。

![界面示例](preview.png)

## 使用与实现

粘贴一段西语，输入 café 或 cafe，选择词形查看前后文。CSV 导出保留重音和词形差异。

使用 NFC 归一化，在一次扫描中记录 UTF-16 区间，按词频降序、同频按西语排序。检索忽略重音与分音符，但 ñ 和 n 分开。建索引后按需切片，只渲染前 160 个匹配词形，上下文每批 30 条。输入限 12 万个 UTF-16 码元。没有词形还原，hablo 和 hablar 分开计数。

## 本地运行

下载项目后直接打开 index.html，无需安装依赖。计算仅在浏览器内进行，不上传输入内容。刷新后不保留数据。

使用 Node.js 20 或以上版本运行 `node --test test.js`。纯计算部分位于 `core.js`，浏览器事件与文件导出在 `app.js`。
