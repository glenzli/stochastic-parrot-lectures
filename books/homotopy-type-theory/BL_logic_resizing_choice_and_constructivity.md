# 附录 BL：逻辑原则、Resizing、选择与构造性边界

本附录集中登记 HoTT 中常见逻辑原则的强度：排中律、双重否定消去、命题 resizing、唯一选择、可数选择、依赖选择和一般选择。它们影响实数比较、商结构、序数理论和构造性计算内容，不能隐式使用。

## BL.1 命题与否定

**定义 BL.1（否定）。** 定义
$$
\neg A\coloneqq A\to\mathbf 0.
$$
若 $A$ 是命题，则 $\neg A$ 也是命题。

**命题 BL.2（否定是命题，书内证明核）。** 对任意 $A$，$\neg A$ 是命题。

**证明.** 若 $f,g:A\to\mathbf 0$，由函数外延性，只需对每个 $a:A$ 证明 $f(a)=g(a)$。但 $f(a):\mathbf 0$，由空类型消去得到任意路径。$\square$

**定义 BL.3（稳定命题）。** 命题 $P$ 称为 stable，若
$$
\neg\neg P\to P.
$$

**命题 BL.4（否定命题稳定）。** $\neg A$ stable。

**证明.** 给定 $h:\neg\neg\neg A$，需构造 $\neg A$。若 $a:A$，则 $\lambda k.k(a):\neg\neg A$，于是 $h(\lambda k.k(a)):\mathbf 0$。$\square$

## BL.2 排中律与双重否定消去

**定义 BL.5（LEM）。** 固定宇宙。以 $\mathsf{Prop}$ 表示该宇宙内的类型连同其命题性证明，并以 $P$ 指其载体。下文使用各族所在层级的函数外延性。命题排中律是原则
$$
\mathsf{LEM}\coloneqq\prod_{P:\mathsf{Prop}}(P+\neg P).
$$

**定义 BL.6（DNE）。** 双重否定消去是原则
$$
\mathsf{DNE}\coloneqq\prod_{P:\mathsf{Prop}}(\neg\neg P\to P).
$$

**命题 BL.7（LEM 推出 DNE，书内证明核）。** $\mathsf{LEM}\to\mathsf{DNE}$。

**证明.** 给定 $P$ 和 $h:\neg\neg P$。由 LEM 对 $P$ 分情况。若 $p:P$，返回 $p$。若 $n:\neg P$，则 $h(n):\mathbf 0$，由空类型消去得到 $P$。$\square$

**命题 BL.8（DNE 推出 LEM，书内证明核）。** $\mathsf{DNE}\to\mathsf{LEM}$。

**证明.** 对命题 $P$，$\neg P$ 也是命题（BL.2），故 $P+\neg P$ 的同侧两项由该侧的命题性再施加 $\mathsf{ap}_{\mathsf{inl}}$ 或 $\mathsf{ap}_{\mathsf{inr}}$ 连接。异侧的一项 $p:P$ 和另一项 $n:\neg P$ 给出 $n(p):\mathbf 0$，再用空消去。因此 $P+\neg P$ 是命题。若 $k:\neg(P+\neg P)$，则 $p\mapsto k(\mathsf{inl}(p))$ 给出 $n:\neg P$，而 $k(\mathsf{inr}(n)):\mathbf 0$。这证明 $\neg\neg(P+\neg P)$。在命题 $P+\neg P$ 上应用 DNE，得所需判定。$\square$

## BL.3 Propositional resizing

**定义 BL.9（propositional resizing）。** Resizing 原则断言高宇宙命题可等价替换为低宇宙命题：
$$
\prod_{P:\mathsf{Prop}_{\mathcal U_j}}
\sum_{Q:\mathsf{Prop}_{\mathcal U_i}}(Q\simeq P)
$$
其中 $i<j$。

**使用边界 BL.10.** Resizing 常用于把子对象分类器、powerset、局部化和 sheaf 条件放回同一宇宙。它不是本书默认规则；使用时必须标注宇宙层级和 resizing 方向。

## BL.4 唯一选择

**定义 BL.11（contractible fiber choice）。** 若
$$
\prod_{a:A}\mathsf{isContr}(B(a)),
$$
则可定义函数
$$
\prod_{a:A}B(a)
$$
为每个 fiber 的中心。

**定理 BL.12（唯一选择，书内证明核）。** 若
$$
\prod_{a:A}\left\|\sum_{b:B(a)}\prod_{b':B(a)}(b=b')\right\|,
$$
则
$$
\prod_{a:A}B(a).
$$

**证明.** 截断内的类型是 $\mathsf{isContr}(B(a))$。由 D.11，它在函数外延性下是命题，因而可以先消去截断到这个类型，再取第一投影得到 $B(a)$ 的项。$\square$

## BL.5 选择原则层级

**定义 BL.13（可数选择）。** 可数选择为
$$
\left(\prod_{n:\mathbb N}\|B(n)\|\right)
\to
\left\|\prod_{n:\mathbb N}B(n)\right\|.
$$

