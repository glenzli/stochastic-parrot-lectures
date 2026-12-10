# 附录 BI：有限集、基数、序数与选择原则

本附录补齐 HoTT 中集合层基础数学的另一部分：有限集、基数、序数、良序和选择原则。它们属于 0-型数学，但在单值基础中必须通过等价、截断和商类型严格处理。

## BI.1 有限标准集

**定义 BI.1（$\mathsf{Fin}(n)$）。** 定义有限标准集
$$
\mathsf{Fin}(0)\coloneqq\mathbf 0,\qquad
\mathsf{Fin}(n+1)\coloneqq\mathsf{Fin}(n)+\mathbf 1.
$$

**命题 BI.2（$\mathsf{Fin}(n)$ 是集合）。** 对所有 $n:\mathbb N$，$\mathsf{Fin}(n)$ 是集合。

**证明.** 对 $n$ 归纳。$\mathbf 0$ 是集合；若 $\mathsf{Fin}(n)$ 是集合，则和类型 $\mathsf{Fin}(n)+\mathbf 1$ 是集合，见附录 AE。$\square$

**定义 BI.3（finite set）。** 集合 $A$ 是有限的，若
$$
\mathsf{isFinite}(A)\coloneqq
\left\|\sum_{n:\mathbb N}(A\simeq\mathsf{Fin}(n))\right\|.
$$

**定义 BI.4（有限集的基数）。** 未截断数据 $(n,e:A\simeq\mathsf{Fin}(n))$ 给出基数 $n$ 及一份编号。下节证明基数唯一，并从 $\mathsf{isFinite}(A)$ 提取这个自然数。

## BI.2 基数唯一性

**定理 BI.5（标准有限集等价推出自然数相等）。** 若
$$
\mathsf{Fin}(m)\simeq\mathsf{Fin}(n),
$$
则 $m=n$。

**证明.** 先记各 $\mathsf{Fin}(n)$ 都有可判定相等。空类型中由空消去给出，后继步对 $\mathsf{Fin}(n)+\mathbf 1$ 的两点分支讨论。异侧由附录 AE.7 判为不等，左左侧用归纳假设和 AE.7，右右侧由 $\mathbf 1$ 的命题性判为相等。

对 $m$ 归纳，归纳命题量化所有 $n$。两个都为零时取反身路径；恰有一个为零时，若有等价，则它或它的逆将后继类型的最后一项送入 $\mathbf 0$，给出所需的空消去。两个都为后继时，记最后一项为 $l_m,l_n$，等价记为 $e$。在目标中交换 $e(l_m)$ 和 $l_n$，其余点保持。若二者相等则取恒等函数。若二者不等，可判定相等定义的这个交换逐点与自身互逆，故为等价。将它与 $e$ 复合，得到把 $l_m$ 送到 $l_n$ 的等价 $e'$。

若 $a:\mathsf{Fin}(m)$，则 $e'(\mathsf{inl}(a))$ 不能在右支。否则由 $e'$ 的单射性和单位类型的命题性会有 $\mathsf{inl}(a)=l_m$，与 AE.7 矛盾。由分支消去可提取左支的点。对逆函数作同样限制，两个逆律由 $e'$ 的逆律和 AE.7 给出。这样得到 $\mathsf{Fin}(m)\simeq\mathsf{Fin}(n)$，以归纳假设取 $m=n$，作用 $\mathsf{succ}$ 得后继相等。$\square$

**推论 BI.6（有限集基数唯一）。** 若 $A\simeq\mathsf{Fin}(m)$ 且 $A\simeq\mathsf{Fin}(n)$，则 $m=n$。

**证明.** 合成等价得到 $\mathsf{Fin}(m)\simeq\mathsf{Fin}(n)$，再用 BI.5。$\square$

**推论 BI.6.1（有限性给出唯一基数）。** 对每个 $A$，$\sum_{n:\mathbb N}\|A\simeq\mathsf{Fin}(n)\|$ 是命题，且 $\mathsf{isFinite}(A)$ 给出该类型的项。

**证明.** 给定其中两点 $(m,h),(n,k)$，因为 $m=n$ 是命题，可以消去 $h,k$ 中的截断，再由 BI.6 得到 $m=n$。第二分量是命题，故由定义 D.4 取两点之间的路径。因此，从 $(n,e)$ 到 $(n,|e|)$ 的函数可以从 $\mathsf{isFinite}(A)$ 消去。取其输出的第一投影，得到基数。$\square$

