CHAPTERS.push({
  id: 'models', num: '05', title: '国内外大模型介绍', en: 'Major Models at Home & Abroad', color: '#e8590c',
  summary: '全球大模型格局、可筛选的模型名录、开源与闭源、评测榜单、如何选模型、三种使用方式。',
  intro: '全球大模型竞争激烈，几乎每个月都有新模型发布。与其记住每个版本号，不如掌握<b>格局和选型方法</b>：知道谁擅长什么、开源还是闭源、怎样判断一个模型适不适合你。',
  sections: [
    {
      id: 'landscape', title: '全球大模型格局',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 300">
    <rect width="800" height="300" class="f-surf"/>
    <path d="M400 20V280M30 150H770" class="st-ink3"/>
    <text x="400" y="14" text-anchor="middle" class="t t-s t-b">闭源（通过 App / API 使用）</text>
    <text x="400" y="296" text-anchor="middle" class="t t-s t-b">开源 / 开放权重（可下载部署）</text>
    <text x="36" y="144" class="t t-s t-b">国外</text><text x="764" y="144" text-anchor="end" class="t t-s t-b">国内</text>
    <g class="t t-b" text-anchor="middle">
      <rect x="70" y="36" width="130" height="34" rx="17" class="f-acc"/><text x="135" y="58" class="t t-b t-w">OpenAI GPT</text>
      <rect x="215" y="36" width="140" height="34" rx="17" class="f-acc"/><text x="285" y="58" class="t t-b t-w">Anthropic Claude</text>
      <rect x="90" y="84" width="140" height="34" rx="17" class="f-acc"/><text x="160" y="106" class="t t-b t-w">Google Gemini</text>
      <rect x="250" y="84" width="100" height="34" rx="17" class="f-acc" opacity=".75"/><text x="300" y="106" class="t t-b t-w">xAI Grok</text>
      <rect x="440" y="36" width="110" height="34" rx="17" class="f-c4"/><text x="495" y="58" class="t t-b t-w">字节 豆包</text>
      <rect x="565" y="36" width="110" height="34" rx="17" class="f-c4"/><text x="620" y="58" class="t t-b t-w">百度 文心</text>
      <rect x="470" y="84" width="110" height="34" rx="17" class="f-c4" opacity=".8"/><text x="525" y="106" class="t t-b t-w">讯飞 星火</text>
      <rect x="595" y="84" width="130" height="34" rx="17" class="f-c4" opacity=".8"/><text x="660" y="106" class="t t-b t-w">MiniMax · 阶跃</text>
      <rect x="80" y="180" width="130" height="34" rx="17" class="f-ok"/><text x="145" y="202" class="t t-b t-w">Meta Llama</text>
      <rect x="225" y="180" width="140" height="34" rx="17" class="f-ok"/><text x="295" y="202" class="t t-b t-w">Mistral · Gemma</text>
      <rect x="150" y="228" width="140" height="34" rx="17" class="f-ok" opacity=".8"/><text x="220" y="250" class="t t-b t-w">OpenAI gpt-oss</text>
      <rect x="440" y="180" width="130" height="34" rx="17" class="f-c2"/><text x="505" y="202" class="t t-b t-w">DeepSeek</text>
      <rect x="585" y="180" width="140" height="34" rx="17" class="f-c2"/><text x="655" y="202" class="t t-b t-w">阿里 通义千问</text>
      <rect x="440" y="228" width="130" height="34" rx="17" class="f-c2" opacity=".85"/><text x="505" y="250" class="t t-b t-w">智谱 GLM</text>
      <rect x="585" y="228" width="140" height="34" rx="17" class="f-c2" opacity=".85"/><text x="655" y="250" class="t t-b t-w">Kimi · 混元</text>
    </g>
  </svg>
  <figcaption>大致格局（示意）：不少厂商同时有闭源旗舰和开源模型，边界并不绝对</figcaption>
</figure>
<div class="cards3">
  <div class="mini"><h5>国外闭源第一梯队</h5><p>OpenAI、Anthropic、Google 长期处于能力前沿，各有所长：综合能力、编程与长文本、多模态与生态。</p></div>
  <div class="mini"><h5>国内开源力量</h5><p>DeepSeek、通义千问、GLM、Kimi 等在开源领域表现突出，在全球开发者社区中下载量和影响力很高。</p></div>
  <div class="mini"><h5>国内应用生态</h5><p>豆包、元宝、文心、Kimi 等 AI 助手用户规模大，并与抖音、微信、百度搜索等国民应用结合。</p></div>
</div>`
    },
    {
      id: 'directory', title: '模型与产品名录',
      html: `<div class="demo" data-demo="directory"></div>`
    },
    {
      id: 'open', title: '开源与闭源',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>维度</th><th>闭源模型</th><th>开源 / 开放权重模型</th></tr>
<tr><td>使用方式</td><td>官方 App、网页或 API</td><td>下载权重，本地或私有服务器部署，也可通过云平台 API 使用</td></tr>
<tr><td>能力</td><td>通常代表最前沿水平</td><td>追赶迅速，差距不断缩小，部分领域已经领先</td></tr>
<tr><td>数据隐私</td><td>数据需要发给厂商</td><td>可以完全私有化部署，数据不出内网</td></tr>
<tr><td>定制</td><td>部分支持微调</td><td>可自由微调、量化、裁剪</td></tr>
<tr><td>成本</td><td>按量付费，无需硬件</td><td>需要 GPU 和运维能力，但大规模使用时可能更便宜</td></tr>
<tr><td>适合</td><td>个人用户、快速验证、需要最强能力</td><td>企业私有化、对数据敏感、需要深度定制</td></tr>
</table></div>
<div class="note warn"><b>“开源”不完全等于“随便用”</b>大多数开源模型只公开了权重（Open Weights），训练数据和代码并未完全公开；许可证也各不相同，有的限制商用或限制用户规模。商用前一定要阅读许可协议。</div>`
    },
    {
      id: 'bench', title: '怎样判断模型好不好：评测与榜单',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 230">
      <rect width="400" height="230" class="f-surf"/>
      <g transform="translate(200 120)">
        <g class="st f-none"><polygon points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45"/><polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30"/><polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15"/></g>
        <polygon points="0,-80 70,-40 55,32 0,70 -60,35 -62,-36" class="f-acc" opacity=".25"/><polygon points="0,-80 70,-40 55,32 0,70 -60,35 -62,-36" class="st-acc f-none"/>
        <polygon points="0,-60 50,-29 72,42 0,50 -40,23 -72,-42" class="f-c4" opacity=".18"/><polygon points="0,-60 50,-29 72,42 0,50 -40,23 -72,-42" class="st-c4 f-none dash"/>
        <g class="t t-s t-b t-ink" text-anchor="middle"><text y="-98">知识</text><text x="100" y="-48">推理/数学</text><text x="100" y="56">编程</text><text y="108">中文</text><text x="-100" y="56">多模态</text><text x="-100" y="-48">长文本</text></g>
      </g>
      <rect x="12" y="12" width="10" height="10" class="f-acc" opacity=".5"/><text x="28" y="21" class="t t-s">模型 A</text>
      <rect x="12" y="28" width="10" height="10" class="f-c4" opacity=".5"/><text x="28" y="37" class="t t-s">模型 B</text>
    </svg>
    <figcaption>没有“最好”的模型，只有在某方面更擅长的模型</figcaption>
  </figure>
  <div class="txt">
    <h4>常见评测基准</h4>
    <ul>
      <li><b>MMLU / C-Eval / CMMLU</b>：多学科知识选择题（C-Eval、CMMLU 为中文）；</li>
      <li><b>GPQA</b>：研究生水平的科学难题；</li>
      <li><b>AIME 等数学竞赛题</b>：测试数学推理；</li>
      <li><b>SWE-bench</b>：修复真实 GitHub 项目中的问题，测试工程编程能力；</li>
      <li><b>LMArena（原 Chatbot Arena）</b>：用户匿名对比两个模型的回答并投票，形成排名。</li>
    </ul>
    <div class="note warn"><b>理性看待榜单</b>评测题可能泄露到训练数据中，分数高不代表在你的任务上好用。<b>最可靠的方法是用你自己的真实任务，准备 10–20 个样例，亲自对比几个模型。</b></div>
  </div>
</div>`
    },
    {
      id: 'choose', title: '如何选择合适的模型',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>你的需求</th><th>优先考虑</th></tr>
<tr><td>日常问答、写作、翻译</td><td>任意主流 AI 助手即可，选自己用得顺手、访问方便的</td></tr>
<tr><td>数学、逻辑、复杂分析</td><td>推理模型（开启“深度思考”模式）</td></tr>
<tr><td>编程</td><td>在编程评测和开发者口碑中表现好的模型，配合 AI 编程工具使用</td></tr>
<tr><td>读长文档、长报告</td><td>上下文窗口大、长文本理解能力强的模型</td></tr>
<tr><td>看图、识别截图和表格</td><td>多模态模型</td></tr>
<tr><td>实时信息</td><td>支持联网搜索的产品</td></tr>
<tr><td>企业数据不能外传</td><td>开源模型私有化部署，或选择合规的国内云服务</td></tr>
<tr><td>大批量调用、控制成本</td><td>小参数模型、MoE 模型，或在效果够用的前提下选更便宜的版本</td></tr>
</table></div>
<div class="note tip"><b>组合使用</b>专业用户往往同时使用 2–3 个模型：一个主力日常用，一个用于编程或推理，遇到重要问题时交叉验证。</div>`
    },
    {
      id: 'access', title: '三种使用方式',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 200">
    <rect width="800" height="200" class="f-surf"/>
    <g transform="translate(20 20)">
      <rect width="240" height="150" rx="14" class="f-soft"/>
      <rect x="20" y="20" width="60" height="96" rx="10" class="f-surf st"/><rect x="28" y="34" width="44" height="10" rx="5" class="f-line"/><rect x="34" y="52" width="38" height="10" rx="5" class="f-acc"/><rect x="28" y="70" width="40" height="10" rx="5" class="f-line"/>
      <text x="100" y="44" class="t t-b t-ink t-l">① App / 网页</text>
      <text x="100" y="68" class="t t-s">注册即用，最简单</text><text x="100" y="86" class="t t-s">适合个人日常使用</text><text x="100" y="104" class="t t-s t-3">免费额度 + 会员订阅</text>
    </g>
    <g transform="translate(280 20)">
      <rect width="240" height="150" rx="14" class="f-surf2"/>
      <rect x="18" y="20" width="70" height="96" rx="8" class="f-ink"/><text x="26" y="44" class="t t-s t-m" fill="#7ee0d4">POST</text><text x="26" y="62" class="t t-s t-m" fill="#fff">/chat</text><text x="26" y="80" class="t t-s t-m" fill="#ffd166">{ … }</text>
      <text x="104" y="44" class="t t-b t-ink t-l">② API 调用</text>
      <text x="104" y="68" class="t t-s">写程序调用模型</text><text x="104" y="86" class="t t-s">集成到自己的产品</text><text x="104" y="104" class="t t-s t-3">按 Token 计费</text>
    </g>
    <g transform="translate(540 20)">
      <rect width="240" height="150" rx="14" class="f-oks"/>
      <rect x="18" y="26" width="70" height="56" rx="6" class="f-surf st"/><rect x="18" y="86" width="70" height="10" rx="3" class="f-ink3"/><rect x="40" y="96" width="26" height="14" class="f-ink3"/>
      <text x="104" y="44" class="t t-b t-ink t-l">③ 本地部署</text>
      <text x="104" y="68" class="t t-s">下载开源模型运行</text><text x="104" y="86" class="t t-s">数据不出本机</text><text x="104" y="104" class="t t-s t-3">工具：Ollama、LM Studio</text>
    </g>
  </svg>
  <figcaption>从“使用者”到“开发者”，使用方式逐级深入</figcaption>
</figure>
<div class="note tip"><b>本地体验开源模型</b>安装 Ollama 或 LM Studio 后，一条命令或点几下就能下载运行一个量化后的开源模型。7B–14B 的量化模型在 16GB 内存的电脑上通常就能运行，适合学习和处理隐私数据。</div>`
    }
  ]
});
