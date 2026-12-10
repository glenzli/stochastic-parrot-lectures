# 附录 AQ：Exact Couples、谱序列与收敛接口

本附录把“谱序列”从一句研究边界推进为严格代数接口。这里不证明特定拓扑谱序列的收敛定理，而是给出 exact couple、derived couple、页 $E_r$、微分，以及伴随分次与谱序列收敛的关系。

## AQ.1 Exact couple

**定义 AQ.1（分次阿贝尔群）.** 固定分次指标 $I=\mathbb Z$ 或 $I=\mathbb Z^2$。分次阿贝尔群是族 $(G_u)_{u\in I}$，每个 $G_u$ 都是集合阿贝尔群。次数为 $a\in I$ 的齐次同态由 $G_u\to H_{u+a}$ 的群同态族给出。

**定义 AQ.2（exact couple）.** Exact couple 由同一 $I$ 上的分次阿贝尔群 $D,E$ 和次数齐次的同态
$$
i:D\to D,\qquad j:D\to E,\qquad k:E\to D
$$
组成，满足三处 exactness：
$$
\mathsf{im}(i)=\ker(j),\qquad
\mathsf{im}(j)=\ker(k),\qquad
\mathsf{im}(k)=\ker(i).
$$
像由命题截断给出，例如 $y$ 属于相应次数的 $i$ 的像，表示 $\left\|\sum_x(i(x)=y)\right\|$。等式逐次在同一个齐次分量中理解。记
$$
\deg(i)=a,\quad\deg(j)=b,\quad\deg(k)=c.
$$

**定义 AQ.3（谱序列微分）.** 对 exact couple，定义
$$
d\coloneqq j\circ k:E\to E.
$$

**命题 AQ.4（$d^2=0$）.** 有
$$
d\circ d=0.
$$

**证明.** 展开：
$$
d^2=j\circ k\circ j\circ k.
$$
由 exactness $\mathsf{im}(j)=\ker(k)$，有 $k\circ j=0$。故
$$
j\circ(k\circ j)\circ k=j\circ0\circ k=0.
$$
$\square$

## AQ.2 Homology 与 derived couple

**定义 AQ.5（微分的同调）.** 若 $E$ 是分次阿贝尔群，$d:E\to E$ 是齐次群同态且 $d^2=0$，定义各分量的
$$
H(E,d)\coloneqq\ker(d)/\mathsf{im}(d)
$$
为 cycle 子群模去 boundary 子群的阿贝尔群商。$d^2=0$ 保证 boundary 子群包含在 cycle 子群内。HoTT 中取附录 BH 的阿贝尔群商。

**定义 AQ.6（derived couple）.** 给定 exact couple $(D,E,i,j,k)$，定义
$$
D'\coloneqq\mathsf{im}(i),\qquad
E'\coloneqq H(E,d).
$$
映射 $i',j',k'$ 由：

1.  $i'$ 是 $i$ 在 $\mathsf{im}(i)$ 上诱导的映射；
2.  $j'$ 把 $i(x)$ 送到 $[j(x)]$；
3.  $k'$ 把同调类 $[e]$ 送到 $k(e)$，并视为 $\mathsf{im}(i)$ 中的元素。

这里各次的 $D'$ 继承 $D$ 的分次，所以 $i',j',k'$ 的次数依次为 $a,b-a,c$。

**命题 AQ.7（derived couple well-definedness）.** $j'$ 和 $k'$ 定义良好。

