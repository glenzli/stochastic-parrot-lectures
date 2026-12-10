# 附录 AF：终对象唯一性与伴随形式证明核

本附录补全第十四章 14.6 与 14.8 的证明核。全篇在附录 P、X 的预范畴和函子范畴口径下工作；Hom 类型为集合，自然变换相等由逐分量相等给出。

## AF.1 终对象唯一性

设 $\mathcal C$ 为预范畴。

**定义 AF.1（终对象）.** 对象 $t:\mathcal C$ 是终对象，若
$$
\mathsf{isTerminal}(t)\coloneqq
\prod_{x:\mathcal C}\mathsf{isContr}(\mathcal C(x,t)).
$$

**引理 AF.2（终对象之间唯一同构）.** 若 $t,u$ 都是终对象，则
$$
t\cong u.
$$

**证明.** 由 $u$ 终，Hom $\mathcal C(t,u)$ 可收缩，取其中心
$$
f:t\to u.
$$
由 $t$ 终，Hom $\mathcal C(u,t)$ 可收缩，取其中心
$$
g:u\to t.
$$
要证明 $g\circ f=\mathsf{id}_t$，注意二者都是 $\mathcal C(t,t)$ 的元素，而 $t$ 终说明 $\mathcal C(t,t)$ 可收缩。类似地，$f\circ g=\mathsf{id}_u$ 由 $u$ 终和 $\mathcal C(u,u)$ 可收缩得到。因此 $(f,g)$ 给出同构。任意其他同构的底层态射仍在可收缩的 $\mathcal C(t,u)$ 中，由 P.4，底层态射的路径给出同构的路径。$\square$

**定理 AF.3（单值范畴中终对象唯一到路径）.** 若 $\mathcal C$ 是单值范畴，且 $t,u$ 是终对象，则
$$
t=u.
$$

**证明.** 由 AF.2 得同构 $t\cong u$。单值范畴给出
$$
(t=u)\simeq(t\cong u)
$$
的等价，取其逆方向作用于该同构，得到对象路径。由于 $\mathsf{isContr}$ 是命题（O.3 的 $0$ 层实例），由函数外延性，$\mathsf{isTerminal}(t)$ 是命题。于是终对象连同其终性证据构成的类型也是命题。$\square$

**推论 AF.4（极限对象唯一性）.** 若 $\mathcal C$ 单值，则任意图 $D:J\to\mathcal C$ 的锥范畴单值。$D$ 的极限锥及其终性证据构成的类型是命题。

