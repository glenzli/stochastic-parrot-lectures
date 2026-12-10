"""Child-facing principle reveals inserted after specific train cards.

The chapter builder keeps train cards and these learning blocks separate so a
future card reorganization cannot silently discard the integrated explanations.
Each key is the number of the train card that should be followed immediately by
the Markdown value.
"""

from __future__ import annotations

import re


LEARNING_BLOCKS_AFTER_CARD: dict[int, str] = {
    4: """<a id="steam-drive"></a>

### 🔍 打开火箭号看看：火怎样推动车轮？

从斜汽缸的近景开始。按播放，看金色活塞来回滑，再顺着连杆找到大轮。选“整车”可以看看汽缸装在车身的哪一边。

<div data-mb-component="steam-drive">

![火箭号的斜汽缸近景。蓝色表示蒸汽，金色活塞沿汽缸滑动，钢色连杆接到动轮圆心旁的偏心销](images/principles/animation-stills/steam-drive.webp)

</div>

火把锅炉里的水烧热。水变成蒸汽，跑进汽缸。蒸汽推着活塞斜着来回走，连杆就带着大轮转起来。

<details>
<summary>🔎 给大人再讲一点</summary>

锅炉把燃料的化学能变成蒸汽的内能。配汽机构让蒸汽轮流进入汽缸两侧，活塞往复运动，连杆再把它变成车轮转动。

模型参考 1829 年火箭号的复原图。动轮直径约 1.44 米，从轮约 0.76 米，汽缸向动轮下倾约 35°。近景切开一侧汽缸，用蓝色标记正在推动活塞的一侧，省略配汽机构和阀门时序。

[查看原理图](images/principles/steam-power.svg)

</details>

**一起找：** 在火箭号或其他蒸汽机车的照片里，找一根连着大轮的杆。真实机车很烫，只能远看。""",

    5: """<a id="steel-wheel"></a>

### 🔍 再看脚下：钢轮为什么爱走钢轨？

拖动进度，让钢轮在钢轨上滚。跟着轮面的小点看一整圈。

<div data-mb-component="steel-wheel">

![一副钢轮与车轴在两根钢轨上，靠近镜头的轮面有一颗用来观察转动的小标记](images/principles/animation-stills/steel-wheel.webp)

</div>

钢轮很硬，钢轨也很硬。轮子滚过时，它们只会压扁一点点，所以火车能省力地向前走。轨道还把重重的车身托住。

<details>
<summary>🔎 给大人再讲一点</summary>

钢轮和钢轨接触时变形较小，滚动阻力通常很低。重量会沿“车轮—钢轨—扣件—轨枕或轨道板—道床和路基”逐层分散。

[查看原理图](images/principles/steel-wheel-rail.svg)

</details>

**一起找：** 只从照片、车厢或博物馆护栏外看车轮；不靠近运行中的轨道。""",

    8: """<a id="wheel-flange"></a>

### 🔍 看真正的车轮：里面那圈凸边是什么？

![博物馆里落在钢轨上的真实轮对，车轮内侧能看见轮缘](images/principles/photos/p001-wheel-on-rail.webp)

*实拍：钢轨上的轮对。车轮内侧那圈凸边就是轮缘。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p001-wheel-on-rail)*

先看真车轮：两圈凸边都藏在两条钢轨的里侧。

选“轮缘特写”，慢慢拖动进度，看铁轨和凸边之间的缝怎样变小。

<div data-mb-component="wheel-flange">

![从钢轨端部看轮组，车轮内侧凸出的轮缘靠近钢轨内边](images/principles/animation-stills/wheel-flange.webp)

</div>

轮缘藏在车轮内侧。火车走在中间时，它常常不用碰钢轨。车轮偏得太多，轮缘才来挡一下。

<details>
<summary>🔎 给大人再讲一点</summary>

轮对的踏面并非简单圆柱。轮对横向移动时，两侧会出现不同的滚动半径，帮助它居中和通过曲线；轮缘主要是最后的限位帮手。

[查看原理图](images/principles/wheel-flange.svg)

</details>

**一起找：** 隔着博物馆护栏，指一指轮缘藏在钢轮的哪一侧。""",

    20: """<a id="diesel-drive"></a>

### 🔍 打开一辆柴电机车：发动机为什么先发电？

从剖面里找柴油机、发电机和车轴旁的电动机，再顺着着色点看它们怎样连起来。

<div data-mb-component="diesel-drive">

![柴电机车剖开侧面，柴油机连着发电机，电缆再通向车轴附近的电动机](images/principles/animation-stills/diesel-drive.webp)

</div>

柴油机先让发电机转，发电机再把电送给车轮旁的电动机。

现在去大图里，把这三样机器再找一遍。

![柴电机车写实剖面，车内柴油机连接发电机，电缆再通向车轴旁的电动机](images/principles/generated/diesel-electric-cutaway.webp)

*写实剖面插图（AI 生成，不是实拍）：只用来帮助找到大部件。· [生成说明](GENERATED_PRINCIPLE_IMAGES.md#diesel-electric-cutaway)*

<details>
<summary>🔎 给大人再讲一点</summary>

这是一辆通用柴电机车的教学剖面，不对应某个具体型号。柴油机械车和柴油液力车会用不同办法传力，不能只凭发动机声音判断传动形式。

[查看原理图](images/principles/diesel-paths.svg)

</details>

**一起找：** 顺着图从柴油机指到发电机，再沿电缆指到车轮。""",

    127: """<a id="regenerative-braking"></a>

### 🔍 YC1 刹车时，电会跑回电池吗？

<div data-mb-component="regenerative-braking">

![YC1 剖视图。车轮带动牵引电机，电经过变流器，沿着亮线充进车顶电池。](images/principles/animation-stills/regenerative-braking.webp)

</div>

刹车时，车轮还在转，带着平时推它的那台电机发电。电池能充电时，亮线就一路通到车顶，把一部分能量存下来。

<details>
<summary>🔎 给大人再讲一点</summary>

牵引电机在制动时进入发电工况，产生反向转矩。回生电经过变流器进入直流侧，可供辅助设备使用，也可为车顶蓄电池充电。低速或回收受限时，空气制动可以补足制动力。图中只显示回到电池的支路，设备外形和布线经过简化。亮条表示这次累计回收的电量，采用示意尺度。

[查看静态原理图](images/principles/regenerative-braking.svg)

</details>

**一起找：** 拖动进度，沿着亮线找到车顶电池。再切到「暂停充电」，看看车轮和电池各有什么变化。""",

    32: """<a id="supply-change"></a>

### 🔍 跟着 Eurostar 换线路：头顶的电都一样吗？

<div data-mb-component="supply-change">

![同一辆 Eurostar 沿连续的钢轨越过无电的架空线分界，先用交流供电，再改用直流。车内两条路线通到同一台牵引电机。](images/principles/animation-stills/supply-change.webp)

</div>

同一辆车，先从交流电线取电。到了两段电线中间，它先断开电，靠车轮继续滚过去。接上直流电线后，电换一条路走，还是送给原来那台电机。

<details>
<summary>🔎 给大人再讲一点</summary>

示例取 Class 373 能使用的 25 千伏交流和 3 千伏直流。交流先经变压器和变流设备，直流走另一条输入支路，两种供电最终都由车载变流器控制牵引电机。过分界前要停止与接触网交换电能；演示采用降弓滑行的方式，具体做法取决于线路和车辆。设备布置和分界长度是教学示意。

[查看静态原理图](images/principles/overhead-ac-dc.svg)

</details>

**一起找：** 拖动进度，看看什么时候图里的电流箭头消失。换到直流后，哪台机器被绕过去了？""",

    52: """<a id="aerodynamic-nose"></a>

### 🔍 把 500 系和 700 系放一起：鼻子为什么不同？

| 细长的 500 系 | 扁宽的 700 系 |
| --- | --- |
| ![细长尖鼻的 500 系新干线实车](images/trains/t048-shinkansen-500.webp) | ![扁宽车头的 700 系新干线实车](images/trains/t052-shinkansen-700.webp) |
| [图片署名](IMAGE_CREDITS.md#img-t048-shinkansen-500) | [图片署名](IMAGE_CREDITS.md#img-t052-shinkansen-700) |

先看真车：500 系的鼻子细长，700 系的鼻子更宽、更扁。

<div data-mb-component="aerodynamic-nose">

![同一场景里，鼻尖对齐的 500 系和 700 系新干线各在一条轨道上，箭头表示迎面空气沿两侧和顶部绕开车头。](images/principles/animation-stills/aerodynamic-nose.webp)

</div>

列车跑得快，车头会先撞到空气。500 系的细鼻子、700 系的宽鼻子，都让空气顺着车身绕过去。它们长得不一样，却都在轻轻推开风。

<details>
<summary>🔎 给大人再讲一点</summary>

列车进入隧道时会压缩前方空气，车头形状也要帮忙控制压力波。气动设计还包括车身接缝、转向架区域、车底和车尾。合适的形状取决于速度、隧道、噪声、车内空间和运营条件。模型按同一尺度画出两种车头，箭头示意开阔地段的绕流方向。隧道压力波和实际气流速度需要测量或计算。

[查看静态原理图](images/principles/aerodynamic-nose.svg)

</details>

**一起找：** 切到俯看，沿着箭头找一找。在哪一段，700 系的鼻子比 500 系宽？""",

    56: """<a id="pantograph"></a>

### 🔍 抬头看 E5：车顶的“胳膊”碰着什么？

![E5 系新干线车顶的真实受电弓，顶部滑板接触架空线](images/principles/photos/p002-e5-pantograph.webp)

*实拍：E5 系车顶的受电弓。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p002-e5-pantograph)*

先看真车：黑色滑板在最上面，正好顶住头顶的电线。

先看滑板抬起来，再看它怎样顺着头顶的线滑行。

<div data-mb-component="pantograph">

![车顶受电弓的支臂斜着撑高，顶端滑板贴着横过画面的架空线](images/principles/animation-stills/pantograph.webp)

</div>

受电弓像一只会伸缩的胳膊。它的顶端轻轻顶住电线。列车向前跑，滑板就沿着电线滑，把电接进车里。

<details>
<summary>🔎 给大人再讲一点</summary>

弹簧或气动装置给受电弓受控的向上力。高速时受电弓和接触线都会振动，所以接触线张力、受电弓外形和主动控制要一起设计。

[查看原理图](images/principles/pantograph.svg)

</details>

**一起找：** 只在封闭车厢、站台安全区或照片里找受电弓。车顶和电线永远不能碰。""",

    159: """<a id="movement-authority"></a>

### 🔍 跟着燕房线：前面有车时，它会怎么做？

<div data-mb-component="movement-authority">

![同一条轨道上，前车继续开，后车停在许可终点前。收到新的行车许可后，终点向前移，后车再起步。](images/principles/animation-stills/movement-authority.webp)

</div>

后车知道自己暂时能开到哪儿，到那里之前要慢下来。前车往前开，后车等系统发来新的行车许可，才继续走。两辆车中间一直留着距离。

<details>
<summary>🔎 给大人再讲一点</summary>

城市轨道交通的移动闭塞以车载允许信号为行车凭证。信号系统根据前车位置、进路等条件给出行车许可，列车控制系统据此监督间隔和速度。屏幕里的浅色横线表示许可终点，车间距离和更新时刻均为教学示意。

[查看静态原理图](images/principles/signals.svg)

</details>

**一起找：** 看前车继续开的时候，后车停在浅色横线的哪一边？横线什么时候往前移？""",

    69: """<a id="third-rail"></a>

### 🔍 地铁旁边那只“鞋”在碰什么？

![真实车辆下方的集电靴接触带保护结构的第三轨](images/principles/photos/p004-third-rail-shoe.webp)

*实拍：下接触式第三轨集电靴。别的地铁可能长得不同。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p004-third-rail-shoe)*

先看真车：车底伸出的黑色集电靴，正贴着旁边有护罩的供电轨。

选“集电靴近景”，找黑色集电靴贴着哪一面。

<div data-mb-component="third-rail">

![接触式第三轨近景露出轨底和旁边滑行的集电靴，两根走行轨托着车轮](images/principles/animation-stills/third-rail.webp)

</div>

有些地铁不从头顶取电。车底伸出一只集电靴，贴着旁边的供电轨滑。电就从这里进入列车。供电轨有保护罩，也仍然非常危险。

<details>
<summary>🔎 给大人再讲一点</summary>

集电靴可能从供电轨上面、侧面或下面接触，电流通常再经走行轨等回到供电系统。不同地铁的供电办法并不相同。

[查看原理图](images/principles/third-rail.svg)

</details>

**一起找：** 只在车内看看线路有没有架空线；绝不靠近、触碰或跨越轨旁设备。""",

    75: """<a id="turnout"></a>

### 🔍 真正的道岔：哪一小段钢轨会动？

![真实铁路道岔近照，两根尖尖的活动钢轨通向分岔](images/principles/photos/p005-switch-points.webp)

*实拍：道岔里细长的尖轨。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p005-switch-points)*

先看真道岔：两根尖尖的钢轨很细，它们可以左右摆动。

选“直行”或“走岔路”，再播放。先找两根金色尖轨，看看它们什么时候停住。

<div data-mb-component="turnout">

![绿色列车停在岔口前，两根金色尖轨位于直轨和岔轨分开的地方](images/principles/animation-stills/turnout.webp)

</div>

火车没有方向盘。来到岔路前，细长的尖轨会先摆好。车轮贴着选好的钢轨，就走向那一边。

<details>
<summary>🔎 给大人再讲一点</summary>

道岔还包括辙叉和护轨。联锁系统会检查位置、锁闭状态和线路占用，防止互相冲突的路线同时开放。


动画采用 1,435 毫米标准轨距和缓分岔的教学几何。可以选“尖轨俯视”观察两根尖轨，再用全景看选定的进路。

[查看原理图](images/principles/points.svg)

</details>

**一起找：** 从车窗或公开视频远看分岔，走过以后再说自己去了哪一边。""",

    124: """<a id="wheel-slip"></a>

### 🔍 跟着 733 系过雪地：轮子为什么会滑？

切换“正常滚动”和“轮子空转”，对照轮面小点转了几圈。

<div data-mb-component="wheel-slip">

![带金色标记的轮对在钢轨上，标记的位置用来比较正常滚动和空转](images/principles/animation-stills/wheel-slip.webp)

</div>

干净的钢轨能让车轮稳稳滚。雨水、落叶和冰雪会让它变滑。列车会把力量放小一点，有些机车还会撒一点砂。

<details>
<summary>🔎 给大人再讲一点</summary>

牵引力和制动力都经很小的轮轨接触区传递。防空转、防滑控制会迅速调整每根车轴的力，撒砂则能改善局部接触条件。

[查看原理图](images/principles/adhesion-traction.svg)

</details>

**一起找：** 雨天只在车厢里听起步声，和晴天比较是否一样平顺。""",

    129: """<a id="bogie-curve"></a>

### 🔍 车厢下面的小架子，为什么会转？

![真实铁路转向架，可见两组轮对、弹簧和减振器](images/principles/photos/p003-bogie-suspension.webp)

*实拍：车厢下面的一副转向架。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p003-bogie-suspension)*

先看真车：两组轮对和好几只弹簧，都装在同一个小架子上。

切到“跟车俯视”，看看前后两个小架子是不是朝着同一个方向。

<div data-mb-component="bogie-curve">

![俯看弯道，带金色枢轴的两个转向架各自顺着脚下的轨道，半透明车厢连着它们](images/principles/animation-stills/bogie-curve.webp)

</div>

两组轮对和弹簧装在一个会转的小架子里，它叫转向架。长车厢过弯时，前后转向架会各自顺着钢轨转一点。

<details>
<summary>🔎 给大人再讲一点</summary>

转向架组织轮对、轴箱、悬挂、减振和制动装置。也有单轴、共享转向架和其他结构，不能只靠外观看见的轮子数量判断。


教学客车长 16 米，两副转向架中心相距 10 米。模型沿半径 47 米的圆弧运行，省略悬挂位移和轮轨接触细节。

[查看原理图](images/principles/axle-bogie.svg)

</details>

**一起找：** 在侧面照片或博物馆护栏外，数一节车厢下面有几副转向架。""",

    80: """<a id="curve-cant"></a>

### 🔍 看 381 系过弯：外侧钢轨为什么高一点？

刚才那张照片里，381 系的车身正向弯道里面斜过去。

选“轨面正视”。拖动进度时，比较两根钢轨离地面的高度。

<div data-mb-component="curve-cant">

![从轨道端部看，外侧钢轨比内侧高，车身向另一侧倾一点](images/principles/animation-stills/curve-cant.webp)

</div>

火车转弯时，身体会想往外晃。把外侧钢轨垫高，车身就会向弯里斜一点。381 系还能让车体再多倾一点。

<details>
<summary>🔎 给大人再讲一点</summary>

外轨超高让轨道支撑力得到朝向曲线中心的分量。合适的超高和速度、曲线半径有关；摆式车体可以额外内倾，但不会改变钢轨本身的高度差。

[查看原理图](images/principles/curve-cant.svg)

</details>

**一起找：** 从车头公开视频或远处照片看弯道，不为看钢轨探身。""",

    83: """<a id="suspension"></a>

### 🔍 车轮咚一下，床为什么只轻轻晃？

![真实转向架上的弹簧和减振器](images/principles/photos/p003-bogie-suspension.webp)

*实拍：轮子上方真的有弹簧和减振器。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p003-bogie-suspension)*

先看真车：轮子上方的大弹簧可以压短，旁边的减振器会拉住摇晃。

按播放，跟着车轮经过轨面的小起伏，再看看弹簧和车厢。

<div data-mb-component="suspension">

![车底转向架的两个轮对沿轨道滚过小起伏，金色弹簧托着车身](images/principles/animation-stills/suspension.webp)

</div>

车轮撞到不平的地方，弹簧就压短。减振器把大颠簸变成小摇晃，床上的小熊就不会被抛起来。

<details>
<summary>🔎 给大人再讲一点</summary>

常见转向架有一级和二级悬挂。弹簧储存并释放能量，减振器逐渐耗散振动；设计要同时照顾轮轨接触和车辆稳定，并非越软越好。

[查看原理图](images/principles/suspension-comfort.svg)

</details>

**一起找：** 坐稳扶好，比较车轮声和座椅晃动：每次“咚”都一样大吗？""",

    100: """<a id="coupler-force"></a>

### 🔍 机车一动，后面的车怎样跟上？

看车钩近景。前车先挪一点，后车什么时候开始跟着动？

<div data-mb-component="coupler-force">

![相邻的两辆车在端部由深色车钩相连，车钩位于两个车身之间](images/principles/animation-stills/coupler-force.webp)

</div>

车钩把一辆车连到下一辆。前车先动，车钩慢慢拉紧。拉力再传到后车，长长的车队就一节一节跟上。

<details>
<summary>🔎 给大人再讲一点</summary>

牵引和制动会在列车中形成纵向拉力或压力。缓冲和弹性元件会吸收部分冲击，司机也要平稳操纵，避免过大的纵向力。

[查看原理图](images/principles/coupler-force.svg)

</details>

**一起找：** 只在照片或开放展区护栏外找车钩，绝不进入两车之间。""",

    101: """<a id="air-brake"></a>

### 🔍 车头要停车，最后一节怎么知道？

先看降压信号沿三节车传过去，再切到“制动近景”找贴向车轮的刹车块。

<div data-mb-component="air-brake">

![车厢下方的蓝色制动管、圆筒形储气罐和正在贴近车轮的金色制动块](images/principles/animation-stills/air-brake.webp)

</div>

一根蓝色长管从车头一直连到最后一节。车头要刹车，每节车都会“听见”。每节车再用自己的小气罐，把刹车推上去。

<details>
<summary>🔎 给大人再讲一点</summary>

图中是经典自动空气制动：制动管压力降低时，各车控制阀把副风缸中的空气送入制动缸。现代动车组还可能用电信号指挥电空制动，并和再生制动混合。

[查看原理图](images/principles/air-brake.svg)

</details>

**一起找：** 在博物馆隔着护栏找车厢间的空气软管；不触摸、不钻入连接处。""",

    102: """<a id="track-layers"></a>

### 🔍 跟着捣固车看地下：钢轨下面藏着什么？

![有真实材质的轨道剖面，钢轨和混凝土轨枕位于碎石与地基上方](images/principles/generated/track-layers-cutaway.webp)

*写实剖面插图（AI 生成，不是实拍）：帮助看清轨道的上下层。· [生成说明](GENERATED_PRINCIPLE_IMAGES.md#track-layers-cutaway)*

先看大图：两条钢轨下面，还有轨枕、碎石和更厚的地基。

拖动进度，把钢轨下面的几层依次分开。

<div data-mb-component="track-layers">

![从上往下分开的车轮与钢轨、木轨枕、带碎石的道砟层、垫层和棕色地基](images/principles/animation-stills/track-layers.webp)

</div>

车轮先压住钢轨。钢轨和轨枕把重量摊开。下面的碎石托住轨枕，还让雨水流走。更下面的地基把整条铁路稳稳撑住。

<details>
<summary>🔎 给大人再讲一点</summary>

有砟轨道由钢轨、扣件、轨枕、道砟和下部结构共同承载。板式轨道替代大部分道砟，却仍需要可靠基础、弹性部件和排水。生成图只展示一种常见概念层次，并非施工图。

[查看原理图](images/principles/track-layers.svg)

</details>

**一起找：** 只从站台安全线内或照片比较：钢轨下面是碎石，还是一整块混凝土板？""",

    106: """<a id="suspended-monorail"></a>

### 🔍 看千叶单轨：倒挂的车挂在哪里？

刚才那张照片里，车厢在梁的下方，上方的轮子却看不见。

选“轮组近景”，顺着车顶的连接架往上找，看看轮子踩在哪里。

<div data-mb-component="suspended-monorail">

![倒挂单轨剖开箱梁近侧，上方轮子在箱梁内，下方两副连接架吊住车厢](images/principles/animation-stills/suspended-monorail.webp)

</div>

千叶单轨把轮子藏在上面的轨道梁里。结实的连接架穿出梁底，把车厢吊住。它看起来飘在空中，其实仍是轮子在滚。

<details>
<summary>🔎 给大人再讲一点</summary>

图中讲的是千叶都市单轨采用的箱形梁内走行结构。悬挂铁路还有其他构造；它们通常都通过上方走行装置和悬吊构件把重量传给轨道。


车厢参考 Urban Flyer 的长宽比例。剖开近侧梁壁后可以看到两侧走行面，梁底的开口供悬吊架通过。

[查看原理图](images/principles/suspended-monorail.svg)

</details>

**一起找：** 从安全位置找车厢和轨道之间那根结实的“脖子”。""",

    104: """<a id="straddle-monorail"></a>

### 🔍 看东京单轨：它怎样骑住一根梁？

刚才那张照片里，宽梁钻进了车身下面，像被列车骑住了。

选“轮组近景”，找找梁顶的大轮和贴在梁侧的小轮。

<div data-mb-component="straddle-monorail">

![跨座单轨剖开近侧车裙后，大轮压在梁顶，小轮贴着梁侧](images/principles/animation-stills/straddle-monorail.webp)

</div>

大橡胶轮在梁顶滚，托住车身。侧面的小轮抱住梁，帮列车转弯。乘客坐在更上面的车厢里，轮子藏在地板下面。

<details>
<summary>🔎 给大人再讲一点</summary>

竖向走行轮承担重量，横向导向轮提供侧向导向。换线时通常要移动或弯转一段较大的轨道梁，道岔和普通钢轨很不一样。


车体参考东京单轨 10000 型，梁宽 800 毫米。动画突出承重轮和导向轮的位置，省略供电和部分辅助设备。

[查看原理图](images/principles/straddle-monorail.svg)

</details>

**一起找：** 在站台护栏内看，车身是不是把轨道梁顶面遮住了。""",

    110: """<a id="maglev"></a>

### 🔍 L0 什么时候用轮子，什么时候浮起来？

刚才那张照片里，L0 的车身跑在 U 形导轨中间。

选“间隙近景”，观察浮起时轮子怎样离开走行面。

<div data-mb-component="maglev">

![车身浮起后的剖面近景，橡胶轮收在车底，轮子和走行面留有空隙](images/principles/animation-stills/maglev.webp)

</div>

L0 慢慢走时，橡胶轮落下来。跑快以后，轮子收起来。车身两边的磁铁和侧边线圈把车托起，另一组线圈再推着它向前走。

<details>
<summary>🔎 给大人再讲一点</summary>

JR Central 的 SCMaglev 在约 150 km/h 以上收起低速橡胶轮，悬浮间隙约 10 cm；推进、悬浮和导向线圈均布置在导轨侧壁，导向力让列车保持在中间。Linimo、Transrapid 等磁浮系统的磁铁、间隙与低速支撑方式不同，不能套用这张 L0 图。

[查看原理图](images/principles/maglev.svg)

</details>

**一起找：** 看 L0 低速进站视频，找找车身下方有没有伸出的橡胶轮。""",

    138: """<a id="rubber-guideway"></a>

### 🔍 把胶轮转向架搬出来：一共有几种轮子？

![蒙特利尔地铁真实胶轮转向架，可见大承重轮与侧向小导向轮](images/principles/photos/p008-rubber-tyred-bogie.webp)

*实拍：胶轮地铁的转向架。不同城市会有不同构造。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p008-rubber-tyred-bogie)*

先看真车：大橡胶轮托住车身，旁边还有小一些的导向轮。

选“轮组近景”，比较大轮的转动方向和侧轮的转动方向。

<div data-mb-component="rubber-guideway">

![黑色走行胶轮在平面上滚，较小的金色横轮贴着外侧导向面](images/principles/animation-stills/rubber-guideway.webp)

</div>

大橡胶轮在平整路面上滚。侧面的小轮贴着导向面，告诉车辆往哪里走。有的系统还留下钢轮和钢轨当帮手。

<details>
<summary>🔎 给大人再讲一点</summary>

橡胶轮胎常有较大黏着力，利于频繁加速和制动，但滚动阻力与发热也更大。不同系统的导向、回流和故障支撑办法不相同。

[查看原理图](images/principles/rubber-guideway.svg)

</details>

**一起找：** 在站台安全线内听一听，胶轮和钢轮的滚动声有什么不同。""",

    116: """<a id="rack-rail"></a>

### 🔍 真正的齿轨：中间那条“拉链”怎样咬住？

![真实齿轨铁路的齿轮与中央齿条相互啮合](images/principles/photos/p006-rack-pinion.webp)

*实拍：车底齿轮咬住轨道中央的齿条。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p006-rack-pinion)*

先看真齿轨：圆齿轮的牙，正好塞进中间齿条的缝里。

拖动进度，看看金色齿轮的哪一颗牙进入齿条的空隙。

<div data-mb-component="rack-rail">

![ED90 比例的机车轮组近景，金色齿轮与中央三排错开的齿条啮合，钢轮压在两边的走行轨上](images/principles/animation-stills/rack-rail.webp)

</div>

山坡太陡时，钢轮可能抓不稳。轨道中间就多了一条带牙齿的“拉链”。车底齿轮一格一格咬住它，帮列车爬山和下坡。

<details>
<summary>🔎 给大人再讲一点</summary>

普通铁路靠轮轨黏着传力；齿轮和齿条用几何啮合传力，也常参与下坡制动。不同齿轨系统的齿形并不相同。


模型参考 ED90 的车身和轮距，去程坡度为 90‰。中央三排齿条彼此错开，每一排都和对应的齿轮啮合。齿廓采用教学示意。

[查看原理图](images/principles/rack-rail.svg)

</details>

**一起找：** 在照片里找两根普通钢轨中间有没有一条“拉链”。""",

    117: """<a id="funicular"></a>

### 🔍 两辆缆车：为什么总在半路遇见？

![斯堪森缆车的两辆真实车辆在坡道会车区段交会](images/principles/photos/p007-funicular-passing-loop.webp)

*实拍：两辆缆车正在中间的会车区交会。· [图片署名](PRINCIPLE_PHOTO_CREDITS.md#principle-photo-p007-funicular-passing-loop)*

先看真缆车：一辆在左边，一辆在右边，它们刚好在半山遇见。

先看整段坡道，再选“会车段”看看两条轨道在哪里分开。

<div data-mb-component="funicular">

![俯看两辆缆车在两条分开的轨道上会车，远处的两条支路重新汇合](images/principles/animation-stills/funicular.webp)

</div>

两辆车常连在同一套缆索上。一辆上山，另一辆下山。它们在中间的会车区遇见，再继续去两头的车站。

<details>
<summary>🔎 给大人再讲一点</summary>

两车质量接近时能减少电动机需要克服的差额，但机器仍要克服摩擦、加速车辆并补偿乘客重量差。系统还配有工作制动和安全制动。

[查看原理图](images/principles/funicular-cable.svg)

</details>

**一起找：** 从车站安全区或视频找找，两辆车是不是在坡道中间交会。""",
}


