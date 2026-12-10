# 附录 BE：Displayed Categories、Bicategories 与高阶单值性

第十三、十四章在一范畴中比较对象的路径与同构。若每个对象还带有结构，例如集合上的群结构，可以先处理底层集合与函数，再分别核对它们上方的结构和保持条件。显示范畴以依赖类型组织这两层数据。到了双范畴，除了对象，还要比较平行 $1$-cells 的路径与可逆 $2$-cells。

## BE.1 Displayed category

**定义 BE.1（displayed category over $\mathcal C$）。** 设 $\mathcal C$ 为预范畴。一个显示范畴（displayed category）$\mathcal D$ 在基范畴 $\mathcal C$ 上给出以下数据。

1. 对每个 $c:\mathcal C_0$，一个纤维对象类型 $\mathcal D(c)$。
2. 对 $f:c\to c'$、$x:\mathcal D(c)$、$y:\mathcal D(c')$，一个集合 $\mathcal D_f(x,y)$，其元素称为在 $f$ 上的显示态射。
3. 对 $x:\mathcal D(c)$，显示恒等态射 $\overline{\mathsf{id}}_x:\mathcal D_{\mathsf{id}_c}(x,x)$。
4. 对 $\bar f:\mathcal D_f(x,y)$ 和 $\bar g:\mathcal D_g(y,z)$，显示复合 $\bar g\circ\bar f:\mathcal D_{g\circ f}(x,z)$。

给定基态射的路径 $p:f=f'$，用 $p_*$ 表示在固定端点的族 $h\mapsto\mathcal D_h(x,y)$ 中沿 $p$ 搬运。设 $\lambda_f$、$\rho_f$ 分别是基范畴的左右单位律，$a_{h,g,f}$ 是 P.1 方向的结合律。显示范畴还要求
$$
(\lambda_f)_*(\overline{\mathsf{id}}_y\circ\bar f)=\bar f,\qquad
(\rho_f)_*(\bar f\circ\overline{\mathsf{id}}_x)=\bar f
$$
以及
$$
(a_{h,g,f})_*\bigl(\bar h\circ(\bar g\circ\bar f)\bigr)
=(\bar h\circ\bar g)\circ\bar f
$$
对所有可复合的数据成立。[^displayed-source]

## BE.2 Total category