**证明.** 以定义 14.4 的锥和态射构成预范畴。锥律与态射相容律是命题，Hom 是 $\mathcal C(c,c')$ 的子类型，故为集合。恒等态射满足相容律。若 $f$ 与 $g$ 是可复合的锥态射，其复合满足 $\lambda_j''\circ(g\circ f)=(\lambda_j''\circ g)\circ f=\lambda'_j\circ f=\lambda_j$。范畴律从 $\mathcal C$ 继承。

固定锥 $(c,\lambda),(c',\lambda')$。其对象路径由 $\Sigma$ 路径刻画给出一个顶点路径 $p:c=c'$，以及沿 $p$ 搬运后的腿族与 $\lambda'$ 的路径。锥律的证据由命题性唯一。令 $i=\mathsf{idtoiso}(p)$。对 $p$ 作路径归纳，沿 $p$ 搬运的腿分量为 $\lambda_j\circ i^{-1}$。因此腿族条件等价于逐点条件
$$
\lambda'_j\circ i=\lambda_j .
$$
这里用函数外延性比较腿族，并用 $i$ 的逆律在两种逐点等式之间转换。

由 $\mathcal C$ 的单值性，顶点路径等价于顶点同构 $i$。每个满足逐点条件的 $i$ 给出锥同构，因为同一条件右复合 $i^{-1}$ 可得逆态射的锥相容律。反过来，每个锥同构的底层同构具有此条件。逆律与相容律都在相应的 Hom 集合中比较，因此这两种描述互为逆。对反身路径，该对应给出恒等锥同构，由路径归纳即为锥范畴的规范 $\mathsf{idtoiso}$。锥范畴因此单值。最后，将 AF.3 应用于锥范畴中的终对象。$\square$

## AF.2 伴随：Hom 等价形式到单位/余单位

设
$$
F:\mathcal C\to\mathcal D,\qquad
G:\mathcal D\to\mathcal C
$$
为函子。

**定义 AF.5（Hom 等价形式）.** 一个伴随 Hom 等价形式由自然于 $c:\mathcal C$、$d:\mathcal D$ 的等价族组成。
$$
\Phi_{c,d}:\mathcal D(Fc,d)\simeq\mathcal C(c,Gd).
$$
具体说，对 $h:Fc\to d$、$k:c'\to c$ 及 $l:d\to d'$，它满足
$$
\Phi_{c',d}(h\circ F(k))=\Phi_{c,d}(h)\circ k,
\qquad
\Phi_{c,d'}(l\circ h)=G(l)\circ\Phi_{c,d}(h).
$$
在等式两侧分别代入逆映射并使用逆律，就得到逆等价的两条自然性等式。

**定义 AF.6（单位与余单位）.** 给定 AF.5，定义单位
$$
\eta_c:c\to GFc
$$
为
$$
\eta_c\coloneqq\Phi_{c,Fc}(\mathsf{id}_{Fc}),
$$
定义余单位
$$
\epsilon_d:FGd\to d
$$
为
$$
\epsilon_d\coloneqq\Phi^{-1}_{Gd,d}(\mathsf{id}_{Gd}).
$$
对 $k:c\to c'$，$\Phi$ 在两个变量中的自然性分别计算出同一项
$$
GF(k)\circ\eta_c=\Phi_{c,Fc'}(F(k))=\eta_{c'}\circ k .
$$
对 $l:d\to d'$，$\Phi^{-1}$ 的自然性同样给出
$$
l\circ\epsilon_d=\Phi^{-1}_{Gd,d'}(G(l))=\epsilon_{d'}\circ FG(l).
$$
因此 $\eta$ 与 $\epsilon$ 是相应的自然变换。

**命题 AF.7（三角恒等式）.** AF.6 的 $\eta,\epsilon$ 满足
$$
\epsilon_{Fc}\circ F(\eta_c)=\mathsf{id}_{Fc},
$$
$$
G(\epsilon_d)\circ\eta_{Gd}=\mathsf{id}_{Gd}.
$$

**证明.** 由 $\Phi$ 在第二变量中的自然性及 $\Phi^{-1}$ 在第一变量中的自然性，对 $h:Fc\to d$、$g:c\to Gd$ 有
$$
\Phi_{c,d}(h)=G(h)\circ\eta_c,
\qquad
\Phi^{-1}_{c,d}(g)=\epsilon_d\circ F(g).
$$
第一式把 $h$ 看作从 $Fc$ 到 $d$ 的态射，作用于 $\mathsf{id}_{Fc}$。第二式把 $g$ 看作从 $c$ 到 $Gd$ 的态射，作用于 $\mathsf{id}_{Gd}$。现在
$$
\epsilon_{Fc}\circ F(\eta_c)
=\Phi^{-1}_{c,Fc}(\eta_c)
=\mathsf{id}_{Fc}
$$
由 $\eta_c$ 的定义和逆律得到。同理
$$
G(\epsilon_d)\circ\eta_{Gd}
=\Phi_{Gd,d}(\epsilon_d)
=\mathsf{id}_{Gd}
$$
由 $\epsilon_d$ 的定义和逆律得到。$\square$

## AF.3 伴随：单位/余单位到 Hom 等价形式

**定义 AF.8（单位/余单位形式）.** 一个单位/余单位形式由自然变换
$$
\eta:\mathsf{Id}_{\mathcal C}\Rightarrow GF,
\qquad
\epsilon:FG\Rightarrow\mathsf{Id}_{\mathcal D}
$$
和三角恒等式
$$
\epsilon_{Fc}\circ F(\eta_c)=\mathsf{id}_{Fc},
$$
$$
G(\epsilon_d)\circ\eta_{Gd}=\mathsf{id}_{Gd}
$$
组成。

**定义 AF.9（由单位/余单位定义 Hom 映射）.** 给定 AF.8，定义
$$
\Phi_{c,d}:\mathcal D(Fc,d)\to\mathcal C(c,Gd)
$$
为
$$
\Phi_{c,d}(f)\coloneqq G(f)\circ\eta_c.
$$
定义反向
$$
\Psi_{c,d}:\mathcal C(c,Gd)\to\mathcal D(Fc,d)
$$
为
$$
\Psi_{c,d}(g)\coloneqq \epsilon_d\circ F(g).
$$

**命题 AF.10（Hom 映射互逆）.** 对任意 $c,d$，$\Phi_{c,d}$ 与 $\Psi_{c,d}$ 互为逆。

**证明.** 对 $f:Fc\to d$，
$$
\begin{aligned}
\Psi(\Phi(f))
&=\epsilon_d\circ F(G(f)\circ\eta_c)\\
&=\epsilon_d\circ F(G(f))\circ F(\eta_c)\\
&=f\circ\epsilon_{Fc}\circ F(\eta_c)\\
&=f\circ\mathsf{id}_{Fc}\\
&=f.
\end{aligned}
$$
第三步用余单位 $\epsilon$ 的自然性，第四步用第一三角恒等式。

对 $g:c\to Gd$，
$$
\begin{aligned}
\Phi(\Psi(g))
&=G(\epsilon_d\circ F(g))\circ\eta_c\\
&=G(\epsilon_d)\circ G(F(g))\circ\eta_c\\
&=G(\epsilon_d)\circ\eta_{Gd}\circ g\\
&=\mathsf{id}_{Gd}\circ g\\
&=g.
\end{aligned}
$$
第三步用单位 $\eta$ 的自然性，第四步用第二三角恒等式。$\square$

**定理 AF.11（伴随两种形式等价）.** Hom 等价形式 AF.5 与单位/余单位形式 AF.8 互相构造。

**证明.** AF.5 到 AF.8 由 AF.6 与 AF.7 给出。反向由 AF.9 和 AF.10 给出等价族。AF.5 的第一条自然性由
$$
G(h\circ F(k))\circ\eta_{c'}
=G(h)\circ GF(k)\circ\eta_{c'}
=G(h)\circ\eta_c\circ k
$$
得到。第二条由 $G(l\circ h)\circ\eta_c=G(l)\circ G(h)\circ\eta_c$ 得到。

从 Hom 等价出发再返回，AF.7 的公式说明恢复出原等价的底层函数。从单位余单位出发再返回，单位在 $c$ 处恢复为 $G(\mathsf{id}_{Fc})\circ\eta_c=\eta_c$，余单位在 $d$ 处恢复为 $\epsilon_d\circ F(\mathsf{id}_{Gd})=\epsilon_d$。函数外延性与 X.4 将逐点等式提升到相应记录的路径。等价性、自然性和三角恒等式各为命题，给出其余分量的路径。$\square$
