# 附录 L：高阶归纳类型输入规则表

## 目标

本附录把本书当前实际使用的高阶归纳类型（HIT）规则集中列出。它们是本书的对象语言输入规则，不是本书已证明的元理论存在性定理。若采用公理化 HoTT 阅读，这些规则作为公理化类型构造加入；若采用 cubical type theory 阅读，应逐项核查相应计算规则。

本附录解决的是“本书到底用了哪些 HIT 规则”的精确性问题，不解决“一般 HIT 都存在”的元理论问题。

**宇宙口径。** 本附录沿用第一章的非累积宇宙。出现 $\mathcal U_{\max(i,j)}$ 或 $\mathcal U_{\max(i,j,k)}$ 时，这是相应 HIT 的直接形成规则，不是先把参数累积到共同宇宙。无参数 HIT（例如圆）按 universe-polymorphic 规则在每个层级给出一个实例；省略层级下标不表示 resizing 或不同实例之间的 judgmental equality。

## L.1 命题截断

**输入规则 L.1（命题截断形成）.** 对任意 $A:\mathcal U_i$，有
$$
\|A\|:\mathcal U_i.
$$

**输入规则 L.2（命题截断点构造）.** 有映射
$$
|-|:A\to\|A\|.
$$

**输入规则 L.3（命题性构造）.** 有
$$
\mathsf{trunc}_{-1}:\mathsf{isProp}(\|A\|).
$$

**输入规则 L.4（命题截断消去）.** 给定 $P:\|A\|\to\mathcal U_j$，假设每个 $P(t)$ 都是命题。对任意 $f:\prod_{a:A}P(|a|)$，有
$$
\bar f:\prod_{t:\|A\|}P(t),
\qquad
\bar f(|a|)=f(a).
$$
这里第二式是位于 $P(|a|)$ 的命题计算路径。常值族给出命题截断递归；书中使用截断归纳来证明关于截断项的命题时使用上述依赖形式。值域层级 $j$ 可以不同于 $i$。

## L.2 集合截断与一般截断

**输入规则 L.5（$n$-截断形成）.** 对 $n\ge -2$ 和类型 $A:\mathcal U_i$，有
$$
\|A\|_n:\mathcal U_i
$$
以及映射
$$
|-|_n:A\to\|A\|_n.
$$

**输入规则 L.6（$n$-截断层级）.** 有
$$
\mathsf{isOfHLevel}_{n+2}(\|A\|_n).
$$

**输入规则 L.7（$n$-截断消去）.** 设 $P:\|A\|_n\to\mathcal U_j$，且每个 $P(t)$ 都是 $n$-type。给定 $f:\prod_{a:A}P(|a|_n)$，有
$$
\bar f:\prod_{t:\|A\|_n}P(t),
\qquad
\beta_a:\bar f(|a|_n)=f(a).
$$
本书只要求上述命题计算路径。常值族给出递归到 $n$-type 的延拓。若两个延拓逐点同意于所有 $|a|_n$，则在两者的逐点恒等族上再用依赖消去，因为 $n$-type 中的恒等类型仍是 $n$-type。由函数外延性得到两个延拓相等。

**说明 L.8.** 命题截断和集合截断分别对应 $n=-1$、$n=0$。基本群的运算由集合截断递归给出，基本群律则用集合截断的依赖消去。连通性等高级输入还要用到一般 $n$。

## L.3 集合商

设 $A:\mathcal U_i$，且 $R:A\to A\to\mathcal U_j$ 是 fiberwise 命题值等价关系。

**输入规则 L.9（集合商形成与点构造）.** 有集合商
$$
A/R:\mathcal U_{\max(i,j)}
$$
和点构造
$$
[-]:A\to A/R.
$$

**输入规则 L.10（关系路径构造）.** 对任意 $r:R(x,y)$，有路径
$$
\mathsf{glue}_R(r):[x]=[y].
$$

**输入规则 L.11（集合性构造）.** 有
$$
\mathsf{isSet}(A/R).
$$

