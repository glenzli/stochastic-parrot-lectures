# 附录 BK：Cofiber、Puppe 序列与 Mayer-Vietoris

本附录补入 cofiber sequence 和 Mayer-Vietoris 这条上同调计算主线。附录 AP 处理 fiber sequence 的同伦群长正合列；本附录处理 cofiber、悬挂、Puppe 序列和由 pushout 方块得到的上同调长正合列。

## BK.1 Cofiber

**定义 BK.1（cofiber）。** 对 pointed map 或普通映射 $f:A\to B$，定义 cofiber 为 pushout
$$
\mathsf{cofib}(f)\coloneqq
\mathsf{pushout}\bigl(A\xrightarrow{f}B,\ A\to\mathbf 1\bigr).
$$
记规范映射为
$$
i:B\to\mathsf{cofib}(f)
$$
并记 collapsed point 为 $\ast:\mathsf{cofib}(f)$。

**命题 BK.2（cofiber 递归泛性质，书内证明核）。** 给定类型 $X$，定义函数
$$
\mathsf{cofib}(f)\to X
$$
等价于给出函数 $g:B\to X$、点 $x_0:X$，以及同伦
$$
\prod_{a:A}(g(f(a))=x_0).
$$

**证明.** 这是命题 10.7 的实例，采用函数外延性。左腿为 $f:A\to B$，右腿为常值映射 $A\to\mathbf 1$；在目标 $X$ 中的 cocone 数据正是 $g$、$x_0$ 和连接路径族。$\square$

## BK.2 Suspension as cofiber

**命题 BK.3（悬挂是到单位映射的 cofiber）。** 对类型 $A$，
$$
\Sigma A\simeq\mathsf{cofib}(A\to\mathbf 1).
$$

**证明.** $\mathsf{cofib}(A\to\mathbf 1)$ 是 pushout
$$
\mathbf 1\leftarrow A\to\mathbf 1,
$$
这正是悬挂的 HIT 构造：两个端点 north/south 和对每个 $a:A$ 的 meridian。由 pushout 与 suspension 的递归原则互相构造映射，并用 HIT 依赖消去证明互逆。$\square$

## BK.3 Cofiber sequence

**定义 BK.4（cofiber sequence）。** 对 pointed map $f:A\to_\ast B$，有序列
$$
A\xrightarrow{f}B\to\mathsf{cofib}(f)\to\Sigma A\to\Sigma B\to\Sigma\mathsf{cofib}(f)\to\cdots
$$
其中 $\mathsf{cofib}(f)\to\Sigma A$ 由 pushout 的边界映射给出。

**命题 BK.5（边界映射）.** 令 $A,B$ 的基点分别为 $a_0,b_0$，以折叠点为 $C_f\coloneqq\mathsf{cofib}(f)$ 的基点，并在本命题中取 $\Sigma A$ 的南极为基点。存在带基点映射
$$
\partial:C_f\longrightarrow_*\Sigma A
$$
使 $i$ 后接 $\partial$ 等于常值带基点映射。

**证明（书内证明）.** 用 BK.2 定义 $\partial$：在 $B$ 上取北极，折叠点取南极，对 $a:A$ 的 glue 取 $\mathsf{merid}(a)$。$\partial$ 在折叠点判断地等于南极。令 $i:B\to_* C_f$ 的基点路径为 $f$ 的基点路径之逆经 $i$ 的路径像，再接 $a_0$ 对应的 glue。于是 $\partial i$ 在各点取北极，其基点路径由 glue 的计算等于 $\mathsf{merid}(a_0)$。取逐点同伦 $\mathsf{merid}(a_0)$ 并用函数外延性得到到常值南极的函数路径；上述基点计算使它成为带基点映射类型中的路径。若取北极作为悬挂的基点，可沿 $\mathsf{merid}(a_0)^{-1}$ 改变目标基点。$\square$

## BK.4 从 cofiber 到映射纤维

**命题 BK.6（带基点映射的零纤维）.** 固定 $f:A\to_*B$。对任意带基点类型 $Z$，有自然的带基点等价
$$
(C_f\to_*Z)
\simeq_*
\mathsf{fib}_{f^\ast}\bigl(\operatorname{const}_{z_0}\bigr),
\qquad
f^\ast:(B\to_*Z)\longrightarrow_*(A\to_*Z).
$$

