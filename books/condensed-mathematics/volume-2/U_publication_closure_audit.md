# 附录 U：第二卷出版级闭包审查

## U.0 目标

本附录登记卷二的定义、外部输入、书内证明和习题的核对结果。核对覆盖以下内容。

1. 定义是否有所在范畴；
2. 输入定理是否编号并登记；
3. 接受输入后的形式推论是否书内证明；
4. 关键误用是否有边界例子；
5. 第三卷使用第二卷时是否有类型接口；
6. 练习是否有答案入口。

附录 V-Z 增加后，本审查覆盖范围从主定理包 Q-T 扩展到核心证明模块 V-Z：审查对象不仅是“是否登记输入”，还包括“输入定理被拆成哪些书内可复核的形式步骤”。

## U.1 审查标准

本卷采用四级状态：

| 状态 | 含义 |
| --- | --- |
| 闭合 | 书内给出定义、定理和证明，不依赖未登记输入 |
| 输入闭合 | 深层定理作为输入登记；接受输入后的推论书内证明 |
| 检查表闭合 | 不证明主定理，但列出使用时必须验证的义务和失败模式 |
| 未闭合 | 正文使用了没有登记或没有证明的结论 |

正文可引用编号清楚、假设完整的外部输入。接受这些输入后的关键推导在相应章节展开。

## U.2 Solid 主线审查

| 项目 | 位置 | 状态 | 说明 |
| --- | --- | --- | --- |
| solid 局部对象定义 | 附录 M、Q、V | 闭合 | 由 $K_S$-正交定义 |
| localizing kernel | 附录 M、Q、V | 输入闭合 | kernel 由 $K_S$ 生成作为 solidification 输入；一般局部化 kernel 性质书内证明 |
| solid 反射局部化 | D.1、Q.4、V | 输入闭合 | 集合生成局部化形式层已写；与 Scholze solidification 的识别仍为输入 |
| solid kernel 张量理想性 | D.2、Q.5、W | 输入闭合 | 生成元判别书内证明；profinite 测度张量计算仍为输入 |
| solid 张量积 | Q.7-Q.9、W | 输入闭合 | 接受张量理想性后闭合 |
| solid 环与 solid 模 | Q.10-Q.12 | 闭合 | 一般幺半稳定范畴中的形式推论 |
| profinite 测度张量公式 | D.3、Q.6、W | 输入闭合 | 公式本身作为 Scholze 输入；其对张量理想性的作用已书内证明 |
| 生成元检验 | H、Q.13-Q.14 | 输入闭合 | 生成族来自输入，检验形式书内证明 |

**结论 U.1.** Solid 主线达到输入闭合。完全自足版仍需重证 D.1-D.3，尤其是 solid kernel 张量理想性。

## U.3 Analytic 主线审查

| 项目 | 位置 | 状态 | 说明 |
| --- | --- | --- | --- |
| pre-analytic datum | 第三章、附录 R | 闭合 | 测度对象与 Dirac cone 明确 |
| analytic 局部对象 | R.1-R.3、X | 闭合 | 由 $K_S^{\mathcal M}$-正交定义 |
| analytic 反射局部化 | D.4、R.4、X | 输入闭合 | 集合生成局部化形式层已写；analytic ring 公理推出正确 localization 作为输入 |
| analytic 张量结构 | D.4、R.5-R.9、X | 输入闭合 | 核张量理想性作为输入，下降书内证明 |
| analyticization 泛性质 | R.7-R.8、X | 输入闭合 | 来自反射局部化伴随 |
| Huber pair analytic ring | D.7、R.11 | 输入闭合 | 构造测度对象不书内重证 |
| rational localization | D.7、R.12、Y | 输入闭合 | 与解析模范畴相容作为输入 |
| rational Čech descent | D.7、R.13-R.15、Y | 输入闭合 | 交叠相容的局部化和联合零检测为输入，有限极限粘合在书内证明 |
| 紧性局部检测 | R.16 | 条件闭合 | 由紧性交叠保持与有限交叠下降推出 |

**结论 U.2.** Analytic 主线达到输入闭合。完全自足版仍需重证 analytic ring 条件如何推出反射局部化、张量相容和 rational descent。

## U.4 Liquid 主线审查

