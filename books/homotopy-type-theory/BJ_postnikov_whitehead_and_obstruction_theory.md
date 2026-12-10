# 附录 BJ：Postnikov Towers、Whitehead 定理与障碍理论接口

本附录补入合成同伦论中连接截断、同伦群和分类问题的核心骨架：Postnikov tower、Whitehead theorem、Eilenberg-Mac Lane fiber 和 obstruction theory。它们是 HoTT 中从“单个空间计算”走向“同伦类型分类”的必要部分。

## BJ.1 截断塔

**定义 BJ.1（Postnikov 截断塔）。** 对类型 $X$，其 Postnikov tower 是由截断泛性质给出的反向系统
$$
\cdots\to\|X\|_{n+1}\to\|X\|_n\to\cdots\to\|X\|_0\to\|X\|_{-1}.
$$
映射 $\|X\|_{n+1}\to\|X\|_n$ 由 $\|X\|_n$ 是 $n$-type 和 $|-|_n:X\to\|X\|_n$ 的泛性质诱导。

**命题 BJ.2（塔映射相容性，书内证明核）。** 对 $k\le m\le n$，存在规范映射
$$
\tau_{n,m}:\|X\|_n\to\|X\|_m
$$
且
$$
\tau_{m,k}\circ\tau_{n,m}=\tau_{n,k}
$$
在函数外延性下成立。

**证明.** $\tau_{n,m}$ 由 $\|X\|_m$ 也是 $n$-type 和 $X\to\|X\|_n$ 的泛性质从 $X\to\|X\|_n$ 因子化得到。两个复合与 $\tau_{n,k}$ 预合成 $X\to\|X\|_n$ 后都等于 $X\to\|X\|_k$；由截断泛性质的唯一性和函数外延性得到相等。$\square$

## BJ.2 同伦群作为截断塔 fiber

**定义 BJ.3（homotopy fiber of Postnikov stage）。** 对 pointed connected type $(X,x_0)$，定义第 $n$ 层 fiber
$$
F_n(X)\coloneqq
\mathsf{fib}_{\|X\|_n\to\|X\|_{n-1}}(|x_0|_{n-1}).
$$

**命题 BJ.4（截断塔纤维的层级）.** 设 $(X,x_0)$ 为带基点连通类型，$n\ge1$。$F_n(X)$ 是 $(n-1)$-连通的 $n$-type，并有 $\pi_n(F_n(X))\cong\pi_n(X)$。

