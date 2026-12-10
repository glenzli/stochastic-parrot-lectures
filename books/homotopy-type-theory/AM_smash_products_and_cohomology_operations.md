# 附录 AM：Smash Product、对称幺半结构与上同调运算

本附录补上 pointed 类型的 smash product。该结构是稳定同伦论、球面乘法、cup product 和谱的基础；近年已有对称幺半性的严格证明路线，因此不能只把它列为远景。

## AM.1 Pointed 类型

**定义 AM.1（pointed 类型）.** pointed 类型为
$$
X_\ast\coloneqq(X,x_0)
$$
其中 $X:\mathcal U$ 且 $x_0:X$。pointed 映射为
$$
(X_\ast\to_\ast Y_\ast)
\coloneqq
\sum_{f:X\to Y}f(x_0)=y_0.
$$

**定义 AM.2（wedge）.** pointed 类型的 wedge
$$
X\vee Y
$$
定义为 pushout
$$
X\leftarrow\mathbf 1\to Y
$$
其中两条映射选取基点。

**定义 AM.3（smash product）.** smash product
$$
X\wedge Y
$$
定义为 cofiber
$$
X\vee Y\to X\times Y,
$$
其中 wedge 到积的箭头在两侧分别取 $x\mapsto(x,y_0)$ 与 $y\mapsto(x_0,y)$，基点粘合取反身路径。其 cofiber 的折叠点是 smash product 的基点。这个 cofiber 是 pushout
$$
\begin{array}{ccc}
X\vee Y&\to&X\times Y\\
\downarrow&&\downarrow\\
\mathbf 1&\to&X\wedge Y.
\end{array}
$$

## AM.2 基本泛性质

**定义 AM.4（双基点消失映射）.** 给定带基点类型 $(X,x_0),(Y,y_0),(Z,z_0)$，一个双基点消失映射由 $f:X\times Y\to Z$、路径族
$$
u:\prod_{x:X}f(x,y_0)=z_0,\qquad v:\prod_{y:Y}f(x_0,y)=z_0,
$$
以及路径 $u(x_0)=v(y_0)$ 组成。

**命题 AM.5（smash product 的映射泛性质）.** $X\wedge Y\to_*Z$ 等价于上述双基点消失映射的类型。

**证明（书内证明核）.** 先用 10.7 展开定义 AM.3 的 pushout。带基点映射在折叠点的值配有到 $z_0$ 的路径，因而可将余锥数据中单位类型上的映射收缩为以 $z_0$ 为值。剩余数据是 $f$ 及沿 $X\vee Y\to X\times Y$ 与常值 $z_0$ 的同伦。再按 L.20 用 wedge 的依赖消去展开这个同伦，得到 $u,v$ 与沿 wedge glue 的相容路径。沿 glue 在积中计算为反身路径，故相容性化为 $u(x_0)=v(y_0)$。反向用依赖消去组装同伦，再用 10.7 得到带基点映射。点、路径的计算给出数据一侧的逆律；对两个截面的逐点等式再用依赖消去及函数外延性得到另一侧。$\square$

**条件化推论 AM.6（球面 smash）.** 对 $m,n\ge0$，采用 AM.7 及带基点等价 $\mathbb S^1\wedge T\simeq_*\Sigma T$、$\mathbb S^{k+1}\simeq_*\Sigma\mathbb S^k$。则 $\mathbb S^m\wedge\mathbb S^n\simeq_*\mathbb S^{m+n}$。

**证明（条件化推导）.** 对 $m$ 归纳。$m=0$ 用单位等价。归纳步将 $\mathbb S^{m+1}$ 改写为 $\mathbb S^1\wedge\mathbb S^m$，用结合等价把它与 $\mathbb S^n$ 的 smash 改写为 $\mathbb S^1\wedge(\mathbb S^m\wedge\mathbb S^n)$。再用归纳假设与悬挂识别。$\square$

## AM.3 对称幺半结构

