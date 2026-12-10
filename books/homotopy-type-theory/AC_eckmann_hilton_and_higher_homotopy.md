# 附录 AC：Eckmann-Hilton 与高阶同伦群交换性

本附录补全第十二章定理 12.3 的证明核。核心事实是：二重 loop space 上存在两个单位相同且满足 interchange law 的复合；Eckmann-Hilton 论证推出这两个复合相同且交换。

## AC.1 抽象 Eckmann-Hilton 引理

**定义 AC.1（双幺半群结构）.** 设类型 $M$ 上有两个二元运算
$$
\star,\diamond:M\to M\to M
$$
和共同单位 $e:M$，并满足左右单位律：
$$
e\star a=a,\quad a\star e=a,\quad
e\diamond a=a,\quad a\diamond e=a.
$$
若还满足 interchange law
$$
(a\diamond b)\star(c\diamond d)
=
(a\star c)\diamond(b\star d),
$$
则称其为 Eckmann-Hilton 数据。

**定理 AC.2（Eckmann-Hilton）.** 在 AC.1 的数据下，
$$
a\star b=a\diamond b
$$
且
$$
a\star b=b\star a.
$$

**证明.** 先证明两种运算相同：
$$
\begin{aligned}
a\star b
&=(a\diamond e)\star(e\diamond b)\\
&=(a\star e)\diamond(e\star b)\\
&=a\diamond b.
\end{aligned}
$$
第一步用 $\diamond$ 的右/左单位律；第二步用 interchange；第三步用 $\star$ 的右/左单位律。

再证明交换性：
$$
\begin{aligned}
a\star b
&=a\diamond b\\
&=(e\star a)\diamond(b\star e)\\
&=(e\diamond b)\star(a\diamond e)\\
&=b\star a.
\end{aligned}
$$
第二步用 $\star$ 的单位律，第三步用 interchange 的逆路径，最后用 $\diamond$ 的单位律。$\square$

## AC.2 二重 loop space 的两个复合

设 $X:\mathcal U$，$x:X$。记
$$
\Omega X\coloneqq(x=x),
\qquad
\Omega^2X\coloneqq(\mathsf{refl}_x=\mathsf{refl}_x).
$$

**定义 AC.3（纵向复合）.** 若
$$
\alpha,\beta:\Omega^2X,
$$
定义
$$
\alpha\star\beta\coloneqq \alpha\cdot\beta
$$
为路径类型 $\mathsf{refl}_x=\mathsf{refl}_x$ 中的普通路径复合。

**定义 AC.4（横向复合）.** 记 $r\coloneqq\mathsf{refl}_x$，令 $c:\Omega X\times\Omega X\to\Omega X$ 为一重路径的复合。对 $\alpha,\beta:r=r$，定义
$$
\alpha\diamond\beta\coloneqq
\mathsf{ap}_c(\mathsf{pairpath}(\alpha,\beta)),
$$
其中 $\mathsf{pairpath}$ 把两条坐标路径合成积中的路径。由路径复合的反身计算，$c(r,r)\equiv r$，故其结果是 $r=r$ 的项。

**引理 AC.5（共同单位）.** $\star$ 与 $\diamond$ 的单位均为 $e\coloneqq\mathsf{refl}_r$。

**证明.** $\star$ 的单位律是路径复合的单位律。积路径的构造及 $\mathsf{ap}$ 的复合律给出
$$
\alpha\diamond e=\mathsf{ap}_{t\mapsto t\cdot r}(\alpha),
\qquad
e\diamond\alpha=\mathsf{ap}_{t\mapsto r\cdot t}(\alpha).
$$
例如第一式先把 $(\alpha,e)$ 的积路径识别成 $t\mapsto(t,r)$ 作用于 $\alpha$ 的路径像。这个识别可对终点自由的一重坐标路径用 J，再特化到 $\alpha$。同伦 $t\cdot r=t$ 与 $r\cdot t=t$ 在 $r$ 处的值为反身路径。对一般同伦 $h:f\sim g$，沿 $p:s=t$ 的自然性等式为 $\mathsf{ap}_f(p)\cdot h(t)=h(s)\cdot\mathsf{ap}_g(p)$。对终点 $t$ 与 $p$ 用 J，反身情形由单位律得到。将此用于上述单位律同伦，得到两条路径像都等于 $\alpha$。$\square$

**引理 AC.6（interchange law）.** 对 $\alpha,\beta,\gamma,\delta:r=r$，
$$
(\alpha\diamond\beta)\star(\gamma\diamond\delta)
=(\alpha\star\gamma)\diamond(\beta\star\delta).
$$

**证明.** 对任意两个积类型中的两组坐标可复合路径，积路径满足
$$
\mathsf{pairpath}(p,q)\cdot\mathsf{pairpath}(p',q')
=\mathsf{pairpath}(p\cdot p',q\cdot q').
$$
证明时保留每条坐标复合的起点、中点与终点为变量，依次对坐标路径用 J，反身情形两边按定义计算为反身路径。把该式应用于 $(\alpha,\beta)$ 与 $(\gamma,\delta)$，再用 $\mathsf{ap}_c$ 保持复合，得到所述相等。$\square$

**定理 AC.7（二重 loop space 的复合交换）.** 对任意
$$
\alpha,\beta:\Omega^2X,
$$
有
$$
\alpha\cdot\beta=\beta\cdot\alpha.
$$

**证明.** 由 AC.5 和 AC.6，$\Omega^2X$ 上的纵向复合与横向复合满足 Eckmann-Hilton 数据。应用 AC.2，纵向复合交换。$\square$

## AC.3 高阶同伦群的交换性

**定理 AC.8（高阶同伦群交换性）.** 对 $n\ge2$，
$$
\pi_n(X,x)
$$
的群运算交换。

**证明.** $\pi_n(X,x)$ 是 $\Omega^n(X,x)$ 的集合截断。当 $n=2$ 时，运算由 $\Omega^2X$ 的路径复合下降到集合截断；AC.7 给出代表元层面的交换性，因此截断归纳给出群交换律。

当 $n>2$ 时，$\Omega^nX=\Omega^2(\Omega^{n-2}X)$，同样应用 AC.7 于类型 $\Omega^{n-2}X$ 的基点。集合截断递归把代表元层面的交换性下降为 $\pi_n$ 中的交换律。$\square$

**依赖说明。** 本附录只使用恒等类型的路径归纳、路径复合、whiskering、集合截断递归，以及第十二章对 $\pi_n$ 的定义。它不使用单值性。
