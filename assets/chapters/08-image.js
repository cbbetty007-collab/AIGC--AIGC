CHAPTERS.push({
  id: 'image', num: '08', title: 'AI 生成图片', en: 'AI Image Generation', color: '#f2711c',
  summary: '扩散模型原理、文生图流程、关键参数、提示词构建、精确控制（ControlNet/LoRA/局部重绘）、工具与工作流。',
  intro: '输入一句话就能得到一张精美的图片，这背后的主流技术是<b>扩散模型</b>。这一章先用互动动画讲清原理，再介绍参数、提示词和精确控制的方法，帮你从“抽卡碰运气”进阶到“稳定出好图”。',
  sections: [
    {
      id: 'diffusion', title: '扩散模型：从噪声中“雕刻”图像',
      html: `
<div class="demo" data-demo="diffusion"></div>
<figure class="fig full">
  <svg viewBox="0 0 800 150">
    <rect width="800" height="150" class="f-surf"/>
    <g>
      <rect x="40" y="30" width="80" height="60" rx="6" class="f-c4" opacity=".85"/><path d="M48 84l20-24 14 12 16-20 18 32z" fill="#fff" opacity=".6"/>
      <rect x="190" y="30" width="80" height="60" rx="6" class="f-c4" opacity=".55"/><rect x="190" y="30" width="80" height="60" rx="6" fill="url(#img-noise)" opacity=".5"/>
      <rect x="340" y="30" width="80" height="60" rx="6" class="f-ink3" opacity=".6"/>
      <rect x="490" y="30" width="80" height="60" rx="6" class="f-ink3"/>
      <defs><pattern id="img-noise" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#000" opacity=".4"/><rect x="3" y="3" width="3" height="3" fill="#fff" opacity=".4"/></pattern></defs>
      <rect x="340" y="30" width="80" height="60" rx="6" fill="url(#img-noise)"/><rect x="490" y="30" width="80" height="60" rx="6" fill="url(#img-noise)"/>
      <path d="M126 50h58M276 50h58M426 50h58" class="st-bad f-none"/><text x="305" y="22" text-anchor="middle" class="t t-s t-bad">训练：逐步加噪声 →</text>
      <path d="M484 76h-58M334 76h-58M184 76h-58" class="st-ok f-none"/><text x="305" y="112" text-anchor="middle" class="t t-s t-ok">← 生成：模型学会逐步去噪</text>
      <rect x="620" y="36" width="160" height="48" rx="10" class="f-soft"/><text x="700" y="56" text-anchor="middle" class="t t-s t-acc t-b">提示词引导去噪方向</text><text x="700" y="74" text-anchor="middle" class="t t-s">“雪山湖泊，日落”</text>
    </g>
    <text x="400" y="140" text-anchor="middle" class="t t-s t-3">模型真正学会的是：看到一张有噪声的图，预测其中的噪声是什么</text>
  </svg>
  <figcaption>扩散模型的训练与生成是两个相反的过程</figcaption>
</figure>`
    },
    {
      id: 'pipeline', title: '文生图的内部流程',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 200">
    <rect width="800" height="200" class="f-surf"/>
    <defs><marker id="im-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="st-ink3" marker-end="url(#im-ar)"><path d="M150 60h30"/><path d="M310 60h30"/><path d="M150 140h190"/><path d="M500 100h30"/><path d="M660 100h30"/></g>
    <g text-anchor="middle">
      <rect x="20" y="36" width="130" height="48" rx="10" class="f-surf2 st"/><text x="85" y="58" class="t t-s t-ink">“一只橘猫</text><text x="85" y="74" class="t t-s t-ink">在窗边看雨”</text>
      <rect x="180" y="36" width="130" height="48" rx="10" class="f-c3"/><text x="245" y="58" class="t t-b t-w">文本编码器</text><text x="245" y="74" class="t t-s t-w">CLIP / T5 / LLM</text>
      <rect x="20" y="116" width="130" height="48" rx="10" class="f-ink3"/><text x="85" y="138" class="t t-b t-w">随机噪声</text><text x="85" y="154" class="t t-s t-w">由种子决定</text>
      <rect x="340" y="56" width="160" height="88" rx="12" class="f-acc"/><text x="420" y="88" class="t t-b t-w">去噪网络</text><text x="420" y="106" class="t t-s t-w">U-Net 或 DiT</text><text x="420" y="124" class="t t-s t-w">在潜空间里迭代 N 步</text>
      <rect x="530" y="76" width="130" height="48" rx="10" class="f-c2"/><text x="595" y="98" class="t t-b t-w">VAE 解码器</text><text x="595" y="114" class="t t-s t-w">潜空间 → 像素</text>
      <rect x="690" y="66" width="90" height="68" rx="8" class="f-c4" opacity=".85"/><circle cx="735" cy="94" r="14" fill="#ffd8a8"/><text x="735" y="150" class="t t-s">最终图片</text>
    </g>
    <path d="M310 60h20v20" class="st-ink3 f-none"/>
    <text x="400" y="186" text-anchor="middle" class="t t-s t-3">“潜空间”是图片被压缩后的小尺寸表示，在这里去噪能让计算量下降几十倍，这就是 Stable Diffusion 中“Latent”的含义</text>
  </svg>
  <figcaption>潜在扩散模型（Latent Diffusion）的组成</figcaption>
</figure>
<p>较新的模型（如 FLUX、Stable Diffusion 3 等）把去噪网络从 U-Net 换成了 <b>DiT（Diffusion Transformer）</b>，并使用更强的语言模型来理解提示词，所以能更准确地理解复杂描述、在图中写出正确的文字。也有模型采用<b>自回归</b>方式，像写文字一样逐块“写”出图像，与大语言模型深度融合，擅长多轮对话式修图。</p>`
    },
    {
      id: 'params', title: '关键参数',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>参数</th><th>作用</th><th>经验值与提示</th></tr>
<tr><td>提示词 Prompt</td><td>描述想要的画面</td><td>见下一节的构建器</td></tr>
<tr><td>负面提示词</td><td>描述不想出现的内容</td><td>模糊、低质量、多余手指、水印（部分新模型不需要）</td></tr>
<tr><td>步数 Steps</td><td>去噪迭代次数</td><td>20–40 步通常足够，更多步提升有限却更慢</td></tr>
<tr><td>CFG 引导系数</td><td>听提示词话的程度</td><td>5–8 常用；太低画面跑题，太高颜色过饱和、生硬</td></tr>
<tr><td>随机种子 Seed</td><td>决定初始噪声</td><td>固定种子 + 微调提示词，可以对比单一变量的效果</td></tr>
<tr><td>采样器 Sampler</td><td>每一步怎么去噪的算法</td><td>Euler、DPM++ 等，不同采样器风格略有差异</td></tr>
<tr><td>分辨率 / 比例</td><td>输出尺寸</td><td>按模型训练的分辨率生成，再用“高清放大”提升</td></tr>
<tr><td>重绘幅度 Denoise</td><td>图生图时改动多少</td><td>0.3 微调、0.5 中等改动、0.8 以上几乎重画</td></tr>
</table></div>
<div class="note tip"><b>Midjourney、即梦、ChatGPT 等产品</b>把大多数参数隐藏了，只需要写提示词、选比例和风格；<b>Stable Diffusion WebUI / ComfyUI</b> 则暴露全部参数，可控性最强，但学习成本更高。</div>`
    },
    {
      id: 'prompt', title: '图像提示词怎么写',
      html: `<div class="demo" data-demo="promptImage"></div>
<div class="dd">
  <div class="dont"><b>✗ 模糊的描述</b><ul><li>“一张好看的海报”</li><li>“一个很酷的人”</li><li>堆砌大量互相矛盾的风格词</li></ul></div>
  <div class="do"><b>✓ 画面感的描述</b><ul><li>“扁平插画风海报，橙色背景，中间一杯冒热气的咖啡，顶部留白放标题”</li><li>“穿黑色风衣的中年侦探，雨夜街头，霓虹灯倒影，低角度仰拍”</li><li>说清楚：谁、在哪、干什么、什么风格、什么光线、什么镜头</li></ul></div>
</div>`
    },
    {
      id: 'control', title: '精确控制：从“抽卡”到“可控”',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 230">
    <rect width="800" height="230" class="f-surf"/>
    <g>
      <g transform="translate(14 14)"><rect width="140" height="160" rx="10" class="f-surf2"/>
        <rect x="16" y="16" width="50" height="50" rx="6" class="f-c3" opacity=".7"/><path d="M70 41h10" class="st-ink3"/><rect x="82" y="16" width="50" height="50" rx="6" class="f-c4" opacity=".8"/>
        <text x="70" y="94" text-anchor="middle" class="t t-b t-ink">图生图</text><text x="70" y="114" text-anchor="middle" class="t t-s">以参考图为起点</text><text x="70" y="130" text-anchor="middle" class="t t-s">改风格或细节</text></g>
      <g transform="translate(170 14)"><rect width="140" height="160" rx="10" class="f-surf2"/>
        <rect x="20" y="14" width="100" height="62" rx="6" class="f-c3" opacity=".6"/><rect x="56" y="26" width="34" height="34" rx="4" class="f-surf st-bad dash" stroke-width="2"/><text x="73" y="48" text-anchor="middle" class="t t-s t-bad">重绘</text>
        <text x="70" y="98" text-anchor="middle" class="t t-b t-ink">局部重绘</text><text x="70" y="118" text-anchor="middle" class="t t-s">涂抹区域只改这里</text><text x="70" y="134" text-anchor="middle" class="t t-s">换衣服、去杂物</text></g>
      <g transform="translate(326 14)"><rect width="140" height="160" rx="10" class="f-surf2"/>
        <rect x="14" y="14" width="112" height="62" rx="6" class="f-surf st dash"/><rect x="44" y="24" width="52" height="42" rx="4" class="f-c3" opacity=".7"/>
        <text x="70" y="98" text-anchor="middle" class="t t-b t-ink">扩图</text><text x="70" y="118" text-anchor="middle" class="t t-s">向画面外延伸</text><text x="70" y="134" text-anchor="middle" class="t t-s">竖图变横图</text></g>
      <g transform="translate(482 14)"><rect width="140" height="160" rx="10" class="f-soft"/>
        <g class="st-acc f-none rnd" stroke-width="2.4"><circle cx="40" cy="24" r="7"/><path d="M40 31v22M40 38l-14 10M40 38l14-8M40 53l-10 18M40 53l10 18"/></g>
        <path d="M74 44h10" class="st-ink3"/><rect x="88" y="16" width="40" height="58" rx="5" class="f-c2" opacity=".7"/>
        <text x="70" y="98" text-anchor="middle" class="t t-b t-acc">ControlNet</text><text x="70" y="118" text-anchor="middle" class="t t-s">用姿势/线稿/深度</text><text x="70" y="134" text-anchor="middle" class="t t-s">精确控制构图</text></g>
      <g transform="translate(638 14)"><rect width="148" height="160" rx="10" class="f-oks"/>
        <g><rect x="14" y="16" width="26" height="26" rx="4" class="f-c5" opacity=".7"/><rect x="44" y="16" width="26" height="26" rx="4" class="f-c5" opacity=".7"/><rect x="74" y="16" width="26" height="26" rx="4" class="f-c5" opacity=".7"/></g>
        <text x="110" y="34" class="t t-s">→</text><rect x="118" y="14" width="22" height="30" rx="4" class="f-c5"/>
        <text x="74" y="74" text-anchor="middle" class="t t-s">20 张图训练</text>
        <text x="74" y="98" text-anchor="middle" class="t t-b t-ok">LoRA</text><text x="74" y="118" text-anchor="middle" class="t t-s">固定角色、画风</text><text x="74" y="134" text-anchor="middle" class="t t-s">产品外观</text></g>
    </g>
    <text x="400" y="200" text-anchor="middle" class="t t-s">此外还有：IP-Adapter / 参考图（参考风格或人物）、高清放大、抠图、换脸换装（需注意肖像权）、多图融合、对话式修图</text>
  </svg>
  <figcaption>五种常用的控制手段，让 AI 绘画能用于真实的设计工作</figcaption>
</figure>
<div class="note tip"><b>角色一致性</b>在漫画、绘本、品牌 IP 中，同一个角色在不同画面里要长得一样。常用方法：训练角色 LoRA、使用支持“角色参考/主体参考”功能的工具，或用对话式图像模型在同一会话中多轮修改。</div>`
    },
    {
      id: 'tools', title: '工具与工作流',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 210">
      <rect width="400" height="210" class="f-ink" rx="10"/>
      <g font-size="10" fill="#fff">
        <rect x="14" y="20" width="90" height="50" rx="6" fill="#2b3350"/><text x="22" y="36">加载模型</text><circle cx="104" cy="50" r="4" fill="#ffd166"/>
        <rect x="14" y="90" width="90" height="50" rx="6" fill="#2b3350"/><text x="22" y="106">提示词编码</text><circle cx="104" cy="120" r="4" fill="#7ee0d4"/>
        <rect x="150" y="50" width="100" height="70" rx="6" fill="#3a3270"/><text x="158" y="66">采样器 KSampler</text><text x="158" y="84" fill="#aab">步数 30</text><text x="158" y="98" fill="#aab">CFG 6.5</text>
        <rect x="150" y="140" width="100" height="44" rx="6" fill="#2b3350"/><text x="158" y="156">ControlNet</text><text x="158" y="172" fill="#aab">姿势图</text>
        <rect x="290" y="60" width="96" height="50" rx="6" fill="#2b3350"/><text x="298" y="76">VAE 解码</text><text x="298" y="94" fill="#aab">→ 保存图片</text>
      </g>
      <g fill="none" stroke-width="2"><path d="M108 50C130 50 130 70 150 70" stroke="#ffd166"/><path d="M108 120C130 120 130 90 150 90" stroke="#7ee0d4"/><path d="M200 140V120" stroke="#c99bff"/><path d="M250 85H290" stroke="#ff8f4a"/></g>
    </svg>
    <figcaption>ComfyUI 节点式工作流：每个节点是一个步骤，连线传递数据</figcaption>
  </figure>
  <div class="txt">
    <div class="tbl-wrap"><table class="tbl" style="min-width:0">
      <tr><th>类型</th><th>代表</th><th>适合</th></tr>
      <tr><td>对话式</td><td>ChatGPT、Gemini、豆包</td><td>用聊天的方式出图、改图，门槛最低</td></tr>
      <tr><td>在线平台</td><td>Midjourney、即梦、通义万相、LiblibAI</td><td>审美好、出图快、社区素材多</td></tr>
      <tr><td>设计软件集成</td><td>Photoshop（Firefly）、Figma、Canva</td><td>在设计流程中直接修图、扩图</td></tr>
      <tr><td>本地开源</td><td>Stable Diffusion WebUI、ComfyUI + SD/FLUX 等模型</td><td>完全可控、可训练 LoRA、批量生产，需要显卡</td></tr>
    </table></div>
    <p>商业设计中常见的工作流：<b>AI 出概念方向 → 选定方案 → 控制生成（ControlNet/参考图）→ 局部重绘修细节 → 高清放大 → 设计软件中排版与精修</b>。</p>
  </div>
</div>`
    },
    {
      id: 'use', title: '应用场景与版权提醒',
      html: `
<div class="cards3">
  <div class="mini"><h5>🛍 电商</h5><p>商品图换背景、模特图、场景图、主图批量生成。</p></div>
  <div class="mini"><h5>🎨 设计</h5><p>海报、插画、Logo 灵感、UI 素材、图标、包装概念。</p></div>
  <div class="mini"><h5>🎮 游戏与影视</h5><p>概念设计、角色设定、场景氛围图、分镜。</p></div>
  <div class="mini"><h5>📚 内容创作</h5><p>文章配图、绘本、漫画、社交媒体图片。</p></div>
</div>
<div class="note warn"><b>版权与合规</b>① 不要生成他人的肖像、知名 IP 角色、商标用于商业用途；② 模仿某位在世艺术家的独特风格存在争议；③ 不同平台对生成图片的商用授权规定不同，商用前查看平台协议；④ 按规定对 AI 生成图片进行标识（见第 14 章）。</div>`
    }
  ]
});
