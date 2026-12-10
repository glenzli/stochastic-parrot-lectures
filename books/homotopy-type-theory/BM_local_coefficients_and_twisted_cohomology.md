# 附录 BM：局部系数、扭曲上同调与 Postnikov 系数系统

本附录补齐 Postnikov tower、Mayer-Vietoris 和谱序列共同需要的局部系数语言。常系数上同调不足以表达非单连通空间的 obstruction class；在 HoTT 中局部系数可自然表示为类型族或 Abelian group-valued local system。

## BM.1 Local system

**定义 BM.1（阿贝尔群局部系统）.** 固定小群的层级 $i$。对类型 $X$，一个阿贝尔群局部系数系统是族
$$
L:X\to\mathsf{AbGroup}_i
$$
其中 transport 沿路径
$$
p:x=y
$$
给出群同构
$$
\mathsf{transport}^L(p):L(x)\cong L(y).
$$

**命题 BM.2（路径运输的复合律）.** 对路径 $p:x=y$、$q:y=z$，
$$
\mathsf{transport}^L(p\cdot q)
=
\mathsf{transport}^L(q)\circ\mathsf{transport}^L(p)
$$
作为群同构相等。

**证明.** 对 $q$ 和 $p$ 依次路径归纳，归约到 $\mathsf{refl}$ 情形。此时 transport 与复合均为恒等同构。$\square$

**定义 BM.3（constant local system）。** 给定阿贝尔群 $A$，常系数系统为
$$
\underline A(x)\coloneqq A.
$$
其 transport 为恒等同构。

## BM.2 Local systems over delooping

**定义 BM.4（$G$-模）.** 记 $\mathsf{Aut}_{\mathsf{Ab}}(M)$ 的乘法为普通函数复合。一个左 $G$-模是阿贝尔群 $M$ 配备群同态 $G\to\mathsf{Aut}_{\mathsf{Ab}}(M)$。

**命题 BM.5（局部系统的基点作用）.** 若 $BG$ 是 $G$ 的 delooping，局部系统 $L$ 在其基点的 fiber $M$ 是左 $G$-模。

**证明.** 对应于环路 $p$ 的群元按
$$
p\longmapsto\mathsf{transport}^{L}(p^{-1})
$$
作用。按 BM.2 和 $(p\cdot q)^{-1}=q^{-1}\cdot p^{-1}$，乘积 $p\cdot q$ 的作用等于 $p$ 的作用复合 $q$ 的作用。取反身路径得到恒等作用。若直接取正向 transport，则得到右作用 $m\cdot p\coloneqq\mathsf{transport}^L(p)(m)$。$\square$

从给定模反构局部系统需要 $BG$ 的分类泛性质。对 $M$ 引入 $\mathsf{Aut}_{\mathsf{Ab}}(M)$ 的 delooping，并给出把群同态提升为带基点映射的分类定理后，才能通过该映射拉回相应的通用族。

## BM.3 Twisted Eilenberg-Mac Lane fibration

**输入 BM.6（扭曲 Eilenberg–Mac Lane 族）.** 给定局部系统 $L:X\to\mathsf{AbGroup}_i$，对于每个 $n\ge0$，假设已经给定其扭曲 EM 类型族 $K(L,n):X\to\mathcal U_j$，点 $x:X$ 处取 Y.1 的 $K(L(x),n)$。族的数据包括零截面、加法、逆和群律同伦，以及纤维内逐次的环路等价，全部与路径运输相容。沿基底映射拉回时使用此族的预合成。

**定义 BM.7（局部系数上同调）.** 记截面类型与其集合截断为
$$
S_n(X;L)\coloneqq\prod_{x:X}K(L(x),n),
\qquad H^n(X;L)\coloneqq\|S_n(X;L)\|_0.
$$
零截面是 $S_n$ 的基点。阿贝尔群结构由 BM.6 的逐点运算和群律下降到截断。

**边界 BM.8.** 对每个群分别选择 EM 型只提供点上的类型。BM.6 还要求 EM 结构沿群同构运输并在 $X$ 上形成相干类型族，本附录把这些数据列为输入。

## BM.4 Pullback

**定义 BM.9（pullback local system）。** 对 $f:Y\to X$ 和 $L:X\to\mathsf{AbGroup}_i$，
$$
f^\ast L(y)\coloneqq L(f(y)).
$$

**命题 BM.10（上同调反变性，证明核）。** 预合成给出映射
$$
f^\ast:H^n(X;L)\to H^n(Y;f^\ast L).
$$

