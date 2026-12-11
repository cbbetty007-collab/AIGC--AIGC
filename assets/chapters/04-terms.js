CHAPTERS.push({
  id: 'terms', num: '04', title: 'AI 相关术语概念', en: 'Key Terms & Concepts', color: '#e2508f',
  summary: '38 张可翻转的术语卡片、术语关系图，以及参数规模、精度、量化等常见数字的含义。',
  intro: 'AI 领域新词层出不穷：Token、RAG、Agent、LoRA、MoE、MCP……这一章把高频术语做成<b>可以翻面的记忆卡片</b>，先看词猜意思，再翻面核对，学习效果更好。',
  sections: [
    {
      id: 'cards', title: '术语记忆卡片',
      html: `<div class="demo" data-demo="flashcards"></div>`
    },
    {
      id: 'relation', title: '术语之间的关系',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 330">
    <rect width="800" height="330" class="f-surf"/>
    <defs><marker id="tm-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="t t-b t-ink"><text x="110" y="24" text-anchor="middle">造模型</text><text x="400" y="24" text-anchor="middle">模型本身</text><text x="690" y="24" text-anchor="middle">用模型</text></g>
    <g class="st-ink3 f-none" marker-end="url(#tm-ar)" stroke-width="1.4">
      <path d="M180 70 H 320"/><path d="M180 140 H 320"/><path d="M180 210 H 320"/>
      <path d="M480 100 H 610"/><path d="M480 160 H 610"/><path d="M480 220 H 610"/><path d="M480 280 H 610"/>
    </g>
    <g text-anchor="middle">
      <rect x="40" y="50" width="140" height="40" rx="10" class="f-c3"/><text x="110" y="75" class="t t-b t-w">数据 + 算力</text>
      <rect x="40" y="120" width="140" height="40" rx="10" class="f-c3"/><text x="110" y="145" class="t t-b t-w">预训练 → 微调</text>
      <rect x="40" y="190" width="140" height="40" rx="10" class="f-c3"/><text x="110" y="215" class="t t-b t-w">RLHF 对齐 · 蒸馏</text>
      <rect x="320" y="50" width="160" height="250" rx="16" class="f-soft st-acc"/>
      <text x="400" y="80" class="t t-b t-acc t-l">大模型 LLM</text>
      <g class="t t-s"><text x="400" y="108">Transformer 架构</text><text x="400" y="130">参数（如 70B）</text><text x="400" y="152">Token · 上下文窗口</text><text x="400" y="174">Embedding 向量</text><text x="400" y="196">MoE · 多模态</text><text x="400" y="218">推理模型 · 思维链</text><text x="400" y="240">开源 / 闭源</text><text x="400" y="262">量化（如 4bit）</text></g>
      <rect x="610" y="80" width="160" height="40" rx="10" class="f-c2"/><text x="690" y="105" class="t t-b t-w">提示词 · 温度</text>
      <rect x="610" y="140" width="160" height="40" rx="10" class="f-c2"/><text x="690" y="165" class="t t-b t-w">RAG · 向量数据库</text>
      <rect x="610" y="200" width="160" height="40" rx="10" class="f-c2"/><text x="690" y="225" class="t t-b t-w">函数调用 · MCP</text>
      <rect x="610" y="260" width="160" height="40" rx="10" class="f-c4"/><text x="690" y="285" class="t t-b t-w">智能体 Agent</text>
    </g>
    <text x="400" y="322" text-anchor="middle" class="t t-s t-3">问题：幻觉 · 偏见 · 知识截止 · 安全　→ 对应解决方向：RAG、对齐、联网、审核</text>
  </svg>
  <figcaption>按“造模型 → 模型本身 → 用模型”三段来记，术语就不再零散</figcaption>
</figure>`
    },
    {
      id: 'numbers', title: '读懂模型的“数字”',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>写法</th><th>含义</th><th>例子与理解</th></tr>
<tr><td>7B / 70B / 671B</td><td>参数量，B = Billion（十亿）</td><td>7B ≈ 70 亿参数。参数越多通常能力越强，但需要的显存和算力也越多</td></tr>
<tr><td>A37B / 激活参数</td><td>MoE 模型每次实际参与计算的参数量</td><td>“671B 总参数，37B 激活”：知识量大，但推理成本接近 37B 模型</td></tr>
<tr><td>128K / 1M 上下文</td><td>上下文窗口长度，K = 千，M = 百万 Token</td><td>128K Token 约等于一本 20 万字左右的中文书（粗略估算）</td></tr>
<tr><td>FP16 / BF16 / INT8 / 4bit</td><td>每个参数用多少位存储（精度）</td><td>精度越低，模型越小越快，但可能略损效果</td></tr>
<tr><td>量化 Quantization</td><td>把高精度参数压缩为低精度</td><td>7B 模型 FP16 约需 14GB 显存，4bit 量化后约 4–5GB，普通电脑也能跑</td></tr>
<tr><td>$ / 百万 Token</td><td>API 价格，输入和输出通常分开计价</td><td>输出 Token 一般比输入贵；推理模型的“思考”Token 也要计费</td></tr>
<tr><td>Tokens/s</td><td>生成速度，每秒输出多少 Token</td><td>影响等待时间，本地部署时尤其明显</td></tr>
<tr><td>知识截止日期</td><td>训练数据的截止时间</td><td>之后发生的事模型不知道，除非联网搜索</td></tr>
</table></div>
<div class="note tip"><b>估算本地部署所需显存的经验公式</b>显存（GB）≈ 参数量（B）× 每参数字节数 × 1.2。例如 14B 模型 4bit 量化：14 × 0.5 × 1.2 ≈ 8.4GB。</div>`
    }
  ]
});