## BI.3 有限集闭包

**命题 BI.7（有限集闭包，证明核）。** 若 $A$ 与 $B$ 有限，则 $A+B$ 和 $A\times B$ 有限。

**证明.** 由命题截断归纳，可假设
$$
A\simeq\mathsf{Fin}(m),\qquad B\simeq\mathsf{Fin}(n).
$$
和类型由
$$
\mathsf{Fin}(m)+\mathsf{Fin}(n)\simeq\mathsf{Fin}(m+n)
$$
给出；积类型由
$$
\mathsf{Fin}(m)\times\mathsf{Fin}(n)\simeq\mathsf{Fin}(mn)
$$
给出。和的等价对 $n$ 归纳。基步使用 $X+\mathbf 0\simeq X$，后继步使用和的结合律及 $m+(n+1)=(m+n)+1$。积的等价也对 $n$ 归纳。基步用 $X\times\mathbf 0\simeq\mathbf 0$，后继步先将 $X\times(Y+\mathbf 1)$ 分成 $(X\times Y)+(X\times\mathbf 1)$，再用 $X\times\mathbf 1\simeq X$ 及已证的和公式，得到 $\mathsf{Fin}(mn+m)$。分配、结合和单位处的等价用和类型、积类型及单位类型消去定义，两个复合逐分支计算。$\square$

**命题 BI.8（有限集有 decidable equality，证明核）。** 若 $A$ 有限，则 $A$ 有 decidable equality。

**证明.** 因 $A$ 是集合，各 $x=y$ 都是命题，由附录 BL.8 的证明知 $\mathsf{Dec}(x=y)$ 是命题。函数外延性使这些判定组成的类型为命题，允许先消去有限性的截断，取 $e:A\simeq\mathsf{Fin}(n)$。用 BI.5 证明开头的判定法判定 $e(x)=e(y)$，再用定理 G.9 的路径空间等价在两个方向转移各分支。$\square$

## BI.4 基数

**定义 BI.9（基数）。** 固定 $\mathcal U_i$，置 $\mathsf{Set}_i\coloneqq\sum_{A:\mathcal U_i}\mathsf{isSet}(A)$。采用 HoTT Book 定义 10.2.1，取
$$
\mathsf{Card}_i\coloneqq\|\mathsf{Set}_i\|_0:\mathcal U_{i+1}.
$$
记集合 $A$ 的像为 $[A]$。关系可写为命题值关系 $\|A\simeq B\|$，因为集合上的等价仍可能有多个，例如布尔取反与恒等等价不同。

**定义 BI.10（基数加法与乘法）。** 对代表元定义
$$
[A]+[B]\coloneqq[A+B],\qquad
[A]\cdot[B]\coloneqq[A\times B].
$$

**构造.** 同层集合的和仍是集合（AE.8），积由 D.7 的路径刻画也是集合。目标 $\mathsf{Card}_i$ 是集合，且在函数外延性下 $\mathsf{Card}_i\to\mathsf{Card}_i$ 也是集合。因此，对两个参数依次使用集合截断递归，将上述代表元公式扩张为 $\mathsf{Card}_i$ 上的二元运算。这是 HoTT Book 定义 10.2.2–10.2.3 的构造。

## BI.5 序数与良序

**输入规则 BI.11（可访问性与良基）。** 对 $A:\mathcal U_i$ 与 $R:A\to A\to\mathcal U_j$，可访问性由归纳族 $\mathsf{Acc}_R:A\to\mathcal U_{\max(i,j)}$ 给出，构造子为
$$
\mathsf{acc}_a:
\left(\prod_{b:A}\bigl(R(b,a)\to\mathsf{Acc}_R(b)\bigr)\right)\to\mathsf{Acc}_R(a).
$$
归纳时，欲在 $\mathsf{acc}_a(h)$ 处定义一个依赖项，可假设在每个 $h(b,r)$ 处已有该项，并须给出在 $\mathsf{acc}_a(h)$ 处的项。该输入采用 HoTT Book §10.3 的可访问性归纳族。良基性是 $\prod_{a:A}\mathsf{Acc}_R(a)$。在函数外延性下它是命题：对 $u:\mathsf{Acc}_R(a)$ 归纳证明它与任意 $v$ 相等，将两者展开为 $\mathsf{acc}_a(h)$ 与 $\mathsf{acc}_a(k)$ 后，归纳假设给出 $h(b,r)=k(b,r)$，再用函数外延性和 $\mathsf{ap}_{\mathsf{acc}_a}$。

