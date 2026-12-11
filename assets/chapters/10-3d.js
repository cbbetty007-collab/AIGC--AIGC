CHAPTERS.push({
  id: '3d', num: '10', title: 'AI 生成 3D 模型', en: 'AI 3D Generation', color: '#0fa89b',
  summary: '3D 的五种表示方式、文/图生 3D 的流程、主流工具、生成后的处理、应用场景与场景生成。',
  intro: '3D 建模一直是专业门槛最高的创作之一，一个精细的游戏角色可能需要建模师工作几周。AI 3D 生成让我们<b>输入一句话或一张图，几十秒到几分钟得到带贴图的 3D 模型</b>。它还不能完全替代专业建模，但已经大大加速了原型和素材制作。',
  sections: [
    {
      id: 'repr', title: '3D 内容的五种表示方式',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 220">
    <rect width="800" height="220" class="f-surf"/>
    <g text-anchor="middle">
      <g transform="translate(80 80)">
        <g class="st-acc f-none" stroke-width="1.4"><path d="M0 -50L43 -25L43 25L0 50L-43 25L-43 -25Z"/><path d="M0 -50L0 0M43 -25L0 0M43 25L0 0M0 50L0 0M-43 25L0 0M-43 -25L0 0"/><path d="M-21 -37L21 -37M43 0L21 37M-21 37L-43 0"/></g>
        <g class="f-acc"><circle cx="0" cy="-50" r="3"/><circle cx="43" cy="-25" r="3"/><circle cx="43" cy="25" r="3"/><circle cx="0" cy="50" r="3"/><circle cx="-43" cy="25" r="3"/><circle cx="-43" cy="-25" r="3"/><circle r="3"/></g>
      </g>
      <text x="80" y="160" class="t t-b t-ink">网格 Mesh</text><text x="80" y="178" class="t t-s">顶点 + 三角面</text><text x="80" y="194" class="t t-s t-ok">游戏/影视通用格式</text>
      <g transform="translate(240 80)" class="f-c2">
        <circle cx="0" cy="-48" r="2.6"/><circle cx="20" cy="-42" r="2.6"/><circle cx="-22" cy="-40" r="2.6"/><circle cx="38" cy="-24" r="2.6"/><circle cx="-38" cy="-22" r="2.6"/><circle cx="44" cy="2" r="2.6"/><circle cx="-44" cy="0" r="2.6"/><circle cx="36" cy="26" r="2.6"/><circle cx="-36" cy="28" r="2.6"/><circle cx="18" cy="44" r="2.6"/><circle cx="-20" cy="42" r="2.6"/><circle cx="0" cy="48" r="2.6"/><circle cx="10" cy="-10" r="2.6"/><circle cx="-12" cy="8" r="2.6"/><circle cx="20" cy="16" r="2.6"/><circle cx="-24" cy="-14" r="2.6"/>
      </g>
      <text x="240" y="160" class="t t-b t-ink">点云</text><text x="240" y="178" class="t t-s">大量带坐标的点</text><text x="240" y="194" class="t t-s">激光扫描常用</text>
      <g transform="translate(400 80)">
        <g class="f-c4" opacity=".85" stroke="var(--surface)" stroke-width="1"><rect x="-36" y="-36" width="24" height="24"/><rect x="-12" y="-48" width="24" height="24"/><rect x="12" y="-36" width="24" height="24"/><rect x="-36" y="-12" width="24" height="24"/><rect x="-12" y="-24" width="24" height="24"/><rect x="12" y="-12" width="24" height="24"/><rect x="-12" y="0" width="24" height="24"/><rect x="-36" y="12" width="24" height="24"/><rect x="12" y="12" width="24" height="24"/><rect x="-12" y="24" width="24" height="24"/></g>
      </g>
      <text x="400" y="160" class="t t-b t-ink">体素 Voxel</text><text x="400" y="178" class="t t-s">3D 像素方块</text><text x="400" y="194" class="t t-s">医学影像、方块游戏</text>
      <g transform="translate(560 80)">
        <circle r="48" class="f-c3" opacity=".12"/><circle r="36" class="f-c3" opacity=".18"/><circle r="22" class="f-c3" opacity=".3"/>
        <path d="M-60 -30L60 30M-60 20L60 -10" class="st-ink3 dash"/>
      </g>
      <text x="560" y="160" class="t t-b t-ink">NeRF 神经辐射场</text><text x="560" y="178" class="t t-s">神经网络记住整个场景</text><text x="560" y="194" class="t t-s">新视角逼真，难编辑</text>
      <g transform="translate(720 80)">
        <g class="f-c5"><ellipse cx="-14" cy="-20" rx="20" ry="10" opacity=".45" transform="rotate(-30 -14 -20)"/><ellipse cx="16" cy="-14" rx="18" ry="9" opacity=".5" transform="rotate(20 16 -14)"/><ellipse cx="0" cy="8" rx="26" ry="12" opacity=".4"/><ellipse cx="-20" cy="24" rx="14" ry="8" opacity=".55" transform="rotate(40 -20 24)"/><ellipse cx="22" cy="26" rx="16" ry="8" opacity=".5" transform="rotate(-25 22 26)"/><ellipse cx="0" cy="-40" rx="12" ry="7" opacity=".55"/></g>
      </g>
      <text x="720" y="160" class="t t-b t-ink">3D 高斯泼溅</text><text x="720" y="178" class="t t-s">大量半透明椭球</text><text x="720" y="194" class="t t-s">实时渲染又快又真</text>
    </g>
  </svg>
  <figcaption>同一个物体的五种数字化表示方式</figcaption>
</figure>
<div class="note tip"><b>为什么网格最重要</b>游戏引擎（Unity、Unreal）、3D 软件（Blender、Maya）和 3D 打印都以网格为标准格式（如 OBJ、FBX、GLB）。NeRF 和 3D 高斯泼溅（3DGS）效果逼真，常用于实景重建、虚拟看房，但要用于游戏往往还需要转换为网格。</div>`
    },
    {
      id: 'pipeline', title: '文生 3D / 图生 3D 是怎么做到的',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 200">
    <rect width="800" height="200" class="f-surf"/>
    <defs><marker id="d3-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="st-ink3" marker-end="url(#d3-ar)"><path d="M140 90h26"/><path d="M330 90h26"/><path d="M520 90h26"/><path d="M660 90h26"/></g>
    <g text-anchor="middle">
      <rect x="16" y="56" width="124" height="68" rx="10" class="f-surf2 st"/><text x="78" y="84" class="t t-s t-ink">“一只卡通风的</text><text x="78" y="100" class="t t-s t-ink">橙色小狐狸”</text>
      <g transform="translate(172 40)">
        <rect width="152" height="100" rx="10" class="f-soft"/>
        <g class="f-c4" opacity=".85"><rect x="10" y="10" width="40" height="38" rx="5"/><rect x="56" y="10" width="40" height="38" rx="5" opacity=".75"/><rect x="102" y="10" width="40" height="38" rx="5" opacity=".6"/><rect x="10" y="52" width="40" height="38" rx="5" opacity=".6"/><rect x="56" y="52" width="40" height="38" rx="5" opacity=".75"/><rect x="102" y="52" width="40" height="38" rx="5"/></g>
      </g>
      <text x="248" y="160" class="t t-b t-ink">① 多视角图像生成</text><text x="248" y="176" class="t t-s">扩散模型同时画出多个角度</text>
      <g transform="translate(362 40)">
        <rect width="152" height="100" rx="10" class="f-surf2"/>
        <g class="st-acc f-none" stroke-width="1.2" transform="translate(76 50)"><ellipse rx="34" ry="30"/><path d="M-34 0h68M0 -30v60"/><ellipse rx="16" ry="30"/><path d="M-20 -24l-8 -18 16 8M20 -24l8 -18 -16 8"/></g>
      </g>
      <text x="438" y="160" class="t t-b t-ink">② 3D 重建</text><text x="438" y="176" class="t t-s">生成几何形状（网格）</text>
      <g transform="translate(552 40)">
        <rect width="108" height="100" rx="10" class="f-surf2"/>
        <g transform="translate(54 52)"><ellipse rx="30" ry="28" class="f-c4"/><path d="M-18 -22l-8 -18 16 8M18 -22l8 -18 -16 8" class="f-c4"/><ellipse cx="0" cy="10" rx="14" ry="10" fill="#fff" opacity=".8"/><circle cx="-10" cy="-4" r="3" class="f-ink"/><circle cx="10" cy="-4" r="3" class="f-ink"/></g>
      </g>
      <text x="606" y="160" class="t t-b t-ink">③ 生成贴图</text><text x="606" y="176" class="t t-s">颜色 + PBR 材质</text>
      <rect x="692" y="60" width="96" height="60" rx="10" class="f-ok"/><text x="740" y="86" class="t t-b t-w">导出</text><text x="740" y="104" class="t t-s t-w">GLB / FBX / OBJ</text>
    </g>
  </svg>
  <figcaption>目前主流的“两阶段”思路：先借助图像扩散模型的能力生成多视图，再重建几何并烘焙贴图</figcaption>
</figure>
<p>也有一些方法直接在 3D 空间中训练生成模型（例如生成“3D 潜变量”再解码为网格或高斯），速度更快、结构更完整。腾讯混元 3D、微软 TRELLIS 等开源模型都采用了“先生成形状、再生成纹理”的思路。</p>`
    },
    {
      id: 'tools', title: '主流工具',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>工具</th><th>输入</th><th>特点</th></tr>
<tr><td>Meshy</td><td>文字、图片</td><td>界面友好，可生成贴图、自动绑定骨骼做简单动画，游戏与 3D 打印用户多</td></tr>
<tr><td>Tripo（VAST）</td><td>文字、图片、多视图</td><td>生成速度快，拓扑较整洁，支持风格化</td></tr>
<tr><td>Rodin（影眸科技 Hyper3D）</td><td>图片、多视图、文字</td><td>强调高精度与生产级质量</td></tr>
<tr><td>混元 3D（腾讯）</td><td>文字、图片</td><td>开源，可本地部署，几何+纹理两阶段</td></tr>
<tr><td>TRELLIS（微软）</td><td>文字、图片</td><td>开源，可输出网格、3D 高斯等多种格式</td></tr>
<tr><td>Luma、Polycam、手机扫描 App</td><td>照片/视频</td><td>对真实物体或场景拍摄重建（NeRF / 3DGS），适合实物数字化</td></tr>
</table></div>
<div class="note tip"><b>图生 3D 的诀窍</b>参考图最好是<b>单个主体、纯色背景、正面或 3/4 侧视角、光线均匀</b>的图片。可以先用 AI 绘画生成一张符合这些条件的“设定图”，再拿去生成 3D，效果会好很多。</div>`
    },
    {
      id: 'post', title: '生成之后：从“能看”到“能用”',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <text x="100" y="22" text-anchor="middle" class="t t-s t-b t-bad">AI 生成的原始网格</text>
      <g transform="translate(100 100)" class="st-bad f-none" stroke-width=".8">
        <path d="M-50 -30L-20 -50L10 -40L40 -50L55 -20L50 10L30 40L0 50L-30 40L-55 10Z"/>
        <path d="M-50 -30L0 0L-20 -50M10 -40L0 0L40 -50M55 -20L0 0L50 10M30 40L0 0L0 50M-30 40L0 0L-55 10M-35 -40L-10 -20M20 -45L15 -10M48 -35L25 -5M52 -5L20 10M40 25L12 20M15 45L5 15M-15 45L-8 18M-42 25L-15 10M-52 -10L-20 -5"/>
      </g>
      <text x="100" y="176" text-anchor="middle" class="t t-s">面数多、布线乱</text><text x="100" y="192" text-anchor="middle" class="t t-s">难以绑定动画</text>
      <path d="M180 100h40" class="st-ink3"/><path d="M214 95l6 5-6 5" class="st-ink3 f-none"/>
      <text x="300" y="22" text-anchor="middle" class="t t-s t-b t-ok">重拓扑后</text>
      <g transform="translate(300 100)" class="st-ok f-none" stroke-width="1.2">
        <path d="M-50 -40H50V40H-50Z"/><path d="M-25 -40V40M0 -40V40M25 -40V40M-50 -20H50M-50 0H50M-50 20H50"/>
      </g>
      <text x="300" y="176" text-anchor="middle" class="t t-s">四边面、布线规整</text><text x="300" y="192" text-anchor="middle" class="t t-s">面数可控</text>
    </svg>
    <figcaption>重拓扑（Retopology）：让模型适合动画和游戏引擎</figcaption>
  </figure>
  <div class="txt">
    <p>目前 AI 生成的 3D 模型直接放进专业项目通常还需要处理：</p>
    <ul>
      <li><b>重拓扑与减面</b>：整理成规整的四边面，控制面数以满足游戏性能要求；</li>
      <li><b>UV 展开</b>：把 3D 表面“摊平”，以便正确贴图；</li>
      <li><b>PBR 材质</b>：补充或修正颜色、粗糙度、金属度、法线等贴图；</li>
      <li><b>修复细节</b>：手指、文字、对称结构、薄片结构容易出错；</li>
      <li><b>骨骼绑定与动画</b>：角色需要绑定骨骼才能动起来，部分工具提供自动绑定；</li>
      <li><b>3D 打印</b>：需要检查模型是否封闭（水密）、壁厚是否足够。</li>
    </ul>
    <p>常用软件：Blender（免费）、Maya、3ds Max、ZBrush、Substance Painter。</p>
  </div>
</div>`
    },
    {
      id: 'use', title: '应用场景与发展方向',
      html: `
<div class="cards3">
  <div class="mini"><h5>🎮 游戏</h5><p>快速制作道具、场景摆件、NPC 原型；独立开发者用 AI 补齐美术资源。</p></div>
  <div class="mini"><h5>🛍 电商</h5><p>商品 3D 展示、AR 试穿试戴、虚拟展厅。</p></div>
  <div class="mini"><h5>🖨 3D 打印</h5><p>手办、文创、个性化礼品，从一张照片到实物。</p></div>
  <div class="mini"><h5>🏗 设计与教育</h5><p>产品概念、建筑体块、教学模型的快速可视化。</p></div>
  <div class="mini"><h5>🌍 场景与世界生成</h5><p>从一张图或一句话生成可漫游的 3D 场景，甚至可交互的“世界模型”，是正在快速发展的前沿方向。</p></div>
  <div class="mini"><h5>🕺 动作生成</h5><p>用文字或视频生成角色动作（动捕替代），配合 3D 角色使用。</p></div>
</div>`
    }
  ]
});