**输入 AM.7（smash product 的 1-coherent symmetric monoidal structure）.** pointed 类型宇宙在 $\wedge$ 下带有：

1.  结合等价
    $$
    (X\wedge Y)\wedge Z\simeq X\wedge(Y\wedge Z);
    $$
2.  单位对象 $\mathbb S^0$ 与左右单位等价；
3.  交换等价
    $$
    X\wedge Y\simeq Y\wedge X;
    $$
4.  pentagon、triangle、hexagon 等 1-coherent 相干。

**验证状态。** 采用 Ljungström，2024，Theorem 24，和 Remark 6 所给的 smash HIT 与 pushout 版本的识别。来源结论为 symmetric monoidal wild category，恰好提供所列层级的相干数据。[Symmetric monoidal smash products in homotopy type theory](https://doi.org/10.1017/S0960129524000318)

**说明 AM.8（带次序的迭代 smash）。** 对一列有编号的带基点类型，给出两个括号化及一个指定的因子置换后，可用 AM.7 的结合、单位及交换等价组合出相应的带基点等价。具体相干等式沿用来源的 1-coherent 层级。若有重复因子，仍须保留指定的置换。

## AM.4 Cup product 的 smash 版本

**定义 AM.9（约化外积的输入与构造）.** 固定交换环 $R$。假设附录 Y.14 的乘法 $K(R,p)\times K(R,q)\to K(R,p+q)$ 配有 AM.4 的零值路径及交点相干，因而诱导带基点乘法
$$
m_{p,q}:K(R,p)\wedge K(R,q)\to_*K(R,p+q).
$$
给定约化上同调的带基点代表元 $u:X\to_*K(R,p)$、$v:Y\to_*K(R,q)$，外积由 $m_{p,q}\circ(u\wedge v):X\wedge Y\to_*K(R,p+q)$ 的类给出。普通上同调代表元不带基点数据，其乘法使用 Y.15 的笛卡尔积公式。

**定义 AM.10（约化 cup product）.** 对同一个带基点空间 $X$ 上的约化代表元 $u,v$，将 AM.9 的映射与约化对角
$$
X\xrightarrow{\Delta}X\times X\longrightarrow X\wedge X
$$
复合。第二箭头在基点的相容由 smash 的折叠路径给出。

**说明 AM.11（交换与符号）。** 交换两个因子将约化对角与 smash 的交换等价相容地复合。因此，若要从 AM.10 证明 graded commutativity，尚需比较 $m_{p,q}$ 与经交换后所得的 $m_{q,p}$。该比较在集合截断后应给出因子 $(-1)^{pq}$。附录 Y.14 把这一符号律列为乘法输入。

## AM.5 谱的最小接口

**定义 AM.12（预谱）.** 预谱为一列 pointed 类型 $E_n$ 与结构映射
$$
\sigma_n:\Sigma E_n\to_\ast E_{n+1}.
$$

**定义 AM.13（Omega 谱）.** 预谱为 Omega 谱，若伴随映射
$$
E_n\to_\ast\Omega E_{n+1}
$$
均为等价。

**定义 AM.14（谱表示上同调）.** 若 $E$ 为谱，可定义
$$
E^n(X)\coloneqq\|X\to_\ast E_n\|_0
$$
或按 suspension shift 调整编号。

**边界 AM.15.** 要得到稳定同伦范畴，还需要谱之间的映射谱、稳定等价、同伦范畴或 $\infty$-范畴结构。本书当前只写预谱/Omega 谱接口，不声称完成稳定同伦论教材。

## AM.6 本附录的接口

1.  附录 Y 的 cup product 输入 Y.14 在有 AM.9 所列数据时可用 smash 的带基点形式表示。
2.  第十二章的谱入口应引用 AM.12-AM.15，而非只给一句纲要。
3.  若后续要写稳定同伦论专章，第一步是把 AM.7 的 1-coherent 结构提升或替换为足以定义谱范畴的相干结构。
