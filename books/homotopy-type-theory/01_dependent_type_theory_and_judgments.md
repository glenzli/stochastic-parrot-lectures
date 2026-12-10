# 第一章：依赖类型论的判断与结构规则

普通函数记号 $f(x)$ 隐藏了一个前提：$x$ 必须属于 $f$ 的定义域。依赖类型论把这个前提推进到每个表达式内部。例如在语境 $x:A$ 中，$B(x)$ 才是可用的类型；把 $a:A$ 替换给 $x$ 后，项 $b(x):B(x)$ 的类型也必须同时变成 $B(a)$。若只替换项而忘记替换类型，后面的 transport、fiber 和单值性公式都会在最基本的层面失去类型。

本章从这种“表达式总在语境中”的事实出发，建立类型、项、判断相等、替换以及 $\Pi$、$\Sigma$ 两种依赖构造。这里只需要普通函数和变量替换的经验；恒等类型、函数外延性与单值性尚未进入语言，因此本章中的相等只能来自语法规则和计算。

## 1.1 判断

**定义 1.1.** 本书使用四类基本判断。

1.  $\Gamma\ \mathsf{ctx}$：$\Gamma$ 是合法语境。
2.  $\Gamma\vdash A:\mathcal U_i$：在语境 $\Gamma$ 中，$A$ 是第 $i$ 层宇宙中的类型。
3.  $\Gamma\vdash a:A$：在语境 $\Gamma$ 中，$a$ 是类型 $A$ 的项。
4.  $\Gamma\vdash a\equiv b:A$：在语境 $\Gamma$ 中，$a$ 与 $b$ judgmentally equal。

这些判断属于元语言。内部命题以后会表示为类型；但“$\Gamma\vdash a:A$ 成立”本身不是当前类型论中的一个项。

**定义 1.2.** 语境由有限变量列表组成：

$$
x_1:A_1,\ x_2:A_2(x_1),\ \ldots,\ x_n:A_n(x_1,\ldots,x_{n-1}).
$$

它的合法性要求每个 $A_k$ 在前面的语境中已经是类型。

**例 1.3.** 若 $A:\mathcal U_i$ 且 $B:A\to\mathcal U_j$，则

$$
x:A,\ y:B(x)
$$

是语境。这里 $B(x)$ 可以依赖于前一个变量 $x$。

## 1.2 结构规则

**规则 1.4（空语境）.** 空列表是合法语境，记为 $\cdot\ \mathsf{ctx}$。

**规则 1.5（语境扩张）.** 若 $\Gamma\ \mathsf{ctx}$ 且 $\Gamma\vdash A:\mathcal U_i$，则

$$
\Gamma,x:A\ \mathsf{ctx}.
$$

变量名要求相对于 $\Gamma$ 新鲜。

**规则 1.6（变量）.** 若 $\Gamma,x:A,\Delta\ \mathsf{ctx}$，则在该语境中有

$$
\Gamma,x:A,\Delta\vdash x:A.
$$

严格说，若 $\Delta$ 中后续变量依赖于 $x$，则 $A$ 在扩张后通过 weakening 仍被视为类型。

**规则 1.7（替换）.** 若

$$
\Gamma,x:A,\Delta\vdash J
$$

是一个判断，且 $\Gamma\vdash a:A$，则可以形成把 $a$ 替换给 $x$ 后的判断

$$
\Gamma,\Delta[a/x]\vdash J[a/x].
$$

这里 $J$ 可为类型判断、项判断或 judgmental equality 判断。

**命题 1.8（替换保持类型与项）.** 若 $\Gamma,x:A\vdash B:\mathcal U_j$ 且 $\Gamma\vdash a:A$，则 $\Gamma\vdash B[a/x]:\mathcal U_j$。若进一步 $\Gamma,x:A\vdash b:B$，则 $\Gamma\vdash b[a/x]:B[a/x]$。

**证明（书内规则说明）.** 这是替换规则在类型判断和项判断上的两个特例。第一部分取 $J$ 为 $B:\mathcal U_j$，第二部分取 $J$ 为 $b:B$。$\square$

## 1.3 Judgmental equality

**定义 1.9.** Judgmental equality $a\equiv b:A$ 是类型检查层面的相等。它不是一个需要项证明的类型，而是表达式按规则计算后被系统视为同一项。

本书要求 judgmental equality 至少满足以下结构性质：

1.  反身性：若 $\Gamma\vdash a:A$，则 $\Gamma\vdash a\equiv a:A$。
2.  对称性：若 $\Gamma\vdash a\equiv b:A$，则 $\Gamma\vdash b\equiv a:A$。
3.  传递性：若 $\Gamma\vdash a\equiv b:A$ 且 $\Gamma\vdash b\equiv c:A$，则 $\Gamma\vdash a\equiv c:A$。
4.  合同性：类型和项构造尊重 judgmental equality。
5.  替换稳定性：若 $a\equiv b:A$，则把 $a$ 或 $b$ 替入同一表达式得到 judgmentally equal 的结果。

