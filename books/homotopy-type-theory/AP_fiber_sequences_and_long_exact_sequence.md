# 附录 AP：Fiber Sequence 与同伦群长正合列

本附录补齐第十二章和附录 AL 留下的关键接口：如何从 pointed map 得到 homotopy fiber，如何得到 connecting map，以及长正合列的精确定理形态。先把纤维的基点、环路与连接映射写成对象语言中的构造，再以 HoTT Book 的定理给出长正合列。

## AP.1 Pointed fiber

**定义 AP.1（pointed map）.** Pointed map
$$
f:(E,e_0)\to_\ast(B,b_0)
$$
由函数 $f:E\to B$ 和路径
$$
f_\ast:f(e_0)=b_0
$$
组成。

**定义 AP.2（homotopy fiber）.** $f$ 在基点 $b_0$ 处的 homotopy fiber 为
$$
F_f\coloneqq\mathsf{fib}_f(b_0)
=\sum_{e:E}f(e)=b_0.
$$
其基点为
$$
f_0\coloneqq(e_0,f_\ast).
$$

**定义 AP.3（fiber inclusion）.** 定义 pointed map
$$
i_f:F_f\to_\ast E
$$
为第一投影
$$
i_f(e,p)\coloneqq e,
$$
基点路径为 $\mathsf{refl}_{e_0}$。

## AP.2 Loop of a fiber