**证明（证明核）.** 对 $j'$，若 $i(x)=i(x')$，则 $x-x'\in\ker(i)=\mathsf{im}(k)$，取 $e:E$ 使 $k(e)=x-x'$。于是
$$
j(x)-j(x')=j(k(e))=d(e),
$$
所以 $[j(x)]=[j(x')]$。这个结论为命题，可从 $x-x'$ 属于 $\mathsf{im}(k)$ 的截断中取原像完成证明。给定 $y:\mathsf{im}(i)$，满足“仅仅由一个 $i$ 的原像实现”的输出值 $[j(x)]$ 于是唯一。把这条条件附在输出类型 $E'$ 上，得到一个命题，可以从 $y$ 的截断像见证消去到这个命题，再取其中的唯一输出。这样定义 $j'$ 无须选择原像。对 $k'$，若 $e$ 为 cycle，则 $j(k(e))=0$，从而 $k(e)\in\ker(j)=\mathsf{im}(i)$。若 $e$ 改变一个 boundary $d(e_0)=j(k(e_0))$，则 $k(d(e_0))=0$，因此用商递归定义 $k'$。这两个映射在代表元上保持加法，故由像中命题消去和商归纳得群同态。$\square$

**定理 AQ.8（Derived couple 的正合性）.** $(D',E',i',j',k')$ 仍是 exact couple。

**证明（书内代数证明）.** 核和像的逐点成员关系都是命题，以下可在证明这些关系内使用命题截断消去。商类上的命题可由商归纳归约到代表元。代表元上，$j'i'(i(u))=[j(i(u))]=0$，$k'j'(i(u))=k(j(u))=0$，$i'k'([e])=i(k(e))=0$，故只需证明每个核都包含在前一箭头的像中。

1.  若 $x=i(u)\in D'$ 且 $j'(x)=[j(u)]=0$，则 $j(u)=d(e)=j(k(e))$ 对某个 $e$ 成立。于是 $u-k(e)\in\ker(j)=\mathsf{im}(i)$，记为 $i(v)$。由 $i(k(e))=0$，得 $x=i(i(v))=i'(i(v))$。
2.  若 $[e]\in E'$ 且 $k'([e])=0$，则 $k(e)=0$。由 $\ker(k)=\mathsf{im}(j)$ 有 $e=j(u)$，故 $[e]=j'(i(u))$。
3.  若 $x\in D'$ 且 $i'(x)=0$，则 $x\in\ker(i)=\mathsf{im}(k)$，可写 $x=k(e)$。又因 $x\in\mathsf{im}(i)$，有 $j(x)=0$，故 $d(e)=0$ 且 $k'([e])=x$。

第一步使用阿贝尔群商的零类正是所商掉的子群。这里的等式通过所取子群由命题值等价关系构造集合商；商群的构造见附录 BH，等价关系有效性由来源 Lemma 10.1.8 给出。[HoTT Book，第 10.1.3 节](https://homotopytypetheory.org/wp-content/uploads/2013/03/hott-online-611-ga1a258c.pdf#page=352)$\square$

## AQ.3 谱序列页

**定义 AQ.9（由 exact couple 生成的谱序列）.** 从 exact couple 递归定义：
$$
(D_1,E_1,i_1,j_1,k_1)\coloneqq(D,E,i,j,k),
$$
$$
(D_{r+1},E_{r+1},i_{r+1},j_{r+1},k_{r+1})
\coloneqq
\mathsf{Derived}(D_r,E_r,i_r,j_r,k_r).
$$
第 $r$ 页微分为
$$
d_r\coloneqq j_r\circ k_r:E_r\to E_r.
$$

**命题 AQ.10（页递推）.** 有
$$
E_{r+1}\cong H(E_r,d_r).
$$

**证明.** 这是定义 AQ.6 和 AQ.9。$\square$

## AQ.4 过滤与收敛

**定义 AQ.11（递减过滤）.** 阿贝尔群 $G$ 的递减过滤为子群族
$$
\cdots\subseteq F^{p+1}G\subseteq F^pG\subseteq\cdots\subseteq G.
$$
其 associated graded 为
$$
\mathsf{gr}^pG\coloneqq F^pG/F^{p+1}G.
$$

**说明 AQ.12（稳定页与伴随分次）.** 在每一双次数 $(p,q)$ 的项经过有限多页稳定的情形，记稳定项为 $E_\infty^{p,q}$。一种常见的收敛结论把它识别为给定目标过滤的伴随分次
$$
E_\infty^{p,q}\cong\mathsf{gr}^p G^{p+q}.
$$
这是识别过滤各层商的陈述。强收敛还要说明目标群与过滤的关系，例如过滤穷尽、分离、完备及相关极限项的处理。即使得到伴随分次，扩张问题仍需另外求解。

**边界 AQ.13.** Exact couple 给出页和微分。稳定页、目标群和收敛需要从具体过滤或塔的假设推出。

## AQ.5 HoTT 中的使用接口

**输入 AQ.14（HoTT 谱序列应用所需数据）.** 若要在 HoTT 中构造 Serre、Adams 或 Atiyah-Hirzebruch 型谱序列，至少需提供：

1.  一个 filtered chain/cochain/fiber tower 对象；
2.  由其 exact triangle 或 long exact sequence 产生的 exact couple；
3.  每页 $E_r$ 的双次数和微分次数；
4.  $E_2$ 或可计算页的识别；
5.  收敛目标和过滤；
6.  extension problems 的处理。

**当前状态 AQ.15.** 本书已经有 EM 上同调、smash product、fiber sequence 和长正合列接口；这足以陈述若干谱序列的输入格式。但要证明 Serre spectral sequence 或 Adams spectral sequence，仍需单独发展 filtered spectra、exact couples 的拓扑来源和收敛理论。