| 项目 | 位置 | 状态 | 说明 |
| --- | --- | --- | --- |
| $p$-liquid analytic ring | D.5、S.1 | 输入闭合 | analytic ring 条件作为输入 |
| 经典空间 liquid membership | D.6、S.2-S.3、Z | 输入闭合 | $\mathcal L_p(E)=\underline E$；membership 为 CS26 输入 |
| finite-dimensional objects | S.6 | 输入闭合 | 有限自由 liquid 模的 perfect 性书内证明 |
| Banach/Fréchet 边界 | 第五章、J、P、S.5、Z | 闭合 | 第五章证明 Fréchet 短正合列的凝聚正合性，例 5.13 计算非闭像的凝聚余核 |
| Fréchet cohomology 比较 | P、S.7-S.9、Z | 闭合 | 闭值域给 Fréchet 像与商，开映射和完备性给出 profinite 提升 |
| Fredholm perfect cohomology | P、S.10-S.11、Z | 输入闭合 | 有限维性来自 Fredholm 输入 |
| Dolbeault 类型闭合 | S.12-S.13、Z | 输入闭合 | Dolbeault-Fredholm 输入后 liquid 类型书内闭合 |

**结论 U.3.** Liquid 主线达到输入闭合。完全自足版仍需重证 $p$-liquid 测度理论
和经典完备空间的 membership 定理。Fréchet 结论所需的提升见命题 5.10、推论 5.11。

## U.5 三条主线接口审查

| 接口 | 位置 | 状态 | 说明 |
| --- | --- | --- | --- |
| condensed 到 solid | 卷一第十二章、第二卷 Q | 输入闭合 | 通过 Dirac-to-measure cone 局部化 |
| solid 作为 analytic 特例 | 第二卷 R | 输入闭合 | 使用 $(\mathbb Z,\mathbb Z^\square)$ 的精确识别 |
| liquid 作为 analytic 特例 | 第二卷 S | 输入闭合 | 使用不同底环 $(\underline{\mathbb R},\mathcal M_{<p})$；不由 solid 自动 scalar extend |
| 第二卷到第三卷 | 第八章、T.4 | 闭合 | 第三卷用第五章的液态对象与严格性比较，并用第七章的伴随推导对偶 |
| 第二卷到第四卷 | 第二卷 T.5、第四卷例子 | 检查表闭合 | 计算例子依赖输入定理，不反推主定理 |

**结论 U.4.** 三条主线的接口已经在附录 T 中闭合。后续新增应用章节必须按 T.4 标注所用接口。

## U.6 术语和符号审查

1. $D_\square(\mathbb Z)$：固定表示 solid 派生范畴。
2. $\otimes^{L,\square}$：只表示 solid 派生张量。
3. $D(A,\mathcal M)$：表示 analytic ring 的 analytic 模范畴。
4. $L_{(A,\mathcal M)}$：表示 analyticization。
5. $D(\mathbf{Liquid}_p)$：表示固定 $p$ 后的 liquid 派生范畴；复结构由
   满足 $J^2=-\operatorname{id}$ 的内自同态记录。
6. $\mathcal L_p(E)=\underline E$：表示凝聚化已满足 liquid membership。
   Fréchet 商的正合性见推论 5.11。

**结论 U.5.** 正文首次调用时说明对象所在范畴。记号与引用分别汇总在[符号表](NOTATION.md)和[输入定理表](D_precise_input_theorem_register.md)。

## U.7 练习与答案审查

| 练习范围 | 题数 | 查阅位置 |
| --- | ---: | --- |
| 第 0–8 章 | 38 | [正文习题](SOLUTIONS.md#正文习题) |
| 附录 B、E–P | 53 | [基础附录习题](SOLUTIONS.md#基础附录习题) |
| 附录 Q–T、V–Z、AA | 40 | [主定理包及证明模块的习题](SOLUTIONS.md#6-solid-主定理包练习) |

**结论 U.6.** 正文和有练习的附录均按原题号给出答案。题解展示决定性的计算，
引用已在正文或证明附录中展开的步骤。

## U.8 未闭合项清单

深层外部输入的完整陈述及原文定位随 [D.1–D.9](D_precise_input_theorem_register.md)
查阅。附录 V–Z 把反射、张量理想、有限交叠和 Fréchet 复形的形式推导写成连续证明。
第四章例 4.8、第六章例 6.6 和第七章例 7.3 依次计算解析换底、局部粘合与无穷远边界。

## U.9 后续出版级任务

引用版本见[资料源](SOURCES.md)。转为排版稿时，以这里列出的定理编号和各章题号
核对交叉引用。几何来源的修订版若改变适用范围，需同步核对 D.7–D.9 的陈述。

## U.10 审查结论

卷二提供两条授课路线和逐题解答。正文列出核心外部定理，书内证明其形式推论，
并用有限覆盖、收敛列、进整数和 Fréchet 闭值域检验这些推论的适用范围。
[授课路线](README.md#阅读路线)