**输入规则 L.12（集合商递归）.** 若 $B:\mathcal U_k$ 是集合，$f:A\to B$，并且
$$
h:\prod_{x,y:A}R(x,y)\to(f(x)=f(y)),
$$
则存在
$$
\bar f:A/R\to B
$$
给出点计算路径 $\beta_x:\bar f([x])=f(x)$。对 $r:R(x,y)$，关系路径的计算在对齐端点后写为
$$
\beta_x^{-1}\cdot\mathsf{ap}_{\bar f}(\mathsf{glue}_R(r))\cdot\beta_y=h(x,y,r).
$$
两边位于 $f(x)=f(y)$。$B$ 是集合，所以该相容性由这个恒等类型的命题性给出。两个延拓在所有 $[x]$ 处相等时，由规则 L.13 对逐点等式消去并应用函数外延性，得到两个延拓相等。

**输入规则 L.13（集合商依赖消去）.** 若 $P:A/R\to\mathcal U_k$ 是逐纤维集合值的族，给定 $d:\prod_{x:A}P([x])$ 和对每个 $r:R(x,y)$ 的相容数据
$$
\mathsf{transport}^P(\mathsf{glue}_R(r),d(x))=d(y),
$$
则有 $s:\prod_{z:A/R}P(z)$，并给出点计算路径 $s([x])=d(x)$。对于命题值族，相容数据由 $P([y])$ 的命题性自动给出。这是商代数中从代表元推广命题所用的依赖形式。

## L.4 圆

**输入规则 L.14（圆形成与构造）.** 对每个 $i$，有类型 $\mathbb S^1_i:\mathcal U_i$，点
$$
\mathsf{base}_i:\mathbb S^1_i
$$
和路径
$$
\mathsf{loop}_i:\mathsf{base}_i=\mathsf{base}_i.
$$

固定层级后省略下标。

**输入规则 L.15（圆递归）.** 若 $A:\mathcal U_j$，给出
$$
a:A,\qquad \ell:a=a,
$$
则有 $f:\mathbb S^1_i\to A$，满足 judgmental 点计算
$$
f(\mathsf{base})\equiv a
$$
和 propositional 路径计算
$$
\beta_{\mathsf{loop}}:\mathsf{ap}_f(\mathsf{loop})=\ell.
$$
这两种计算强度是本书公理化圆输入的一部分；采用其他系统时不得静默更改。

**输入规则 L.16（圆依赖消去）.** 若 $P:\mathbb S^1_i\to\mathcal U_j$，给出
$$
b:P(\mathsf{base})
$$
和
$$
\ell_P:\mathsf{transport}^{P}(\mathsf{loop},b)=b,
$$
则有
$$
s:\prod_{x:\mathbb S^1_i}P(x)
$$
并满足 judgmental 点计算
$$
s(\mathsf{base})\equiv b
$$
及 propositional dependent computation
$$
\beta^P_{\mathsf{loop}}:
\mathsf{apd}_s(\mathsf{loop})=\ell_P.
$$
由于点计算是 judgmental，两边都具有类型
$$
\mathsf{transport}^{P}(\mathsf{loop},b)=b.
$$

## L.5 悬挂

**输入规则 L.17（悬挂形成与构造）.** 对 $A:\mathcal U_i$，有 $\mathsf{susp}(A):\mathcal U_i$，点
$$
\mathsf{north},\mathsf{south}:\mathsf{susp}(A)
$$
以及路径族
$$
\mathsf{merid}:A\to(\mathsf{north}=\mathsf{south}).
$$

**输入规则 L.18（悬挂递归与依赖消去）.** 对 $B:\mathcal U_j$，给定
$$
n:B,\qquad s:B,\qquad m:\prod_{a:A}(n=s),
$$
有递归子
$$
\mathsf{suspRec}(n,s,m):\mathsf{susp}(A)\to B.
$$
它在点构造子上 judgmentally 计算：
$$
\mathsf{suspRec}(n,s,m)(\mathsf{north})\equiv n,
\qquad
\mathsf{suspRec}(n,s,m)(\mathsf{south})\equiv s.
$$
在路径构造子上只输入命题计算路径
$$
\beta^{\mathsf{suspRec}}_{\mathsf{merid}}(a):
\mathsf{ap}_{\mathsf{suspRec}(n,s,m)}(\mathsf{merid}(a))=m(a).
$$

