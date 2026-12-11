CHAPTERS.push({
  id: 'text', num: '07', title: 'AI 生成文档与文本', en: 'AI for Writing & Documents', color: '#4a63f5',
  summary: '写作、总结长文档、做 PPT、处理表格数据、翻译、深度研究，以及使用时的注意事项。',
  intro: '文本是大模型最成熟的能力。从写一封邮件到读完一本 300 页的报告，从做 PPT 到分析 Excel，AI 已经成为办公和学习的高效助手。关键是知道<b>每类任务的正确用法和边界</b>。',
  sections: [
    {
      id: 'what', title: 'AI 文本能力一览',
      html: `
<div class="cards3">
  <div class="mini"><h5>✍ 写作</h5><p>邮件、方案、文案、公众号文章、小说、演讲稿、简历。最适合出初稿和多版本备选。</p></div>
  <div class="mini"><h5>📄 阅读与总结</h5><p>长报告、论文、合同、会议记录：提取要点、对比差异、回答具体问题。</p></div>
  <div class="mini"><h5>📊 PPT 与排版</h5><p>从主题或文档生成大纲和幻灯片，自动配图和排版。</p></div>
  <div class="mini"><h5>📈 表格与数据</h5><p>写公式、清洗数据、做统计分析、画图表，用自然语言提问数据。</p></div>
  <div class="mini"><h5>🌐 翻译与本地化</h5><p>多语言互译，并能按语境、行业术语和目标读者调整措辞。</p></div>
  <div class="mini"><h5>🔎 深度研究</h5><p>联网搜索数十上百个网页，整理成带引用的研究报告。</p></div>
</div>`
    },
    {
      id: 'writing', title: '用 AI 写作的工作流',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 170">
    <rect width="800" height="170" class="f-surf"/>
    <defs><marker id="tx-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="st-ink3" marker-end="url(#tx-ar)"><path d="M140 70h24"/><path d="M290 70h24"/><path d="M440 70h24"/><path d="M590 70h24"/></g>
    <g text-anchor="middle">
      <rect x="16" y="40" width="124" height="60" rx="10" class="f-c3"/><text x="78" y="66" class="t t-b t-w">① 明确目标</text><text x="78" y="86" class="t t-s t-w">读者、目的、篇幅</text>
      <rect x="166" y="40" width="124" height="60" rx="10" class="f-acc"/><text x="228" y="66" class="t t-b t-w">② 生成大纲</text><text x="228" y="86" class="t t-s t-w">人确认结构</text>
      <rect x="316" y="40" width="124" height="60" rx="10" class="f-acc"/><text x="378" y="66" class="t t-b t-w">③ 分段撰写</text><text x="378" y="86" class="t t-s t-w">补充真实素材</text>
      <rect x="466" y="40" width="124" height="60" rx="10" class="f-c2"/><text x="528" y="66" class="t t-b t-w">④ 人工改写</text><text x="528" y="86" class="t t-s t-w">加入观点与经历</text>
      <rect x="616" y="40" width="168" height="60" rx="10" class="f-ok"/><text x="700" y="66" class="t t-b t-w">⑤ 核查 + 润色</text><text x="700" y="86" class="t t-s t-w">事实、数据、语气统一</text>
    </g>
    <text x="400" y="140" text-anchor="middle" class="t t-s t-3">“大纲先行”比“一次生成全文”效果好得多：结构对了，内容才不会跑偏</text>
  </svg>
  <figcaption>人负责方向和真实性，AI 负责速度和变体</figcaption>
</figure>
<div class="note tip"><b>让文章“有人味”</b>AI 写出的文字常常四平八稳、套话多。加入<b>你自己的真实经历、具体数据、独特观点</b>，并要求 AI “用短句、少用排比和总结句”，读起来会自然很多。</div>`
    },
    {
      id: 'long', title: '读长文档：总结、问答与对比',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <g><rect x="20" y="30" width="70" height="90" rx="6" class="f-surf2 st"/><rect x="28" y="22" width="70" height="90" rx="6" class="f-surf2 st"/><rect x="36" y="14" width="70" height="90" rx="6" class="f-surf st"/>
      <g class="f-line"><rect x="44" y="26" width="54" height="5" rx="2"/><rect x="44" y="36" width="50" height="5" rx="2"/><rect x="44" y="46" width="54" height="5" rx="2"/><rect x="44" y="56" width="44" height="5" rx="2"/><rect x="44" y="66" width="54" height="5" rx="2"/></g>
      <text x="64" y="140" text-anchor="middle" class="t t-s">300 页 PDF</text></g>
      <path d="M116 64h40" class="st-ink3"/><path d="M150 59l6 5-6 5" class="st-ink3 f-none"/>
      <rect x="166" y="14" width="218" height="110" rx="10" class="f-soft"/>
      <g class="t t-s"><text x="178" y="36" class="t t-b t-acc">📌 核心结论（3 条）</text><text x="178" y="56">1. 市场规模同比增长 34%…</text><text x="178" y="74">2. 主要风险在于…</text><text x="178" y="92">3. 建议优先布局…</text><text x="178" y="112" class="t t-s t-3">（第 12、47、203 页）</text></g>
      <text x="20" y="170" class="t t-b t-ink">好用的提问方式</text>
      <text x="20" y="190" class="t t-s">“用 5 条要点总结，并标注每条对应的页码”</text>
      <text x="20" y="208" class="t t-s">“这份合同里，对甲方不利的条款有哪些？逐条引用原文”</text>
    </svg>
    <figcaption>要求标注出处，便于快速核对</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>先总后分</b>：先让 AI 概括全文结构，再针对感兴趣的部分追问；</li>
      <li><b>要求引用原文</b>：让 AI 给出页码或原句，避免它“脑补”；</li>
      <li><b>多文档对比</b>：上传两版合同或三份竞品报告，让 AI 用表格列出差异；</li>
      <li><b>注意长度极限</b>：文件超过上下文窗口时，部分内容可能被截断或只被粗略处理，重要文档要分章节处理；</li>
      <li><b>扫描件</b>：图片格式的 PDF 需要模型具备 OCR/视觉能力，识别可能出错。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'ppt', title: 'AI 做 PPT',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 200">
    <rect width="800" height="200" class="f-surf"/>
    <g transform="translate(20 30)">
      <rect width="160" height="110" rx="10" class="f-surf2 st"/><text x="80" y="30" text-anchor="middle" class="t t-b t-ink">输入</text>
      <text x="80" y="56" text-anchor="middle" class="t t-s">一句主题 / 一份文档</text><text x="80" y="76" text-anchor="middle" class="t t-s">/ 一个网页链接</text>
    </g>
    <path d="M186 85h30" class="st-ink3"/><path d="M210 80l6 5-6 5" class="st-ink3 f-none"/>
    <g transform="translate(222 30)">
      <rect width="160" height="110" rx="10" class="f-soft"/><text x="80" y="30" text-anchor="middle" class="t t-b t-acc">生成大纲</text>
      <g class="t t-s"><text x="20" y="54">1. 背景与问题</text><text x="20" y="72">2. 解决方案</text><text x="20" y="90">3. 实施计划…</text></g>
    </g>
    <path d="M388 85h30" class="st-ink3"/><path d="M412 80l6 5-6 5" class="st-ink3 f-none"/>
    <g transform="translate(424 30)">
      <rect width="160" height="110" rx="10" class="f-surf2"/>
      <rect x="12" y="12" width="64" height="40" rx="4" class="f-acc"/><rect x="84" y="12" width="64" height="40" rx="4" class="f-surf st"/><rect x="12" y="58" width="64" height="40" rx="4" class="f-surf st"/><rect x="84" y="58" width="64" height="40" rx="4" class="f-c4" opacity=".6"/>
    </g>
    <text x="504" y="160" text-anchor="middle" class="t t-s">套用模板、自动配图排版</text>
    <path d="M590 85h30" class="st-ink3"/><path d="M614 80l6 5-6 5" class="st-ink3 f-none"/>
    <g transform="translate(626 30)">
      <rect width="154" height="110" rx="10" class="f-oks"/><text x="77" y="30" text-anchor="middle" class="t t-b t-ok">人工调整</text>
      <g class="t t-s" text-anchor="middle"><text x="77" y="56">替换真实数据</text><text x="77" y="74">统一品牌视觉</text><text x="77" y="92">导出 PPTX/PDF</text></g>
    </g>
  </svg>
  <figcaption>AI 生成 PPT 的典型流程</figcaption>
</figure>
<p>常见工具包括 Gamma、Kimi PPT 助手、WPS AI、AiPPT、讯飞智文等，部分通用 AI 助手也可以直接生成可编辑的演示文稿。<b>建议先让 AI 生成并确认大纲，再生成页面</b>；生成后重点检查数据准确性和配图是否贴切。</p>`
    },
    {
      id: 'data', title: '表格与数据分析',
      html: `
<div class="kp rev">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <rect x="16" y="16" width="368" height="36" rx="10" class="f-surf2"/><text x="28" y="39" class="t t-ink">“按月统计各区域销售额，找出增长最快的区域并画折线图”</text>
      <rect x="16" y="64" width="170" height="140" rx="8" class="f-surf st"/>
      <g class="t t-s"><rect x="16" y="64" width="170" height="22" rx="8" class="f-surf2"/><text x="24" y="79" class="t t-s t-b t-ink">区域　1月　2月　3月</text><text x="24" y="102">华东　120　135　160</text><text x="24" y="122">华南　 98　110　152</text><text x="24" y="142">华北　 87　 90　 95</text><text x="24" y="168" class="t t-s t-ok">增长最快：华南 +55%</text></g>
      <rect x="198" y="64" width="186" height="140" rx="8" class="f-surf st"/>
      <path d="M214 180H370M214 180V80" class="st-ink3"/>
      <path d="M220 150L290 138L360 112" class="st-acc f-none" stroke-width="2"/><path d="M220 162L290 152L360 114" class="st-c4 f-none" stroke-width="2.4"/><path d="M220 168L290 166L360 160" class="st-c3 f-none" stroke-width="2"/>
      <g class="t t-s"><text x="300" y="98" class="t t-s t-c4">华南</text></g>
    </svg>
    <figcaption>用自然语言提问，AI 写代码完成计算并画图</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>写公式</b>：“在 Excel 里根据 B 列日期计算是星期几”，AI 直接给出公式；</li>
      <li><b>数据分析</b>：上传表格后，具备代码执行能力的 AI 会自动写 Python 代码进行计算、统计和绘图，结果更可靠；</li>
      <li><b>数据清洗</b>：统一日期格式、拆分地址、去除重复、补全缺失值；</li>
      <li><b>报告生成</b>：根据分析结果写出结论和建议。</li>
    </ul>
    <div class="note warn"><b>数字一定要核对</b>不执行代码、只靠“看”的 AI 在做加总、计数时很容易算错。优先使用能运行代码的数据分析功能，并抽查关键数字。</div>
  </div>
</div>`
    },
    {
      id: 'research', title: '翻译与深度研究',
      html: `
<div class="cards3">
  <div class="mini"><h5>🌐 AI 翻译的优势</h5><p>理解上下文，能根据语气、行业和读者调整措辞。可以要求“意译，像当地人写的”或“保留专业术语，附术语表”。</p></div>
  <div class="mini"><h5>⚠ 翻译要注意</h5><p>法律、医疗、合同等正式场景必须由专业人员审校；人名、数字、单位容易出错；文化梗需要本地化而不是直译。</p></div>
  <div class="mini"><h5>🔎 深度研究</h5><p>许多 AI 助手提供“深度研究”模式：自动拆解问题、多轮搜索、阅读大量网页，最后输出带引用的长报告，适合行业调研、竞品分析、文献综述。</p></div>
  <div class="mini"><h5>✅ 研究要核查</h5><p>逐条点开引用链接，确认来源可靠、原文确实这么说；注意信息的发布时间。</p></div>
</div>`
    },
    {
      id: 'caution', title: '使用注意事项',
      html: `
<div class="dd">
  <div class="do"><b>✓ 推荐</b><ul>
    <li>把 AI 当作“初稿生成器”和“陪练”</li>
    <li>重要事实、数据、引用逐一核查</li>
    <li>加入自己的观点、经历和判断</li>
    <li>按所在学校、单位的规定使用并声明 AI 辅助</li>
  </ul></div>
  <div class="dont"><b>✗ 避免</b><ul>
    <li>直接提交 AI 写的作业、论文（违反学术诚信）</li>
    <li>把公司机密、客户信息粘贴到公共 AI 工具</li>
    <li>用 AI 批量生成虚假评论、虚假新闻</li>
    <li>完全依赖 AI 给出法律、医疗、投资结论</li>
  </ul></div>
</div>`
    }
  ]
});