**证明（条件化书内推导）.** 两个截断层都是 $n$-types，所以两层间映射的纤维也是 $n$-type。截断的两次泛性质给出 $\|\|X\|_n\|_{n-1}\simeq\|X\|_{n-1}$，并识别指定箭头为 $\|X\|_n$ 的 $(n-1)$-截断单位。由来源 Corollary 7.5.8，它是 $(n-1)$-连通映射。应用 AP.8，在 $\pi_{n+1}(\|X\|_{n-1})=0$ 与 $\pi_n(\|X\|_{n-1})=0$ 之间得到 $\pi_n(F_n(X))\cong\pi_n(\|X\|_n)$。来源 Corollary 8.4.8 作用于 $n$-连通单位 $X\to\|X\|_n$，识别后者为 $\pi_n(X)$。$\square$ [HoTT Book，第 7.5、8.4 节](https://homotopytypetheory.org/book/)

**输入 BJ.5（Eilenberg–Mac Lane 纤维的识别）。** 对 $n\ge2$，若给定与 $\pi_n$ 同构相容的 EM 分类比较，则纤维 $F_n(X)$ 可识别为 $K(\pi_n(X),n)$。在 $n=1$ 时，$\pi_1(X)$ 可为非阿贝尔群。该情形需要使用附录 BF 的连通 1-type 及其群的 delooping。

## BJ.3 Whitehead 定理

**定义 BJ.6（同伦群弱等价）。** 设 $f:X\to Y$。若 $\|f\|_0$ 是集合等价，且对每个 $x:X$ 及每个 $k\ge1$，$\pi_k(f):\pi_k(X,x)\to\pi_k(Y,f(x))$ 是群同构，则称 $f$ 为同伦群弱等价。

**外部输入定理 BJ.7（截断类型的 Whitehead 定理）。** 设 $r\ge-2$ 为一个固定的有限截断次数。若 $X,Y$ 都是 $r$-type，且 $f:X\to Y$ 满足 BJ.6，则 $f$ 是等价。采用来源 Theorem 8.8.3，其归纳步对路径类型降低一次截断次数。[HoTT Book，第 8.8 节](https://homotopytypetheory.org/wp-content/uploads/2013/03/hott-online-611-ga1a258c.pdf#page=306)

**边界 BJ.8.** 一般类型可采用另一条条件化路线：若已知 $f$ 在每层诱导等价 $\|X\|_n\simeq\|Y\|_n$，给定自然相容的截断塔极限，且 $X,Y$ 到各自截断塔极限的比较都是等价，则 $f$ 是等价。其理由是逐层等价给出极限的等价，再用两端的比较。塔比较的等价性属于独立输入。

## BJ.4 Obstruction classes

**定义 BJ.9（lifting problem）。** 给定 Postnikov stage map
$$
p:E_{n+1}\to E_n
$$
和映射 $g:A\to E_n$，lifting problem 是 fiber
$$
\sum_{\tilde g:A\to E_{n+1}}(p\circ\tilde g=g).
$$

**定义 BJ.10（常系数障碍类）。** 设 $n\ge1$、$G$ 是阿贝尔群，并给定 $k:E_n\to K(G,n+2)$。假设 $p:E_{n+1}\to E_n$ 在 $E_n$ 上等价于
$$
\left(\sum_{b:E_n}(k(b)=0)\right)\longrightarrow E_n.
$$
对 $g:A\to E_n$，障碍类是 $[k\circ g]:H^{n+2}(A;G)$。在局部系数情形，相应的输入是一个扭曲 EM 族及该族中的分类截面，见附录 BM.16。

**命题 BJ.11（零障碍与仅仅存在的提升）。** 在 BJ.10 的常系数输入下，$[k\circ g]=0$ 当且仅当
$$
\left\|\sum_{\tilde g:A\to E_{n+1}}(p\circ\tilde g=g)\right\|
$$
成立。

**证明（条件化书内证明）.** 将 $E_{n+1}$ 换为 BJ.10 的依赖和。给定提升及其投影路径，把第二分量沿逐点投影路径 transport，得到 $\prod_{a:A}(k(g(a))=0)$。反向从该族直接取第一分量为 $g$ 的提升。双方互逆由 $\Sigma$-路径公式和函数外延性给出，因此未截断的提升类型等价于 $k\circ g=\operatorname{const}_0$。来源 Theorem 7.3.12 在集合截断上的路径类型公式，将 $[k\circ g]=0$ 识别为该路径类型的命题截断。$\square$ [HoTT Book，第 7.3 节](https://homotopytypetheory.org/book/)

## BJ.5 Postnikov classification

**定义 BJ.12（Postnikov data）。** 一个 connected type 的 Postnikov data 包含：

1.  同伦群族 $\pi_n$；
2.  每层的 group action 或 local coefficient data；
3.  对 $n\ge1$，取 BM.16 的 $L_n$ 后，给出扭曲族 $K(L_n,n+2)$ 在 $\|X\|_n$ 上的分类截面 $k_n$。若系数已给定为常值系统，它可写为到固定 EM 型的映射。
4.  识别及相干条件，使下一层由分类截面与零截面的逐点路径族给出。

**事实 BJ.13（分类接口）。** 在有 EM 型、局部系数和 tower 收敛的口径中，connected types 可由 Postnikov data 重建到相应等价。

**外部边界.** 本书只把该事实作为 obstruction theory 接口。其定理身份依赖 local coefficient、twisted EM types、tower limit 和 Whitehead principle 的精确外部版本。

## BJ.6 塔收敛与分类边界

有限 Postnikov stage 与由全部 stages 重建原类型是不同结论。后者需要 EM 型、局部系数、twisted cohomology、tower convergence 与 Whitehead 原理；本附录没有从基础 HIT 规则构造这些数据，因此只允许在定理逐项列出这些输入后使用分类结论。
