# 附录 AZ：谱、稳定范畴与收敛证明接口

附录 AM 定义预谱和 Omega 谱，附录 AQ-AV 处理 exact couple 与经典谱序列模板。本附录补上稳定范畴和收敛定理所需的抽象结构。

## AZ.1 Spectrum category

**定义 AZ.1（spectrum）.** 谱 $E$ 由 pointed 类型族 $E_n$ 和结构映射
$$
\sigma_n:\Sigma E_n\to_\ast E_{n+1}
$$
组成。若伴随映射
$$
E_n\to_\ast\Omega E_{n+1}
$$
均为等价，则称为 Omega 谱。

**定义 AZ.2（谱映射）.** 谱映射 $f:E\to F$ 由 pointed maps
$$
f_n:E_n\to_\ast F_n
$$
组成，并与结构映射相容：
$$
f_{n+1}\circ\sigma^E_n\simeq\sigma^F_n\circ\Sigma f_n.
$$

**定义 AZ.3（稳定等价）。** 对整数 $k$，定义
$$
\pi_k^s(E)\coloneqq\operatorname*{colim}_{n:\,k+n\ge2}\pi_{k+n}(E_n).
$$
结构箭头先用悬挂映射，再应用 $\sigma_n$。所取尾段各项是阿贝尔群。若一个预谱映射对所有 $k$ 诱导这些群的同构，则称为稳定等价。

**输入 AZ.4（经典稳定范畴）。** 本附录有关稳定余纤维与过滤的陈述采用经典谱的稳定 $\infty$-范畴 $\mathsf{Sp}$。其同伦范畴记为 $\operatorname{Ho}(\mathsf{Sp})$。AZ.1–AZ.3 给出预谱和稳定等价的基本数据，内部构造模型、局部化及其相干需要另外的输入。

## AZ.2 Exact triangles

**定义 AZ.5（谱的 cofiber sequence）。** 在 $\mathsf{Sp}$ 中，一个序列 $U\to V\to W$ 是 cofiber sequence，若 $W$ 连同所给箭头等价于 $U\to V$ 的同伦余纤维。

**输入 AZ.6（广义上同调长正合列）。** 固定代表谱 $T$，记 $T^n(V)=[V,\Sigma^n T]$。Cofiber sequence $U\to V\to W$ 诱导
$$
\cdots\to T^n(W)\to T^n(V)\to T^n(U)\to T^{n+1}(W)\to\cdots.
$$
这是对稳定余纤维序列施加映入 $T$ 的谱对象，再取其同伦群长正合列所给出的经典接口。

## AZ.3 Filtered spectra

**定义 AZ.7（filtered spectrum）.** filtered spectrum 为序列
$$
\cdots\to X_{p-1}\to X_p\to X_{p+1}\to\cdots
$$
及其 colimit $X$，并给出 cofiber 层
$$
\mathsf{gr}_pX\coloneqq X_p/X_{p-1}.
$$

**命题 AZ.8（filtered spectrum exact couple）.** 对任意 spectrum-valued cohomology theory $E^\ast$，filtered spectrum 给出 exact couple
$$
D_1^{p,q}=E^{p+q}(X_p),
\qquad
E_1^{p,q}=E^{p+q}(\mathsf{gr}_pX).
$$

**证明.** 按 AV.3 的次数及箭头方向，由每个 cofiber sequence
$$
X_{p-1}\to X_p\to\mathsf{gr}_pX
$$
的长正合列 AZ.6 组成 exact couple。$\square$

## AZ.4 强收敛

**定义 AZ.9（exhaustive and complete filtration）.** 过滤 $F^pG$ exhaustive 若 $\bigcup_pF^pG=G$，separated 若 $\bigcap_pF^pG=0$，complete 若自然映射
$$
G\to\lim_p G/F^pG
$$
为同构。

**定理 AZ.10（有限过滤的收敛）。** 在 AZ.6、AZ.8 的口径下，设 $X_p=0$ 对 $p<0$，且对 $p\ge N$ 过滤常为 $X$。对目标取
$$
F^p E^m(X)\coloneqq\ker\bigl(E^m(X)\longrightarrow E^m(X_{p-1})\bigr).
$$
则稳定页为 $E_\infty^{p,q}\cong F^p E^{p+q}(X)/F^{p+1} E^{p+q}(X)$。此过滤是穷尽、分离且完备的。

**证明（条件化书内证明）.** $E_r^{p,q}$ 只在 $0\le p\le N$ 有项，所以 $r>N$ 时，次数为 $(r,1-r)$ 的微分全为零。由 AQ.6 迭代和 AV.3 的限制箭头，
$$
D_r^{p,q}=\operatorname{im}\bigl(E^{p+q}(X_{p+r-1})\longrightarrow E^{p+q}(X_p)\bigr).
$$
在 $0\le p\le N$ 取 $r>N+1$，此像来自 $X$，而 $j_r$ 到 $E_r^{p,q}$ 的源项在过滤次数 $p-r<0$，故为零。由 exact couple 正合性，$k_r$ 把 $E_r^{p,q}$ 识别为 $i_r:D_r^{p,q}\to D_r^{p-1,q+1}$ 的核。该核正是 $F^p E^{p+q}(X)$ 向 $E^{p+q}(X_p)$ 的限制像，限制的核是 $F^{p+1} E^{p+q}(X)$。得到上述分次商。过滤有限，且两端分别取全群和零。$\square$

## AZ.5 从各页到极限的边界

Filtered spectrum、cofiber 长正合列和 exact couple 只构造谱序列各页。AZ.10 使用两端都稳定的有限过滤。对无限过滤，需要单独比较极限及其导出项与目标过滤；即使识别了伴随分次，扩张问题仍需另外处理。