**定义 BE.2（total category）。** 显示范畴 $\mathcal D$ 的总范畴 $\int_{\mathcal C}\mathcal D$ 的对象类型和 Hom 为
$$
\left(\int_{\mathcal C}\mathcal D\right)_0=\sum_{c:\mathcal C_0}\mathcal D(c),
\qquad
\left(\int_{\mathcal C}\mathcal D\right)((c,x),(c',y))
=\sum_{f:\mathcal C(c,c')}\mathcal D_f(x,y).
$$
恒等与复合取基范畴和显示范畴的恒等与复合。总范畴的单位律与结合律用 $\Sigma$ 路径构造给出，第一分量取基范畴律，搬运后的第二分量由 BE.1 的显示律给出。

**命题 BE.3（total category Hom 集合性）。** 总范畴的 Hom 是集合。

**证明.** Hom 的第一分量 $\mathcal C(c,c')$ 由预范畴定义是集合，第二分量 $\mathcal D_f(x,y)$ 由 BE.1 在每个 $f$ 上是集合，故依赖和是集合。$\square$

## BE.3 Displayed univalence

**定义 BE.4（displayed isomorphism）。** 给定基同构 $i:c\cong c'$，记其底层态射为 $f:c\to c'$，逆态射为 $g:c'\to c$，逆律为 $\ell:g\circ f=\mathsf{id}_c$ 和 $r:f\circ g=\mathsf{id}_{c'}$。从 $x:\mathcal D(c)$ 到 $y:\mathcal D(c')$ 在 $i$ 上的显示同构 $\mathsf{dispIso}_i(x,y)$ 给出 $\bar f:\mathcal D_f(x,y)$ 和 $\bar g:\mathcal D_g(y,x)$，并满足
$$
\ell_*(\bar g\circ\bar f)=\overline{\mathsf{id}}_x,\qquad
r_*(\bar f\circ\bar g)=\overline{\mathsf{id}}_y .
$$

**定义 BE.5（displayed univalence）。** 固定 $p:c=c'$、$x:\mathcal D(c)$ 和 $y:\mathcal D(c')$。对基路径 $p$ 和纤维路径作路径归纳，得到规范映射
$$
\bigl(\mathsf{transport}^{\mathcal D}(p,x)=y\bigr)
\longrightarrow
\mathsf{dispIso}_{\mathsf{idtoiso}(p)}(x,y).
$$
两条路径都为反身路径时取显示恒等同构。若该映射对所有这些输入都是等价，则称 $\mathcal D$ 为单值显示范畴。定义只需要基范畴中的 $\mathsf{idtoiso}$ 映射。[^displayed-source]

**外部输入定理 BE.6（total univalence）。** 若 $\mathcal C$ 单值且 $\mathcal D$ 是单值显示范畴，则 $\int_{\mathcal C}\mathcal D$ 单值。

**来源与证明路线（外部输入）。** Ahrens–Lumsdaine，*Displayed Categories*，Theorem 7.4。总对象路径按 $\Sigma$ 路径分解为基路径和沿它的纤维路径。两层单值性分别把它们化为基同构和沿该同构的显示同构。总范畴构造把这一对数据组合为总同构。[^displayed-source]

## BE.4 Displayed functor 与 fibration

**定义 BE.7（displayed functor）。** 设 $F:\mathcal C\to\mathcal C'$，$\mathcal D$ 与 $\mathcal D'$ 分别显示在 $\mathcal C$ 与 $\mathcal C'$ 上。$F$ 上的显示函子给出 $F^\sharp_c:\mathcal D(c)\to\mathcal D'(Fc)$，并把 $\mathcal D_f(x,y)$ 的元素送到 $\mathcal D'_{F(f)}(F^\sharp_c(x),F^\sharp_{c'}(y))$。恒等与复合保持律沿 $F$ 对应的函子律搬运后成立。[^displayed-source]

**定义 BE.8（cartesian displayed morphism）。** 给定 $f:c\to c'$、$x:\mathcal D(c)$、$y:\mathcal D(c')$ 和显示态射 $\bar f:\mathcal D_f(x,y)$。称 $\bar f$ 为 Cartesian，若对每个 $h:d\to c$、$z:\mathcal D(d)$ 及 $\bar u:\mathcal D_{f\circ h}(z,y)$，分解类型
$$
\sum_{\bar h:\mathcal D_h(z,x)}
\bigl(\bar f\circ\bar h=\bar u\bigr)
$$
可收缩。复合式两边都在 $f\circ h$ 上。

**定义 BE.9（displayed fibration）。** 对 $f:c\to c'$ 和 $y:\mathcal D(c')$，Cartesian 提升由 $x:\mathcal D(c)$ 及其到 $y$ 的 Cartesian 显示态射组成。为每组 $(f,y)$ 指定一项提升的依赖函数称为提升选取（cleaving）。带有该函数的显示范畴称为带指定提升的纤维化（cloven fibration）。若对每组 $(f,y)$ 只给出提升类型的命题截断，则称为弱纤维化。[^displayed-source]

## BE.5 Bicategory

**定义 BE.10（bicategory，数据）。** 一个双范畴 $\mathcal B$ 含对象类型 $\mathcal B_0$，对 $a,b:\mathcal B_0$ 的 Hom 预范畴 $\mathcal B(a,b)$，及恒等 $1$-cell $\mathsf{id}_a:\mathcal B(a,a)_0$。Hom 预范畴的对象是 $1$-cells，态射是 $2$-cells。水平复合是函子
$$
\mathcal B(b,c)\times\mathcal B(a,b)\to\mathcal B(a,c).
$$
结合子和左右单位子是相应函子之间的自然同构，满足五边形与三角形相干律。[^bicategories-source]

**定义 BE.11（local univalence）。** 双范畴 $\mathcal B$ 是局部单值的，若每个 Hom 预范畴 $\mathcal B(a,b)$ 都是单值范畴。

