# 附录 AI：Pushout 的等价不变性证明核

本附录证明命题 10.12，并说明如何把它用于 cofiber 和 wedge。等价图中的方块同伦参与 glue 上的计算，因此应随三个顶点的等价一起保留。

## AI.1 Span 的等价

设有两个 span：
$$
A\xrightarrow{f}B,\qquad A\xrightarrow{g}C,
$$
$$
A'\xrightarrow{f'}B',\qquad A'\xrightarrow{g'}C'.
$$
记其 pushout 为
$$
P\coloneqq\mathsf{pushout}(f,g),
\qquad
P'\coloneqq\mathsf{pushout}(f',g').
$$

**定义 AI.1（span 等价）.** 一个 span 等价由等价
$$
\alpha:A\simeq A',
\qquad
\beta:B\simeq B',
\qquad
\gamma:C\simeq C'
$$
和相干同伦
$$
H_f:\prod_{a:A}\beta(f(a))=f'(\alpha(a)),
$$
$$
H_g:\prod_{a:A}\gamma(g(a))=g'(\alpha(a))
$$
组成。

## AI.2 正向映射

**定义 AI.2（pushout 正向映射）.** 给定 AI.1 的数据，定义
$$
\Phi:P\to P'
$$
所用的点数据为
$$
u_\Phi(b)\coloneqq\mathsf{inl}'(\beta(b)),
\qquad
v_\Phi(c)\coloneqq\mathsf{inr}'(\gamma(c)).
$$
对 glue 构造子，定义路径数据
$$
h_\Phi(a)\coloneqq
\mathsf{ap}_{\mathsf{inl}'}(H_f(a))
\cdot
\mathsf{glue}'(\alpha(a))
\cdot
\mathsf{ap}_{\mathsf{inr}'}(H_g(a))^{-1}.
$$
它具有所需类型
$$
\mathsf{inl}'(\beta(f(a)))=\mathsf{inr}'(\gamma(g(a))).
$$
令
$$
\Phi\coloneqq\mathsf{pushRec}(u_\Phi,v_\Phi,h_\Phi).
$$
于是点计算为 judgmental，而 glue 计算是命名路径
$$
\beta^\Phi_{\mathsf{glue}}(a)\coloneqq
\beta^{\mathsf{pushRec}}_{\mathsf{glue}}(a):
\mathsf{ap}_{\Phi}(\mathsf{glue}(a))=h_\Phi(a).
$$

## AI.3 正向映射为何是等价

**定理 AI.6（pushout 等价不变性）.** 设 $A,A'$ 同层，$B,B'$ 同层，$C,C'$ 同层。假设对应层级的单值性及所需的函数外延性。对任意 span 等价 AI.1，由它定义的 $\Phi$ 是等价。

**证明（书内证明）.** 保持 $A,B,C,f,g$ 固定，把 $A',B',C'$ 及依赖于它们的等价、箭头和方块数据作为待归纳的变量。对三个对应顶点的等价用等价归纳：由单值性 $\mathsf{idtoequiv}$ 是等价，问题可拉回到关于宇宙路径的命题，再对相应终点和路径使用 J。由此只剩 $A'=A,B'=B,C'=C$ 且三等价都为恒等的分支。

此时 $H_f:f\sim f'$、$H_g:g\sim g'$ 仍可能是非反身同伦。由函数外延性，把它们改写为函数路径；对仍为变量的 $f',g'$ 及函数路径用 J，并用 $\mathsf{happly}$ 的计算。这样可取 $f'\equiv f,g'\equiv g$，而两同伦逐点为反身路径。

在归约后的分支，$\Phi:P\to P$ 的两个点计算为恒等，glue 上的 $\beta$ 路径和路径单位律给出 $\mathsf{ap}_\Phi(\mathsf{glue}(a))=\mathsf{glue}(a)$。对族 $z\mapsto(\Phi(z)=z)$ 用 L.20 的依赖消去：点数据为反身路径，glue 相容由上述路径计算及命题 10.1 的 transport 公式给出。得到 $\Phi\sim\mathsf{id}_P$，故 $\Phi$ 有恒等函数作准逆。由 G.7 得 $\Phi$ 为等价。$\square$

**推论 AI.7（cofiber 与 wedge 的等价不变性）.** 在 AI.6 的层级与相干约定下，若两张映射 $f:A\to B$、$f':A'\to B'$ 由定义 AI.1 的等价方块联系，则它们的 cofiber 等价。若有带基点等价 $B\simeq_*B'$、$C\simeq_*C'$，则 $B\vee C\simeq B'\vee C'$。

**证明.** 对 cofiber 在右端取单位类型及其恒等等价，右方块由单位类型的可收缩性给出。对 wedge 在中间取单位类型上的恒等等价，两方块分别由给定等价的基点路径给出。应用 AI.6。$\square$
