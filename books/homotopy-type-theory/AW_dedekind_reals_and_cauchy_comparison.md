# 附录 AW：Dedekind 实数、Locatedness 与 Cauchy 实数比较

有理数 $q<r$ 给出两种可能的比较：$q$ 在实数 $x$ 左侧，或 $r$ 在它右侧。两种比较可以同时成立，例如 $-1<0<1$。Dedekind 切割的定位性要求至少有一种成立。将这一命题变成一个供所有有理数区间调用的分支选择函数，会改变可以执行的构造。

## AW.1 Dedekind 切割

**定义 AW.1（Dedekind 切割）.** 固定含 $\mathbb Q$ 的单值宇宙 $\mathcal U_i$，记 $\mathsf{Prop}_i\coloneqq\sum_{P:\mathcal U_i}\mathsf{isProp}(P)$，使用相应层级的函数外延性和命题截断。切割由两个谓词 $L,U:\mathbb Q\to\mathsf{Prop}_i$ 组成，满足：

1. 两侧有点，即 $\|\sum_q L(q)\|$ 与 $\|\sum_r U(r)\|$。
2. $L$ 向下封闭，$U$ 向上封闭。对每个 $q$，$L(q)$ 等价于 $\|\sum_{r:\mathbb Q}(q<r)\times L(r)\|$，$U(q)$ 等价于 $\|\sum_{r:\mathbb Q}(r<q)\times U(r)\|$。
3. 对每个 $q$，$L(q)$ 与 $U(q)$ 不能同时成立。
4. 对每个 $q<r$，有定位性 $\|L(q)+U(r)\|$。

记这一类型为 $\mathbb R_D:\mathcal U_{i+1}$。它采用 HoTT Book 定义 11.2.1 中的两侧切割，取 $\mathsf{Prop}_i$ 作为谓词值类型。

**命题 AW.2（Dedekind 实数是集合）.** $\mathbb R_D$ 是集合，切割路径由两个谓词各自的逐点双向蕴含刻画。

**证明（书内证明）.** 在 $\mathsf{Prop}_i$ 中，$\Sigma$ 路径刻画可去掉命题性证明分量。载体路径由单值性比较为命题间的等价，等价类型是命题（定理 F.5、命题 4.15 和说明 5.6），因此 $\mathsf{Prop}_i$ 是集合。函数外延性使谓词类型和谓词对成为集合。定义 AW.1 的每条条件都是命题，定位性与存在性使用命题截断。因此切割类型是谓词对的子类型，应用命题 BH.11 可知它是集合。再用定理 F.6 与命题之间的等价刻画，得到所述路径判据。$\square$

## AW.2 序与上确界

**定义 AW.3（Dedekind 序）.** 定义
$$
x<y\coloneqq
\left\|\sum_{q:\mathbb Q}U_x(q)\times L_y(q)\right\|,
\qquad
x\le y\coloneqq\prod_{q:\mathbb Q}\bigl(L_x(q)\to L_y(q)\bigr).
$$
有理数 $r$ 的嵌入由 $L_r(q)\coloneqq(q<r)$ 和 $U_r(q)\coloneqq(r<q)$ 给出。两端存在及圆整性来自有理数的无端点性与稠密性，定位性来自有理数的可判定比较。例如给定 $q<s$，若 $q<r$ 用左支，否则由 $r\le q<s$ 用右支。

**命题 AW.4（有理区间的定位性）.** 对 $x:\mathbb R_D$ 和 $q<r$，有 $\|(q<x)+(x<r)\|$，其中有理数通过定义 AW.3 的嵌入理解。并且 $x\le y$ 当且仅当 $\neg(y<x)$。

**证明（书内证明）.** 若 $L_x(q)$，由圆整性取仅仅存在的 $t>q$ 使 $L_x(t)$，于是 $q<x$。反向若 $q<x$，则有仅仅存在的 $t>q$ 使 $L_x(t)$，由向下封闭得 $L_x(q)$。上侧同理。将这一比较用于 AW.1 的定位性即得第一项。

若 $x\le y$，则 $y<x$ 的任一见证 $U_y(q)$、$L_x(q)$ 会产生 $U_y(q)$、$L_y(q)$ 的矛盾。反向设 $\neg(y<x)$，给定 $L_x(q)$，由圆整性取仅仅存在的 $r>q$ 及 $L_x(r)$。对 $y$ 用定位性，所得 $L_y(q)$ 分支直接给出目标，$U_y(r)$ 分支会推出 $y<x$，由空消去给出目标。两次消去的目标都是命题。$\square$

**定理 AW.5（小指标族的上确界）.** 设 $I:\mathcal U_i$ 仅仅有点，$x:I\to\mathbb R_D$ 有上界 $b:\mathbb R_D$，即 $\prod_{a:I}x(a)\le b$。假设对每对 $q<r$ 有
$$
\left\|
\left(\sum_{a:I}L_{x(a)}(q)\right)+
\left(\prod_{a:I}U_{x(a)}(r)\right)
\right\|.
$$
则该族有最小上界。这里 $I$ 的大小保证下面两个谓词仍取值于 $\mathsf{Prop}_i$。

**证明（书内证明）.** 置
$$
L(q)\coloneqq\left\|\sum_{a:I}L_{x(a)}(q)\right\|,
\qquad
U(q)\coloneqq\left\|\sum_{r:\mathbb Q}
    (r<q)\times\prod_{a:I}U_{x(a)}(r)\right\|.
$$
$L$ 的有点性使用 $I$ 和每个 $L_{x(a)}$ 的有点性，向下封闭与圆整性逐个继承。$U$ 的向上封闭来自有理严格序的传递性，圆整性由在见证 $r<q$ 间选取中间有理数得到。

