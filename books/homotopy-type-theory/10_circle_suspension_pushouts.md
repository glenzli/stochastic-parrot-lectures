# 第十章：圆、悬挂、Pushout 与同伦余极限

圆用一条 loop 记录一维粘合；悬挂把每个 $a:A$ 变成南北两点之间的一条 meridian；pushout 则为 span 的每个输入点加入一条 glue 路径。三者看似是不同空间，实际共享同一种构造原则：向目标 $X$ 给映射，等价于在所有生成元上给数据，并证明这些数据沿粘合路径相容。

本章把第九章的 HIT 规则用于这些具体构造。圆的映射由“点加环路”描述，悬挂把一族路径装进一个类型，pushout 则实现基本的同伦余极限；wedge、cofiber 与 smash product 随后由 pushout 组合得到。所用路径代数、等价和截断均已建立，具体 HIT 规则固定在附录 L.14–L.20。

## 10.1 圆的递归与映射空间

**命题 10.1（圆到类型的映射数据）.** 设 $X:\mathcal U_j$，采用第六章相应层级的函数外延性。取值映射
$$
(f:\mathbb S^1_i\to X)\longmapsto (f(\mathsf{base}),\mathsf{ap}_f(\mathsf{loop}))
$$
给出
$$
(\mathbb S^1_i\to X)\simeq\sum_{x:X}(x=x).
$$

**证明（书内证明）.** 圆递归子由数据 $(x,\ell)$ 给出函数 $r$。点计算 $r(\mathsf{base})\equiv x$ 和路径计算 $\mathsf{ap}_r(\mathsf{loop})=\ell$ 由 $\Sigma$-路径公式组成一条路径，给出第一个逆律。

反过来，给定 $f$，令 $r$ 为对其取值数据作圆递归所得的函数。为构造同伦 $r\sim f$，在族 $P(y)\coloneqq(r(y)=f(y))$ 上作圆依赖消去。基点上的两端按点计算相同，取反身路径 $b$。对 $p:y=y'$，路径归纳给出
$$
\mathsf{transport}^{P}(p,h)
=\mathsf{ap}_r(p)^{-1}\cdot h\cdot\mathsf{ap}_f(p).
$$
沿 $\mathsf{loop}$ 取 $h=b$，用递归的路径计算 $\mathsf{ap}_r(\mathsf{loop})=\mathsf{ap}_f(\mathsf{loop})$ 和逆律，右边等于 $b$。所以依赖消去给出所需同伦，再由函数外延性得到 $r=f$。取值和递归于是互为准逆，由附录 G.7 得等价。$\square$

**例 10.2.** 取 $X\equiv\mathbb S^1_i$。点 $\mathsf{base}$ 与环路 $\mathsf{loop}$ 对应于圆的恒等映射，因为 $\mathsf{ap}_{\mathsf{id}}(\mathsf{loop})=\mathsf{loop}$。

## 10.2 悬挂

**规则 10.3（悬挂）.** 对类型 $A$，悬挂 $\mathsf{susp}(A)$ 由两个点和一族路径生成：
$$
\mathsf{north}:\mathsf{susp}(A),\qquad
\mathsf{south}:\mathsf{susp}(A),
$$
$$
\mathsf{merid}:A\to(\mathsf{north}=\mathsf{south}).
$$

**规则 10.4（悬挂递归）.** 要定义 $f:\mathsf{susp}(A)\to B$，需给出
$$
n:B,\qquad s:B,\qquad m:\prod_{a:A}(n=s).
$$

**例 10.5.** $\mathsf{susp}(\mathbf 2)$ 与圆等价。

**证明（书内证明核）。** 见附录 AD。两个方向的函数分别由悬挂和圆的递归原则定义：悬挂的两个 meridian 分别送到 $\mathsf{refl}_{\mathsf{base}}$ 和 $\mathsf{loop}$；反向把 $\mathsf{loop}$ 送到 $\mathsf{merid}(1)\cdot\mathsf{merid}(0)^{-1}$。两个复合的同伦由圆和悬挂的依赖消去以及路径代数给出。$\square$

## 10.3 Pushout

**规则 10.6（Pushout）.** 给定
$$
f:A\to B,\qquad g:A\to C,
$$
pushout $\mathsf{pushout}(f,g)$ 由以下构造子生成：
$$
\mathsf{inl}:B\to\mathsf{pushout}(f,g),
$$
$$
\mathsf{inr}:C\to\mathsf{pushout}(f,g),
$$
$$
\mathsf{glue}:\prod_{a:A}\mathsf{inl}(f(a))=\mathsf{inr}(g(a)).
$$

**命题 10.7（Pushout 的映射泛性质）.** 采用第六章相应层级的函数外延性。对任意 $X:\mathcal U_\ell$，记 $P\coloneqq\mathsf{pushout}(f,g)$。限制到两个点族并对 glue 取路径像给出等价
$$
(P\to X)\simeq
\sum_{u:B\to X}\sum_{v:C\to X}\prod_{a:A}\bigl(u(f(a))=v(g(a))\bigr).
$$

