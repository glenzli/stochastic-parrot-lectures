# 附录 AV：Serre、Atiyah-Hirzebruch 与 Adams 谱序列接口

附录 AQ 给出 exact couple 的代数核。本附录先把过滤的 cofiber 长正合列写成 exact couple，再陈述 Serre、Atiyah–Hirzebruch 与 Adams 谱序列的采用范围。三者的页和收敛目标依赖不同的几何输入。

## AV.1 过滤对象到 exact couple

**定义 AV.1（filtered cohomology object）.** 给定类型或谱对象 $X$ 的递增过滤
$$
0=X_{-1}\to X_0\to X_1\to\cdots\to X,
$$
以及约化上同调理论 $\widetilde E^\ast(-)$。$0$ 为单点带基点空间或零谱，约定 $X_p=0$ 对 $p<-1$。令
$$
D_1^{p,q}\coloneqq \widetilde E^{p+q}(X_p),\qquad
E_1^{p,q}\coloneqq \widetilde E^{p+q}(X_p/X_{p-1}).
$$

**输入 AV.2（cofiber 长正合列）.** 每个 cofiber sequence
$$
X_{p-1}\to X_p\to X_p/X_{p-1}
$$
诱导上同调长正合列。

**命题 AV.3（过滤给出 exact couple）.** 在 AV.1-AV.2 下，连接映射、限制映射和商映射组成 exact couple，从而生成谱序列
$$
E_r^{p,q}.
$$

**证明（条件化书内证明）.** 取 AV.2 的长正合列片段
$$
\widetilde E^n(X_p/X_{p-1})\longrightarrow
\widetilde E^n(X_p)\longrightarrow
\widetilde E^n(X_{p-1})\longrightarrow
\widetilde E^{n+1}(X_p/X_{p-1}).
$$
因此 $i:D_1^{p,q}\to D_1^{p-1,q+1}$ 是限制，$j:D_1^{p,q}\to E_1^{p+1,q}$ 是相邻一层的连接同态，$k:E_1^{p,q}\to D_1^{p,q}$ 由商映射诱导。长正合列恰好给出 AQ.2 要求的三处正合性。由 AQ.6 对 $j$ 次数的更新规则，$d_r=j_rk_r$ 的双次数为 $(r,1-r)$。$\square$

## AV.2 Serre cohomology spectral sequence

**输入 AV.4（经典 Serre 纤维化）。** 设 $F\to X\to B$ 为经典空间的 Serre 纤维化，$B$ 是路径连通的有限 CW 复形，$F$ 连通。固定交换环 $R$，以 $\mathscr H^q$ 记各纤维的 $H^q(-;R)$ 及沿底空间路径的运输所成的局部系数系统。

