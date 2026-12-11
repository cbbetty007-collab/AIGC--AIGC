CHAPTERS.push({
  id: 'llm', num: '03', title: '大模型原理', en: 'How Large Language Models Work', color: '#4a63f5',
  summary: 'Token、向量、注意力、预测下一个词、温度、训练三阶段、上下文窗口、推理模型、幻觉、MoE 与多模态。',
  intro: '大语言模型（LLM）看起来像在“思考”，本质上却在做一件很朴素的事：<b>根据前文，预测下一个最可能出现的词</b>。这一章通过 5 个互动演示，带你从输入到输出走一遍大模型的内部流程。',
  sections: [
    {
      id: 'overview', title: '一句话经过大模型的旅程',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 190">
    <rect width="800" height="190" class="f-surf"/>
    <defs><marker id="llm-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="st-ink3 f-none" marker-end="url(#llm-ar)"><path d="M130 80h26"/><path d="M262 80h26"/><path d="M394 80h26"/><path d="M546 80h26"/><path d="M678 80h26"/></g>
    <g text-anchor="middle">
      <rect x="16" y="50" width="114" height="60" rx="10" class="f-surf2 st"/><text x="73" y="76" class="t t-b t-ink">输入文字</text><text x="73" y="96" class="t t-s">“床前明月”</text>
      <rect x="160" y="50" width="102" height="60" rx="10" class="f-c3"/><text x="211" y="76" class="t t-b t-w">① 分词</text><text x="211" y="96" class="t t-s t-w">切成 Token</text>
      <rect x="292" y="50" width="102" height="60" rx="10" class="f-c2"/><text x="343" y="76" class="t t-b t-w">② 向量化</text><text x="343" y="96" class="t t-s t-w">变成数字</text>
      <rect x="424" y="40" width="122" height="80" rx="10" class="f-acc"/><text x="485" y="70" class="t t-b t-w">③ Transformer</text><text x="485" y="90" class="t t-s t-w">注意力 × N 层</text><text x="485" y="106" class="t t-s t-w">理解上下文</text>
      <rect x="576" y="50" width="102" height="60" rx="10" class="f-c4"/><text x="627" y="76" class="t t-b t-w">④ 概率分布</text><text x="627" y="96" class="t t-s t-w">光 82% 亮 6%…</text>
      <rect x="708" y="50" width="76" height="60" rx="10" class="f-ok"/><text x="746" y="76" class="t t-b t-w">⑤ 采样</text><text x="746" y="96" class="t t-s t-w">“光”</text>
    </g>
    <path d="M746 116 V 150 H 73 V 116" class="st-c4 f-none dash" stroke-width="1.6" marker-end="url(#llm-ar)"/>
    <text x="410" y="170" text-anchor="middle" class="t t-s t-c4">把“光”接到末尾，再预测下一个词……循环往复，直到生成结束（自回归生成）</text>
  </svg>
  <figcaption>大模型逐字（Token）“写”出回答，这就是 AI 回复时文字一个个蹦出来的原因</figcaption>
</figure>
<p>下面按这五个步骤逐一拆解。</p>`
    },
    {
      id: 'token', title: 'Token：模型阅读的最小单位',
      html: `
<div class="demo" data-demo="tokenizer"></div>
<div class="note tip"><b>Token 为什么重要？</b>① <b>计费</b>：API 按输入和输出的 Token 数收费；② <b>长度限制</b>：上下文窗口按 Token 计算；③ <b>能力边界</b>：模型看到的是 Token 而不是单个字母，所以早期模型数不清“strawberry 里有几个 r”。</div>`
    },
    {
      id: 'embedding', title: '向量（Embedding）：把意思变成数字',
      html: `
<p>计算机只会处理数字。每个 Token 会被映射成一串几百到几千维的数字，叫做<b>向量（Embedding）</b>。神奇之处在于：训练之后，<b>意思相近的词，向量在空间中也靠得近</b>。</p>
<div class="demo" data-demo="embedding"></div>`
    },
    {
      id: 'attention', title: 'Transformer 与注意力机制',
      html: `
<div class="demo" data-demo="attention"></div>
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 270">
      <rect width="400" height="270" class="f-surf"/>
      <rect x="110" y="20" width="180" height="200" rx="14" class="f-soft st-acc"/>
      <text x="300" y="36" class="t t-s t-acc t-b">× N 层</text>
      <rect x="130" y="40" width="140" height="40" rx="8" class="f-acc"/><text x="200" y="65" text-anchor="middle" class="t t-b t-w">自注意力</text>
      <rect x="130" y="96" width="140" height="28" rx="8" class="f-surf st"/><text x="200" y="115" text-anchor="middle" class="t t-s">残差 + 归一化</text>
      <rect x="130" y="138" width="140" height="40" rx="8" class="f-c2"/><text x="200" y="163" text-anchor="middle" class="t t-b t-w">前馈网络</text>
      <rect x="130" y="186" width="140" height="24" rx="8" class="f-surf st"/><text x="200" y="203" text-anchor="middle" class="t t-s">残差 + 归一化</text>
      <rect x="130" y="236" width="140" height="26" rx="8" class="f-c3"/><text x="200" y="254" text-anchor="middle" class="t t-s t-w">Token 向量 + 位置信息</text>
      <path d="M200 236v-16" class="st-ink3"/>
      <g class="t t-s"><text x="20" y="64">词与词之间</text><text x="20" y="80">互相“交流”</text><text x="20" y="160">每个词独立</text><text x="20" y="176">“消化”信息</text></g>
    </svg>
    <figcaption>Transformer 的基本模块：注意力层负责“联系上下文”，前馈层负责“加工与记忆知识”</figcaption>
  </figure>
  <div class="txt">
    <p>2017 年之前，处理文本的主流模型（RNN）要一个字一个字顺序读，读到后面就忘了前面，也无法并行训练。</p>
    <p><b>Transformer</b> 用<b>自注意力机制</b>让每个词同时“看到”句子中所有其他词，并计算彼此的关联程度。这带来两个巨大优势：</p>
    <ul>
      <li><b>长距离理解</b>：相隔很远的词也能直接建立联系；</li>
      <li><b>并行计算</b>：可以充分利用 GPU，训练超大规模模型。</li>
    </ul>
    <p>GPT、Claude、Gemini、DeepSeek、通义千问……几乎所有大语言模型都基于 Transformer。它也被用在图像（ViT）、视频（DiT）和语音模型中。</p>
  </div>
</div>`
    },
    {
      id: 'next', title: '预测下一个词，以及“温度”',
      html: `
<div class="demo" data-demo="nexttoken"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>参数</th><th>作用</th><th>建议取值</th></tr>
<tr><td>Temperature 温度</td><td>调整概率分布的“平坦度”。越低越确定，越高越随机</td><td>代码/数学/信息提取 0–0.3；日常对话 0.7 左右；创意写作 0.9–1.2</td></tr>
<tr><td>Top-p 核采样</td><td>只在累积概率达到 p 的候选词中抽取，砍掉“长尾”中不靠谱的词</td><td>0.9–0.95，一般与温度二选一调整</td></tr>
<tr><td>Top-k</td><td>只在概率最高的 k 个词中抽取</td><td>常见 40–50</td></tr>
<tr><td>Max tokens</td><td>限制最多生成多少 Token</td><td>按需设定，避免输出过长被截断</td></tr>
</table></div>`
    },
    {
      id: 'stages', title: '大模型是怎样炼成的：训练三阶段',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 230">
    <rect width="800" height="230" class="f-surf"/>
    <g>
      <rect x="20" y="30" width="230" height="140" rx="14" class="f-c3" opacity=".14"/><rect x="20" y="30" width="230" height="140" rx="14" class="st-c3 f-none"/>
      <text x="135" y="58" text-anchor="middle" class="t t-b t-ink t-l">① 预训练</text>
      <g class="t t-s" text-anchor="middle"><text x="135" y="84">数据：万亿级 Token 的网页、书籍、代码</text><text x="135" y="104">任务：预测下一个词</text><text x="135" y="124">结果：“基座模型”，博学但不会对话</text></g>
      <text x="135" y="156" text-anchor="middle" class="t t-s t-3">占总成本 90% 以上</text>
      <rect x="285" y="30" width="230" height="140" rx="14" class="f-acc" opacity=".12"/><rect x="285" y="30" width="230" height="140" rx="14" class="st-acc f-none"/>
      <text x="400" y="58" text-anchor="middle" class="t t-b t-ink t-l">② 指令微调 SFT</text>
      <g class="t t-s" text-anchor="middle"><text x="400" y="84">数据：数万到数百万条高质量问答示范</text><text x="400" y="104">任务：学会听指令、按格式回答</text><text x="400" y="124">结果：会对话的助手</text></g>
      <rect x="550" y="30" width="230" height="140" rx="14" class="f-c2" opacity=".12"/><rect x="550" y="30" width="230" height="140" rx="14" class="st-c2 f-none"/>
      <text x="665" y="58" text-anchor="middle" class="t t-b t-ink t-l">③ 偏好对齐 RLHF</text>
      <g class="t t-s" text-anchor="middle"><text x="665" y="84">数据：人类对多个回答的排序</text><text x="665" y="104">任务：强化学习，倾向人类更喜欢的回答</text><text x="665" y="124">结果：更有用、更安全、更诚实</text></g>
      <path d="M250 100h35M515 100h35" class="st-ink3"/>
    </g>
    <text x="400" y="200" text-anchor="middle" class="t t-s">推理模型还会再加一步：用可验证的题目（数学、代码）做大规模强化学习，让模型学会“长时间思考”</text>
  </svg>
  <figcaption>从“读万卷书”到“懂礼貌会做事”</figcaption>
</figure>
<div class="note tip"><b>形象比喻</b>预训练像通读了整个图书馆的学生，什么都知道一点，但只会“接着往下写”；指令微调像岗前培训，学会了怎样回答问题；对齐像职业素养训练，懂得什么该说、什么不该说、怎么说更好。</div>`
    },
    {
      id: 'context', title: '上下文窗口与“记忆”',
      html: `
<div class="demo" data-demo="context"></div>
<div class="note tip"><b>大模型本身没有记忆</b>每次对话，产品都会把之前的聊天记录重新发给模型。所谓“记忆功能”，是产品把你的偏好单独存起来，在新对话开始时自动塞进提示词里。</div>`
    },
    {
      id: 'scale', title: '规模、涌现与推理模型',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 230">
      <rect width="400" height="230" class="f-surf"/>
      <path d="M40 200H380M40 200V20" class="st-ink3"/>
      <text x="210" y="222" text-anchor="middle" class="t t-s">模型规模（参数、数据、算力）→</text>
      <text x="16" y="110" text-anchor="middle" class="t t-s" transform="rotate(-90 16 110)">能力</text>
      <path d="M40 190 C 120 186, 180 180, 220 160 S 300 60, 370 40" class="st-acc f-none" stroke-width="2.5"/>
      <path d="M40 196 L 230 194 C 250 194, 252 120, 270 100 L 370 80" class="st-c4 f-none" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="255" cy="140" r="16" class="st-c4 f-none"/><text x="276" y="160" class="t t-s t-c4">涌现：突然“会了”</text>
      <g class="t t-s"><rect x="60" y="30" width="12" height="3" class="f-acc"/><text x="78" y="35">整体能力（平滑提升）</text><rect x="60" y="48" width="12" height="3" class="f-c4"/><text x="78" y="53">某些特定能力（多步推理等）</text></g>
    </svg>
    <figcaption>缩放定律与涌现能力（示意）</figcaption>
  </figure>
  <div class="txt">
    <h4>涌现能力</h4>
    <p>研究者观察到，某些能力（如多步推理、写代码、理解比喻）在小模型上几乎没有，规模超过某个门槛后突然出现。这被称为<b>涌现</b>（学术界对其是否“真的突变”仍有争论）。</p>
    <h4>推理模型：先想再答</h4>
    <p>2024 年起，OpenAI o1、DeepSeek-R1 等<b>推理模型</b>出现。它们在回答前会生成一段很长的“思考过程”（思维链），尝试不同思路、自我检查、纠正错误，再给出最终答案。</p>
    <ul>
      <li>优势：数学、编程、逻辑分析、复杂规划明显更强；</li>
      <li>代价：更慢、消耗更多 Token；简单问题用它反而浪费。</li>
    </ul>
    <p>这代表了一种新的扩展方向：除了把模型做大（训练时扩展），还可以让模型<b>想得更久（推理时扩展）</b>。</p>
  </div>
</div>`
    },
    {
      id: 'hallucination', title: '幻觉：为什么 AI 会一本正经地胡说',
      html: `
<div class="kp rev">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <rect x="16" y="20" width="250" height="44" rx="12" class="f-surf2"/><text x="28" y="47" class="t t-ink">推荐 3 篇关于 AIGC 版权的论文</text>
      <rect x="60" y="76" width="324" height="104" rx="12" class="f-soft"/>
      <text x="74" y="100" class="t t-s t-ink">1.《生成式人工智能的著作权问题研究》</text><text x="74" y="116" class="t t-s t-3">　 张某某，法学研究，2023 ✅ 看起来很真</text>
      <text x="74" y="140" class="t t-s t-ink">2.《AIGC 版权归属的比较法分析》</text><text x="74" y="156" class="t t-s t-bad">　 李某某，2024 ❌ 根本不存在</text>
      <text x="74" y="174" class="t t-s t-3">格式标准、语气自信，真假难辨</text>
      <text x="16" y="208" class="t t-s">模型生成的是“像论文引用的文字”，而不是从数据库里查出来的引用</text>
    </svg>
    <figcaption>幻觉往往出现在具体的数字、人名、引用、链接上</figcaption>
  </figure>
  <div class="txt">
    <h4>为什么会产生幻觉</h4>
    <ul>
      <li>模型的目标是生成<b>“看起来合理”</b>的文字，而不是<b>“保证正确”</b>的文字；</li>
      <li>知识以统计规律的形式“压缩”在参数中，不是精确存储的数据库；</li>
      <li>遇到不知道的问题，模型倾向于“编一个”而不是说“不知道”；</li>
      <li>知识有截止日期，训练后发生的事它不知道。</li>
    </ul>
    <h4>怎样减少幻觉</h4>
    <ul>
      <li>开启<b>联网搜索</b>或使用 <b>RAG</b>，让模型基于真实资料回答；</li>
      <li>在提示词中要求：“不确定就说不知道，并标注信息来源”；</li>
      <li>对数字、引用、法律医疗等关键信息<b>人工核查</b>；</li>
      <li>让模型逐步推理，或换一个模型交叉验证。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'moe', title: '多模态与混合专家（MoE）',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <text x="16" y="24" class="t t-b t-ink">混合专家 MoE</text>
      <rect x="16" y="90" width="60" height="36" rx="8" class="f-c3"/><text x="46" y="113" text-anchor="middle" class="t t-s t-w">Token</text>
      <rect x="100" y="86" width="60" height="44" rx="8" class="f-c4"/><text x="130" y="105" text-anchor="middle" class="t t-s t-w">路由器</text><text x="130" y="120" text-anchor="middle" class="t t-s t-w">选专家</text>
      <path d="M76 108h24" class="st-ink3"/>
      <g>
        <rect x="200" y="30" width="80" height="26" rx="6" class="f-surf2 st"/><text x="240" y="48" text-anchor="middle" class="t t-s">专家 1</text>
        <rect x="200" y="62" width="80" height="26" rx="6" class="f-acc"/><text x="240" y="80" text-anchor="middle" class="t t-s t-w">专家 2 ✓</text>
        <rect x="200" y="94" width="80" height="26" rx="6" class="f-surf2 st"/><text x="240" y="112" text-anchor="middle" class="t t-s">专家 3</text>
        <rect x="200" y="126" width="80" height="26" rx="6" class="f-acc"/><text x="240" y="144" text-anchor="middle" class="t t-s t-w">专家 4 ✓</text>
        <rect x="200" y="158" width="80" height="26" rx="6" class="f-surf2 st"/><text x="240" y="176" text-anchor="middle" class="t t-s">专家 … N</text>
      </g>
      <path d="M160 108L200 75M160 108L200 139" class="st-acc" stroke-width="2"/>
      <path d="M160 108L200 43M160 108L200 107M160 108L200 171" class="st dash"/>
      <text x="292" y="100" class="t t-s">每个 Token</text><text x="292" y="116" class="t t-s">只激活少数专家</text>
      <text x="16" y="206" class="t t-s">总参数很大（知识多），每次计算量很小（便宜、快）</text>
    </svg>
    <figcaption>MoE 让模型“人多但不同时干活”</figcaption>
  </figure>
  <div class="txt">
    <h4>多模态</h4>
    <p>早期的大模型只能处理文字。<b>多模态模型</b>可以同时理解图片、音频、视频，甚至直接生成图像和语音。你可以拍一张冰箱照片问“今晚能做什么菜”，或者和 AI 实时语音对话。</p>
    <p>常见做法是用专门的编码器把图像、音频转换成和文字类似的 Token 向量，再交给同一个 Transformer 统一处理。</p>
    <h4>混合专家 MoE</h4>
    <p>模型内部有许多“专家”子网络，路由器为每个 Token 挑选最合适的少数几个专家来处理。比如 DeepSeek-V3 总参数约 6710 亿，但每个 Token 只激活约 370 亿。这让超大模型的训练和使用成本大幅下降，已成为许多前沿模型采用的架构。</p>
  </div>
</div>`
    }
  ]
});
