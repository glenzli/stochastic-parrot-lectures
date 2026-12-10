# 附录 BB：Rezk 类型、Complete Segal 对象与合成无穷范畴

本附录把高阶范畴论的内部语言补成可审查接口。第十三、十四章处理的是 Hom 为集合的单值范畴；本附录处理 Rezk type、complete Segal object 和合成 $\infty$-范畴。它们需要 simplicial/directed type theory、半单纯形对象或额外模型输入，不能直接并入普通 identity type 规则。

## BB.1 Simplicial object 的数据

**定义 BB.1（simplex category 口径）.** 记 $\Delta$ 为由有限非空线性序 $[n]=\{0,\ldots,n\}$ 和保序映射组成的范畴。这里把 simplicial object 作为外部同伦相干图
$$
X:\Delta^{op}\to\mathcal U.
$$
记 $X_n\coloneqq X([n])$。面映射和退化映射由 $\Delta$ 中的余面与余退化诱导。式中的 $\mathcal U$ 表示所选语义中类型的高阶范畴；下文有限维推导只用相应的面、退化与纤维数据。

**边界 BB.2（普通 HoTT 中的相干问题）.** 在普通 HoTT 中直接定义完整 semisimplicial 或 simplicial type 会遇到无限相干数据。解决方式有三类：

1.  把 simplicial object 作为外部元语言对象；
2.  使用 two-level、simplicial 或 directed type theory；
3.  只对有限截断层级写出所需数据。

本附录采用第二种和第三种混合口径：定义写成数学接口，证明状态按外部输入或证明核标注。

## BB.2 Segal 条件

**定义 BB.3（spine map）.** 对 $n\ge2$，$n$-simplex 的 spine 是由连续边
$$
0\to1\to\cdots\to n
$$
组成的子对象。对 simplicial object $X$，spine 限制诱导 Segal map
$$
\mathsf{seg}_n:
X_n\to
X_1\times_{X_0}X_1\times_{X_0}\cdots\times_{X_0}X_1.
$$

**定义 BB.4（Segal object）.** $X$ 是 Segal object，若对每个 $n\ge2$，$\mathsf{seg}_n$ 是等价。

**解释.** $X_0$ 是对象类型，$X_1(x,y)$ 是从 $x$ 到 $y$ 的态射类型。Segal 条件说复合态射及其高阶相干由 simplex filler 唯一确定到可收缩选择。

**命题 BB.5（复合的存在与唯一性，证明核）.** 若 $X$ 是 Segal object，则对 $f:X_1(x,y)$ 与 $g:X_1(y,z)$，存在复合
$$
g\circ f:X_1(x,z)
$$
并且所有复合选择构成可收缩类型。

**证明.** 由 $n=2$ 的 Segal 等价，给定 $(f,g)$ 的 fiber 可收缩。其中心给出二单纯形，外边即复合；任意两个选择相等由 fiber 可收缩性给出。$\square$

**命题 BB.6（结合律）.** 若 $X$ 是 Segal object，则对任意三个连续态射 $f,g,h$，有
$(h\circ g)\circ f=h\circ(g\circ f)$。

**证明.** 取 $(f,g,h)$ 在 $\mathsf{seg}_3$ 下纤维的中心 $\sigma$。它的 $012$ 面与 $123$ 面分别由 $\mathsf{seg}_2$ 的纤维收缩确定边 $02$ 与 $13$ 为 $g\circ f$ 与 $h\circ g$。再对 $023$ 与 $013$ 面应用同一收缩，公共的边 $03$ 分别是 $h\circ(g\circ f)$ 与 $(h\circ g)\circ f$。反向复合这两条边比较路径即为结合律。将一条边退化为二单纯形，同样的二维纤维收缩给出单位律。$\square$

## BB.3 等价边与 Rezk 完备性

**定义 BB.7（可逆边）.** 在 Segal object $X$ 中，对边 $f:X_1(x,y)$，定义左右逆的类型为
$$
\mathsf{isEqEdge}(f)\coloneqq
\left(\sum_{g:X_1(y,x)}(g\circ f=\mathsf{id}_x)\right)
\times
\left(\sum_{h:X_1(y,x)}(f\circ h=\mathsf{id}_y)\right).
$$
这里等式是 Hom 类型中的路径。记
$$
\mathsf{Eq}_X(x,y)\coloneqq
\sum_{f:X_1(x,y)}\mathsf{isEqEdge}(f).
$$