**外部输入定理 AV.5（Serre 上同调谱序列）。** 在 AV.4 的条件下有第一象限谱序列
$$
E_2^{p,q}\cong H^p(B;\mathscr H^q)\Rightarrow H^{p+q}(X;R),
\qquad
d_r:E_r^{p,q}\to E_r^{p+r,q-r+1}.
$$
若 $\mathscr H^q$ 的基点环路作用平凡，右侧的局部系数可用常系数群 $H^q(F;R)$ 表示。采用来源 Theorem 5.2，有限骨架给出的目标过滤是有限的。[McCleary，A User’s Guide to Spectral Sequences，第 2 版，第 5.1 节](https://doi.org/10.1017/CBO9780511618660)

**使用边界。** 这是经典空间及其普通上同调的输入。要用于合成类型，还需给出所用骨架、纤维运输、上同调比较及相对层识别。AV.3 只提供这些数据出现后的代数步骤。

## AV.3 Atiyah-Hirzebruch spectral sequence

**输入 AV.6（广义约化上同调）。** 设 $E$ 为经典谱。对带基点空间 $X$，取
$$
\widetilde E^m(X)\coloneqq[\Sigma^\infty X,\Sigma^mE],
\qquad
\widetilde E_m(X)\coloneqq\pi_m(E\wedge\Sigma^\infty X).
$$
两式的次数可为任意整数。采用 cofiber 序列的长正合列和悬挂公理。系数群是 $\widetilde E^q(\mathbb S^0)=\pi_{-q}(E)$ 和 $\widetilde E_q(\mathbb S^0)=\pi_q(E)$。

**外部输入定理 AV.7（有限 CW 复形的 AHSS）。** 对以一个 0-胞为基点的有限 CW 复形 $X$，取其相对于基点的骨架过滤。经典的上同调与同调版本分别为
$$
E_2^{p,q}\cong\widetilde H^p(X;\pi_{-q}E)
\Rightarrow\widetilde E^{p+q}(X),
\qquad
E^2_{p,q}\cong\widetilde H_p(X;\pi_q E)
\Rightarrow\widetilde E_{p+q}(X).
$$
两者都具有由有限骨架给出的有限收敛过滤。上同调版的 $d_1$ 是胞腔上边缘，相应的同调版用胞腔边缘。采用经典骨架过滤构造，见 Davis–Kirk 第 9.2、9.5 节。[Lecture Notes in Algebraic Topology](https://bookstore.ams.org/gsm-35)

**命题 AV.8（相对层的系数计算）。** 若一层为有限个 $p$-球的 wedge，记这些球的指标集为 $I_p$，则
$$
\widetilde E^{p+q}(X_p/X_{p-1})
\cong
\prod_{\alpha\in I_p}\pi_{-q}(E).
$$

**证明（条件化推导）.** 从 wedge 映入代表谱的同伦类分解为各球的映射类。对每个球使用 $p$ 次悬挂同构，得到 $\widetilde E^q(\mathbb S^0)$，再用 AV.6。$\square$

## AV.4 Adams spectral sequence

**输入 AV.9（经典 mod-$p$ Adams resolution）。** 取素数 $p$，令 $H=H\mathbb F_p$。在经典谱中，取逆向塔
$$
Y=Y_0\longleftarrow Y_1\longleftarrow Y_2\longleftarrow\cdots
$$
及映射 $Y_s\to K_s$。指定 $Y_{s+1}$ 为该箭头的纤维，$K_s$ 为局部有限个悬移 $H$ 的 wedge，并要求 $H^\ast(K_s;\mathbb F_p)\to H^\ast(Y_s;\mathbb F_p)$ 满射。采用来源 Definition 2.1.3。[Ravenel，Complex Cobordism and Stable Homotopy Groups of Spheres，第 2.1 节](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ravenel2.pdf#page=54)

**外部输入定理 AV.10（经典 mod-$p$ Adams 谱序列）。** 设 $X$ 是有限 CW 谱，$Y$ 是连通且有限型的经典谱。采用源谱在第一位的记号 $[X,Z]_k\coloneqq[\Sigma^kX,Z]$。谱序列
$$
E_2^{s,t}\cong
\operatorname{Ext}_{\mathcal A_p}^{s,t}(H^\ast(Y;\mathbb F_p),H^\ast(X;\mathbb F_p))
\Rightarrow [X,Y\wedge\widehat{\mathbb S}_p]_{t-s}
$$
强收敛，其中 $\mathcal A_p$ 是 Steenrod 代数，$\widehat{\mathbb S}_p$ 为 $p$-完备球谱。有限源谱满足来源 Theorem 15.6 关于 mod-$p$ 同调逐次有限且高次数消失的假设。取 $X=\mathbb S$ 即计算目标谱在 $p$-完备化后的稳定同伦群。[Boardman，Conditionally Convergent Spectral Sequences，第 15 节](https://people.math.rochester.edu/faculty/doug/otherpapers/boardman-SS.pdf#page=38)

**HoTT 边界.** 要在 HoTT 中内部化 AV.10，需要：

1.  spectrum category 或足够强的 stable homotopy interface；
2.  Steenrod algebra 的合成构造；
3.  Ext 群的代数开发；
4.  Adams resolution 的构造；
5.  完备化和收敛定理。

AV.10 在本书中不是内部定理，而是稳定同伦论外部接口的精确目标格式。

## AV.5 收敛结论的输入边界

Serre、AHSS 与 Adams 谱序列分别需要 fibration、cellular filtration 与 Adams resolution；共同出现的页和微分并不使这些输入相同。Cellular filtration、局部系数、cofiber 长正合列、spectrum 范畴、Steenrod algebra、Ext 与相应收敛定理缺一不可，未列齐时不能断言目标或强收敛。
