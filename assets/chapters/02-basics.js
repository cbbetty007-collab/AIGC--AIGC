CHAPTERS.push({
  id: 'basics', num: '02', title: 'AI 核心概念', en: 'Core Concepts of AI', color: '#8b5cf6',
  summary: 'AI、机器学习、深度学习的关系，神经网络、训练方式、梯度下降、训练与推理、过拟合。',
  intro: '这一章用最少的数学讲清楚 AI 的基本原理：<b>机器是怎么“学”会一件事的</b>。两个互动演示会让你亲手调参数，体验一次“训练”。',
  sections: [
    {
      id: 'nest', title: 'AI、机器学习、深度学习、生成式 AI 的关系',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 270">
      <rect width="400" height="270" class="f-surf"/>
      <ellipse cx="200" cy="140" rx="185" ry="122" class="f-surf2 st-ink3"/>
      <ellipse cx="215" cy="152" rx="145" ry="96" class="f-soft"/>
      <ellipse cx="232" cy="164" rx="104" ry="68" class="f-acc" opacity=".35"/>
      <ellipse cx="250" cy="176" rx="64" ry="40" class="f-c2"/>
      <text x="40" y="70" class="t t-b t-ink">人工智能 AI</text><text x="40" y="86" class="t t-s">让机器像人一样“智能”</text>
      <text x="90" y="118" class="t t-b t-acc">机器学习 ML</text><text x="90" y="134" class="t t-s">从数据中学规律</text>
      <text x="140" y="150" class="t t-b t-ink">深度学习 DL</text>
      <text x="250" y="174" text-anchor="middle" class="t t-b t-w">生成式 AI</text><text x="250" y="190" text-anchor="middle" class="t t-s t-w">大模型 / AIGC</text>
    </svg>
    <figcaption>层层包含：生成式 AI 是深度学习的一个分支</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>人工智能（AI）</b>：最大的范畴，任何让机器表现出智能的技术都算，包括写死规则的程序。</li>
      <li><b>机器学习（ML）</b>：不写规则，给机器数据和答案，让它自己总结规律。比如给 10 万封标注过的邮件，让它学会识别垃圾邮件。</li>
      <li><b>深度学习（DL）</b>：使用多层神经网络的机器学习，能自动从原始数据（像素、文字）中提取特征，图像、语音、文本领域效果最好。</li>
      <li><b>生成式 AI</b>：能生成新内容的深度学习模型，大语言模型、扩散模型都属于这一类。</li>
    </ul>
    <div class="note tip"><b>传统编程 vs 机器学习</b>传统编程：<b>规则 + 数据 → 答案</b>；机器学习：<b>数据 + 答案 → 规则</b>（模型）。</div>
  </div>
</div>`
    },
    {
      id: 'nn', title: '神经网络：由“神经元”搭成的网络',
      html: `
<div class="demo" data-demo="neuron"></div>
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 230">
      <rect width="400" height="230" class="f-surf"/>
      <g class="st" stroke-width="1"><path d="M60 60L160 40M60 60L160 90M60 60L160 140M60 60L160 190M60 115L160 40M60 115L160 90M60 115L160 140M60 115L160 190M60 170L160 40M60 170L160 90M60 170L160 140M60 170L160 190"/><path d="M160 40L260 60M160 40L260 115M160 40L260 170M160 90L260 60M160 90L260 115M160 90L260 170M160 140L260 60M160 140L260 115M160 140L260 170M160 190L260 60M160 190L260 115M160 190L260 170"/><path d="M260 60L340 90M260 115L340 90M260 170L340 90M260 60L340 140M260 115L340 140M260 170L340 140"/></g>
      <g class="f-c3"><circle cx="60" cy="60" r="12"/><circle cx="60" cy="115" r="12"/><circle cx="60" cy="170" r="12"/></g>
      <g class="f-acc"><circle cx="160" cy="40" r="12"/><circle cx="160" cy="90" r="12"/><circle cx="160" cy="140" r="12"/><circle cx="160" cy="190" r="12"/><circle cx="260" cy="60" r="12"/><circle cx="260" cy="115" r="12"/><circle cx="260" cy="170" r="12"/></g>
      <g class="f-c4"><circle cx="340" cy="90" r="12"/><circle cx="340" cy="140" r="12"/></g>
      <g class="t t-s" text-anchor="middle"><text x="60" y="214">输入层</text><text x="210" y="222">隐藏层（可以有成百上千层）</text><text x="340" y="174">输出层</text></g>
      <g class="t t-s t-3"><text x="358" y="94">猫</text><text x="358" y="144">狗</text></g>
    </svg>
    <figcaption>多层神经网络：每一层提取更抽象的特征</figcaption>
  </figure>
  <div class="txt">
    <p>把很多个神经元一层层连接起来，就是神经网络。层数多的叫<b>深度</b>神经网络。</p>
    <p>以识别图片为例：前几层学会识别<b>边缘和颜色</b>，中间层组合成<b>眼睛、耳朵等局部形状</b>，后面的层再组合成<b>“猫脸”这样的整体概念</b>。这些特征都不是人教的，而是网络在训练中自己学出来的。</p>
    <p>神经网络里所有连线上的权重和偏置，统称为<b>参数</b>。我们常听说的“7B、70B、671B 模型”，指的就是约 70 亿、700 亿、6710 亿个参数。</p>
  </div>
</div>`
    },
    {
      id: 'learning', title: '机器学习的几种方式',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 200">
    <rect width="800" height="200" class="f-surf"/>
    <g transform="translate(16 14)">
      <rect width="180" height="140" rx="12" class="f-surf2"/><text x="90" y="24" text-anchor="middle" class="t t-b t-ink">监督学习</text>
      <rect x="20" y="40" width="40" height="40" rx="6" class="f-c4" opacity=".7"/><text x="80" y="66" class="t t-s">→ 标签“猫”</text>
      <rect x="20" y="86" width="40" height="40" rx="6" class="f-c3" opacity=".7"/><text x="80" y="112" class="t t-s">→ 标签“狗”</text>
    </g>
    <text x="106" y="176" text-anchor="middle" class="t t-s">有“标准答案”的数据</text><text x="106" y="192" text-anchor="middle" class="t t-s t-3">分类、预测房价</text>
    <g transform="translate(212 14)">
      <rect width="180" height="140" rx="12" class="f-surf2"/><text x="90" y="24" text-anchor="middle" class="t t-b t-ink">无监督学习</text>
      <ellipse cx="60" cy="80" rx="34" ry="30" class="st-c2 f-none dash"/><ellipse cx="130" cy="88" rx="34" ry="30" class="st-c4 f-none dash"/>
      <g class="f-c2"><circle cx="50" cy="70" r="5"/><circle cx="66" cy="84" r="5"/><circle cx="54" cy="94" r="5"/><circle cx="70" cy="66" r="5"/></g>
      <g class="f-c4"><circle cx="120" cy="80" r="5"/><circle cx="138" cy="96" r="5"/><circle cx="130" cy="74" r="5"/><circle cx="144" cy="84" r="5"/></g>
    </g>
    <text x="302" y="176" text-anchor="middle" class="t t-s">没有答案，自己找规律</text><text x="302" y="192" text-anchor="middle" class="t t-s t-3">用户分群、异常检测</text>
    <g transform="translate(408 14)">
      <rect width="180" height="140" rx="12" class="f-soft"/><text x="90" y="24" text-anchor="middle" class="t t-b t-acc">自监督学习</text>
      <text x="90" y="70" text-anchor="middle" class="t t-ink">床前明月<tspan class="t-b t-acc">［？］</tspan></text>
      <text x="90" y="100" text-anchor="middle" class="t t-s">答案就藏在数据里</text><text x="90" y="118" text-anchor="middle" class="t t-s">→ 光</text>
    </g>
    <text x="498" y="176" text-anchor="middle" class="t t-s">遮住一部分，让模型猜</text><text x="498" y="192" text-anchor="middle" class="t t-s t-3">大模型预训练 ← 关键</text>
    <g transform="translate(604 14)">
      <rect width="180" height="140" rx="12" class="f-surf2"/><text x="90" y="24" text-anchor="middle" class="t t-b t-ink">强化学习</text>
      <circle cx="56" cy="80" r="18" class="f-c4"/><text x="56" y="85" text-anchor="middle" class="t t-s t-w">AI</text>
      <text x="96" y="70" class="t t-s t-ok">+1 赢了 👍</text><text x="96" y="100" class="t t-s t-bad">−1 输了 👎</text>
    </g>
    <text x="694" y="176" text-anchor="middle" class="t t-s">试错 + 奖励</text><text x="694" y="192" text-anchor="middle" class="t t-s t-3">下棋、机器人、RLHF</text>
  </svg>
  <figcaption>四种学习方式，大模型的训练会把它们组合起来使用</figcaption>
</figure>
<div class="note tip"><b>为什么自监督学习是关键？</b>人工标注数据非常昂贵，而“遮住下一个词让模型猜”的数据可以从任何文本中自动生成，互联网上的全部文字都能变成训练题。这让训练万亿级 Token 的大模型成为可能。</div>`
    },
    {
      id: 'gd', title: '模型是怎么“学习”的：损失函数与梯度下降',
      html: `
<p>训练的本质是一个反复修正的过程：</p>
<ol class="steps">
  <li><b>预测</b>：用当前参数对一批数据做出预测；</li>
  <li><b>计算误差</b>：用<b>损失函数（Loss）</b>衡量预测和正确答案差多少；</li>
  <li><b>求梯度</b>：通过<b>反向传播</b>算出每个参数该往哪个方向调、调多少；</li>
  <li><b>更新参数</b>：沿着让误差变小的方向挪一小步（<b>梯度下降</b>），然后重复几百万次。</li>
</ol>
<div class="demo" data-demo="gradient"></div>
<div class="note tip"><b>形象理解</b>梯度下降就像蒙着眼睛下山：每一步都用脚感受哪个方向最陡，然后往下走一步。<b>学习率</b>就是步子大小：太小下山太慢，太大会跨过谷底甚至越走越高。真实模型是在几十亿维的“山地”中下山。</div>`
    },
    {
      id: 'train-infer', title: '训练与推理',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <rect x="16" y="20" width="176" height="180" rx="14" class="f-soft"/>
      <text x="104" y="46" text-anchor="middle" class="t t-b t-acc t-l">训练 Training</text>
      <g class="t t-s" text-anchor="middle"><text x="104" y="76">海量数据 + 上万张 GPU</text><text x="104" y="96">持续数周到数月</text><text x="104" y="116">成本可达数千万美元以上</text><text x="104" y="136">一次性：得到模型参数</text></g>
      <text x="104" y="176" text-anchor="middle" class="t t-s t-3">像“上学读书”</text>
      <path d="M196 110h12" class="st-ink3"/><path d="M204 105l6 5-6 5" class="st-ink3 f-none"/>
      <rect x="212" y="20" width="172" height="180" rx="14" class="f-oks"/>
      <text x="298" y="46" text-anchor="middle" class="t t-b t-ok t-l">推理 Inference</text>
      <g class="t t-s" text-anchor="middle"><text x="298" y="76">输入问题 → 输出回答</text><text x="298" y="96">每次几秒钟</text><text x="298" y="116">按 Token 计费</text><text x="298" y="136">每天被调用亿万次</text></g>
      <text x="298" y="176" text-anchor="middle" class="t t-s t-3">像“工作答题”</text>
    </svg>
    <figcaption>我们日常使用 AI，都是在“推理”阶段</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>训练</b>：调整模型参数的过程，只有模型厂商会做。训练完成后参数就固定了，这也是模型有“知识截止日期”的原因：它不知道训练之后发生的事。</li>
      <li><b>推理</b>：使用训练好的模型生成结果。你和 ChatGPT 聊天、用即梦画图，都是推理。推理时<b>不会</b>改变模型参数，所以模型不会因为你和它聊天而“学会”新知识（除非产品额外做了记忆功能）。</li>
      <li><b>微调</b>：介于两者之间，用少量特定数据在已有模型基础上继续训练，成本比从头训练低得多。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'overfit', title: '过拟合与泛化',
      html: `
<div class="kp rev">
  <figure class="fig">
    <svg viewBox="0 0 400 200">
      <rect width="400" height="200" class="f-surf"/>
      <g transform="translate(10 10)">
        <rect width="120" height="150" rx="8" class="f-surf2"/>
        <g class="f-acc"><circle cx="20" cy="120" r="4"/><circle cx="35" cy="100" r="4"/><circle cx="50" cy="105" r="4"/><circle cx="65" cy="80" r="4"/><circle cx="80" cy="70" r="4"/><circle cx="95" cy="50" r="4"/><circle cx="105" cy="45" r="4"/></g>
        <path d="M10 95H112" class="st-bad" stroke-width="2"/>
        <text x="60" y="174" text-anchor="middle" class="t t-b t-ink">欠拟合</text><text x="60" y="188" text-anchor="middle" class="t t-s">太简单，没学会</text>
      </g>
      <g transform="translate(140 10)">
        <rect width="120" height="150" rx="8" class="f-oks"/>
        <g class="f-acc"><circle cx="20" cy="120" r="4"/><circle cx="35" cy="100" r="4"/><circle cx="50" cy="105" r="4"/><circle cx="65" cy="80" r="4"/><circle cx="80" cy="70" r="4"/><circle cx="95" cy="50" r="4"/><circle cx="105" cy="45" r="4"/></g>
        <path d="M12 124 C 50 100, 70 80, 112 40" class="st-ok f-none" stroke-width="2.4"/>
        <text x="60" y="174" text-anchor="middle" class="t t-b t-ok">刚刚好</text><text x="60" y="188" text-anchor="middle" class="t t-s">抓住规律</text>
      </g>
      <g transform="translate(270 10)">
        <rect width="120" height="150" rx="8" class="f-surf2"/>
        <g class="f-acc"><circle cx="20" cy="120" r="4"/><circle cx="35" cy="100" r="4"/><circle cx="50" cy="105" r="4"/><circle cx="65" cy="80" r="4"/><circle cx="80" cy="70" r="4"/><circle cx="95" cy="50" r="4"/><circle cx="105" cy="45" r="4"/></g>
        <path d="M14 126 L20 120 C 28 90, 30 96, 35 100 C 42 112, 46 112, 50 105 C 56 70, 60 76, 65 80 C 70 86, 76 60, 80 70 C 86 84, 90 40, 95 50 L105 45 L112 20" class="st-bad f-none" stroke-width="2"/>
        <text x="60" y="174" text-anchor="middle" class="t t-b t-bad">过拟合</text><text x="60" y="188" text-anchor="middle" class="t t-s">死记硬背</text>
      </g>
    </svg>
    <figcaption>好的模型要能“举一反三”，而不是“背答案”</figcaption>
  </figure>
  <div class="txt">
    <p><b>过拟合</b>：模型把训练数据背得滚瓜烂熟，连噪声也记住了，但遇到新数据就表现很差，就像只会背题、不会做新题的学生。</p>
    <p><b>泛化</b>：在没见过的数据上也能表现良好，这才是训练的真正目标。</p>
    <p>防止过拟合的常见方法：使用更多、更多样的数据；把数据分成训练集、验证集和测试集，用模型没见过的数据评估效果；正则化、提前停止训练等技巧。</p>
    <div class="note warn"><b>AI 绘画中的过拟合</b>训练 LoRA 时步数过多，生成的图会和训练图几乎一模一样、换不了姿势和背景，这就是过拟合。</div>
  </div>
</div>`
    }
  ]
});