**命题 AP.4（fiber 中路径的刻画）.** 对 $(e,p),(e',p'):F_f$，有等价
$$
((e,p)=(e',p'))
\simeq
\sum_{q:e=e'}\mathsf{transport}^{\lambda x.\,f(x)=b_0}(q,p)=p'.
$$

**证明.** 这是 $\Sigma$-路径等价的直接实例，见附录 D.2。$\square$

**命题 AP.5（基点 fiber loop）.** 有等价
$$
\Omega(F_f,f_0)
\simeq
\sum_{\ell:e_0=e_0}
f_\ast^{-1}\cdot\mathsf{ap}_f(\ell)\cdot f_\ast
=\mathsf{refl}_{b_0}.
$$

**证明（证明核）.** 对 AP.4 取 $(e,p)=(e',p')=(e_0,f_\ast)$。transport 的标准计算给出
$$
\mathsf{transport}^{\lambda x.\,f(x)=b_0}(\ell,f_\ast)
=
\mathsf{ap}_f(\ell)^{-1}\cdot f_\ast
$$
所以 AP.4 的路径条件是 $\mathsf{ap}_f(\ell)^{-1}\cdot f_\ast=f_\ast$。先左乘 $\mathsf{ap}_f(\ell)$，再左乘 $f_\ast^{-1}$，得到 $\mathsf{refl}_{b_0}=f_\ast^{-1}\cdot\mathsf{ap}_f(\ell)\cdot f_\ast$。最后对两侧的比较路径取逆，得到
$$
f_\ast^{-1}\cdot\mathsf{ap}_f(\ell)\cdot f_\ast
=\mathsf{refl}_{b_0}.
$$
路径的左复合与取逆均为等价，所以这三步可逆。$\square$

## AP.3 Connecting map

**定义 AP.6（连接映射）.** 令带基点映射
$$
\partial:\Omega(B,b_0)\longrightarrow_* (F_f,f_0),
\qquad
\alpha\longmapsto(e_0,f_\ast\cdot\alpha).
$$
右单位律和依赖对的路径公式给出 $\partial(\mathsf{refl}_{b_0})=f_0$。记 $\pi_0(X,x_0)\coloneqq (\|X\|_0,|x_0|_0)$ 为带基点分支集合。对 $n\ge0$，连接映射
$$
\partial_n:\pi_{n+1}(B,b_0)\longrightarrow \pi_n(F_f,f_0)
$$
由 $\Omega^n\partial$ 取集合截断得到。这里用到迭代环路的识别 $\Omega^n(\Omega B)\simeq_*\Omega^{n+1} B$。

**说明 AP.7（基点与次数）.** 对一般带基点映射 $u:(X,x_0)\to_*(Y,y_0)$，带基点路径记为 $u_0:u(x_0)=y_0$。其环路映射把 $p$ 送到 $u_0^{-1}\cdot\mathsf{ap}_u(p)\cdot u_0$，它由 $\mathsf{ap}$ 的复合律和路径消去律保持环路复合。迭代后，取集合截断得到 $n\ge1$ 时的群同态；$n\ge2$ 时两边为阿贝尔群。$n=0$ 的映射只要求保持基点。

## AP.4 长正合列

**外部输入定理 AP.8（纤维序列的同伦长正合列）.** 给定 AP.1–AP.3 的带基点映射 $f$ 及其纤维 $F_f$。对每个 $n\ge1$，长正合列中的相邻各项为
$$
\cdots\to
\pi_{n+1}(B)
\xrightarrow{\partial_n}
\pi_n(F_f)
\xrightarrow{\pi_n(i_f)}
\pi_n(E)
\xrightarrow{\pi_n(f)}
\pi_n(B)
\xrightarrow{\partial_{n-1}}
\pi_{n-1}(F_f)\to\cdots .
$$
右端依次为带基点集合 $\pi_0(F_f)\to\pi_0(E)\to\pi_0(B)$。在每个同时具有入箭头、出箭头的项上，入箭头的像等于出箭头的基点纤维。对相邻带基点集合映射 $A\xrightarrow{u}C\xrightarrow{v}D$，这表示对每个 $c:C$ 有
$$
\left\|\sum_{a:A}(u(a)=c)\right\|
\quad\Longleftrightarrow\quad v(c)=d_0.
$$
正次数之间的映射都是群同态；次数至少为 2 的各项是阿贝尔群。

**来源与使用边界。** 采用 The Univalent Foundations Program, *Homotopy Type Theory: Univalent Foundations of Mathematics*, Lemma 8.4.4、Theorem 8.4.6。纤维的迭代给出各环路项。来源在识别迭代纤维时出现的路径取逆可以省去，因为取逆保持相关的像与核。截断后的等式 $|z|_0=|z_0|_0$ 给出的是 $\|z=z_0\|_{-1}$，由来源 Theorem 7.3.12 识别，只能在证明相应的像成员关系时向命题消去。[HoTT Book，第 8.4 节](https://homotopytypetheory.org/wp-content/uploads/2013/03/hott-online-611-ga1a258c.pdf#page=280)

## AP.5 Fiber sequence

**定义 AP.9（fiber sequence）.** 一个序列
$$
F\xrightarrow{i}E\xrightarrow{p}B
$$
称为 fiber sequence，若给定 pointed 等价
$$
F\simeq_\ast F_p
$$
并且 $i$ 与 $F_p\to E$ 在 pointed 同伦下相容。

**推论 AP.10（fiber sequence 的长正合列）.** 若 $F\to E\to B$ 是 fiber sequence，则有 AP.8 的长正合列，其中 $F_f$ 通过给定 pointed 等价替换为 $F$。

**证明.** 带基点等价在正次数诱导群同构，在零次诱导带基点集合的等价。用这些等价改写 AP.8，像与基点纤维的逐项判据随之保持。$\square$

## AP.6 Hopf fibration 的接口

**命题 AP.11（Hopf 映射在三阶诱导的同构）.** 采用附录 AL.10 的 Hopf 纤维序列。Hopf 映射诱导 $\pi_3(\mathbb S^3)\cong\pi_3(\mathbb S^2)$。

**证明（条件化书内推导）.** 由附录 N.11，$\Omega\mathbb S^1$ 等价于集合 $\mathbb Z$，因此 $\Omega^2\mathbb S^1$ 是有基点的命题而可收缩，$\Omega^3\mathbb S^1$ 也可收缩。AP.10 在三阶附近给出
$$
0=\pi_3(\mathbb S^1)\longrightarrow\pi_3(\mathbb S^3)
\longrightarrow\pi_3(\mathbb S^2)\longrightarrow\pi_2(\mathbb S^1)=0.
$$
正合性给出中间箭头的零核和满射性，故它是群同构。再用 HoTT Book Theorem 8.6.17 的 $\pi_3(\mathbb S^3)\cong\mathbb Z$ 得 $\pi_3(\mathbb S^2)\cong\mathbb Z$。后一步的外部球面计算也见来源 Corollary 8.6.19。[HoTT Book，第 8.5–8.6 节](https://homotopytypetheory.org/wp-content/uploads/2013/03/hott-online-611-ga1a258c.pdf#page=283)
