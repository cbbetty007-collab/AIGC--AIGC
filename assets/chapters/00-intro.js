window.CHAPTERS = window.CHAPTERS || [];
CHAPTERS.push({
  id: 'intro', num: '00', title: '导读：什么是 AIGC', en: 'What is AIGC', color: '#7c5cff',
  summary: 'AIGC 的定义、内容生产方式的演进、AIGC 全景图，以及它如何改变我们的工作方式。',
  intro: '<b>AIGC（AI Generated Content，人工智能生成内容）</b>指利用人工智能自动或辅助生成文字、图片、音频、视频、3D 模型、代码等内容。2022 年 ChatGPT 和 AI 绘画的爆发，让它从实验室走进了每个人的日常。',
  sections: [
    {
      id: 'define', title: '内容生产方式的三次演进',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 240">
      <rect width="400" height="240" class="f-surf"/>
      <path d="M30 200 C 120 196, 200 170, 370 40" class="st-ink3 f-none dash" stroke-width="2"/>
      <g>
        <circle cx="80" cy="190" r="34" class="f-c3"/><text x="80" y="186" text-anchor="middle" class="t t-b t-w">PGC</text><text x="80" y="202" text-anchor="middle" class="t t-s t-w">专业生产</text>
        <circle cx="200" cy="150" r="40" class="f-acc"/><text x="200" y="146" text-anchor="middle" class="t t-b t-w">UGC</text><text x="200" y="162" text-anchor="middle" class="t t-s t-w">用户生产</text>
        <circle cx="330" cy="80" r="50" class="f-c2"/><text x="330" y="76" text-anchor="middle" class="t t-b t-w t-l">AIGC</text><text x="330" y="96" text-anchor="middle" class="t t-s t-w">AI 生成</text>
      </g>
      <g class="t t-s"><text x="20" y="236">报纸、电视、出版</text><text x="150" y="216">博客、短视频、社区</text><text x="290" y="150">人人都有 AI 助手</text></g>
      <text x="20" y="28" class="t t-s t-3">内容产量与生产效率 ↑</text>
    </svg>
    <figcaption>从“少数专业人士生产”，到“人人都能生产”，再到“人机协作生产”</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>PGC 专业生产内容</b>：由媒体、出版社、专业团队制作，质量高但产量有限。</li>
      <li><b>UGC 用户生产内容</b>：互联网让每个人都能发帖、拍视频，内容数量爆炸。</li>
      <li><b>AIGC 人工智能生成内容</b>：AI 参与甚至主导内容生成，生产成本和门槛大幅下降。</li>
    </ul>
    <div class="note tip"><b>AIGC 不等于“AI 替人做完”</b>现实中更多是<b>人机协作</b>：人负责提出目标、判断好坏和把关，AI 负责快速产出草稿、变体和素材。会用 AI 的人，产出效率可以成倍提升。</div>
    <p>在国内，AIGC 和“生成式人工智能（Generative AI）”经常混用。严格来说，生成式 AI 指技术，AIGC 指用这种技术生成的内容及其产业。</p>
  </div>
</div>`
    },
    {
      id: 'map', title: 'AIGC 全景图',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 360">
    <rect width="800" height="360" class="f-surf"/>
    <circle cx="400" cy="180" r="70" class="f-c2"/>
    <text x="400" y="172" text-anchor="middle" class="t t-l t-b t-w">大模型</text>
    <text x="400" y="192" text-anchor="middle" class="t t-s t-w">基础能力底座</text>
    <g class="st-ink3 f-none dash"><circle cx="400" cy="180" r="130"/></g>
    <g>
      <rect x="320" y="18" width="160" height="40" rx="20" class="f-acc"/><text x="400" y="43" text-anchor="middle" class="t t-b t-w">✍ 文本 · 文档 · 对话</text>
      <rect x="560" y="80" width="170" height="40" rx="20" class="f-c4"/><text x="645" y="105" text-anchor="middle" class="t t-b t-w">🖼 图片 · 设计 · 海报</text>
      <rect x="590" y="160" width="170" height="40" rx="20" class="f-c5"/><text x="675" y="185" text-anchor="middle" class="t t-b t-w">🎬 视频 · 动画 · 数字人</text>
      <rect x="560" y="240" width="170" height="40" rx="20" class="f-c3"/><text x="645" y="265" text-anchor="middle" class="t t-b t-w">🧊 3D 模型 · 场景</text>
      <rect x="70" y="80" width="170" height="40" rx="20" class="f-ok"/><text x="155" y="105" text-anchor="middle" class="t t-b t-w">🎵 音乐 · 语音 · 音效</text>
      <rect x="40" y="160" width="170" height="40" rx="20" class="f-ink2"/><text x="125" y="185" text-anchor="middle" class="t t-b t-w">&lt;/&gt; 代码 · 软件</text>
      <rect x="70" y="240" width="170" height="40" rx="20" class="f-warn"/><text x="155" y="265" text-anchor="middle" class="t t-b t-w">🤖 智能体 · AI 应用</text>
      <rect x="320" y="302" width="160" height="40" rx="20" class="f-surf2 st"/><text x="400" y="327" text-anchor="middle" class="t t-b t-ink">⚖ 安全 · 版权 · 伦理</text>
    </g>
    <g class="st-ink3 f-none"><path d="M400 58v52M560 110l-104 38M590 180H470M560 260l-104-38M240 110l104 38M210 180h120M240 260l104-38M400 250v52"/></g>
  </svg>
  <figcaption>以大模型为底座，向文本、图像、视频、3D、音频、代码等方向延伸，最终通过智能体和应用落地</figcaption>
</figure>
<div class="tbl-wrap"><table class="tbl">
<tr><th>方向</th><th>典型能力</th><th>代表产品（举例）</th><th>本站章节</th></tr>
<tr><td>文本 / 文档</td><td>写作、总结、翻译、问答、PPT、数据分析</td><td>ChatGPT、Claude、DeepSeek、豆包、Kimi</td><td>07</td></tr>
<tr><td>图片</td><td>文生图、图生图、修图、扩图、换装、设计</td><td>Midjourney、即梦、Stable Diffusion、FLUX</td><td>08</td></tr>
<tr><td>视频</td><td>文生视频、图生视频、运镜、数字人</td><td>可灵、Sora、Veo、海螺、Runway</td><td>09</td></tr>
<tr><td>3D</td><td>文/图生 3D 模型、贴图、场景</td><td>Meshy、Tripo、混元 3D、Rodin</td><td>10</td></tr>
<tr><td>音频</td><td>作曲、配音、声音克隆、音效</td><td>Suno、ElevenLabs、海绵音乐</td><td>11</td></tr>
<tr><td>代码</td><td>补全、生成、调试、自主编程</td><td>Cursor、Claude Code、Copilot、Trae</td><td>12</td></tr>
<tr><td>应用</td><td>知识库问答、智能体、自动化工作流</td><td>Coze 扣子、Dify、n8n</td><td>13</td></tr>
</table></div>`
    },
    {
      id: 'change', title: 'AIGC 如何改变工作方式',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 230">
      <rect width="400" height="230" class="f-surf"/>
      <text x="16" y="24" class="t t-b t-ink">传统流程：做一张活动海报</text>
      <g class="t t-s t-w" text-anchor="middle">
        <rect x="16" y="36" width="80" height="30" rx="6" class="f-ink3"/><text x="56" y="56">找参考 2h</text>
        <rect x="100" y="36" width="100" height="30" rx="6" class="f-ink3"/><text x="150" y="56">画草图 3h</text>
        <rect x="204" y="36" width="120" height="30" rx="6" class="f-ink3"/><text x="264" y="56">出稿修改 6h</text>
        <rect x="328" y="36" width="56" height="30" rx="6" class="f-ink3"/><text x="356" y="56">交付</text>
      </g>
      <text x="16" y="104" class="t t-b t-ink">AI 协作流程</text>
      <g class="t t-s t-w" text-anchor="middle">
        <rect x="16" y="116" width="70" height="30" rx="6" class="f-c2"/><text x="51" y="136">写需求</text>
        <rect x="90" y="116" width="96" height="30" rx="6" class="f-c2"/><text x="138" y="136">AI 出 20 版</text>
        <rect x="190" y="116" width="80" height="30" rx="6" class="f-acc"/><text x="230" y="136">人挑选</text>
        <rect x="274" y="116" width="70" height="30" rx="6" class="f-acc"/><text x="309" y="136">精修</text>
      </g>
      <path d="M16 170h368" class="st dash"/>
      <text x="16" y="194" class="t t-s">AI 把“从 0 到 1”的成本降到很低；</text>
      <text x="16" y="212" class="t t-s">人的价值转向：定义问题、审美判断、质量把关和最后 10% 的打磨。</text>
    </svg>
    <figcaption>AI 改变的是工作中各环节的比重，而不只是速度</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>从“做”到“选”</b>：以前一个方案要做一天，现在一分钟出几十个，判断力变得更重要；</li>
      <li><b>从“专精”到“全能”</b>：设计师可以写代码，程序员可以做配图，一个人能完成过去一个小团队的工作；</li>
      <li><b>从“工具”到“同事”</b>：智能体可以接手整段任务，人负责分配任务和验收结果；</li>
      <li><b>新的基本功</b>：清楚表达需求（提示词）、拆解任务、核查事实、了解每种 AI 的边界。</li>
    </ul>
    <div class="note warn"><b>保持清醒</b>AI 会犯错，会编造事实，生成内容也可能涉及版权和伦理问题。<b>责任始终在使用者身上</b>，第 14 章会专门讨论。</div>
  </div>
</div>`
    },
    {
      id: 'howto', title: '如何使用本页学习',
      html: `
<div class="cards3">
  <div class="mini"><h5>🧭 先打基础</h5><p>01 历史 → 02 核心概念 → 03 大模型原理 → 04 术语卡片 → 05 国内外模型。理解“AI 为什么能做到”，后面学工具才不会只会照抄。</p></div>
  <div class="mini"><h5>✍ 掌握提示词</h5><p>06 提示词工程是所有生成类工具的通用技能，建议在互动构建器里多练几次。</p></div>
  <div class="mini"><h5>🎨 按需选学</h5><p>07–12 分别讲文本、图片、视频、3D、音频、代码的生成，可以只看自己需要的方向。</p></div>
  <div class="mini"><h5>🛠 动手做应用</h5><p>13 讲 RAG、智能体、工作流，从“用 AI”进阶到“用 AI 做产品”。</p></div>
  <div class="mini"><h5>⚖ 守住底线</h5><p>14 讲版权、深度伪造、隐私和法规，每个使用 AI 的人都应该了解。</p></div>
  <div class="mini"><h5>✅ 检验成果</h5><p>15 有 15 道自测题，做完看看自己掌握了多少。</p></div>
</div>
<div class="note ok"><b>边学边玩</b>页面中带蓝点标记、标着“互动”的模块都可以操作：拖动滑块、点击按钮、输入文字。<b>亲手调一次“温度”参数，比读十遍定义更容易理解。</b></div>`
    }
  ]
});
