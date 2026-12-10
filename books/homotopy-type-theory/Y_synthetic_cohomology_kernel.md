# 附录 Y：合成上同调证明核与高级输入

本附录把第十二章的合成上同调入口改写为可引用的严格骨架。目标不是在本书中重建完整稳定同伦论，而是给出 HoTT 中 Eilenberg-Mac Lane 型、上同调群、函子性、悬挂同构、球面计算和 cup product 的精确定理形态，并标明哪些部分依赖外部高阶归纳构造或经典同伦论输入。

固定阿贝尔群 $A$。若讨论 cup product，则固定交换环 $R$。

## Y.1 Eilenberg-Mac Lane 型输入

**输入 Y.1（Eilenberg–Mac Lane 型塔）.** 固定一个 $i$-小阿贝尔群 $A$，并固定一个可容纳下列数据的层级 $\mathcal U_j$。对每个 $n\ge0$，给出带基点类型 $K_n\coloneqq K(A,n):\mathcal U_j$ 和基点等价 $e_n:\Omega K_{n+1}\simeq_*K_n$。所用性质如下。

1.  第零层 $K_0$ 带从 $A$ 指定的等价及其加法结构，基点对应 $0_A$。对 $n\ge1$，$K_n$ 是 $(n-1)$-连通的 $n$-type。
2.  各层带基点加法 $\mu_n:K_n\times K_n\to_*K_n$ 和取逆 $K_n\to_*K_n$。在相应的带基点映射类型中给定结合律、交换律、左右单位律和左右逆律的路径，单位取基点。第零层用 $A$ 的群律。
3.  通过积类型的环路等价 $\Omega(K_{n+1}\times K_{n+1})\simeq_*\Omega K_{n+1}\times\Omega K_{n+1}$，$\Omega\mu_{n+1}$ 给 $\Omega K_{n+1}$ 加法。要求 $e_n$ 在带基点映射类型中保持这个加法。另要求 $e_0$ 在集合截断上把 $\Omega K_1$ 的环路复合送到 $A$ 的加法。

