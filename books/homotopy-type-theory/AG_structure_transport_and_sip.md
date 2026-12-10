# 附录 AG：结构 transport 与代数 SIP 证明核

本附录补全附录 I.6、I.7 和 P.11 的证明细节。核心思想是：沿单值性路径 $\mathsf{ua}(e)$ transport 代数结构，等价于用 $e$ 把结构从源类型共轭到目标类型。

设 $A,B:\mathcal U_i$，该宇宙满足单值性。取 $e:A\simeq B$，底层函数仍记为 $e:A\to B$，逆函数记为 $e^{-1}:B\to A$。除常元公式 AG.1 外，下文使用函数外延性。

## AG.1 常元与运算的 transport

**引理 AG.1（常元 transport）.** 对结构族 $S(X)\coloneqq X$，有
$$
\mathsf{transport}^{S}(\mathsf{ua}(e),a)=e(a).
$$

**证明.** 对等价 $e$ 作等价归纳。由单值性，把问题化到 $e$ 为恒等等价，通过第六章的逆律用反身路径改写 $\mathsf{ua}(\mathsf{idEquiv}_A)$。反身 transport judgmentally 为恒等，结论为 reflexivity。$\square$

**引理 AG.2（一元运算 transport）.** 对结构族 $S(X)\coloneqq X\to X$，若 $f:A\to A$，则
$$
\mathsf{transport}^{S}(\mathsf{ua}(e),f)
=
\lambda b.\,e(f(e^{-1}(b))).
$$

**证明.** 对 $e$ 作等价归纳。恒等等价情形中右边化为 $\lambda b.\,f(b)$，由函数外延性与反身路径得到。$\square$

**引理 AG.3（二元运算 transport）.** 对结构族 $S(X)\coloneqq X\to X\to X$，若 $\mu:A\to A\to A$，则
$$
\mathsf{transport}^{S}(\mathsf{ua}(e),\mu)
=
\lambda b_1\,b_2.\,e(\mu(e^{-1}(b_1),e^{-1}(b_2))).
$$

**证明.** 对 $e$ 作等价归纳。恒等等价情形中，左边取 $\mu$，右边取其展开 $\lambda b_1\,b_2.\,\mu(b_1,b_2)$。由两次函数外延性合并逐点反身路径。$\square$

**引理 AG.4（有限 arity 运算 transport）.** 对任意有限 arity $k$ 的运算结构
$$
S(X)\coloneqq X^k\to X,
$$
沿 $\mathsf{ua}(e)$ 的 transport 把运算 $\omega:A^k\to A$ 送到
$$
(b_1,\ldots,b_k)\mapsto
e(\omega(e^{-1}b_1,\ldots,e^{-1}b_k)).
$$

**证明.** 对 $e$ 作等价归纳并用第六章逆律改写 $\mathsf{ua}(\mathsf{idEquiv}_A)$。反身情形逐点比较 $\omega(\vec b)$ 与 $\omega(\lambda i.\,\vec b(i))$，其中 $X^k=\mathsf{Fin}(k)\to X$。由函数外延性构造 $\vec b=\lambda i.\,\vec b(i)$，用 $\mathsf{ap}_\omega$ 作用该路径，再以函数外延性合并逐点等式。$\square$

## AG.2 有限代数签名

**定义 AG.5（命题性公理代数签名）.** 一个有限代数签名由有限个常元、有限 arity 运算和公理族组成，其中每条公理在给定底层类型与运算解释后是命题。

对签名 $\Sigma$，记结构族为
$$
\mathsf{Alg}_{\Sigma}(A).
$$
它由有限 $\Sigma$-类型和有限乘积组成：
$$
\sum_{\text{常元解释}}\sum_{\text{运算解释}}\mathsf{Axioms}(A,\text{解释}).
$$

**定义 AG.6（传统结构同构）.** 两个 $\Sigma$-代数 $(A,s)$ 与 $(B,t)$ 的传统同构由等价 $e:A\simeq B$ 加上如下保持条件组成：

1.  每个常元 $c_A$ 满足 $e(c_A)=c_B$；
2.  每个 $k$ 元运算 $\omega_A$ 满足
    $$
    e(\omega_A(a_1,\ldots,a_k))
    =
    \omega_B(e(a_1),\ldots,e(a_k));
    $$
3.  公理证明不作为额外数据比较。

**定理 AG.7（传统同构等价于规范结构等价）.** 对命题性公理代数签名 $\Sigma$，传统结构同构等价于附录 I.2 的规范结构等价
$$
\sum_{e:A\simeq B}
\mathsf{transport}^{\mathsf{Alg}_{\Sigma}}(\mathsf{ua}(e),s)=t.
$$

**证明.** 将常元表示为零元运算，运算符号与元数按附录 J.3 组织。因 $\mathsf{Fin}(0)=\mathbf 0$，类型 $A^0=(\mathbf 0\to A)$ 可收缩。故在其中心取值与把常元送到常值函数互为逆，函数外延性给出函数侧的逆律。这把常元保持条件与对应的零元运算保持条件等价起来。任意元数的其余运算保持条件已经是 J.5 的条件。应用 J.9 的逐 $e$ 证明，得到传统同构与规范结构等价的逐 $e$ 比较，再取依赖和。$\square$

## AG.3 结构范畴单值性

**定理 AG.8（命题性公理代数结构范畴单值性）.** 设 $\mathsf{AlgCat}_{\Sigma}$ 的对象是载体为集合的 $\Sigma$-代数，态射为保持全部常元和运算的函数。则 $\mathsf{AlgCat}_{\Sigma}$ 是单值范畴。

**证明.** 因为目标载体是集合，各个运算或常元的保持等式为命题，由函数外延性把它们组成的保持条件也是命题。底层函数类型是集合，因此把它与保持条件组成的态射类型也是集合。恒等函数和复合保持结构，范畴律来自底层函数的逐点计算、函数外延性与保持条件的命题性。于是可以使用第十三章的预范畴和范畴同构定义。

在结构纤维中一并记录集合性。由附录 O.4 它是命题，故附录 I.5 可将其从结构相容性中消去。对对象 $X=(A,s)$、$Y=(B,t)$，附录 I.3 给出对象路径与规范结构等价的等价
$$
(X=Y)\simeq
\sum_{e:A\simeq B}
\mathsf{transport}^{\mathsf{Alg}_{\Sigma}}(\mathsf{ua}(e),s)=t.
$$
由 AG.7，右侧等价于传统结构同构。范畴同构类型 $X\cong Y$ 也等价于传统结构同构：一个范畴同构给出保持结构的函数及其保持结构的逆，因而底层函数是等价；反向由底层等价及结构保持条件给出保持结构的逆函数。保持结构证明和逆律证明的高阶相容位于 Hom 集合的路径类型或命题性公理分量中，因此由集合性/命题性消去。

上述复合等价在反身路径上把 $\mathsf{refl}_X$ 送到恒等结构同构。由路径归纳，它与 $\mathsf{idtoiso}_{X,Y}$ 相同。因此 $\mathsf{idtoiso}_{X,Y}$ 是等价，$\mathsf{AlgCat}_{\Sigma}$ 单值。$\square$

**推论 AG.9（群范畴单值性）.** 若群定义为集合、乘法、单位、逆和命题性群律，则群范畴是单值范畴。

**证明.** 群是命题性公理代数签名的实例；应用 AG.8。$\square$
