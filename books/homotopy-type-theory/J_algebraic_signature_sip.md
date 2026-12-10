# 附录 J：单载体代数签名的结构等同性

## 目标

本附录把附录 I 的结构等同性原则专门化到单载体代数签名。这样，群、幺半群、环的乘法部分、格、半环等常见一底层类型结构都可用同一套证明：对象路径等价于底层等价保持全部运算，并且命题性公理不会增加额外数据。

本附录仍不处理多载体结构、依赖结构和高阶范畴结构；那些应在单值范畴论卷中单独展开。

## J.1 有限元组

**定义 J.1.** 对自然数 $n$ 和类型 $A$，记
$$
A^n\coloneqq \mathsf{Fin}(n)\to A.
$$
这里 $\mathsf{Fin}(n)$ 是有 $n$ 个元素的有限类型。

**定义 J.2.** 若 $e:A\simeq B$，定义
$$
e^{(n)}:A^n\simeq B^n
$$
为逐点作用：
$$
e^{(n)}(\vec a)(i)\coloneqq e(\vec a(i)).
$$
其逆由 $e^{-1}$ 逐点给出。

**证明.** 等价的逆和复合已在附录 G 中建立；逐点左右逆由函数外延性和 $e$ 的左右逆给出。$\square$

## J.2 单载体代数签名

**定义 J.3（单载体代数签名）.** 固定载体宇宙 $\mathcal U_i$ 和符号宇宙 $\mathcal U_j$。一个单载体代数签名 $\Sigma$ 由类型 $\mathsf{Op}_\Sigma:\mathcal U_j$ 和元数函数
$$
\mathsf{ar}:\mathsf{Op}_\Sigma\to\mathbb N
$$
组成。

**定义 J.4（代数结构）.** 对类型 $A:\mathcal U_i$，置 $k=\max(i,j)$。$\Sigma$-运算结构是以下 $\mathcal U_k$ 中的类型
$$
\mathsf{AlgOps}_\Sigma(A)
\coloneqq
\prod_{\omega:\mathsf{Op}_\Sigma}(A^{\mathsf{ar}(\omega)}\to A).
$$

若还给定命题性公理族
$$
\mathsf{Law}_\Sigma:\prod_{A:\mathcal U_i}\bigl(\mathsf{AlgOps}_\Sigma(A)\to\mathcal U_k\bigr)
$$
并满足每个 $\mathsf{Law}_\Sigma(A,\alpha)$ 是命题，则完整代数结构为
$$
\mathsf{Alg}_\Sigma
\coloneqq
\sum_{A:\mathcal U_i}\sum_{\alpha:\mathsf{AlgOps}_\Sigma(A)}
\mathsf{Law}_\Sigma(A,\alpha).
$$

## J.3 同态与同构

**定义 J.5.** 给定 $(A,\alpha)$ 与 $(B,\beta)$，函数 $f:A\to B$ 保持运算，若
$$
\mathsf{Pres}_\Sigma(f,\alpha,\beta)
\coloneqq
\prod_{\omega:\mathsf{Op}_\Sigma}\prod_{\vec a:A^{\mathsf{ar}(\omega)}}
f(\alpha_\omega(\vec a))
=
\beta_\omega(\lambda i.\,f(\vec a(i))).
$$

**定义 J.6.** $\Sigma$-代数同构由底层等价和运算保持性组成：
$$
(A,\alpha)\cong_\Sigma(B,\beta)
\coloneqq
\sum_{e:A\simeq B}\mathsf{Pres}_\Sigma(e,\alpha,\beta).
$$
若结构还包含命题性公理，公理证明分量不进入同构数据。

## J.4 Transport 的计算

**定理 J.7（运算沿等价的 transport）.** 假设第 $i$ 层单值性和函数外延性。设 $e:A\simeq B$，$\alpha:\mathsf{AlgOps}_\Sigma(A)$。沿路径 $\mathsf{ua}(e):A=B$ transport 得到的运算
$$
\mathsf{transport}^{\mathsf{AlgOps}_\Sigma}(\mathsf{ua}(e),\alpha)
:\mathsf{AlgOps}_\Sigma(B)
$$
满足：对每个 $\omega$ 和 $\vec b:B^{\mathsf{ar}(\omega)}$，
$$
\bigl(\mathsf{transport}(\mathsf{ua}(e),\alpha)\bigr)_\omega(\vec b)
=
e\left(\alpha_\omega(\lambda i.\,e^{-1}(\vec b(i)))\right).
$$