**证明（书内证明）.** 反向取规则 L.20 的递归子。给定 $(u,v,h)$，对其递归子取限制所得的前两项，逐点由两条点计算与 $u,v$ 一致。函数外延性给出这两条函数路径，它们的逐点路径都是反身路径。第三项沿这两条函数路径的 transport，在 $a$ 处由相应的逐点路径修正两端。这个计算由对两条函数路径作路径归纳得到，因此这里化为单位律。使用 glue 上的计算路径，再由函数外延性和 $\Sigma$-路径公式，得到限制后的数据与 $(u,v,h)$ 相等。

给定 $F:P\to X$，令 $R$ 为对其限制数据作递归所得的函数。在族 $z\mapsto (R(z)=F(z))$ 上用规则 L.20 的依赖消去。左右点族都取反身路径。对每条 $p\coloneqq\mathsf{glue}(a)$，由命题 10.1 证明中的 transport 公式，相容条件化为
$$
\mathsf{ap}_R(p)^{-1}\cdot \mathsf{ap}_F(p)=\mathsf{refl}.
$$
这由 $\mathsf{ap}_R(p)=\mathsf{ap}_F(p)$ 的 glue 计算规则及逆律得到。所成同伦经函数外延性给出 $R=F$。两条逆律蕴涵所述等价。$\square$

## 10.4 同伦余极限

命题 10.7 把 pushout 刻画为 span 的同伦余极限。它把整个映射类型与余锥数据的类型比较，因此相容路径本身也进入泛性质。以下构造都用具体的 span 把这种粘合应用到带基点的例子。

**例 10.9（Cofiber）.** 对 $f:A\to B$，其 cofiber 可定义为 pushout
$$
\mathsf{cofib}(f)\coloneqq\mathsf{pushout}(f,!),
$$
其中 $!:A\to\mathbf 1$。这把 $A$ 的像在 $B$ 中压到一个点。

**例 10.10（Wedge）.** 基点类型 $(A,a_0)$ 与 $(B,b_0)$ 的 wedge 可把两个基点识别：
$$
A\vee B\coloneqq\mathsf{pushout}(\mathbf 1\xrightarrow{a_0}A,\mathbf 1\xrightarrow{b_0}B).
$$

**例 10.10.1（Smash product）.** 对 pointed 类型 $X,Y$，smash product $X\wedge Y$ 定义为 wedge 嵌入
$$
X\vee Y\to X\times Y
$$
的 cofiber。它是稳定同伦论和 cup product 几何来源的基础构造；递归泛性质、球面 smash 和对称幺半结构见附录 AM。

## 10.5 证明纪律

**警告 10.11.** 许多传统拓扑语句在 HoTT 中需要重写为 HIT 的泛性质。例如“把子空间压成点”不是集合商直觉，而是 cofiber HIT 的递归和消去原则。

**命题 10.12（Pushout 的等价不变性）.** 设 $B\xleftarrow{f}A\xrightarrow{g}C$ 与 $B'\xleftarrow{f'}A'\xrightarrow{g'}C'$ 是两个 span，并且对应顶点位于同一层宇宙。采用第六章相应层级的单值性与函数外延性。若给定等价 $\alpha:A\simeq A'$、$\beta:B\simeq B'$、$\gamma:C\simeq C'$ 和同伦
$$
\beta\circ f\sim f'\circ\alpha,\qquad
\gamma\circ g\sim g'\circ\alpha,
$$
则 $\mathsf{pushout}(f,g)\simeq\mathsf{pushout}(f',g')$。

**证明（书内证明核）.** 见附录 AI.6。对应顶点的等价通过单值性化为宇宙路径；在三个顶点等价都取恒等的分支，函数外延性把两张相干方块给出的同伦化为图中两支箭头的路径。依次使用路径归纳后，结论化为一个 pushout 的恒等等价。$\square$

## 10.6 粘合数据如何成为泛性质

圆、悬挂和 pushout 都把几何粘合翻译成构造子与消去原则。Cofiber 不是一句“把像压到一点”，wedge 也不是未经定义的子空间并；它们是具体 pushout，因而带有可类型检查的递归泛性质。下一章会对圆选择一个宇宙值目标，把整数后继等价作为 loop 上的粘合数据，由此得到覆盖族并开始真正的同伦群计算。

## 练习

**练习 10.1.** 用 pushout 定义两个基点类型的 smash product。

**练习 10.2.** 写出 $\mathsf{susp}(\mathbf 0)$ 的点构造和路径构造，并证明它与二点类型等价。

**练习 10.3.** 证明 pushout 到集合 $X$ 的函数由相容的一对函数给出。

**练习 10.4.** 构造从 $\mathsf{susp}(\mathbf 2)$ 到 $\mathbb S^1$ 的函数。