**定义 BE.12（global univalence）。** 设 $a,b:\mathcal B_0$。从对象路径得到伴随等价的规范映射
$$
(a=b)\longrightarrow(a\simeq_{\mathcal B}b)
$$
由路径归纳定义，反身路径送到以恒等 $1$-cell 为底层态射的伴随等价。若此映射对所有 $a,b$ 都是等价，则 $\mathcal B$ 是整体单值的。伴随等价含左右伴随的单位、余单位、三角等式，且单位与余单位是可逆 $2$-cells。

**定义 BE.13（univalent bicategory）。** 同时局部单值与整体单值的双范畴称为单值双范畴。[^bicategories-source]

## BE.6 Displayed bicategory

**定义 BE.14（displayed bicategory，接口）。** 在基双范畴 $\mathcal B$ 上，显示双范畴分别在每个对象、$1$-cell 与 $2$-cell 上给出显示对象、显示 $1$-cell 与显示 $2$-cell，并依附于相应的基数据给出恒等、复合、结合子、单位子和相干律。局部显示单值性将沿基 $1$-cell 路径的显示 $1$-cell 路径等价地送到相应基可逆 $2$-cell 上的显示可逆 $2$-cell。整体显示单值性将沿基对象路径的显示对象路径等价地送到相应基伴随等价上的显示伴随等价。两条规范映射均由路径归纳确定。完整依赖类型见来源 Definitions 6.1、7.1–7.3。[^bicategories-source]

**外部输入定理 BE.15（total bicategory univalence）。** 若基双范畴与显示双范畴分别满足局部单值性与局部显示单值性，则总双范畴局部单值。若两者分别满足整体单值性与整体显示单值性，则总双范畴整体单值。

**来源与未重证边界。** Ahrens–Frumin–Maggesi–Veltri–van der Weide，*Bicategories in univalent foundations*，Theorem 7.4。总双范畴的相干律与两类规范映射的分解采用来源构造。[^bicategories-source]

## BE.7 典型实例

**例 BE.16（群的显示范畴）。** 在 $\mathsf{Set}_{\mathcal U}$ 的对象 $A$ 上放置 $A$ 的群结构，在函数 $f:A\to B$ 上放置 $f$ 保持乘法、单位与逆元的证明。保持结构的条件是命题，恒等与复合保持这些条件，因而可定义显示范畴。总范畴的对象是带群结构的集合，态射是群同态。附录 AG.9 给出该范畴的单值性。

**例 BE.17（单值范畴的双范畴，外部输入）。** 对象为单值范畴，$1$-cell 为函子，$2$-cell 为自然变换。固定大小层级并采用来源的单值宇宙假设，所得双范畴是单值的。来源的构造和定理分别见 Example 2.8 与 Proposition 3.19。[^bicategories-source]

**例 BE.18（单值幺半范畴的双范畴，外部输入）。** Wullaert–Matthes–Ahrens 的 Theorems 37 与 39 分别证明由单值幺半范畴、lax 或 strong 幺半函子、幺半自然变换组成的双范畴单值。Theorems 60 与 62 分别给出这两种函子口径的 Rezk 完备化泛性质。[^monoidal-source]

## BE.8 一维与二维单值性的分界

一维结论比较对象路径和同构。二维结论还处理 $1$-cells 的路径与可逆 $2$-cells，并相应使用结合子、单位子和二维相干。若要将这些完备化与附录 BB 的 Rezk 型比较，还需指定从范畴或双范畴到该模型的函子及其保持结论。

[^displayed-source]: [Ahrens–Lumsdaine，*Displayed Categories*](https://lmcs.episciences.org/5252)，Definitions 3.1–3.2、3.11、5.1–5.3、5.7、7.1–7.2 与 Theorem 7.4。
[^bicategories-source]: [Ahrens–Frumin–Maggesi–Veltri–van der Weide，*Bicategories in univalent foundations*](https://doi.org/10.1017/S0960129522000032)，MSCS 31(10), 1232–1269，Definitions 2.1、3.1、6.1、7.1–7.3，Example 2.8、Proposition 3.19 与 Theorem 7.4。
[^monoidal-source]: [Wullaert–Matthes–Ahrens，*Univalent Monoidal Categories*](https://doi.org/10.4230/LIPIcs.TYPES.2022.15)，TYPES 2022 论文集，2023 年出版，Theorems 37、39、60 与 62。
