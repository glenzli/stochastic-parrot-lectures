# 第二卷数学审查记录

本文件记录第二卷当前数学状态。

## 2026-12-10 修订

- 在第五章证明 Fréchet 满射的 profinite 参数提升，并在附录 P、S、Z 据此
  由闭值域直接比较上同调。
- 依 S26 核对 $A^\square=(A,A)^\square$ 与相对解析环的区别，修正 $f_!$
  的类型，补上仿射直线测度与边界项的计算。
- 用相容的有限反射局部化与联合零检测重写附录 Y 的 rational 下降证明。
- 核对 SA26 的 liquid 主定理定位，并收录 RC26 的 light solid 几何参考。
- 第二轮将解析环的结构定理集中在第三章，第四章用余纤维和伴随计算
  自由模的解析化。附录 C、E、K、V、X 统一稳定局部化的全移位判别。附录 K
  补上生成核证明，附录 L 说明已局部的第二变量使原内部 Hom 保持局部。
- 第五章加入 Cantor 概率测度在各有限商上的质量计算。第八章从紧复流形到点
  推导对偶公式，再区分伪相干 GAGA 与紧复流形上 Hodge 版 Riemann–Roch 的输入。
  附录 F 修正 Brown 表示性所作用的源范畴，并给出相对对偶对象公式的取对偶步骤。

## 当前状态

第二卷已经完成 solid/analytic/liquid 主线输入定理型最终收口版，现有内容包括：

1. 第二卷主题、边界和资料源。
2. solid 派生范畴的基本定义和结构定理。
3. solid 环与 solid 模的入口。
4. 解析环的正式条件和解析化。
5. liquid 向量空间入口。
6. 离散 Huber pair、rational localization 和 Cech 下降。
7. $f_!$、投影公式和相干对偶入口。
8. 复几何应用的范畴语言。
9. 输入定理的证明路线。
10. 例子与类型检查。
11. Bousfield localization 的形式骨架和输入定理登记表。
12. 局部化技术引理：局部等价、局部化核、张量理想、幺半下降和相对张量积。
13. 伴随函子、投影公式和 $f^!$ 内部 Hom 公式的形式骨架。
14. Cech nerve、totalization、稳定范畴值 descent 和 rational Cech 下降的形式推论。
15. 紧生成、localizing subcategory、自然变换和全忠实的生成元检验。
16. analytic ring 公理检查表、Dirac cone 判别、有限测试对象空洞性和常见失败模式。
17. liquid 与 Banach/Fréchet 的边界、Banach 非闭像风险、Dolbeault Fréchet 空间的类型检查。
18. 幺半 Bousfield 局部化、张量理想判别、交换代数对象和相对张量积的下降公式。
19. 闭幺半局部化、内部 Hom、dualizable 对象和右伴随内部 Hom 比较的类型边界。
20. solid localization 的 Dirac-to-measure cone、生成核、solidification 泛性质和张量理想输入。
21. analytic descent、rational localization、rational Čech descent 和对象/态射 gluing 的证明义务。
22. 可展示稳定局部化的幂等性、local/acyclic 正交、正合 kernel、局部等价和幺半下降的形式证明。
23. Fréchet 复形闭值域、局部提升严格性、Fredholm 有限性与 Dolbeault 类型检查。
24. Solid 主定理包：solid 局部对象、反射局部化、solid 张量、solid 环、solid 模和生成元检验。
25. Analytic 主定理包：analytic 局部对象、analyticization、analytic 张量、Huber pair、rational localization 和 Čech descent。
26. Liquid 主定理包：$p$-liquid analytic ring、经典空间 membership、严格
Fréchet 复形、Fredholm cohomology 和 Dolbeault 类型闭合。
27. Solid/analytic/liquid 统一闭包定理：四层主线、输入总表、第二卷主线闭包和第三卷接口规则。
28. 出版级闭包审查：逐项检查 solid、analytic、liquid 主线的定义、输入、证明、边界、接口和练习答案状态。
29. Solidification 反射存在性证明模块：集合生成局部化、Dirac-to-measure cone 正交、$K_S$-局部对象和 Scholze solidification 识别边界。
30. Solid 核张量理想性证明模块：张量理想生成元判别、凝聚生成族、profinite 测度张量计算和 Nöbeling 定理的位置。
31. Analytic localization 证明模块：analytic cone、反射局部化、analyticization 泛性质、analytic tensor 和 solid 特例比较。
32. Rational descent 证明模块：Čech 索引比较、交叠相容的反射局部化、
有限极限粘合和 Huber rational 联合零检测输入。
33. 经典空间 liquid 接口模块：拓扑向量空间凝聚化、membership、局部提升
exactness、Fréchet cohomology 比较、Fredholm perfect 性和 Dolbeault 类型闭合。
34. Scholze 与 Clausen-Scholze 核心定理图谱：把 condensed、solid、analytic、liquid、$f_!$、复几何建模、有限性、对偶、GAGA 和 HRR/GRR 明确列为凝聚数学主线核心。

## 外部输入定理

当前作为输入使用的定理：

1. solid 复形形成 $D(\mathbf{CondAb})$ 的稳定全子范畴。
2. solidification 存在，并由 Bousfield localization 给出。
3. solid 派生范畴带有与 solidification 相容的闭对称幺半结构。
4. $\prod_I\underline{\mathbb Z}$ 型对象作为 solid 理论的生成对象。
5. analytic rings 的解析化和张量结构。
6. $p$-liquid 测度理论形成解析环。
7. 离散 Huber pair 给出解析环，rational localization 满足下降。
8. 仿射有限型情形中 $f_!$ 存在并满足投影公式。

这些定理主要来自 Scholze 讲义。第八章涉及的复几何目标来自 Clausen-Scholze 讲义。

## 第三卷承接内容

- compact complex manifolds 上 coherent cohomology 的有限性与输入边界。
- Serre duality 的 condensed/analytic 形式推论与输入边界。
- GAGA。
- Grothendieck-Hirzebruch-Riemann-Roch。
- six functor formalism 的后续接口。

## 当前数学口径

当前版本按输入定理型教材组织。深层测度构造、solid 张量结构、rational
局部化的相容性与联合保守性、经典完备空间的 liquid 对象判别及复几何建模见
附录 D 和 AA 的文献定位。一般局部化、rational 的有限极限粘合与 Fréchet
闭值域复形的上同调比较在书内证明。
