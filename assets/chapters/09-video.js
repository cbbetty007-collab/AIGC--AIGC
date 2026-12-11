CHAPTERS.push({
  id: 'video', num: '09', title: 'AI 生成视频', en: 'AI Video Generation', color: '#e2508f',
  summary: '视频生成原理、五种生成方式、镜头语言（互动）、视频提示词公式、完整制作流程、当前局限。',
  intro: '视频生成被认为是 AIGC 中最难的方向之一：它不仅要画好每一帧，还要让<b>几百帧之间保持连贯</b>，人物不变脸、物体不消失、运动符合物理规律。2024 年以来，视频模型进步极快，已能生成电影感镜头，部分模型还能同时生成对白和音效。',
  sections: [
    {
      id: 'principle', title: '视频生成的原理与难点',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 230">
      <rect width="400" height="230" class="f-surf"/>
      <g>
        <rect x="20" y="30" width="90" height="70" rx="6" class="f-surf2 st" transform="translate(16 16)"/>
        <rect x="20" y="30" width="90" height="70" rx="6" class="f-surf2 st" transform="translate(8 8)"/>
        <rect x="20" y="30" width="90" height="70" rx="6" class="f-c5" opacity=".75"/>
        <circle cx="64" cy="62" r="12" fill="#ffd8a8"/>
        <text x="74" y="136" text-anchor="middle" class="t t-s">图像：宽 × 高</text>
        <text x="74" y="152" text-anchor="middle" class="t t-s">视频：宽 × 高 × 时间</text>
      </g>
      <g transform="translate(170 20)">
        <text x="0" y="12" class="t t-b t-ink">时空补丁（Spacetime Patches）</text>
        <g class="f-acc" opacity=".8"><rect x="0" y="26" width="30" height="30" rx="3"/><rect x="34" y="26" width="30" height="30" rx="3" opacity=".7"/><rect x="68" y="26" width="30" height="30" rx="3" opacity=".5"/><rect x="102" y="26" width="30" height="30" rx="3" opacity=".35"/></g>
        <g class="f-c2" opacity=".8"><rect x="0" y="60" width="30" height="30" rx="3"/><rect x="34" y="60" width="30" height="30" rx="3" opacity=".7"/><rect x="68" y="60" width="30" height="30" rx="3" opacity=".5"/><rect x="102" y="60" width="30" height="30" rx="3" opacity=".35"/></g>
        <text x="0" y="112" class="t t-s">视频被切成一块块“时空小方块”，</text><text x="0" y="128" class="t t-s">像文字 Token 一样交给 Transformer</text><text x="0" y="144" class="t t-s">（扩散 + Transformer = DiT）</text>
      </g>
      <text x="20" y="190" class="t t-b t-ink">三大难点</text>
      <text x="20" y="210" class="t t-s">一致性（人物不变脸）· 物理合理（不穿模）· 长时长（超过十几秒仍连贯）</text>
    </svg>
    <figcaption>视频模型在图像扩散的基础上增加了“时间”维度</figcaption>
  </figure>
  <div class="txt">
    <p>主流视频模型采用<b>扩散 Transformer（DiT）</b>架构：先把视频压缩到潜空间，再切成时空补丁，Transformer 的注意力机制让每一块都能“看到”其他时间和位置的内容，从而保证前后帧连贯。</p>
    <p>训练视频模型需要海量视频数据和极大的算力。模型在学习过程中逐渐掌握了光影、透视、运动等规律，因此有人认为视频模型在某种程度上学会了“模拟世界”，被称为<b>世界模型</b>的雏形。</p>
    <div class="note tip"><b>常见规格</b>多数工具单次生成 5–10 秒左右的片段（部分工具可更长或支持续写），分辨率 720p–1080p，比例支持 16:9、9:16、1:1 等。较长的作品需要把多个片段剪辑起来。</div>
  </div>
</div>`
    },
    {
      id: 'modes', title: '五种生成方式',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 190">
    <rect width="800" height="190" class="f-surf"/>
    <g text-anchor="middle">
      <g transform="translate(12 12)"><rect width="148" height="130" rx="12" class="f-surf2"/>
        <rect x="20" y="20" width="108" height="26" rx="6" class="f-surf st"/><text x="74" y="38" class="t t-s">“海浪拍打礁石”</text>
        <path d="M74 52v12" class="st-ink3"/><rect x="34" y="68" width="80" height="44" rx="6" class="f-c5" opacity=".7"/><path d="M60 90l12-8v16z" fill="#fff"/></g>
      <text x="86" y="164" class="t t-b t-ink">文生视频</text><text x="86" y="180" class="t t-s">最自由，可控性低</text>
      <g transform="translate(170 12)"><rect width="148" height="130" rx="12" class="f-soft"/>
        <rect x="20" y="18" width="50" height="40" rx="5" class="f-c4" opacity=".8"/><text x="96" y="42" class="t t-s">+ 动作描述</text>
        <path d="M74 62v8" class="st-ink3"/><rect x="34" y="72" width="80" height="44" rx="6" class="f-c4" opacity=".7"/><path d="M60 94l12-8v16z" fill="#fff"/></g>
      <text x="244" y="164" class="t t-b t-acc">图生视频</text><text x="244" y="180" class="t t-s">最常用，画面可控</text>
      <g transform="translate(328 12)"><rect width="148" height="130" rx="12" class="f-surf2"/>
        <rect x="14" y="30" width="40" height="34" rx="4" class="f-c3" opacity=".8"/><text x="74" y="52" class="t t-s">→ ? →</text><rect x="94" y="30" width="40" height="34" rx="4" class="f-c2" opacity=".8"/>
        <text x="34" y="80" class="t t-s">首帧</text><text x="114" y="80" class="t t-s">尾帧</text><text x="74" y="104" class="t t-s">AI 补全中间过程</text></g>
      <text x="402" y="164" class="t t-b t-ink">首尾帧</text><text x="402" y="180" class="t t-s">控制起止状态</text>
      <g transform="translate(486 12)"><rect width="148" height="130" rx="12" class="f-surf2"/>
        <circle cx="34" cy="36" r="14" class="f-c5" opacity=".8"/><rect x="58" y="24" width="24" height="24" rx="4" class="f-c3" opacity=".8"/><rect x="88" y="26" width="40" height="22" rx="4" class="f-c4" opacity=".6"/>
        <text x="74" y="70" class="t t-s">角色 + 道具 + 场景</text><rect x="34" y="80" width="80" height="36" rx="6" class="f-c2" opacity=".6"/></g>
      <text x="560" y="164" class="t t-b t-ink">参考生视频</text><text x="560" y="180" class="t t-s">多主体保持一致</text>
      <g transform="translate(644 12)"><rect width="144" height="130" rx="12" class="f-surf2"/>
        <rect x="14" y="24" width="50" height="40" rx="5" class="f-ink3"/><path d="M34 44l10-6v12z" fill="#fff"/><text x="76" y="48" class="t t-s">→</text><rect x="86" y="24" width="50" height="40" rx="5" class="f-c4" opacity=".8"/>
        <text x="72" y="88" class="t t-s">换风格 / 换主体</text><text x="72" y="104" class="t t-s">动作迁移</text></g>
      <text x="716" y="164" class="t t-b t-ink">视频生视频</text><text x="716" y="180" class="t t-s">风格化、重绘</text>
    </g>
  </svg>
  <figcaption>实际创作中，“先生成满意的图片，再图生视频”是最稳定的方式</figcaption>
</figure>
<p>此外还有<b>对口型/数字人</b>（让照片中的人物按音频说话）、<b>视频延长</b>（续写下一段）、<b>音画同步生成</b>（同时生成对白、音效和背景音乐）等功能。</p>`
    },
    {
      id: 'camera', title: '镜头语言：让 AI 视频有电影感',
      html: `<div class="demo" data-demo="camera"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>景别</th><th>画面范围</th><th>作用</th></tr>
<tr><td>远景</td><td>大环境，人物很小</td><td>交代场景、营造氛围</td></tr>
<tr><td>全景</td><td>人物全身 + 环境</td><td>展示动作和人物关系</td></tr>
<tr><td>中景</td><td>膝盖或腰部以上</td><td>对话、日常叙事</td></tr>
<tr><td>近景</td><td>胸部以上</td><td>表情与情绪</td></tr>
<tr><td>特写</td><td>面部或物体局部</td><td>强调细节、强烈情绪</td></tr>
</table></div>`
    },
    {
      id: 'formula', title: '视频提示词公式',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 210">
      <rect width="400" height="210" class="f-surf"/>
      <g text-anchor="middle">
        <rect x="10" y="20" width="70" height="40" rx="8" class="f-c5"/><text x="45" y="45" class="t t-s t-b t-w">主体</text>
        <rect x="88" y="20" width="70" height="40" rx="8" class="f-c4"/><text x="123" y="45" class="t t-s t-b t-w">动作</text>
        <rect x="166" y="20" width="70" height="40" rx="8" class="f-c3"/><text x="201" y="45" class="t t-s t-b t-w">场景</text>
        <rect x="244" y="20" width="70" height="40" rx="8" class="f-acc"/><text x="279" y="45" class="t t-s t-b t-w">镜头</text>
        <rect x="322" y="20" width="70" height="40" rx="8" class="f-c2"/><text x="357" y="45" class="t t-s t-b t-w">风格氛围</text>
      </g>
      <rect x="10" y="76" width="382" height="120" rx="10" class="f-surf2"/>
      <text x="22" y="100" class="t t-s t-ink">一位穿红色雨衣的小女孩，</text>
      <text x="22" y="120" class="t t-s t-ink">踩着水坑蹦跳，溅起水花，</text>
      <text x="22" y="140" class="t t-s t-ink">在雨后的老街巷里，</text>
      <text x="22" y="160" class="t t-s t-ink">低角度跟拍，镜头缓慢推近，</text>
      <text x="22" y="180" class="t t-s t-ink">电影质感，暖色调，浅景深。</text>
      <g class="f-c5"><circle cx="230" cy="96" r="4"/></g><g class="f-c4"><circle cx="230" cy="116" r="4"/></g><g class="f-c3"><circle cx="230" cy="136" r="4"/></g><g class="f-acc"><circle cx="230" cy="156" r="4"/></g><g class="f-c2"><circle cx="230" cy="176" r="4"/></g>
    </svg>
    <figcaption>主体 + 动作 + 场景 + 镜头 + 风格</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>动作要具体且简单</b>：一个镜头只描述 1–2 个连贯动作，“转身、微笑”比“跑过去拿起杯子喝水再放下”成功率高得多；</li>
      <li><b>描述运动幅度和速度</b>：缓慢、轻微、快速；</li>
      <li><b>图生视频时不必重复描述画面</b>：重点写“怎么动”和“镜头怎么动”；</li>
      <li><b>控制变化</b>：想保持背景不变，就写“固定镜头”；</li>
      <li><b>多生成几次挑选</b>：视频生成仍有较大随机性，通常需要多次生成才能得到理想片段。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'workflow', title: 'AI 短片的完整制作流程',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 180">
    <rect width="800" height="180" class="f-surf"/>
    <defs><marker id="vd-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="st-ink3" marker-end="url(#vd-ar)"><path d="M118 70h16"/><path d="M234 70h16"/><path d="M350 70h16"/><path d="M466 70h16"/><path d="M582 70h16"/><path d="M698 70h16"/></g>
    <g text-anchor="middle">
      <rect x="14" y="40" width="104" height="60" rx="10" class="f-acc"/><text x="66" y="66" class="t t-b t-w">① 剧本</text><text x="66" y="84" class="t t-s t-w">大模型辅助</text>
      <rect x="134" y="40" width="100" height="60" rx="10" class="f-acc"/><text x="184" y="66" class="t t-b t-w">② 分镜</text><text x="184" y="84" class="t t-s t-w">逐镜头描述</text>
      <rect x="250" y="40" width="100" height="60" rx="10" class="f-c4"/><text x="300" y="66" class="t t-b t-w">③ 角色/场景</text><text x="300" y="84" class="t t-s t-w">统一设定图</text>
      <rect x="366" y="40" width="100" height="60" rx="10" class="f-c4"/><text x="416" y="66" class="t t-b t-w">④ 关键帧</text><text x="416" y="84" class="t t-s t-w">文生图</text>
      <rect x="482" y="40" width="100" height="60" rx="10" class="f-c5"/><text x="532" y="66" class="t t-b t-w">⑤ 图生视频</text><text x="532" y="84" class="t t-s t-w">逐镜头生成</text>
      <rect x="598" y="40" width="100" height="60" rx="10" class="f-c3"/><text x="648" y="66" class="t t-b t-w">⑥ 配音配乐</text><text x="648" y="84" class="t t-s t-w">TTS + AI 音乐</text>
      <rect x="714" y="40" width="74" height="60" rx="10" class="f-ok"/><text x="751" y="66" class="t t-b t-w">⑦ 剪辑</text><text x="751" y="84" class="t t-s t-w">调色字幕</text>
    </g>
    <text x="400" y="140" text-anchor="middle" class="t t-s t-3">AI 负责生产素材，叙事、节奏、剪辑仍然依赖人的创作能力</text>
  </svg>
  <figcaption>一部 1–3 分钟 AI 短片的典型制作流程</figcaption>
</figure>
<div class="tbl-wrap"><table class="tbl">
<tr><th>环节</th><th>常用工具（举例）</th></tr>
<tr><td>剧本与分镜</td><td>ChatGPT、Claude、DeepSeek、豆包等对话模型</td></tr>
<tr><td>角色与关键帧</td><td>Midjourney、即梦、FLUX、GPT 图像生成</td></tr>
<tr><td>视频生成</td><td>可灵、即梦、海螺、Vidu、通义万相、Sora、Veo、Runway、Pika</td></tr>
<tr><td>配音与音乐</td><td>ElevenLabs、MiniMax 语音、CosyVoice；Suno、海绵音乐</td></tr>
<tr><td>剪辑与包装</td><td>剪映 / CapCut、Premiere、DaVinci Resolve</td></tr>
</table></div>`
    },
    {
      id: 'limits', title: '当前的局限',
      html: `
<div class="cards3">
  <div class="mini"><h5>🧍 一致性</h5><p>跨镜头保持同一个人物的长相和服装仍有难度，需要借助参考图、主体参考功能。</p></div>
  <div class="mini"><h5>✋ 细节与物理</h5><p>手指、文字、复杂交互（如吃东西、打斗）容易出错；物体可能凭空出现或穿模。</p></div>
  <div class="mini"><h5>⏱ 时长与成本</h5><p>单段时长有限，生成一次需要数十秒到数分钟，高质量模型价格较高。</p></div>
  <div class="mini"><h5>🎯 可控性</h5><p>很难精确控制每个动作的时间点，往往需要多次生成、反复挑选。</p></div>
</div>
<div class="note warn"><b>深度伪造风险</b>视频生成和换脸技术可能被用于伪造名人言论、诈骗。不要未经同意使用他人的肖像和声音，按规定标注 AI 生成内容，也要提高对可疑视频的警惕（见第 14 章）。</div>`
    }
  ]
});
