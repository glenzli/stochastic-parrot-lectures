# 附录 BA：构造性分析中的连续性、紧致性与典型定理

附录 AK、AR、AW 建立实数对象、序和 Cauchy-Dedekind 比较。本附录继续给出构造性分析的基础定理接口：连续函数、一致连续、紧区间和中值/极值型定理的构造性版本。度量空间、级数、一致收敛、Banach 不动点和 Riemann 积分的工作层见附录 BO。

## BA.1 连续性

**定义 BA.1（点态连续）.** 函数 $f:\mathbb R_C\to\mathbb R_C$ 在 $x$ 处连续，若
$$
\prod_{\varepsilon>0}
\left\|
\sum_{\delta>0}
\prod_y |x-y|<\delta\to |f(x)-f(y)|<\varepsilon
\right\|.
$$

**定义 BA.2（一致连续）.** $f$ 在子类型 $D\subseteq\mathbb R_C$ 上一致连续，若
$$
\prod_{\varepsilon>0}
\left\|
\sum_{\delta>0}
\prod_{x,y:D}|x-y|<\delta\to |f(x)-f(y)|<\varepsilon
\right\|.
$$

**命题 BA.3（多项式一致连续于有界区间）.** 任意有理系数多项式函数在闭有界区间 $[a,b]$ 上一致连续。

**证明核.** 用 Horner 表达式和 AR.8 的乘法 Cauchy 估计。闭有界区间给出统一界 $M$；每个加法和乘法步骤给出 Lipschitz 多项式界。对多项式次数归纳，合成误差预算得到统一 $\delta$。$\square$

## BA.2 Totally bounded 与 Cauchy compact

**定义 BA.4（totally bounded）.** 类型 $X$ 带度量，若对每个 $\varepsilon>0$，存在有限列表 $x_1,\ldots,x_n:X$，使每个 $x:X$ 距某个 $x_i$ 小于 $\varepsilon$。存在性用命题截断封装。

**定义 BA.5（Cauchy complete metric type）.** 度量类型 $X$ Cauchy complete，若每个 Cauchy 近似有极限。

**定义 BA.6（constructively compact）.** $X$ 构造性紧，若它 totally bounded 且 Cauchy complete。

**命题 BA.7（闭区间 totally bounded）.** 对 $a<b$，闭区间 $[a,b]\subseteq\mathbb R_C$ totally bounded。

**证明.** 给定正有理数 $\varepsilon$，取正整数 $N$ 使 $2(b-a)/N<\varepsilon$。用网格
$$
a,\ a+(b-a)/N,\ldots,b
$$
覆盖区间。固定 $x\in[a,b]$。由 $b-a>0$ 可取归一化坐标
$u=(x-a)/(b-a)\in[0,1]$，并在命题目标中取一个与 $u$ 距离小于 $1/N$ 的有理近似。将这个有理数裁剪到 $[0,1]$，距离上界保持。用有理数的可判定序选出与裁剪值相差至多 $1/N$ 的 $j/N$。于是 $|u-j/N|<2/N$，映回原区间即得距离小于 $\varepsilon$ 的网格点。$\square$

**命题 BA.8（闭区间 Cauchy complete）.** $[a,b]$ 是 Cauchy complete。

**证明核.** Cauchy 近似在 $\mathbb R_C$ 中有极限 AK.9。闭区间条件 $a\le x_n\le b$ 对极限闭合：若极限 $x<a$，由严格序开放性和 Cauchy 收敛，足够后项也 $<a$，矛盾；$x>b$ 同理。因此极限仍在 $[a,b]$。$\square$

## BA.3 一致连续定理

**定理 BA.9（有限局部模覆盖推出一致连续）.** 设 $X,Y$ 为度量类型。假设对每个正有理数 $\varepsilon$，仅仅存在一列中心 $x_i:X$ 与正有理半径 $r_i$，满足

1. 半径 $r_i$ 的开球覆盖 $X$，即每个 $x$ 都仅仅有一个 $i$ 满足 $d_X(x_i,x)<r_i$。
2. 对 $d_X(x_i,z)<2r_i$ 的每个 $z$，有 $d_Y(f(x_i),f(z))<\varepsilon/2$。

则 $f:X\to Y$ 一致连续。

**证明.** 固定 $\varepsilon$。消去有限覆盖的存在性截断，取 $\delta$ 为 $1$ 与全部 $r_i$ 的最小值。若 $d_X(x,y)<\delta$，在距离命题中取覆盖 $x$ 的 $i$。三角不等式给 $d_X(x_i,y)<2r_i$，从第二项得到 $f(x)$ 和 $f(y)$ 到 $f(x_i)$ 的距离均小于 $\varepsilon/2$。合成得到所需结论。$\square$

Totally bounded 给的是同一预设半径的有限网。要从点态连续得到上述由局部模决定半径的有限覆盖，还需相应的开覆盖紧性原则。

## BA.4 中值与极值

**定理 BA.10（近似中值定理）.** 设 $f:[a,b]\to\mathbb R_C$ 一致连续，且
$$
f(a)<0<f(b).
$$
则对任意正有理数 $\varepsilon$，仅仅存在 $x:[a,b]$ 使
$$
|f(x)|<\varepsilon.
$$

**证明.** 在命题目标中取 $\varepsilon/3$ 对应的一致连续半径，并将区间等分，使网格间距小于该半径。记网格点为 $x_0,\ldots,x_N$。对各点选有理数 $q_j$，使
$|f(x_j)-q_j|<\varepsilon/3$。这里只取有限多个仅仅存在的近似，依次消去到最终命题即可。
若 $q_0\ge0$ 或 $q_N\le0$，对应端点已满足要求。其余情形用有理序选相邻的一对 $q_j\le0<q_{j+1}$。此时 $f(x_j)<\varepsilon/3$、$f(x_{j+1})>-\varepsilon/3$，且两函数值距离小于 $\varepsilon/3$，故 $f(x_j)>-2\varepsilon/3$。$\square$

如要得到精确零点，还可另给一列相容的嵌套区间，区间长度趋零且始终保有两端异号。它们的端点极限由完备性给出，再由连续性和序的闭合性得到零点。

**定理 BA.11（近似最大值）.** 若 $f:[a,b]\to\mathbb R_C$ 一致连续，则对任意正有理数 $\varepsilon$，仅仅存在 $x:[a,b]$ 使
$$
\prod_{y:[a,b]} f(y)\le f(x)+\varepsilon.
$$

**证明.** 在命题目标中取 $\varepsilon/3$ 对应的半径 $\delta$ 及 BA.7 的有限 $\delta$-网。每个网格点取函数值的一个有理近似 $q_j$，误差小于 $\varepsilon/3$。在这列有理数中选最大值 $q_i$。对任意 $y$，在不等式的命题目标中取距离 $y$ 小于 $\delta$ 的 $x_j$。于是
$$
f(y)<f(x_j)+\varepsilon/3<q_j+2\varepsilon/3
\le q_i+2\varepsilon/3<f(x_i)+\varepsilon.
$$
取 $x_i$ 给出所需的截断见证。$\square$

## BA.5 构造性紧致性的边界

有限网格、序列紧致、fan-style compactness 与开覆盖紧致在构造性数学中不是无条件等价。中值和极值结论必须保留 locatedness、完备性、选择原则及误差预算；附录 BO 的度量与积分接口也不增强这些假设。