为证明 $U$ 有点，取仅仅存在的 $r$ 使 $U_b(r)$，再取 $q>r$。对每个 $a:I$，有 $U_{x(a)}(r)$。事实上，可对 $U_b(r)$ 使用圆整性取得仅仅存在的 $t<r$ 且 $U_b(t)$；在 $x(a)$ 的定位性处分情况，$U_{x(a)}(r)$ 给出目标，$L_{x(a)}(t)$ 由 $x(a)\le b$ 会推出 $L_b(t)$，与 $U_b(t)$ 矛盾。这样 $r$ 就给出 $U(q)$ 的见证。若 $L(q)$ 和 $U(q)$ 同时成立，则有某个 $a$ 的 $L_{x(a)}(q)$ 与 $U_{x(a)}(r)$，其中 $r<q$。向上封闭给出 $U_{x(a)}(q)$，与切割不交性矛盾。所有这些构造的目标均为命题，可依次消去截断。

给定 $q<s$，取 $q<r<s$ 并应用题设。左分支给出 $L(q)$，右分支给出 $U(s)$ 的见证 $r$。因此 $(L,U)$ 是切割。每个 $x(a)$ 的下切都包含于 $L$，所以 $(L,U)$ 是上界。若 $y$ 也是上界，则任意 $L(q)$ 都给出 $L_y(q)$，因为对每个 $a$ 已有 $L_{x(a)}(q)\to L_y(q)$。按定义 AW.3 得到最小性。$\square$

## AW.3 Cauchy 到 Dedekind

**定义 AW.6（比较映射的切割）.** 对 $\mathbb R_C$ 中的 $x$，比较映射的两个谓词分别为
$$
L_x(q)\coloneqq(q<x),
\qquad
U_x(q)\coloneqq(x<q).
$$
这里 $\mathbb R_C$ 指 HoTT Book 定义 11.3.2 的 Cauchy 实数，其有序域结论作为外部输入使用。

**外部输入定理 AW.7（切割构造与比较嵌入）.** 若 $F$ 是严格序取值于 $\mathsf{Prop}_i$ 的阿基米德有序域，则按 AW.6 的公式得到保有理数的有序域嵌入 $F\to\mathbb R_D$。这适用于上述 $\mathbb R_C$。

**来源与未重证边界.** HoTT Book 定理 11.2.14 证明一般嵌入，定理 11.3.48 给出所需的 Cauchy 实数结构，第 11.4 节开头将二者合用。本书使用这一精确比较，也使用来源已建立的有理数稠密性。

**命题 AW.8（严格序的保持与反映）.** $x<y$ 当且仅当 $j(x)<j(y)$，其中 $j:\mathbb R_C\to\mathbb R_D$ 是 AW.7 的嵌入。

**证明（条件化推导）.** 若 $x<y$，有理数稠密性给出仅仅存在的 $q$ 使 $x<q<y$，这个见证正好给出 $j(x)<j(y)$。反向对 $j(x)<j(y)$ 的有理见证消去并用严格序的传递性。保有理数已由 AW.7 给出。$\square$

## AW.4 用有理区间构造 Cauchy 近似

**输入 AW.9（带见证的有理近似）.** 对一个切割 $x$，可以另外给出函数，为每个 $\varepsilon:\mathbb Q_{>0}$ 返回两个有理数 $l_\varepsilon,u_\varepsilon$ 及证明
$$
L_x(l_\varepsilon),\qquad U_x(u_\varepsilon),\qquad
u_\varepsilon-l_\varepsilon<\varepsilon.
$$

**命题 AW.10（有理下端点构成 Cauchy 近似）.** 在 AW.9 下，$\varepsilon\mapsto\mathsf{rat}(l_\varepsilon)$ 是 $\mathbb R_C$ 中的 Cauchy 近似。

**证明（条件化推导）.** 对同一切割，任一下切的点都严格小于任一上切的点。否则由有理数的比较和向上封闭，可在下切点处得到两侧同时成立。于是 $l_\varepsilon<u_\delta<l_\delta+\delta$，且 $l_\delta<u_\varepsilon<l_\varepsilon+\varepsilon$，故 $|l_\varepsilon-l_\delta|<\varepsilon+\delta$。有理点之间的这个距离条件给出 Cauchy 近似的关系，来源见 HoTT Book 定义 11.3.2。$\square$

**说明 AW.11（定位性与区间选择）.** 定位性只给命题析取。若另有一个能对每对 $q<r$ 返回具体分支的函数，就可用区间三等分生成有理夹逼。源定理只要求这样的函数对于每个切割仅仅存在，因为它用于证明比较嵌入的纤维仅仅有点。

## AW.5 Cauchy 与 Dedekind 的比较定理

**外部输入定理 AW.12（比较嵌入何时为等价）.** 固定 AW.7 的两种实数对象。若对每个 $x:\mathbb R_D$ 都有
$$
\left\|\prod_{q,r:\mathbb Q}
   (q<r)\to\bigl((q<x)+(x<r)\bigr)\right\|,
$$
则 $j$ 是等价。该条件由命题排中律或有理区间所需的可数选择推出。

**来源与未重证边界.** HoTT Book 引理 11.4.1 与推论 11.4.3。来源从带分支见证的比较构造有理夹逼，将其用于证明每个 Dedekind 实数仅仅有一个 Cauchy 原像。嵌入的纤维为命题，故可消去这次截断得到纤维可收缩。等价沿用 AW.7 的有序域嵌入，因此保持 $0,1,+,\cdot$ 并保持与反映 $<$；由 AW.4 和 Cauchy 侧相同的非严格序判据，它也保持与反映 $\le$。