这些性质只说明 judgmental equality 如何传播；它的生成元来自各类型构造的计算规则，例如 $\Pi$ 型的 $\beta$ 规则。不能因为在元语言中相信两个项表示同一数学对象，就把它们添加为 judgmental equality。

**规则 1.9.1（类型转换）.** 若

$$
\Gamma\vdash A\equiv B:\mathcal U_i
\qquad\text{且}\qquad
\Gamma\vdash a:A,
$$

则可得 $\Gamma\vdash a:B$。这里 $A\equiv B:\mathcal U_i$ 是宇宙中的 judgmental equality；转换不要求额外的证明项。类似地，项的 judgmental equality 可沿 judgmentally equal 的类型转换。

**警告 1.10（两种相等不可反射）.** $a\equiv b:A$ 与 $a=_A b$ 不同。前者是元层判断，后者从第二章开始是内部类型。若 $a\equiv b:A$，则第二章引入恒等类型后，规则 1.9.1 允许反身项 $\mathsf{refl}_a$ 具有类型 $a=_A b$；反向一般不成立：

$$
p:a=_A b\quad\not\Rightarrow\quad a\equiv b:A.
$$

本书不采用 equality reflection，也不把所有路径证明压成 judgmental equality。除非某条类型规则明确声明，本书同样不默认 $\eta$-等式，例如不默认 $\lambda x.\,f(x)\equiv f$。

## 1.4 宇宙

**规则 1.11（宇宙）.** 对每个自然数 $i$，有一个宇宙 $\mathcal U_i$。若 $\Gamma\ \mathsf{ctx}$，则

$$
\Gamma\vdash \mathcal U_i:\mathcal U_{i+1}.
$$

**约定 1.12（predicative、非累积宇宙口径）.** 若 $\Gamma\vdash A:\mathcal U_i$，也说 $A$ 是一个 $i$-小类型。本书采用以下固定口径。

1.  不从 $A:\mathcal U_i$ 自动推出 $A:\mathcal U_j$，即使 $i<j$；默认宇宙不是累积的。
2.  $\Pi$、$\Sigma$ 和恒等类型的层级由各自形成规则直接给出，不借助未声明的累积性。
3.  若某章需要把低层类型放入高层宇宙，必须在那里声明具体的 universe lift 及其等价；本章没有隐式 lift。
4.  不采用 universe resizing；一个高层类型与低层类型等价，并不把前者自动变成低层类型。

**定义 1.12.1（小族与总空间的层级）.** 若

$$
\Gamma\vdash A:\mathcal U_i,
\qquad
\Gamma,x:A\vdash B(x):\mathcal U_j,
$$

则称 $B$ 为 $A$ 上的 $j$-小类型族，意思是每个 fiber $B(x)$ 都在 $\mathcal U_j$ 中。若把该族写成宇宙值函数 $B:A\to\mathcal U_j$，则这个函数项本身位于

$$
\mathcal U_{\max(i,j+1)},
$$

因为 $\mathcal U_j:\mathcal U_{j+1}$。另一方面，下面的形成规则将 $\prod_{x:A}B(x)$ 和 $\sum_{x:A}B(x)$ 放在 $\mathcal U_{\max(i,j)}$。这两个层级陈述不能混同。

**警告 1.13.** 本章不假设 $\mathcal U_i:\mathcal U_i$。宇宙本身比其所分类的小类型高一层；忽略这一点会破坏 predicativity，并带来 Girard 悖论一类的不一致风险。

## 1.5 依赖函数类型

**规则 1.14（$\Pi$ 形成）.** 若 $\Gamma\vdash A:\mathcal U_i$ 且 $\Gamma,x:A\vdash B(x):\mathcal U_j$，则

$$
\Gamma\vdash \prod_{x:A}B(x):\mathcal U_{\max(i,j)}.
$$

**规则 1.15（$\Pi$ 引入）.** 若 $\Gamma,x:A\vdash b(x):B(x)$，则

$$
\Gamma\vdash \lambda x.\,b(x):\prod_{x:A}B(x).
$$

**规则 1.16（$\Pi$ 消去）.** 若 $\Gamma\vdash f:\prod_{x:A}B(x)$ 且 $\Gamma\vdash a:A$，则

$$
\Gamma\vdash f(a):B(a).
$$

**规则 1.17（$\Pi$ 计算）.** 在上述条件下，

$$
(\lambda x.\,b(x))(a)\equiv b(a):B(a).
$$

这是 judgmental beta 规则。

**定义 1.18.** 若 $B$ 不依赖于 $x:A$，则 $\prod_{x:A}B$ 记为 $A\to B$。

**例 1.19.** 若 $A:\mathcal U_i$，则恒等函数定义为

$$
\mathsf{id}_A\coloneqq \lambda x.\,x:A\to A.
$$

对任意 $a:A$，由 $\Pi$ 计算规则有 $\mathsf{id}_A(a)\equiv a:A$。