**使用边界。** 这些是本书采用的 EM 塔数据。第 8.10.3 定理提供单独 EM 型及其同伦群的原始背景；上面用到的整塔带基点运算和跨层相容性一并列为本附录的假设。[HoTT Book，第 8.10 节](https://homotopytypetheory.org/wp-content/uploads/2013/03/hott-online-611-ga1a258c.pdf#page=311)

**命题 Y.2（EM 型的正阶同伦群）.** 在输入 Y.1 下，对 $k,n\ge1$，
$$
\pi_k(K(A,n))\cong
\begin{cases}
A,& k=n,\\
0,& k\ne n.
\end{cases}
$$

**证明（条件化书内证明）.** 若 $k<n$，迭代使用 $e_{n-1},\ldots,e_{n-k}$ 及其环路等价，得到 $\Omega^k K_n\simeq_*K_{n-k}$。后者连通，所以集合截断可收缩。若 $k>n$，降为 $\Omega^{k-n}K_0$；因为 $K_0$ 是集合，它的基点路径类型和进一步的迭代环路均可收缩。若 $k=n$，把最后一个环路留到最后，先将 $\Omega^n K_n$ 化为 $\Omega K_1$；带基点等价施于环路时保持环路复合。最后用 $e_0$ 及 Y.1 第 3 条得到与 $A$ 的群同构。$\square$

## Y.2 上同调群

**定义 Y.3（非约化上同调）.** 对类型 $X$，定义
$$
H^n(X;A)\coloneqq \|X\to K(A,n)\|_0.
$$

**定义 Y.4（约化上同调）.** 对带基点类型 $(X,x_0)$，定义
$$
\widetilde H^n(X;A)
\coloneqq
\|X\to_\ast K(A,n)\|_0.
$$

**命题 Y.5（上同调的阿贝尔群结构）.** 在输入 Y.1 下，对 $n\ge0$，$H^n(X;A)$ 和 $\widetilde H^n(X;A)$ 继承阿贝尔群结构。

**证明（条件化书内证明）.** 代表元的和为 $(f+g)(x)\coloneqq\mu_n(f(x),g(x))$，零元为常值基点映射，取逆也逐点计算。对于带基点映射，先将 $(f,g)$ 视为到积的带基点映射，再与带基点的 $\mu_n$ 复合。结合律、交换律、单位律和逆律在带基点版本中直接通过预合成 Y.1 的带基点路径取得，在非约化版本中忘掉基点数据。由集合截断的递归和依赖消去分别传下运算和各条等式。$\square$

## Y.3 函子性

**定义 Y.6（反变函子性）.** 若 $f:X\to Y$，定义
$$
f^\ast:H^n(Y;A)\to H^n(X;A)
$$
为在代表元上预合成：
$$
f^\ast([u])\coloneqq[u\circ f].
$$

**命题 Y.7（函子律）.** 有
$$
(\mathsf{id}_X)^\ast=\mathsf{id}_{H^n(X;A)}
$$
和
$$
(g\circ f)^\ast=f^\ast\circ g^\ast.
$$

**证明.** 对集合截断代表元归纳，两个等式分别化为函数复合的 judgmental equality 或由函数外延性给出的路径。目标是集合，因此截断归纳合法。$\square$

**命题 Y.8（群同态性）.** 对 $n\ge0$，$f^\ast$ 是阿贝尔群同态。

**证明.** 对代表元 $u,v:Y\to K(A,n)$，
$$
(u+v)\circ f
=
\lambda x.\,\mu(u(fx),v(fx))
=
(u\circ f)+(v\circ f).
$$
单位和逆同理，下降到集合截断。$\square$

## Y.4 悬挂同构

**输入 Y.9（pointed suspension-loop adjunction）.** 对带基点类型 $X$ 和 $Y$，采用对两者自然并与积的典范映射相容的等价
$$
(\Sigma X\to_\ast Y)\simeq (X\to_\ast \Omega Y).
$$

[HoTT Book，第 6.5 节](https://homotopytypetheory.org/wp-content/uploads/2013/03/hott-online-611-ga1a258c.pdf#page=199)给出悬挂的映射性质。本书把带基点形式以及上述自然性作为本定理的输入。

**定理 Y.10（约化上同调悬挂同构）.** 对 $n\ge0$，
$$
\widetilde H^{n+1}(\Sigma X;A)\cong \widetilde H^n(X;A).
$$

**证明（证明核）。** 展开定义：
$$
\widetilde H^{n+1}(\Sigma X;A)
=
\|\Sigma X\to_\ast K(A,n+1)\|_0.
$$
由输入 Y.9，
$$
(\Sigma X\to_\ast K(A,n+1))
\simeq
(X\to_\ast \Omega K(A,n+1)).
$$
由 Y.1 的 loop 等价
$$
\Omega K(A,n+1)\simeq K(A,n),
$$
得到
$$
(X\to_\ast \Omega K(A,n+1))
\simeq
(X\to_\ast K(A,n)).
$$
对等价取集合截断。由伴随等价关于目标的自然性及积相容性，$\mu_{n+1}$ 在悬挂端的逐点加法被送到环路端由 $\Omega\mu_{n+1}$ 给出的逐点加法；$e_n$ 再由 Y.1 第 3 条将其送到 $\mu_n$。所以得到阿贝尔群同构。$\square$

## Y.5 球面上同调计算

令 $\mathbb S^n$ 为 $n$-球，取标准基点。

**输入 Y.11（维数公理）.** 对阿贝尔群 $A$，
$$
\widetilde H^0(\mathbb S^0;A)\cong A,
\qquad
\widetilde H^k(\mathbb S^0;A)\cong 0\quad(k>0).
$$
并且对 $m\ge1$，球面 $\mathbb S^m$ 连通，从而
$$
\widetilde H^0(\mathbb S^m;A)\cong0.
$$

该输入属于 EM 上同调的维数性质，可由经典同伦论或合成上同调构造提供。

**定理 Y.12（约化球面上同调）.** 对 $n\ge0$，
$$
\widetilde H^k(\mathbb S^n;A)\cong
\begin{cases}
A,& k=n,\\
0,& k\ne n.
\end{cases}
$$

**证明（证明核）。** 使用球面的悬挂表示
$$
\mathbb S^{n+1}\simeq_*\Sigma\mathbb S^n
$$
和悬挂同构 Y.10。归纳地把
$$
\widetilde H^k(\mathbb S^n;A)
$$
在 $k\ge n$ 时降为
$$
\widetilde H^{k-n}(\mathbb S^0;A)
$$
的相应陈述；最后用输入 Y.11。若 $k<n$，则反复使用 Y.10 共 $k$ 次，化为
$$
\widetilde H^0(\mathbb S^{n-k};A),
$$
而 $n-k\ge1$，故由 Y.11 的连通性部分该群为零。$\square$

**推论 Y.13（非约化球面上同调，$n\ge1$）.** 对 $n\ge1$，
$$
H^k(\mathbb S^n;A)\cong
\begin{cases}
A,& k=0,\\
A,& k=n,\\
0,& k\ne 0,n.
\end{cases}
$$

**证明.** 当 $k=0$ 时，向集合 $A$ 的映射通过球面的集合截断因子化。由于 $\mathbb S^n$ 在 $n\ge1$ 时连通，任一这样的函数等于取基点值所得常值函数，因此 $H^0(\mathbb S^n;A)\cong A$。

当 $k>0$ 时，在任意带基点 $X$ 上，取带基点映射 $\operatorname{ev}: (X\to K_k)\to_*K_k$ 为在基点求值，其纤维就是 $X\to_*K_k$。常值函数给出 $\operatorname{ev}$ 的带基点截面，所以 $\pi_1(\operatorname{ev})$ 满射。由附录 AP.8，纤维到全映射类型对 $\pi_0$ 的映射只有零核，又因 $\pi_0(K_k)$ 可收缩而满射。它由 Y.5 保持阿贝尔群结构，所以 $\widetilde H^k(X;A)\cong H^k(X;A)$。取 $X=\mathbb S^n$ 并用 Y.12。$\square$

## Y.6 Cup product

**输入 Y.14（EM 乘法）.** 对交换环 $R$，存在自然的乘法映射
$$
\smile_{p,q}:K(R,p)\times K(R,q)\to K(R,p+q),
$$
并满足单位、结合、双线性和 graded commutativity 的相干律。

**定义 Y.15（cup product）.** 对代表元
$$
u:X\to K(R,p),\qquad v:X\to K(R,q),
$$
定义
$$
u\smile v
\coloneqq
\smile_{p,q}\circ (u\times v)\circ\Delta_X,
$$
即
$$
(u\smile v)(x)\coloneqq \smile_{p,q}(u(x),v(x)).
$$
下降到集合截断得到
$$
\smile:H^p(X;R)\times H^q(X;R)\to H^{p+q}(X;R).
$$

**定理 Y.16（上同调环律）.** 直和
$$
H^\ast(X;R)\coloneqq\bigoplus_{n\ge0}H^n(X;R)
$$
在 cup product 下构成 graded-commutative ring：
$$
a\smile b=(-1)^{pq}b\smile a
$$
其中 $a\in H^p(X;R)$，$b\in H^q(X;R)$。

**证明（外部输入 / 证明核）。** 运算由 Y.15 定义。结合律、单位律、双线性和 graded commutativity 分别由输入 Y.14 的相干律逐点推出，再用函数外延性和集合截断归纳下降到上同调群。本书不在正文重写其全部高阶相干。$\square$

## Y.7 Eilenberg-Steenrod 性质

**输入 Y.17（合成 Eilenberg-Steenrod 性质）.** EM 上同调满足同伦不变性、长正合列、切除、悬挂同构和维数公理的合适 HoTT 形式。

**使用边界。** 这些性质依赖更系统的 cofibration、pushout、exactness 和群代数开发。本书可引用 Y.17 作为高级外部输入；任何具体计算若不在 Y.10-Y.16 覆盖范围内，应记录所用论文定理或经典来源。

## Y.8 来源与边界

本附录供第十二章引用为教材层定义与证明核。其外部输入分为三类：

1.  EM 型塔与其 loop 等价；
2.  上同调乘法的高阶相干；
3.  Eilenberg-Steenrod 性质和球面维数计算。

这三类输入不回流为前十一章的基础规则。只有在谱、cofiber sequence、长正合列和具体球面计算均已构造后，Y.17 才能由条件化接口升级为书内定理。