**定义 BI.12（ordinal，HoTT Book 口径）。** 序数可定义为集合 $A$ 加关系 $<$，满足：

1.  $<$ 为命题值关系；
2.  well-founded；
3.  extensional：若两个元素有相同前段，则相等；
4.  transitive：$c<b<a$ 推出 $c<a$。

**命题 BI.13（序数的路径与序同构）。** 固定载体宇宙和关系值宇宙，假设两个宇宙均具有单值性，并采用这些层级所需的函数外延性。两个序数的路径类型等价于底层等价 $e$ 加逐点的关系等价
$$
\prod_{a,a':A}\bigl(R_A(a,a')\leftrightarrow R_B(e(a),e(a'))\bigr).
$$

**证明.** 按附录 I.3 先分离底层等价与沿 $\mathsf{ua}(e)$ 的结构相容性。集合性、关系的命题性、良基性、外延性和传递性都为命题，其中良基性由 BI.11。按 I.5 消去这些证明分量；剩下的是沿 $\mathsf{ua}(e)$ 运输后的关系族与目标关系族的路径。对 $e$ 作等价归纳，此时载体是同一类型，关系的路径由两次函数外延性化为逐点路径。由关系值宇宙的单值性，逐点路径等价于对应命题之间的类型等价。该等价类型和双向蕴含类型都为命题：前者由函数类型的命题性、说明 5.6 与命题纤维的依赖和得到，后者由命题值函数类型的命题性得到。它们相互推出（定理 F.3 和等价的正、逆映射），故由 F.3 形成逐点等价。应用函数外延性给出的逐点逆律，得到关系保持与反映类型的等价。$\square$

## BI.6 选择原则

**定义 BI.14（集合选择）。** 对集合 $A$ 及集合值族 $B$，常规集合选择断言
$$
\left(\prod_{a:A}\|B(a)\|\right)
\to
\left\|\prod_{a:A}B(a)\right\|.
$$
原则的全称版本应注明 $A$ 与 $B(a)$ 所属宇宙。参见附录 BL.15 与 HoTT Book 引理 3.8.2。

**边界 BI.15（未截断的全称选择）。** 若把结论改为未截断的 $\prod_{a:A}B(a)$ 并对所有集合与集合值族断言该式，则已可在单点索引上为所有仅仅有点的集合选点。附录 BL.15.1 证明这与含布尔类型的宇宙的单值性矛盾。

**原则 BI.16（有限选择）。** 若 $A$ 有限，则从逐点 merely inhabited 的族可构造 merely inhabited 的依赖积：
$$
\mathsf{isFinite}(A)\to
\left(\prod_{a:A}\|B(a)\|\right)
\to
\left\|\prod_{a:A}B(a)\right\|.
$$

**证明.** 结论为命题，可对有限性消去并取 $e:A\simeq\mathsf{Fin}(n)$。在 $\mathsf{Fin}(n)$ 上对 $B\circ e^{-1}$ 构造截断截面。对 $n$ 归纳：空索引时空消去给出一个截面；后继时，分别消去旧截面与最后一点见证的两份截断，将二者由和类型消去合成截面，再截断。最后沿 $e$ 把截面送回 $A$：在 $a:A$ 处先取 $s(e(a))$，再沿 $e^{-1}(e(a))=a$ transport。$\square$

**警告 BI.17（排中律与选择）。** 排中律、唯一选择、可数选择、依赖选择和一般选择是不同原则。引入其中任一项都必须记录其对构造性、canonicity 和实数比较定理的影响。

## BI.7 有限性与选择的边界

有限选择的输出为截断后的依赖积。有限性的截断可以通过基数唯一性消去到唯一的基数，但仍不提供一份编号。序数的路径由序同构刻画，序数算术和各类选择原则的相对强度需要另行论证。