**警告 1.20.** 本章不假设函数外延性。也就是说，从

$$
\prod_{x:A}(f(x)=g(x))
$$

不能在本章推出 $f=g$，除非以后引入函数外延性或相关原则。

## 1.6 依赖对类型

**规则 1.21（$\Sigma$ 形成）.** 若 $\Gamma\vdash A:\mathcal U_i$ 且 $\Gamma,x:A\vdash B(x):\mathcal U_j$，则

$$
\Gamma\vdash \sum_{x:A}B(x):\mathcal U_{\max(i,j)}.
$$

**规则 1.22（$\Sigma$ 引入）.** 若 $\Gamma\vdash a:A$ 且 $\Gamma\vdash b:B(a)$，则

$$
\Gamma\vdash (a,b):\sum_{x:A}B(x).
$$

**规则 1.23（$\Sigma$ 投影）.** 若 $\Gamma\vdash z:\sum_{x:A}B(x)$，则有

$$
\Gamma\vdash \mathsf{pr}_1(z):A,
$$

并且

$$
\Gamma\vdash \mathsf{pr}_2(z):B(\mathsf{pr}_1(z)).
$$

**规则 1.24（$\Sigma$ 计算）.** 对任意 $a:A$ 和 $b:B(a)$，有

$$
\mathsf{pr}_1(a,b)\equiv a:A
$$

且

$$
\mathsf{pr}_2(a,b)\equiv b:B(a).
$$

**规则 1.24.1（$\Sigma$ 的依赖消去）.** 写 $S\coloneqq\sum_{x:A}B(x)$。若在
$\Gamma,z:S$ 中有 $C(z):\mathcal U_k$，并在 $\Gamma,a:A,b:B(a)$ 中给出
$d(a,b):C((a,b))$，则对 $\Gamma\vdash z:S$ 有

$$
\Gamma\vdash\mathsf{ind}_{\Sigma,C}(d,z):C(z).
$$

在构造项上的计算规则为
$\mathsf{ind}_{\Sigma,C}(d,(a,b))\equiv d(a,b):C((a,b))$。
后文对任意依赖对按 $(a,b)$ 归纳时使用这条规则。两个投影可分别用常值 motive $A$
和依赖 motive $z\mapsto B(\mathsf{pr}_1(z))$ 解释，后者在构造项上用第一投影的计算规则。

**定义 1.25.** 若 $B$ 不依赖于 $x:A$，则 $\sum_{x:A}B$ 记为 $A\times B$。

**命题 1.26（非依赖二元积的消去）.** 设 $A:\mathcal U_i$、$B:\mathcal U_j$、$C:\mathcal U_k$，且在语境 $x:A,y:B$ 中有 $c(x,y):C$。则存在函数

$$
h:A\times B\to C
$$

使得 $h(a,b)\equiv c(a,b)$。

**证明.** 定义

$$
h\coloneqq \lambda z.\,c(\mathsf{pr}_1(z),\mathsf{pr}_2(z)).
$$

若 $z$ 是构造项 $(a,b)$，则由 $\Sigma$ 投影计算规则，

$$
h(a,b)\equiv c(\mathsf{pr}_1(a,b),\mathsf{pr}_2(a,b))\equiv c(a,b).
$$

这只使用 $\Pi$ 引入、$\Pi$ 计算和 $\Sigma$ 计算。$\square$

## 1.7 本章不使用的原则

本章的所有构造都只依赖判断规则、结构规则、宇宙规则、$\Pi$ 型和 $\Sigma$ 型。特别地，尚未使用：

- 恒等类型；
- path induction；
- 函数外延性；
- 单值性；
- 高阶归纳类型；
- 命题截断；
- classical logic。

这种限制是有意的。后续每增加一种原则，都要能指出它第一次进入本书的位置。

这一组规则已经能定义恒等函数、函数复合、依赖截面和总空间，却仍不能把两个仅仅逐点相同的函数判为相等。这个缺口不是遗漏：judgmental equality 负责计算，下一章的恒等类型则把“两个项相等”变成可以拥有不同证明的内部类型。二者的分离将贯穿全书。

## 练习

**练习 1.1.** 在语境 $A:\mathcal U_i,\ B:A\to\mathcal U_j$ 中，写出函数
$$
\lambda z.\,\mathsf{pr}_1(z):\left(\sum_{x:A}B(x)\right)\to A
$$
的类型检查过程。

**练习 1.2.** 证明若 $\Gamma\vdash f:A\to B$ 且 $\Gamma\vdash a\equiv a':A$，则 $\Gamma\vdash f(a)\equiv f(a'):B$。说明使用了 judgmental equality 的哪条结构性质。

**练习 1.3.** 解释为什么 $\lambda x.\,f(x)\equiv f$ 不应在本章自动作为 judgmental equality 使用。

**练习 1.4.** 给出 $A\times B\to B\times A$ 的定义，并计算它作用在 $(a,b)$ 上的 judgmental normal form。