**证明（书内证明核）.** BK.2 的数据中，指定折叠点到 $z_0$ 的路径后，可以把折叠点的值归约为 $z_0$，留下 $g:B\to Z$ 及 $H:g\circ f\sim\operatorname{const}_{z_0}$。其中 $H(a_0)$ 与 $f$ 的基点路径确定 $g$ 的基点路径。反过来，指定 $g$ 的基点路径和带基点零同伦，等价于指定 $H$ 与一条等式，要求 $g$ 的基点路径为由 $H(a_0)$ 算出的那条路径。这一附加依赖和对固定 $H$ 可收缩。用函数外延性把带基点零同伦写成带基点映射类型中的等式，得到所列纤维。常值映射带常值同伦对应零纤维的基点。$\square$

以 $i:B\to_*C_f$ 替代 $f$ 再用 BK.6，得到 $C_i$ 的映射类型等价于 $(A\to_*Z)$ 在常值映射的环路空间。再用 Y.9 的悬挂泛性质，经自然性将此余纤维识别为 $\Sigma A$。这说明为何 Puppe 序列的头四项为 $A\to B\to C_f\to\Sigma A$。

## BK.5 Reduced cohomology exactness

**定义 BK.7（cofiber 上同调的连接映射）。** 采用 Y.1 的 EM 型塔。对 $Z=K(G,n+1)$ 的 BK.6 带基点纤维序列使用 AP.6。通过 Y.1 的环路等价，把 $\pi_1(A\to_*K(G,n+1))$ 识别为 $\widetilde H^n(A;G)$。在此识别下，连接映射为
$$
\delta:\widetilde H^n(A;G)\longrightarrow\widetilde H^{n+1}(C_f;G).
$$

**命题 BK.8（cofiber 上同调长正合列）。** 在 BK.7 的条件下有长正合列
$$
\cdots\to\widetilde H^n(C_f;G)\to\widetilde H^n(B;G)\to
\widetilde H^n(A;G)\xrightarrow{\delta}
\widetilde H^{n+1}(C_f;G)\to\cdots .
$$

**证明（条件化推导）.** 对每个 $Z=K(G,n+1)$ 取 BK.6 的映射纤维序列，再用 AP.8。环路与带基点映射交换，此等价由函数外延性及基点相干给出，随后用 Y.1 将各个一阶同伦群识别为前一次数的上同调群。识别后的正合片段在相同次数与映射上相接。$\square$

## BK.6 Mayer-Vietoris

**定义 BK.9（pushout cover）。** 给定 pushout 方块
$$
\begin{array}{ccc}
A&\to&U\\
\downarrow&&\downarrow\\
V&\to&X
\end{array}
$$
称其为 cover datum。这里 $X$ 是 $U$ 和 $V$ 沿 $A$ glue 得到的 homotopy pushout。

**命题 BK.10（Mayer–Vietoris 长正合列）。** 固定阿贝尔群 $G$ 和 Y.1 的 EM 型塔。对 BK.9 的 pushout 方块，有长正合列
$$
\cdots\to H^n(X;G)\to H^n(U;G)\oplus H^n(V;G)\to H^n(A;G)
\xrightarrow{\delta} H^{n+1}(X;G)\to\cdots .
$$
第二张箭头取两个限制之差。

**证明（条件化推导）.** 令 $Z=K(G,n)$。命题 10.7 给出 $(X\to Z)$ 与两个限制映射的同伦拉回的等价。对 $u:U\to Z$、$v:V\to Z$，该拉回所需的相容路径 $u|_A=v|_A$ 等价于 $u|_A-v|_A=0$，因为逐点群律使减去 $v|_A$ 成为等价。因此拉回是限制之差在零点的纤维，各基点为常值零映射。应用 AP.8，再用 Y.1 和函数外延性把映射空间的一阶同伦群识别为低一次的上同调群，于是各阶片段拼接成所述序列。$\square$

**边界 BK.11（局部系数）。** 上式中的群 $G$ 是常值系数。非平凡局部系数须使用附录 BM 的扭曲族与沿粘合路径的运输。

## BK.8 从 cofiber 到正合列的边界

Cofiber 与 suspension 可由 pushout 在书内形成；Puppe 序列的全体自然性、局部系数 Mayer--Vietoris 以及与谱序列的比较还需要额外外部输入。常系数公式不能替代局部系统，mapping-out 的 fiber 描述也不能在未验证连通性或 EM 型输入时自动产生长正合列。