**证明.** section $s:\prod_{x:X}K(L(x),n)$ 送到
$$
y\mapsto s(f(y)).
$$
再取集合截断。该映射逐点保持 BM.6 的加法和零元，所以截断映射是阿贝尔群同态。$\square$

## BM.5 Local coefficient long exact sequence

**定义 BM.11（short exact sequence of local systems）。** $0\to L'\to L\to L''\to0$ 是逐点短正合，并且所有映射与 transport 群同构相容。

**条件化推论 BM.12（局部系数长正合列）.** 对 BM.11 的短正合局部系统，假设 BM.6 的 EM 族被构造为对系数映射函子性的。进一步假设，对每一 $n\ge0$，$K(L',n)$ 在 $X$ 上通过与零截面及环路等价相容的识别，给出 $K(L,n)\to K(L'',n)$ 的逐纤维带基点纤维。于是有长正合列
$$
\cdots\to H^n(X;L')\to H^n(X;L)\to H^n(X;L'')
\xrightarrow{\delta}H^{n+1}(X;L')\to\cdots .
$$

**证明（条件化推导）.** 取截面后仍是带基点纤维序列。对最后一个截面映射求零纤维，用函数外延性把“截面等于零”改写为逐点路径，再把逐点路径与截面合为逐纤维带基点纤维的截面。AP.8 因此适用。BM.6 的环路等价在截面上给出 $\pi_1 S_{n+1}(X;L'')\cong \pi_0 S_n(X;L'')$，对 $L'$、$L$ 同样成立。用输入中的相容性拼接各阶的 AP.8 片段得到所列正合列。$\square$

## BM.6 Twisted Mayer-Vietoris

**条件化推论 BM.13（局部系数的 Mayer–Vietoris 序列）.** 设 $X$ 是 $U\leftarrow A\to V$ 的 homotopy pushout，$L$ 配备 BM.6 的 EM 族。采用沿 glue 的运输比较两侧在 $A$ 上的限制。假设逐阶限制映射及环路识别相容，则有长正合列
$$
\cdots\to H^n(X;L)\to
H^n(U;L|_U)\oplus H^n(V;L|_V)
\to H^n(A;L|_A)
\xrightarrow{\delta}H^{n+1}(X;L)\to\cdots .
$$

**证明（条件化推导）.** 在给定次数 $n$，对 $U,V$ 上的两个截面使用带基点映射 $(s,t)\mapsto s|_A-t|_A$。零纤维记录 $s,t$ 连同它们沿 glue 运输后在 $A$ 上的一条路径，因为减去同一截面是等价。依赖 pushout 消去及其计算规则把这一数据类型识别为 $X$ 上的截面类型。对该带基点纤维序列应用 AP.8，再用 BM.6 的环路识别拼接次数。$\square$

## BM.7 Postnikov coefficients

**定义 BM.14（同伦局部系统）.** 对类型 $X$ 和 $n\ge2$，取 $x\mapsto\pi_n(X,x)$。各 fiber 是附录 AC 构造的阿贝尔群。改变基点的同构由带基点换基与路径归纳给出，因此这是 BM.1 的局部系统。

**命题 BM.15（$\pi_1$ 作用）.** 对 $n\ge2$，$\pi_1(X,x_0)$ 左作用于 $\pi_n(X,x_0)$。

**证明.** 环路 $p:x_0=x_0$ 沿其逆路径对 BM.14 的纤维施加群自同构。群自同构类型是集合，因为函数到集合的类型是集合，且保运算和等价性是命题。故这个作用由集合截断递归下降到 $\pi_1(X,x_0)$。乘法律和单位律由 BM.5 给出。$\square$

**说明 BM.16（扭曲 $k$-不变量的系数）.** 对 $n\ge1$，局部系统 $x\mapsto\pi_{n+1}(X,x)$ 的目标 $\mathsf{AbGroup}_i$ 是 1-type。其路径类型由第八章的结构等同性原则识别为群同构，而群同构类型是集合。故可按 L.7 沿 $X\to\|X\|_n$ 延拓此局部系统，记延拓为 $L_n$。使用来自 $L_n$ 的扭曲 EM 族时，Postnikov 的第 $n$ 个分类类应属于
$$
H^{n+2}(\|X\|_n;L_n).
$$
这确定了系数和基底的类型。构造分类类并从中恢复下一层，另需附录 BJ 描述的分类输入。

## BM.8 扭曲系数的构造边界

由基点改变得到的 $\pi_1$ 作用可以在书内构造；twisted EM fibration、局部系数长正合列和 twisted Mayer--Vietoris 还需要具体 HIT 或谱模型。没有这些输入时，Postnikov $k$-invariant 的局部系数公式只规定结论应位于何种类型，不构成该结论的证明。
