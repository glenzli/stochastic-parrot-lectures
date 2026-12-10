# 数学审查记录

## 已修正问题

- 凝聚层可由有限不交并的乘积条件与单满射下降共同判定。第一章的非单射覆盖例子
  展示了为何需要自身交叠。第三章的凝聚化证明据此分为余并和商映射两步。
  [显式层条件](03_condensed_sets.md#把覆盖族合成一个满射)
- Gleason 投射性通过极小闭满射证明。正则开集的完备布尔代数用于构造不可约覆盖。
  [提升证明](O_gleason_projectivity_modules.md#o4-紧-hausdorff-空间的提升) ·
  [不可约覆盖](J_regular_open_and_gleason_cover_details.md#j4-极不连通性与不可约性)
- 自由投射生成元逐次覆盖核，得到带微分的增广分解。Čech 型自由群复形先在
  极不连通测试值上收缩，再经正合层化得到分解。各层自由对象的投射性决定能否
  直接在该分解上取 Hom，一般情形使用逐项 Ext 的谱序列。
  [投射分解](07_free_objects_and_projectives.md#76-投射分解) ·
  [Čech 分解](G_basic_ext_and_tor_calculations.md#g3-cech-型分解)
- 普通张量单位通过整数值函数的开闭分解验证。结合律来自自然多加性泛性质，
  内部 Hom 由切片上的模态射给出。Horseshoe 分解逐次分裂，所以加性张量函子
  保持这些短正合列，给出 Tor 的连接同态。第十一章用模 $2$ 的例子计算该映射。
  [层化张量](09_tensor_products_and_condensed_rings.md#93-单位对象) ·
  [内部 Hom](E_sheaf_modules_and_internal_hom.md#e4-内部-hom) ·
  [Tor 长正合列](11_derived_tensor_and_tor.md#115-短正合列与长正合-tor-列)

## 第一卷外部输入定理

- 附录 N 的超滤子证明使用布尔素理想定理。附录 O.3 的 Stone 路线使用
  Sikorski 延拓定理，正文的 Gleason 提升采用附录 O.4 的紧性构造。
- 附录 A 使用 Scholze 的改变截断定理，明确只在指标大小低于
  $\operatorname{cf}(\kappa)$ 时保证极限相容。
- 附录 H 的无界 K-injective 替换使用 Stacks Theorem 19.12.6，无界
  K-flat 替换使用有环站点上的 Lemma 21.17.11。第十一章对零次模的
  Tor 计算还可直接使用有界上的平坦投射分解。
  [无界替换的适用范围](H_exact_sheafification_and_derived_tools.md#h4-sheaf-模与投射平坦分解)
- 任意 profinite 空间的 Nöbeling 定理、固化反射、固体与解析张量的结构
  定理以及解析模范畴的性质见第十二至十四章所引 Scholze 讲义。第十五章的
  有理局部化和仿射 $f_!$ 也按原定理的几何假设使用。
  [文献与定理编号](SOURCES.md#章节依赖映射)

## 第二卷承接内容

把固化和解析化表述为稳定局部化，再用 Huber 对、liquid 向量空间和推前伴随
考察相应的分析与几何例子。[第二卷目录](../volume-2/README.md)

## 当前数学口径

测试空间的基数小于固定的 $\kappa$，层值在 $\mathcal U$ 内取。普通 Ext
是阿贝尔群，Tor 是凝聚模，内部派生 Hom 保留测试空间上的取值结构。
[大小约定](A_universes_and_size.md) · [同调代数符号](NOTATION.md#同调代数)