EXPECTED_LEARNING_CARDS = {
    4,
    5,
    8,
    20,
    32,
    52,
    56,
    69,
    75,
    80,
    83,
    100,
    101,
    102,
    104,
    106,
    110,
    116,
    117,
    124,
    127,
    129,
    138,
    159,
}

PRINCIPLE_SVG_RE = re.compile(
    r"!?\[[^\n]*\]\(images/principles/[^)\n]+\.svg\)"
)


def validate_learning_blocks() -> None:
    """Fail early if a card anchor or single-principle block drifts."""
    actual_cards = set(LEARNING_BLOCKS_AFTER_CARD)
    if actual_cards != EXPECTED_LEARNING_CARDS:
        missing = sorted(EXPECTED_LEARNING_CARDS - actual_cards)
        extra = sorted(actual_cards - EXPECTED_LEARNING_CARDS)
        raise RuntimeError(
            f"integrated learning card mismatch; missing={missing}, extra={extra}"
        )

    for card, block in LEARNING_BLOCKS_AFTER_CARD.items():
        if block.count("### 🔍") != 1:
            raise RuntimeError(
                f"learning block after card {card:03d} must have exactly one heading"
            )
        if len(PRINCIPLE_SVG_RE.findall(block)) != 1:
            raise RuntimeError(
                f"learning block after card {card:03d} must have exactly one principle SVG reference"
            )
        if (
            block.count("<details>") != 1
            or block.count("</details>") != 1
            or block.count("<summary>🔎 给大人再讲一点</summary>") != 1
        ):
            raise RuntimeError(
                f"learning block after card {card:03d} must have one adult details"
            )
