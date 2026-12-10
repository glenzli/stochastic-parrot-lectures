# 附录 AU：Join Connectivity、Flattening Lemma 与 Blakers-Massey 证明接口

附录 AL 把 Blakers--Massey 定理列为精确外部输入。Fiberwise join、join connectivity 和 flattening lemma 解释来源证明为何能把局部 fiber 信息转成连通度估计，但它们并不单独给出一般 pushout 路径空间的完整描述。本附录区分可在书内验证的 pushout 构造、另行采用的 join 连通性定理，以及最终仍由外部来源承担的 Blakers--Massey 结论。

## AU.1 Join

**定义 AU.1（join）.** 类型 $A,B$ 的 join 定义为 pushout
$$
A\leftarrow A\times B\to B,
$$
其中两条映射为投影。记作
$$
A\ast B.
$$

**规则 AU.2（join 构造子）.** $A\ast B$ 有点构造子
$$
\mathsf{inl}:A\to A\ast B,\qquad
\mathsf{inr}:B\to A\ast B
$$
和路径构造子
$$
\mathsf{glue}_{a,b}:\mathsf{inl}(a)=\mathsf{inr}(b).
$$

**命题 AU.3（join 的对称性）.** 有等价
$$
A\ast B\simeq B\ast A.
$$

**证明.** 用 pushout 递归交换两个点族，并将 $(a,b)$ 的 glue 送到反向 join 中 $(b,a)$ 的 glue 的逆路径。反向同样定义。两个复合在点族上判断地等于恒等，在 glue 上通过两次命题计算、$\mathsf{ap}$ 保持逆及两次取逆等于原路径得到相容式。用如命题 10.7 的依赖消去构造两个逆同伦，由 G.7 得等价。$\square$

## AU.2 连通性估计

**定义 AU.4（$n$-连通类型）.** 类型 $A$ 是 $n$-连通，若
$$
\mathsf{isContr}(\|A\|_n).
$$

**外部输入定理 AU.5（join connectivity）.** 设 $m,n:\mathbb N$。若 $A$ 是 $m$-连通，$B$ 是 $n$-连通，则
$$
A\ast B
$$
是 $(m+n+2)$-连通。

**来源与边界.** Egbert Rijke, *The join construction*, arXiv:1701.07538, Theorem 6.9；取共同余域为 $\mathbf 1$ 得到上述类型版。该结果依赖单值宇宙及文中列出的 pushout/truncation 输入。本书采用其连通度结论，不把一句“映射到截断目标可收缩”当作证明。

**低维检查 AU.6.** 若 $A$ 和 $B$ 均 merely inhabited，即 $(-1)$-连通，则 $A\ast B$ 是 $0$-连通。直观上，任意 $\mathsf{inl}(a)$ 与 $\mathsf{inr}(b)$ 由 glue 相连，而任意两点可经左右代表和 glue 连接；形式证明需对命题截断代表元消去，目标为集合截断中的连通性命题。

## AU.3 Fiberwise join

**定义 AU.7（fiberwise join）.** 给定同底映射 $f:A\to X$、$g:B\to X$。令 $A\ast_X B$ 为两条投影 $A\leftarrow A\times_X B\to B$ 的 pushout。用 pushout 递归定义 $q:A\ast_XB\to X$：在 $A$ 上取 $f$，在 $B$ 上取 $g$，对 $(a,b,p:f(a)=g(b))$ 的 glue 取路径 $p$。下一命题计算 $q$ 的纤维。

**命题 AU.8（fiberwise join 的 fiber 计算）.** 对每个 $x:X$，
$$
\mathsf{fib}_q(x)
\simeq
\mathsf{fib}_f(x)\ast\mathsf{fib}_g(x).
$$

**证明（证明核）.** 展开 $A\ast_XB$ 为 pushout。将 AU.9 应用于族 $z\mapsto(q(z)=x)$。两端的类型正是 $f,g$ 的纤维。中间 span 的项为 $(a,b,p,u)$，其中 $p:f(a)=g(b)$，$u:f(a)=x$。把它送到 $((a,u),(b,p^{-1}\cdot u))$；反向从 $((a,u),(b,v))$ 取 $p=u\cdot v^{-1}$。两复合由结合律、单位律及逆律化为恒等，且这两个映射分别与投影相容。因此用 AI.6 将此 pushout 识别为两个纤维的 join。$\square$

## AU.4 Flattening lemma

**外部输入定理 AU.9（pushout 的 flattening lemma）.** 给定 span $B\leftarrow A\to C$，箭头记作 $f,g$，pushout 为 $P$。取族 $E:P\to\mathcal U_j$，记 $E_B(b)=E(\mathsf{inl}(b))$、$E_C(c)=E(\mathsf{inr}(c))$。则总空间 $\sum_{z:P}E(z)$ 等价于 span
$$
\sum_{b:B}E_B(b)
\quad\longleftarrow\quad
\sum_{a:A}E_B(f(a))
\quad\longrightarrow\quad
\sum_{c:C}E_C(c)
$$
的 pushout。左腿在第二分量上取恒等，右腿沿 $\mathsf{glue}(a)$ 作 transport。

**来源与边界。** 这是 HoTT Book §6.12 所给 flattening lemma 的 pushout 情形；对 pushout 型的明确推导见 Lemma 8.5.3。输入为已定义的族 $E$，来源承担依赖消去及 glue 上的比较。[HoTT Book，第 6.12、8.5 节](https://homotopytypetheory.org/wp-content/uploads/2013/03/hott-online-611-ga1a258c.pdf#page=285)

## AU.5 Blakers--Massey 中的作用

**外部输入定理 AU.10（Blakers--Massey）.** 设 $m,n:\mathbb N$。对 pushout 方块
$$
\begin{array}{ccc}
A&\to&B\\
\downarrow&&\downarrow\\
C&\to&P
\end{array}
$$
若 $A\to B$ 为 $m$-连通，$A\to C$ 为 $n$-连通，则 gap map
$$
A\to B\times_PC
$$
是 $(m+n)$-连通。

**精确来源.** The Univalent Foundations Program,
*Homotopy Type Theory: Univalent Foundations of Mathematics*, Theorem 8.10.2；这与 AL.5、AY.5 是同一个采用版本。

**边界 AU.11.** 来源证明使用 flattening 与 join 连通性，但不能把固定
$(b,c,p):B\times_PC$ 的 gap fiber 直接宣布为两个普通 fibers 的一次 join。若要内部重构 AU.10，还必须给出：

1.  pushout 路径空间的 encode-decode；
2.  flattening lemma 的 universe 层级；
3.  join connectivity 的编号 convention；
4.  gap fiber 与所构造 path-code fiber 的具体比较及全部 transport 相容。

附录 AY.4 的悬挂二点类型例子说明，单步 span-fiber 一般不等于完整 pushout 路径空间。因此 AU.8-AU.9 可以解释来源机制，却不能代替 AU.10 的外部定理身份。