**证明.** 对等价 $e$ 使用等价归纳。也就是由单值性给出的
$$
(A=B)\simeq(A\simeq B)
$$
把命题化到 $e$ 为恒等等价的情形。由第六章的逆律，有 $\mathsf{ua}(\mathsf{idEquiv}_A)=\mathsf{refl}_A$。据此改写后，左边是 $\alpha_\omega(\vec b)$，右边化为 $\alpha_\omega(\lambda i.\,\vec b(i))$。由函数外延性，从逐点反身路径得到 $\vec b=\lambda i.\,\vec b(i)$，再对该路径作用 $\mathsf{ap}_{\alpha_\omega}$。$\square$

**说明 J.8.** 若采用公理化 HoTT，定理 J.7 的等式是路径而非 judgmental equality。若采用 cubical type theory，某些 transport 计算可具有更强的计算行为。

## J.5 单载体代数 SIP

**定理 J.9（单载体代数 SIP）.** 假设单值性与函数外延性。对任意单载体代数签名 $\Sigma$ 和命题性公理族 $\mathsf{Law}_\Sigma$，两个 $\Sigma$-代数对象
$$
(A,\alpha,\ell_A),\qquad(B,\beta,\ell_B)
$$
的路径等价于底层代数同构：
$$
((A,\alpha,\ell_A)=(B,\beta,\ell_B))
\simeq
\sum_{e:A\simeq B}\mathsf{Pres}_\Sigma(e,\alpha,\beta).
$$

**证明.** 先对总结构使用附录 I.3 的精确 SIP。得到路径等价于
$$
\sum_{e:A\simeq B}
\mathsf{transport}^{S}(\mathsf{ua}(e),(\alpha,\ell_A))=(\beta,\ell_B),
$$
其中 $S(A)\coloneqq\sum_{\alpha:\mathsf{AlgOps}_\Sigma(A)}\mathsf{Law}_\Sigma(A,\alpha)$。

对固定的 $e$，$\Sigma$ 路径刻画把结构路径分成第一投影上的运算路径与公理证明相容性。对每条运算路径，后者是命题 $\mathsf{Law}_\Sigma(B,\beta)$ 中两个指定项的路径类型，它有点且可收缩。因此，取第一投影把结构路径等价地化为运算路径。

接下来让 $B$、$\beta$ 随 $e$ 一同进入等价归纳的 motive，归纳到恒等等价。此时运算路径是 $\alpha=\beta$。由两层函数外延性，它等价于 $\prod_{\omega,\vec a}(\alpha_\omega(\vec a)=\beta_\omega(\vec a))$。恒等等价的保持条件要求 $\alpha_\omega(\vec a)=\beta_\omega(\lambda i.\,\vec a(i))$。对任意 $\vec a$，由函数外延性取路径 $\vec a=\lambda i.\,\vec a(i)$，对其作用 $\mathsf{ap}_{\beta_\omega}$。将逐点等式与这条路径复合，并在反向与其逆复合，给出两个逐点逆律。函数外延性将它们合并成保持条件类型之间的逆律。最后把这项逐 $e$ 的等价提升到依赖和，得到所述结论。$\square$

## J.6 群和幺半群

**例 J.10（幺半群）.** 幺半群签名有一个二元运算 $\mu$ 和一个零元运算 $e$。载体为集合，结合律与左右单位律都是以该集合的等式为值的依赖积。函数外延性使它们成为命题，也使 $\mathsf{isSet}$ 本身成为命题。定理 J.9 应用于这组公理，得到幺半群对象路径与幺半群同构的等价。

**例 J.11（群）.** 群签名有二元乘法、单位常元和一元逆运算。将集合性和例 8.10 的五条群律一起放入公理纤维。集合性是命题，固定集合性后各群律也都是命题。由定理 J.9，群对象路径等价于保持乘法、单位与逆元的底层等价。
