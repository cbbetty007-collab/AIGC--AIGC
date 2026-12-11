CHAPTERS.push({
  id: 'history', num: '01', title: 'AI 发展概述', en: 'A Brief History of AI', color: '#0fa89b',
  summary: '七十多年的起起落落：关键事件时间线、三大学派、三要素，以及生成式 AI 为何在今天爆发。',
  intro: '人工智能并不是突然出现的。从 1950 年图灵提出“机器能思考吗”，到 2022 年 ChatGPT 走红，AI 经历了<b>两次寒冬、三次浪潮</b>。了解这段历史，能帮你分清哪些是真突破，哪些只是炒作。',
  sections: [
    {
      id: 'timeline', title: 'AI 发展时间线',
      html: `
<div class="demo" data-demo="timeline"></div>
<figure class="fig full">
  <svg viewBox="0 0 800 210">
    <rect width="800" height="210" class="f-surf"/>
    <path d="M40 170 C 90 170, 100 60, 150 60 S 200 150, 240 160 S 300 90, 340 90 S 400 165, 440 165 S 520 120, 560 90 S 650 20, 760 18" class="st-acc f-none" stroke-width="3"/>
    <path d="M40 180H770" class="st-ink3"/>
    <g class="t t-s t-m" text-anchor="middle"><text x="60" y="198">1950</text><text x="160" y="198">1970</text><text x="270" y="198">1980</text><text x="380" y="198">1990</text><text x="470" y="198">2006</text><text x="580" y="198">2012</text><text x="740" y="198">2022</text></g>
    <rect x="200" y="120" width="70" height="50" class="f-bad" opacity=".1"/><text x="235" y="140" text-anchor="middle" class="t t-s t-bad">第一次</text><text x="235" y="154" text-anchor="middle" class="t t-s t-bad">寒冬</text>
    <rect x="380" y="120" width="80" height="50" class="f-bad" opacity=".1"/><text x="420" y="140" text-anchor="middle" class="t t-s t-bad">第二次</text><text x="420" y="154" text-anchor="middle" class="t t-s t-bad">寒冬</text>
    <g class="t t-b t-ink"><text x="150" y="46" text-anchor="middle">第一次浪潮</text><text x="340" y="76" text-anchor="middle">第二次浪潮</text><text x="640" y="40" text-anchor="middle">第三次浪潮</text></g>
    <g class="t t-s" text-anchor="middle"><text x="150" y="30">推理与搜索</text><text x="340" y="60">专家系统</text><text x="640" y="24">深度学习 → 大模型</text></g>
  </svg>
  <figcaption>AI 发展的“过山车”：期望过高 → 无法兑现 → 寒冬 → 新技术突破 → 新浪潮</figcaption>
</figure>`
    },
    {
      id: 'schools', title: 'AI 的三大学派',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 210">
    <rect width="800" height="210" class="f-surf"/>
    <g transform="translate(30 20)">
      <rect width="230" height="150" rx="14" class="f-surf2"/>
      <text x="115" y="28" text-anchor="middle" class="t t-b t-ink t-l">符号主义</text>
      <g class="t t-s t-m"><rect x="20" y="44" width="190" height="24" rx="5" class="f-surf st"/><text x="30" y="60">IF 发烧 AND 咳嗽</text><rect x="20" y="74" width="190" height="24" rx="5" class="f-surf st"/><text x="30" y="90">THEN 可能感冒</text></g>
      <text x="115" y="122" text-anchor="middle" class="t t-s">人把知识写成规则和逻辑</text>
      <text x="115" y="138" text-anchor="middle" class="t t-s t-3">代表：专家系统、知识图谱</text>
    </g>
    <g transform="translate(285 20)">
      <rect width="230" height="150" rx="14" class="f-soft"/>
      <text x="115" y="28" text-anchor="middle" class="t t-b t-acc t-l">连接主义</text>
      <g class="st-acc" stroke-width="1"><path d="M60 60L115 50M60 60L115 80M60 90L115 50M60 90L115 80M115 50L170 70M115 80L170 70"/></g>
      <g class="f-acc"><circle cx="60" cy="60" r="8"/><circle cx="60" cy="90" r="8"/><circle cx="115" cy="50" r="8"/><circle cx="115" cy="80" r="8"/><circle cx="170" cy="70" r="8"/></g>
      <text x="115" y="122" text-anchor="middle" class="t t-s">模仿大脑神经元，从数据中学习</text>
      <text x="115" y="138" text-anchor="middle" class="t t-s t-3">代表：深度学习、大模型 ← 今天的主流</text>
    </g>
    <g transform="translate(540 20)">
      <rect width="230" height="150" rx="14" class="f-surf2"/>
      <text x="115" y="28" text-anchor="middle" class="t t-b t-ink t-l">行为主义</text>
      <circle cx="80" cy="74" r="20" class="f-c4"/><text x="80" y="79" text-anchor="middle" class="t t-s t-w">智能体</text>
      <rect x="140" y="56" width="56" height="36" rx="6" class="f-surf st"/><text x="168" y="79" text-anchor="middle" class="t t-s">环境</text>
      <path d="M100 66h38M138 82h-38" class="st-ink3"/><text x="120" y="60" text-anchor="middle" class="t t-s">行动</text><text x="120" y="98" text-anchor="middle" class="t t-s">奖励</text>
      <text x="115" y="122" text-anchor="middle" class="t t-s">在与环境互动中试错学习</text>
      <text x="115" y="138" text-anchor="middle" class="t t-s t-3">代表：强化学习、机器人、AlphaGo</text>
    </g>
    <text x="400" y="200" text-anchor="middle" class="t t-s t-3">今天的大模型以连接主义为主，并吸收了另外两派的思想：用强化学习对齐偏好，用工具调用和知识库补充逻辑与事实</text>
  </svg>
  <figcaption>三种思路：教机器“规则”、让机器“学习”、让机器“试错”</figcaption>
</figure>`
    },
    {
      id: 'three', title: 'AI 发展的三要素：算力、数据、算法',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 260">
      <rect width="400" height="260" class="f-surf"/>
      <path d="M200 40L340 220H60Z" class="f-soft st-acc" stroke-width="2"/>
      <circle cx="200" cy="40" r="32" class="f-c4"/><text x="200" y="36" text-anchor="middle" class="t t-b t-w">算力</text><text x="200" y="52" text-anchor="middle" class="t t-s t-w">GPU 芯片</text>
      <circle cx="60" cy="220" r="32" class="f-c3"/><text x="60" y="216" text-anchor="middle" class="t t-b t-w">数据</text><text x="60" y="232" text-anchor="middle" class="t t-s t-w">互联网语料</text>
      <circle cx="340" cy="220" r="32" class="f-c2"/><text x="340" y="216" text-anchor="middle" class="t t-b t-w">算法</text><text x="340" y="232" text-anchor="middle" class="t t-s t-w">Transformer</text>
      <text x="200" y="160" text-anchor="middle" class="t t-b t-acc t-l">大模型</text>
    </svg>
    <figcaption>三者缺一不可，2010 年代它们同时成熟，才迎来了今天的爆发</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>算力</b>：原本用于游戏显卡的 GPU 擅长大规模并行计算，正好适合神经网络。训练一个前沿大模型需要成千上万张 GPU 连续运行数月。</li>
      <li><b>数据</b>：互联网积累了海量文本、图片和视频。大模型的训练数据动辄以“万亿 Token”计。</li>
      <li><b>算法</b>：从反向传播、卷积网络到 Transformer、扩散模型，每次算法突破都打开一扇新门。</li>
    </ul>
    <div class="note tip"><b>缩放定律（Scaling Law）</b>研究发现，在一定范围内，模型越大、数据越多、算力越强，模型效果就会按可预测的规律变好。这一发现推动了各大公司投入巨资“堆规模”，也是“大模型”之所以“大”的原因。</div>
  </div>
</div>`
    },
    {
      id: 'gen-vs-dis', title: '判别式 AI 与生成式 AI',
      html: `
<div class="kp rev">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <text x="100" y="24" text-anchor="middle" class="t t-b t-ink">判别式 AI：做判断</text>
      <rect x="40" y="40" width="60" height="60" rx="8" class="f-c4" opacity=".8"/><path d="M52 92l12-30 10 18 8-10 10 22z" fill="#fff" opacity=".7"/>
      <path d="M106 70h24" class="st-ink3"/><path d="M124 65l6 5-6 5" class="st-ink3 f-none"/>
      <rect x="134" y="52" width="56" height="36" rx="8" class="f-ok"/><text x="162" y="75" text-anchor="middle" class="t t-b t-w">是猫</text>
      <text x="100" y="128" text-anchor="middle" class="t t-s">输入 → 标签 / 分数</text>
      <text x="100" y="146" text-anchor="middle" class="t t-s t-3">人脸识别、垃圾邮件过滤</text>
      <text x="100" y="162" text-anchor="middle" class="t t-s t-3">推荐系统、医学影像诊断</text>
      <path d="M200 30v170" class="st dash"/>
      <text x="300" y="24" text-anchor="middle" class="t t-b t-c2">生成式 AI：做创造</text>
      <rect x="216" y="52" width="66" height="36" rx="8" class="f-surf2 st"/><text x="249" y="75" text-anchor="middle" class="t t-s">“一只猫”</text>
      <path d="M288 70h24" class="st-ink3"/><path d="M306 65l6 5-6 5" class="st-ink3 f-none"/>
      <rect x="318" y="40" width="60" height="60" rx="8" class="f-c2" opacity=".85"/><circle cx="348" cy="72" r="16" fill="#ffd8a8"/><path d="M336 60l4-10 6 8M360 60l-4-10-6 8" fill="#ffd8a8"/>
      <text x="300" y="128" text-anchor="middle" class="t t-s">描述 → 全新的内容</text>
      <text x="300" y="146" text-anchor="middle" class="t t-s t-3">写文章、画图、作曲</text>
      <text x="300" y="162" text-anchor="middle" class="t t-s t-3">生成视频、写代码</text>
    </svg>
    <figcaption>过去十年的 AI 主要“做判断”，AIGC 时代的 AI 开始“做创造”</figcaption>
  </figure>
  <div class="txt">
    <p><b>判别式 AI</b> 学的是“这是什么”：给一张图，判断是猫还是狗。它在过去十年已经广泛应用，比如手机相册分类、刷脸支付、内容推荐。</p>
    <p><b>生成式 AI</b> 学的是“这类东西长什么样”：学会了猫的特征，就能画出一只从未存在过的猫。</p>
    <h4>为什么生成式 AI 在 2022 年前后爆发？</h4>
    <ul>
      <li>Transformer 让模型可以在海量数据上高效训练；</li>
      <li>扩散模型让图像生成质量大幅超越 GAN；</li>
      <li>模型规模越过某个门槛后，出现了对话、推理等“涌现能力”；</li>
      <li>ChatGPT 用聊天界面把技术包装成人人会用的产品。</li>
    </ul>
  </div>
</div>`
    }
  ]
});