**外部输入 BB.8（等价边性质是命题）.** 在 Riehl--Shulman 的 simplicial type theory 中，对于 Segal type 的任意边，BB.7 的独立双逆数据是命题。见 [arXiv:1705.07442v5，Propositions 10.1–10.2](https://arxiv.org/abs/1705.07442v5)。对已经给定双逆的边，可证明它们相等并取同一条逆边；把逆边一开始写成共享字段则改变了数据类型，其命题性需要另加相干条件。

**定义 BB.9（completeness / Rezk condition）。** Segal object $X$ 是 Rezk object，若退化边映射
$$
\mathsf{idtoeq}_X:(x=y)\to\mathsf{Eq}_X(x,y)
$$
是等价。等价地，$X_0$ 到“等价边对象”的退化映射满足 complete Segal completeness 条件。

**定理 BB.10（对象路径等于等价，书内证明核到接口）。** 若 $X$ 是 Rezk object，则对任意 $x,y:X_0$，
$$
(x=y)\simeq\mathsf{Eq}_X(x,y).
$$

**证明.** 这正是定义 BB.9 的分量形式。正向把对象路径 transport 为恒等边；反向由 completeness 的逆映射给出。两个方向互逆由 $\mathsf{idtoeq}_X$ 是等价的 fiber 可收缩定义给出。$\square$

## BB.4 Rezk type 与单值一范畴的关系

**定义 BB.11（1-truncated Rezk object）。** 本节称 Rezk object $X$ 为 1-truncated，若每个 Hom 类型 $X_1(x,y)$ 是集合。对每个 $n$ 的串数据由 BB.4 的等价比较。

**比较接口 BB.12（单值范畴的 nerve）.** 对一个单值范畴 $\mathcal C$，若已给出与其对象、Hom 和复合相容的外部 Segal nerve，且 Hom 的集合性由该比较保持，则该 nerve 满足 BB.11。

**证明.** 在该比较下，边的左右逆就是 $\mathcal C$ 中的左右逆。结合律和单位律使两逆相等，Hom 的集合性使逆律证明不增加数据。因此 BB.9 的规范映射识别为
$$
(x=y)\simeq(x\cong y).
$$
该映射是等价，因为 $\mathcal C$ 单值。本条以外部 Segal nerve 为输入。$\square$

**命题 BB.13（1-truncated Rezk object 给出单值范畴）.** 若 $X$ 是 1-truncated Rezk object，则其对象和 Hom 连同 Segal 结构给出单值范畴。

**证明.** 从 $X_0$ 取对象，从 $X_1(x,y)$ 取 Hom。用 BB.5 定义复合，取退化边作恒等，结合律和单位律由 BB.6 的证明给出。任意左右逆 $g,h$ 满足
$g=g\circ(f\circ h)=(g\circ f)\circ h=h$。由于 Hom 是集合，沿此路径把两逆正规化为一条不会留下额外的证明数据，故同构等价于 BB.7 的可逆边，且等价保持规范映射的反身分支。由路径归纳与 BB.9 得单值性。$\square$

## BB.5 函子、自然变换与高阶 Yoneda

**定义 BB.14（Rezk functor）。** Rezk object 间的函子是 simplicial map
$$
F:X\to Y
$$
即与所有面、退化和 simplex 结构相容的映射族。

**定义 BB.15（mapping Rezk object，外部输入）。** 在合适的 simplicial type theory 中，两个 Rezk object $X,Y$ 之间存在 mapping Rezk object
$$
\mathsf{Fun}(X,Y),
$$
其对象为 Rezk functor，边为自然变换，高边为高阶自然相干。

**外部输入 BB.16（合成 Yoneda）.** 第十七章 17.7 在 Riehl--Shulman 的语法中给出
Segal type、基点和协变族的 Yoneda 等价。在已有小值预层的分类宇宙及其函子类型的语法中，
可进一步问预层函子范畴的大小和 Yoneda 嵌入。这里使用的是 17.7 的等价，预层宇宙的构造有独立输入。

## BB.6 与 directed/simplicial type theory 的接口

**事实 BB.17（synthetic $\infty$-categories）。** Riehl-Shulman 的 synthetic $\infty$-category type theory 和后续 simplicial type theory 工作把 Rezk/Segal 结构转化为对象语言中的 directed hom、extension type、horn filler 和 completeness 原则。

**使用边界 BB.18.** 本书中出现“$\infty$-category”时必须区分：

1.  第十三章的普通单值范畴；
2.  本附录的 Rezk/complete Segal object；
3.  附录 AN、AS、AX 的 directed/simplicial type theory；
4.  元语言中的 quasicategory、complete Segal space 或 model category。

这些对象之间存在比较定理，但比较定理不是定义相等。

## BB.7 对象语言边界

Segal 条件、Rezk completeness 与高阶 Yoneda 分别控制复合、对象路径和可表性，但本附录没有固定一套能够内部形成全部 semisimplicial 数据的基础 HoTT 语法。Mapping Rezk object 与高阶 Yoneda 只能在附录 AN、AS、AX 所列的扩展语言或精确外部来源中使用；它们不是第十三章一范畴结果的自动高维推广。