依赖地，给定 $P:\mathsf{susp}(A)\to\mathcal U_j$ 以及
$$
n:P(\mathsf{north}),\qquad
s:P(\mathsf{south}),
$$
$$
m:\prod_{a:A}
\mathsf{transport}^{P}(\mathsf{merid}(a),n)=s,
$$
有
$$
\mathsf{suspInd}_{P}(n,s,m):
\prod_{z:\mathsf{susp}(A)}P(z).
$$
点计算仍为 judgmental：
$$
\mathsf{suspInd}_{P}(n,s,m)(\mathsf{north})\equiv n,
\qquad
\mathsf{suspInd}_{P}(n,s,m)(\mathsf{south})\equiv s.
$$
meridian 上的 dependent computation 是命名的 propositional $\mathsf{apd}$-$\beta$ 路径
$$
\beta^{\mathsf{suspInd}}_{\mathsf{merid}}(a):
\mathsf{apd}_{\mathsf{suspInd}_{P}(n,s,m)}(\mathsf{merid}(a))=m(a).
$$
两边借助点上的 judgmental 计算具有同一类型
$$
\mathsf{transport}^{P}(\mathsf{merid}(a),n)=s.
$$
本书的公理化悬挂输入不把上述两个 meridian 计算路径升级为 judgmental equality。

## L.6 Pushout

给定 $A:\mathcal U_i$、$B:\mathcal U_j$、$C:\mathcal U_k$ 以及 $f:A\to B$、$g:A\to C$。

**输入规则 L.19（Pushout 形成与构造）.** 有
$$
\mathsf{pushout}(f,g):\mathcal U_{\max(i,j,k)}
$$
以及构造子
$$
\mathsf{inl}:B\to\mathsf{pushout}(f,g),
$$
$$
\mathsf{inr}:C\to\mathsf{pushout}(f,g),
$$
$$
\mathsf{glue}:\prod_{a:A}\mathsf{inl}(f(a))=\mathsf{inr}(g(a)).
$$

**输入规则 L.20（Pushout 递归与依赖消去）.** 记 $P\coloneqq\mathsf{pushout}(f,g)$。对 $X:\mathcal U_\ell$，给定 $u:B\to X$、$v:C\to X$ 和
$$
h:\prod_{a:A}u(f(a))=v(g(a)),
$$
有递归子
$$
\mathsf{pushRec}(u,v,h):P\to X.
$$
两个点族上的计算是 judgmental：
$$
\mathsf{pushRec}(u,v,h)(\mathsf{inl}(b))\equiv u(b),
$$
$$
\mathsf{pushRec}(u,v,h)(\mathsf{inr}(c))\equiv v(c).
$$
glue 上的计算只由命名的 propositional $\mathsf{ap}$-$\beta$ 路径给出：
$$
\beta^{\mathsf{pushRec}}_{\mathsf{glue}}(a):
\mathsf{ap}_{\mathsf{pushRec}(u,v,h)}(\mathsf{glue}(a))=h(a).
$$

依赖地，给定 $Q:P\to\mathcal U_\ell$、
$$
u:\prod_{b:B}Q(\mathsf{inl}(b)),
\qquad
v:\prod_{c:C}Q(\mathsf{inr}(c)),
$$
以及
$$
h:\prod_{a:A}
\mathsf{transport}^{Q}(\mathsf{glue}(a),u(f(a)))=v(g(a)),
$$
有
$$
\mathsf{pushInd}_{Q}(u,v,h):\prod_{z:P}Q(z).
$$
点计算为
$$
\mathsf{pushInd}_{Q}(u,v,h)(\mathsf{inl}(b))\equiv u(b),
$$
$$
\mathsf{pushInd}_{Q}(u,v,h)(\mathsf{inr}(c))\equiv v(c),
$$
而 glue 上只有 propositional $\mathsf{apd}$-$\beta$ 路径
$$
\beta^{\mathsf{pushInd}}_{\mathsf{glue}}(a):
\mathsf{apd}_{\mathsf{pushInd}_{Q}(u,v,h)}(\mathsf{glue}(a))=h(a).
$$
点上的 judgmental 计算保证最后两项类型一致。本书不假设 pushout 的 judgmental glue 计算或额外的 judgmental $\eta$-规则。

## L.7 当前依赖边界

本书第八至十一章目前只依赖 L.1-L.20。一般 HIT 存在性、所有 HIT 的统一语法和元理论、以及 cubical canonicity 不属于本附录证明内容，仍在第十六章和附录 K 中作为外部元理论义务登记。
