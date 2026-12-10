# 最终出版状态说明

作者：Dr. Stochastic Parrot

## 书稿范围

截至 2026-12-10，四卷书稿可用作凝聚数学教材。总目录列出课程顺序和先修，
43 个正文单元各有编号习题，175 道正文题均有分卷解答。卷一证明基础构造和
Gleason 投射性；卷二、三分别处理解析结构与复几何；卷四提供计算和进阶读法。
结合外部定理的章节在调用处标明版本、条件和所用结论。
[课程顺序](README.md#先修与课程顺序) · [题解](SOLUTIONS.md) ·
[输入定理登记](INPUT_THEOREM_REGISTER.md)

## 核对入口

从本目录的书籍清单打开本地阅读版。阅读器按卷组织正文，
每道编号正文题有直达解答的链接。索引可跳到定理或证明所在章节。
[定理索引](THEOREM_INDEX.md) · [引用定位](REFERENCE_LOCATOR_LEDGER.md) ·
[教材审查](TEXTBOOK_REVIEW.md)

## 重建 HTML 阅读版

安装 Markdown Book 命令行入口后，可在仓库根目录运行以下命令。

```sh
markdown-book check books/condensed-mathematics
markdown-book build books/condensed-mathematics --out /tmp/condensed-mathematics-html --base /
```

将输出目录作为静态站点根目录即可打开 HTML 阅读版。引用核对锁定 Scholze 与
Clausen–Scholze 两份 2026 讲义的 v1 定理编号。
[Scholze](https://arxiv.org/abs/2605.03658v1) · [Clausen–Scholze](https://arxiv.org/abs/2605.11731v1)