**定义 BL.14（依赖选择）。** 对集合 $A$ 和命题值关系 $R:A\to A\to\mathcal U_j$，设
$$
\prod_{a:A}\left\|\sum_{b:A}R(a,b)\right\|.
$$
集合版依赖选择断言对每个初值 $a_0:A$ 都有
$$
\left\|
\sum_{\alpha:\mathbb N\to A}
\left((\alpha(0)=a_0)\times\prod_{n:\mathbb N}R(\alpha(n),\alpha(n+1))\right)
\right\|.
$$

**定义 BL.15（集合选择）。** 对指定宇宙中的集合 $A$ 与集合值族 $B$，集合选择断言
$$
\left(\prod_{a:A}\|B(a)\|\right)
\to
\left\|\prod_{a:A}B(a)\right\|.
$$
这是 HoTT Book 引理 3.8.2 的形式。基底的集合性是实质限制：HoTT Book 引理 3.8.5 在单值性下给出高阶基底的反例，其索引类型是布尔类型在宇宙中的连通分支。

**命题 BL.15.1（全称未截断选择与单值性冲突）。** 设 $\mathcal U_i$ 含布尔类型并满足单值性。不存在对所有 $X:\mathcal U_i$ 及其集合性证明给出的选择函数 $\|X\|\to X$。因此，不能对所有这类集合值族把 BL.15 的结论改为未截断的依赖积。

**证明.** 记 $T\coloneqq\sum_{X:\mathcal U_i}(\mathsf{isSet}(X)\times\|X\|)$。所述选择函数会给出截面 $s:\prod_{t:T}\mathsf{pr}_1(t)$。取 $t_0$ 的载体为 $\mathbf 2$，以附录 AE.8 的集合性和 $|\mathsf{false}|$ 作为后两个字段。用附录 H 的取反等价定义载体环路 $p\coloneqq\mathsf{ua}(\mathsf{negEquiv})$。后两个字段都是命题，故由 D.4 将 $p$ 提升为 $t_0$ 处的环路。对这个提升所得的环路应用第一投影，按 D.4 的构造恢复 $p$，这个计算对载体路径与第二分量路径归纳即可。截面 $s$ 的依赖作用给出沿此环路运输后的比较，而沿投影族的 transport 可化为沿投影路径 $p$ 的 transport，此公式也由路径归纳得到。由命题 6.9.1，该 transport 的值是 $\mathsf{negBool}(s(t_0))$，故取反有不动点。两个布尔分支均与 H.2 矛盾。若全称采用未截断选择，只要在单点索引和常值族 $X$ 上取它，再在唯一索引处求值，就会得到这种截面。$\square$

**说明 BL.15.2（全类型排中律）。** 若对每个类型 $A:\mathcal U_i$ 都给出 $A+\neg A$，则也能从 $\|A\|$ 选点。左支直接返回 $A$ 的项；右支由 $\neg A$ 从 $\|A\|$ 消去至 $\mathbf 0$，再用空消去。所以这一全类型断言在上述单值宇宙中导致矛盾。HoTT Book 推论 3.2.7 给出同一限制。

**事实 BL.16（选择影响）。** 可数选择常用于 Cauchy/Dedekind 比较、序列紧致性和实分析定理；依赖选择用于递归构造逼近序列；一般选择会显著改变构造性强度。附录 AW、BA、BI 中凡涉及选择均需标注具体版本。

## BL.6 Diaconescu 型风险

**外部输入 BL.17（Diaconescu）。** 在 HoTT Book §10.1.5 的单值理论中，集合选择 BL.15 推出命题排中律 BL.5。定理 10.1.14 使用命题 $P$ 的悬挂及其由布尔类型覆盖的映射，再用集合选择仅仅取一个截面，读出 $P$ 的判定。本书引用该定理。

**使用规则 BL.18.** 本书允许三种模式：

1.  构造性模式：不使用 LEM、DNE、一般选择和 resizing；
2.  局部原则模式：在定理前显式列出可数选择、locatedness、resizing 等假设；
3.  classical HoTT 模式：明确假设 LEM 和选择，并标注计算性结果失效或需重新解释。

## BL.7 与 canonicity 的关系

**边界 BL.19.** 某一特定系统的 canonicity 定理覆盖其陈述中的语法和归约规则。给系统另加排中律、选择或 resizing 后，若仍要证明闭自然数项归约到数码，须核对新公理在该语法中的计算规则，或引用扩张系统的独立元定理。

**边界 BL.20.** Cubical univalence 的计算性不自动覆盖任意 classical axiom。把 cubical 口径下的证明与 classical HoTT 定理混用时必须区分数据内容和命题内容。

## BL.8 逻辑强度的边界

LEM、DNE、resizing、唯一选择、可数选择、依赖选择与一般选择是不同原则。它们之间的独立性需要模型论证明；具体分析定理则应逐项寻找最小假设。一个 classical corollary 不自动带有构造性替代，也不能仅凭 cubical univalence 保留原有 canonicity。
