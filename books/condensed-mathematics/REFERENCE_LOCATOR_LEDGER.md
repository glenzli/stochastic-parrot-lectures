# 引用定位台账

作者：Dr. Stochastic Parrot

## 0. 目标

本文件记录外部输入定理的引用定位状态。它不是参考文献列表；参考文献入口仍在各卷 `SOURCES.md`。本台账用于出版级校对时追踪：

1. 每个输入定理应定位到哪一类资料；
2. 当前定位颗粒度是否足够；
3. 后续还需要补哪一级 locator。

状态分四级：

| 状态 | 含义 |
| --- | --- |
| L0 | 只有主题和作者来源 |
| L1 | 已定位到具体文献或 arXiv 号 |
| L2 | 已定位到章节、讲、附录或 theorem package |
| L3 | 已定位到精确 theorem/lemma/proposition 编号或页码 |

当前目标不是一次性达到 L3，而是先保证所有核心输入至少达到 L2，并标出 L3 缺口。若只定位到 arXiv 号，不能算出版级引用；若定位到讲次、章节、源码 label 或 theorem package，至少算 L2。

## 1. 主资料

| 代号 | 文献 | 当前 locator | 状态 |
| --- | --- | --- | --- |
| S26 | Peter Scholze, *Lectures on Condensed Mathematics*, arXiv:2605.03658 | Lectures I-XI；本轮核心 locator：Remarks 1.4-1.5、Proposition 1.7、Definition 2.1、Proposition 2.9、Definition 2.11、Definition 5.1、Theorem 5.8、Corollary 6.1、Definition 7.1、Definition 7.4、Proposition 7.5、Warning 7.6、Example 7.10、Theorem 7.11 | L3 |
| CS26 | Dustin Clausen and Peter Scholze, *Condensed Mathematics and Complex Geometry*, [arXiv:2605.11731v1](https://arxiv.org/abs/2605.11731v1) | 以 PDF 编号为准。liquid 见 Definition 2.13、Theorem 2.14、Lemma 2.16、Theorem 3.11；实验 HTML 在同一编号前加 0. | L3 |
| SA26 | Peter Scholze, *Lectures on Analytic Geometry*, [arXiv:2605.03655v1](https://arxiv.org/abs/2605.03655v1) | Theorem 6.5 (p. 35) 给出 $p$-liquid 判别，Theorem 9.1 (p. 56) 给出早期证明中的导出消失 | L3 |
| RC26 | Juan Esteban Rodríguez Camargo, *Notes on Solid Geometry*, [arXiv:2603.03012v1](https://arxiv.org/abs/2603.03012v1) | 采用 light 口径。Theorem 5.6.8 为离散 Huber pair 有理下降，Corollaries 6.3.4、6.3.19 给出相应六函子构造 | L3 |
| A23 | Dagur Asgeirsson, *Towards solid abelian groups: A formal proof of Nöbeling's theorem*, arXiv:2309.07252 | Sections `sec:preliminaries`, `sec:theorem`, `sec:formalisation`; TeX labels `Nobeling`, `NobelingClosed`, `profinite-profinite` | L3 |
| ABKMT24 | Asgeirsson-Brasca-Kuhn-Mortarino Majno di Capriglio-Topaz, *Categorical Foundations of Formalized Condensed Mathematics*, arXiv:2407.12840 | Sections on regular/extensive/coherent topology and `back_to_condensed.tex`; labels `prop:regular_extensive_sheaf`, `prop:sheafEquiv`, `thm:condensed set equivalence` | L3 |

## 1.1 凝聚基础与站点比较定位

| 输入 | 本书编号 | 当前内部位置 | 外部文献 | 状态 | 出版级 locator |
| --- | --- | --- | --- | --- | --- |
| universe、$\kappa$-截断与改变层级 | volume-1 A.1-A.5 | volume-1 A, NOTATION | S26 | L3 | S26 Remarks 1.4–1.5、Definition 2.1、Proposition 2.9（从 $\kappa$ 到 $\kappa'$ 的极限保持界为 $\operatorname{cf}(\kappa)$）、Definition 2.11 |
| condensed set on profinite site | volume-1 3, 5, B | volume-1 3, 5, B | S26, ABKMT24 | L2 | S26 Lecture I `def:condensed`; ABKMT24 `condensed.tex` definition and `back_to_condensed.tex` comparison |
| topology-to-condensed full faithfulness boundary | volume-1 3.15-3.17 | volume-1 3 | S26 | L3 | S26 Proposition 1.7；仅在 $\kappa$-compactly generated spaces 上全忠实 |
| finite jointly surjective / coherent topology sheaf condition | volume-1 1, 5 | volume-1 1, 5, B | S26, ABKMT24 | L3 | S26 Lecture I; ABKMT24 `coherentSheaves.tex` `prop:regular_extensive_sheaf` and `condensed.tex` sheaf characterization |
| ProFin / CHaus / Stonean sheaf equivalence | volume-1 5, B | volume-1 5, B; volume-4 2 | ABKMT24, S26 | L3 | ABKMT24 `back_to_condensed.tex` theorem `thm:condensed set equivalence`; S26 Lectures I-II for profinite and $\kappa$-small setup |
| unbounded K-injective/K-flat replacements | volume-1 H.13-H.15 | volume-1 H; volume-4 3 | Stacks Project | L3 | [Tag 079P](https://stacks.math.columbia.edu/tag/079P), Theorem 19.12.6（K-injective）；[Tag 06YS](https://stacks.math.columbia.edu/tag/06YS), Lemma 21.17.11（termwise-surjective flat K-flat resolution on a ringed site） |

## 2. Scholze 核心输入定位

| 输入 | 本书编号 | 当前内部位置 | 外部文献 | 状态 | 出版级 locator |
| --- | --- | --- | --- | --- | --- |
| solidification existence | B.2, volume-2 D.1 | volume-2 V, Q, AA | S26 | L3 | S26 Definition 5.1、Theorem 5.8(i)–(ii)。证明从 Lecture V 延至 Lecture VI。 |
| solid kernel tensor ideal | B.3, volume-2 D.2 | volume-2 W, Q, AA | S26 | L3 | S26 Corollary 6.1(iv) 给内部 Hom 比较。Theorem 6.2(ii) 的对称幺半性推出核为张量理想。 |
| profinite measure tensor formula | B.4, volume-2 D.3 | volume-2 W, Q, AA | S26, A23 | L3 | S26 Theorem 6.2(ii) 的证明给乘积空间公式，Proposition 6.3 给整数乘积的公式。测度的自由基输入见 A23 的 Nöbeling 定理。 |
| analytic ring localization | C.1, volume-2 D.4 | volume-2 X, R, AA | S26 | L3 | S26 Definition 7.1、Definition 7.4、Proposition 7.5、Warning 7.6；rational descent 另列 C.4 |
| 离散 Huber pair 与有理下降 | C.4, volume-2 D.7 | volume-2 Y, R, AA | S26, RC26 | L3 | S26 Proposition 9.3、Theorem 9.8、Propositions 10.1–10.2、Lemma 10.3、Proposition 10.5。RC26 Theorem 5.6.8 是 light 口径的完整下降陈述 |
| $p$-liquid analytic ring | C.3, volume-2 D.5 | volume-2 S, Z, AA | S26, CS26, SA26 | L3 | S26 Theorem 7.11，CS26 Definition 2.13、Theorem 3.11，SA26 Theorems 6.5、9.1（历史版本） |
| 经典完备空间的 liquid membership | C.2, volume-2 D.6 | volume-2 5, J, P, S, Z, AA | CS26 | L3 | CS26 Theorem 2.14、Lemma 2.16 及其后的 inverse-limit 推论；exactness 不属于此输入 |
| $f_!$, projection formula, $f^!$ | volume-2 D.9, volume-4 8.6.1 | volume-2 F, L, AA; volume-3 8 | S26, CS26 | L3 | S26 Theorems 8.1–8.2，Lecture XI `thm:openduality`；CS26 Theorem 12.15 (p. 116) |

## 3. Clausen-Scholze 复几何输入定位

| 输入 | 本书编号 | 当前内部位置 | 外部文献 | 状态 | 出版级 locator |
| --- | --- | --- | --- | --- | --- |
| condensed/analytic complex geometry 建模 | volume-2 AA.12, volume-3 AR.1 | volume-3 B, AQ, AR | CS26 | L3 | CS26 Theorem 6.1 (p. 59) 与 Lecture XI 的 affinoid/categorified locale 构造 |
| Dolbeault-liquid comparison | volume-3 AR.2 | volume-2 Z, volume-3 N, R, AR | CS26 + classical Dolbeault | L2 | 第三卷附录 R 证明经典局部正合性。逐项凝聚化的闭值域比较见附录 N；CS26 Lectures V–X 用于定位独立解析结构层的模型。 |
| coherent cohomology finite-dimensionality | volume-3 AR.3 | volume-3 L, M, X, AC, AN, AQ | CS26 + Grauert/Hodge | L3 | CS26 Theorem 12.18 (p. 119)，适用于无边界 proper 态射；经典 Grauert/Hodge 见下表 |
| Serre/Grothendieck duality | INPUT D.5, volume-3 AR.4 | volume-3 J, O, AA, AD, AQ | CS26 + classical duality | L3 | CS26 Proposition 13.1 (p. 121)、Theorem 13.6 (p. 124，smooth 情形)；S26 Lecture XI `thm:openduality` |
| GAGA | INPUT D.6, volume-3 AR.5 | volume-3 Q, Y, AI, AO, AQ | CS26 + Serre/Grothendieck | L3 | CS26 Theorem 7.2 (p. 73) 是 liquid 范畴比较，Theorem 13.10 (p. 125) 是伪相干复形比较 |
| HRR/GRR | INPUT D.7, volume-3 AR.6 | volume-3 P, U, AE, AK, AP, AQ | CS26 + classical GRR | L3 | CS26 Theorem 14.9 (p. 131) 为 Hodge 上同调中的 perfect 复形版本；Lecture XV 计算相应 Todd 类。经典 Chow 版本另引 |
| six functor interface | volume-3 AR.7 | volume-2 F, L; volume-3 8, AJ, AR; volume-4 8 | CS26, S26, RC26 | L3 | CS26 Theorem 12.15 (p. 116) 给出 Hausdorff 复解析空间上的构造、基变换及投影公式；light solid 构造见 RC26 §6.3 |

## 4. 经典输入定位

| 输入 | 本书编号 | 当前内部位置 | 资料类型 | 状态 | 出版级 locator |
| --- | --- | --- | --- | --- | --- |
| Boolean prime ideal theorem | A.1 | volume-1 N | set-theoretic topology | L3 | Givant–Halmos, *Introduction to Boolean Algebras* (Springer, 2009), [Ch. 20, Theorem 12](https://link.springer.com/chapter/10.1007/978-0-387-68436-9_20)。极大理想与素理想的等价由同章 Lemma 1 的补元判据给出。 |
| Sikorski extension theorem | A.2 | volume-1 O | Boolean algebra | L3 | Sikorski, *A theorem on extension of homomorphisms*, Ann. Soc. Pol. Math. 21 (1948), pp. 332–335。准确陈述及单步延拓、超限延拓的出处见 [Luxemburg, Fund. Math. 55 (1964), p. 239](https://bibliotekanauki.pl/articles/1382038.pdf#page=1)。 |
| Gleason 投射性与投射覆盖 | A.3 | volume-1 J, O | compact Hausdorff topology | L3 | Gleason, *Projective topological spaces*, Theorem 2.5。书内拓扑证明的参照为 [Stacks Proposition 5.26.6](https://stacks.math.columbia.edu/tag/08YN) 及 [Lemma 5.26.9](https://stacks.math.columbia.edu/tag/090D)。 |
| Dolbeault lemma | D.1 | volume-3 N, R | several complex variables | L3 | Demailly, *Complex Analytic and Differential Geometry*, [Ch. I §3.E, Lemma (3.29), p. 28](https://people.math.harvard.edu/~demarco/Math274/Demailly_ComplexAnalyticDiffGeom.pdf#page=28)。 |
| Cartan A/B | D.2 | volume-3 V, AB, AG, AH | several complex variables | L3 | [Cartan, Séminaire 1951–1952, exposé 18, §4](https://www.numdam.org/item/SHC_1951-1952__4__A18_0.pdf#page=8) 陈述 Stein 流形上的 A/B。[Freitag, *Complex Spaces, Grauert’s Finiteness Theorem*, Ch. II, Theorems 2.1–2.2, p. 30](https://www.mathi.uni-heidelberg.de/~freitag/skripten/grauert-endlich.pdf#page=33) 给 Stein 复空间版本。 |
| Grauert direct image | D.3 | volume-3 AC, AN | complex analytic geometry | L3 | [Grauert, Publ. Math. IHÉS 5 (1960), Hauptsatz I, p. 59](https://www.numdam.org/item/PMIHES_1960__5__5_0.pdf#page=58)。源上的相干层与 proper 态射的现代写法见 [Douady, Astérisque 16 (1974), p. 50](https://www.numdam.org/article/AST_1974__16__49_0.pdf#page=3) 和 [Demailly, Ch. IX, Theorem (5.1), p. 429](https://people.math.harvard.edu/~demarco/Math274/Demailly_ComplexAnalyticDiffGeom.pdf#page=429)。 |
| Hodge-Fredholm theorem | D.4 | volume-2 P, Z; volume-3 Z, AA | elliptic theory | L3 | Demailly [Ch. VI, Theorem (7.1), p. 309](https://people.math.harvard.edu/~demarco/Math274/Demailly_ComplexAnalyticDiffGeom.pdf#page=309) 给紧 Hermitian 复流形上带系数丛的分解，[Ch. VI, (2.7)–(2.8), p. 290](https://people.math.harvard.edu/~demarco/Math274/Demailly_ComplexAnalyticDiffGeom.pdf#page=290) 给正则性与闭值域。 |
| Serre duality | D.5 | volume-3 J, O, AD | algebraic/analytic geometry | L3 | Serre, *Un theoreme de dualite*, Comment. Math. Helv. 29 (1955), 9-26；Hartshorne, *Algebraic Geometry*, Theorem III.7.6；Huybrechts, *Complex Geometry*, Theorem 3.12 |
| GAGA | D.6 | volume-3 Q, Y, AI, AO | algebraic geometry | L3 | Serre, *Geometrie algebrique et geometrie analytique*, Ann. Inst. Fourier 6 (1956), 1-42；Hartshorne, Appendix B, Theorems 3.1-3.2 |
| GRR | D.7 | volume-3 AE, AK, AP | intersection theory / K-theory | L3 | [Borel–Serre, §7, p. 113](https://www.numdam.org/article/BSMF_1958__86__97_0.pdf#page=18) 为光滑射影版本。[Fulton–Gillet, pp. 288–290, Riemann-Roch Theorem 与 Corollaries 1–3](https://www.numdam.org/article/BSMF_1983__111__287_0.pdf#page=3) 给一般形式。平滑概形之间的 proper 态射见 Corollary 2。 |

## 5. 高阶站点与凝聚同伦

| 输入 | 本书编号 | 当前内部位置 | 外部文献 | 状态 | 出版级定位 |
| --- | --- | --- | --- | --- | --- |
| 极不连通基的超完备比较 | E.3, volume-4 8.1.3 | volume-4 8, G | Aoki；Haine 等人 | L3 | Aoki Corollary A.7；[Haine 等人 §2.1, (2.3)](https://arxiv.org/html/2510.07443) |
| pro-étale 与 pyknotic 表示 | E.4, volume-4 7.6.1 | volume-4 7, E, G | Wolf | L3 | [Wolf Theorem 3.11](https://arxiv.org/abs/2012.10502) |
| 凝聚同伦类型与基本群 | E.4, volume-4 E.5.1 | volume-4 E | Haine 等人 | L3 | [Proposition 3.38、Corollary 7.8、Theorem 8.17](https://arxiv.org/abs/2510.07443) |

## 6. 校对规则

出版级引用定位时采用以下规则：

1. 正文可以引用本书编号，例如“由输入定理 D.4”。
2. 输入登记表必须引用外部文献代号，例如 S26 或 CS26。
3. 对不同范围或版本的定理分别核对出处。文献只支持较窄版本时，在同一行注明更一般版本的来源。
4. 所有“标准事实”应降为以下两类之一：书内证明，或本台账中的外部 locator。
5. 若找不到精确 locator，正文不得把该结论写成“已证”；只能写成输入定理或证明路线。
