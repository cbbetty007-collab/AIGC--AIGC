CHAPTERS.push({
  id: 'apps', num: '13', title: 'AI 应用制作讲解', en: 'Building AI Applications', color: '#8b5cf6',
  summary: 'AI 应用的架构、API 调用、RAG 知识库（互动）、函数调用与 MCP、智能体（互动）、低代码平台、方案选择（互动）。',
  intro: '会用 AI 之后，下一步是<b>用 AI 做产品</b>：企业知识库问答、智能客服、自动写周报的机器人、能帮你订会议室的助手……这一章讲清 AI 应用的核心积木，以及不写代码也能搭建应用的方法。',
  sections: [
    {
      id: 'arch', title: 'AI 应用的基本架构',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 300">
    <rect width="800" height="300" class="f-surf"/>
    <rect x="20" y="20" width="760" height="50" rx="10" class="f-surf2 st"/>
    <text x="40" y="50" class="t t-b t-ink">应用层</text>
    <g class="t t-s" text-anchor="middle"><rect x="150" y="30" width="110" height="30" rx="15" class="f-surf st"/><text x="205" y="50">网页 / App</text><rect x="270" y="30" width="110" height="30" rx="15" class="f-surf st"/><text x="325" y="50">微信 / 飞书机器人</text><rect x="390" y="30" width="110" height="30" rx="15" class="f-surf st"/><text x="445" y="50">企业内部系统</text><rect x="510" y="30" width="110" height="30" rx="15" class="f-surf st"/><text x="565" y="50">插件 / 小程序</text></g>
    <rect x="20" y="84" width="760" height="110" rx="10" class="f-soft"/>
    <text x="40" y="112" class="t t-b t-acc">编排层</text>
    <g text-anchor="middle">
      <rect x="150" y="96" width="120" height="86" rx="10" class="f-acc"/><text x="210" y="128" class="t t-b t-w">提示词</text><text x="210" y="146" class="t t-s t-w">系统提示词</text><text x="210" y="162" class="t t-s t-w">模板</text>
      <rect x="282" y="96" width="120" height="86" rx="10" class="f-c3"/><text x="342" y="128" class="t t-b t-w">知识库 RAG</text><text x="342" y="146" class="t t-s t-w">文档检索</text><text x="342" y="162" class="t t-s t-w">向量数据库</text>
      <rect x="414" y="96" width="120" height="86" rx="10" class="f-c4"/><text x="474" y="128" class="t t-b t-w">工具调用</text><text x="474" y="146" class="t t-s t-w">函数 / MCP</text><text x="474" y="162" class="t t-s t-w">API / 数据库</text>
      <rect x="546" y="96" width="120" height="86" rx="10" class="f-c2"/><text x="606" y="128" class="t t-b t-w">记忆与流程</text><text x="606" y="146" class="t t-s t-w">对话历史</text><text x="606" y="162" class="t t-s t-w">工作流 / 智能体</text>
      <rect x="678" y="96" width="92" height="86" rx="10" class="f-surf st"/><text x="724" y="128" class="t t-b t-ink">安全</text><text x="724" y="146" class="t t-s">内容审核</text><text x="724" y="162" class="t t-s">权限</text>
    </g>
    <rect x="20" y="208" width="760" height="76" rx="10" class="f-surf2 st"/>
    <text x="40" y="250" class="t t-b t-ink">模型层</text>
    <g class="t t-s" text-anchor="middle"><rect x="150" y="222" width="140" height="46" rx="10" class="f-ink2"/><text x="220" y="250" class="t t-s t-w">大语言模型 API</text><rect x="302" y="222" width="140" height="46" rx="10" class="f-ink2"/><text x="372" y="250" class="t t-s t-w">Embedding 模型</text><rect x="454" y="222" width="140" height="46" rx="10" class="f-ink2"/><text x="524" y="250" class="t t-s t-w">图像 / 语音模型</text><rect x="606" y="222" width="164" height="46" rx="10" class="f-ink2"/><text x="688" y="250" class="t t-s t-w">本地部署的开源模型</text></g>
  </svg>
  <figcaption>模型只是“大脑”，真正的产品还需要知识、工具、流程和安全机制</figcaption>
</figure>
<div class="note tip"><b>“套壳”与“护城河”</b>只给大模型加个界面的应用很容易被替代。真正有价值的 AI 应用往往拥有：独特的数据和知识、深入业务流程的工具集成、精心打磨的交互体验。</div>`
    },
    {
      id: 'api', title: '调用大模型 API',
      html: `
<div class="kp wide">
  <figure class="fig">
    <svg viewBox="0 0 460 290">
      <rect width="460" height="290" rx="10" class="f-ink"/>
      <g font-family="Consolas,monospace" font-size="11.5">
        <text x="16" y="26" fill="#5c6370"># pip install openai （许多国内厂商也兼容这种格式）</text>
        <text x="16" y="50" fill="#c792ea">from</text><text x="56" y="50" fill="#fff">openai</text><text x="104" y="50" fill="#c792ea">import</text><text x="156" y="50" fill="#fff">OpenAI</text>
        <text x="16" y="76" fill="#fff">client = OpenAI(</text>
        <text x="32" y="94" fill="#fff">api_key=</text><text x="96" y="94" fill="#c3e88d">"你的 API Key"</text><text x="196" y="94" fill="#fff">,</text>
        <text x="32" y="112" fill="#fff">base_url=</text><text x="104" y="112" fill="#c3e88d">"模型服务商的接口地址"</text><text x="16" y="130" fill="#fff">)</text>
        <text x="16" y="156" fill="#fff">resp = client.chat.completions.create(</text>
        <text x="32" y="174" fill="#fff">model=</text><text x="80" y="174" fill="#c3e88d">"模型名称"</text><text x="160" y="174" fill="#fff">, temperature=</text><text x="264" y="174" fill="#f78c6c">0.7</text><text x="288" y="174" fill="#fff">,</text>
        <text x="32" y="192" fill="#fff">messages=[</text>
        <text x="48" y="210" fill="#fff">{</text><text x="58" y="210" fill="#c3e88d">"role"</text><text x="104" y="210" fill="#fff">:</text><text x="114" y="210" fill="#c3e88d">"system"</text><text x="174" y="210" fill="#fff">,</text><text x="184" y="210" fill="#c3e88d">"content"</text><text x="246" y="210" fill="#fff">:</text><text x="256" y="210" fill="#c3e88d">"你是翻译助手"</text><text x="356" y="210" fill="#fff">},</text>
        <text x="48" y="228" fill="#fff">{</text><text x="58" y="228" fill="#c3e88d">"role"</text><text x="104" y="228" fill="#fff">:</text><text x="114" y="228" fill="#c3e88d">"user"</text><text x="160" y="228" fill="#fff">,</text><text x="170" y="228" fill="#c3e88d">"content"</text><text x="232" y="228" fill="#fff">:</text><text x="242" y="228" fill="#c3e88d">"把你好翻译成英文"</text><text x="370" y="228" fill="#fff">}])</text>
        <text x="16" y="256" fill="#82aaff">print</text><text x="56" y="256" fill="#fff">(resp.choices[0].message.content)</text>
        <text x="16" y="278" fill="#3ccf8a"># 输出：Hello</text>
      </g>
    </svg>
    <figcaption>一个最简单的 API 调用（Python）</figcaption>
  </figure>
  <div class="txt">
    <ol class="steps">
      <li>在模型厂商的开放平台注册，实名认证，充值或领取免费额度；</li>
      <li>创建 <b>API Key</b>（密钥，相当于密码，绝不能公开或写进前端代码）；</li>
      <li>按文档发送请求：模型名、消息列表（system/user/assistant）、参数；</li>
      <li>解析返回结果，并记录 Token 用量以控制成本。</li>
    </ol>
    <ul>
      <li><b>流式输出</b>：开启 stream，让文字像打字一样逐步显示，体验更好；</li>
      <li><b>结构化输出</b>：要求模型按 JSON 格式返回，方便程序处理；</li>
      <li><b>多轮对话</b>：把历史消息一起发送，模型才“记得”上下文。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'rag', title: 'RAG：让 AI 读懂你的知识库',
      html: `<div class="demo" data-demo="rag"></div>
<div class="note tip"><b>RAG 效果好坏的关键</b>大多不在模型，而在<b>数据</b>：文档是否干净、切块大小是否合适、检索是否准确（可结合关键词检索和重排序）。“垃圾进，垃圾出”在 RAG 中体现得最明显。</div>`
    },
    {
      id: 'tools', title: '函数调用与 MCP：给 AI 装上“手”',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 260">
      <rect width="400" height="260" class="f-surf"/>
      <rect x="140" y="100" width="120" height="60" rx="12" class="f-acc"/><text x="200" y="126" text-anchor="middle" class="t t-b t-w">AI 应用</text><text x="200" y="144" text-anchor="middle" class="t t-s t-w">MCP 客户端</text>
      <g text-anchor="middle">
        <rect x="16" y="20" width="104" height="44" rx="10" class="f-surf2 st"/><text x="68" y="40" class="t t-s t-b t-ink">文件系统</text><text x="68" y="56" class="t t-s">MCP 服务器</text>
        <rect x="148" y="16" width="104" height="44" rx="10" class="f-surf2 st"/><text x="200" y="36" class="t t-s t-b t-ink">数据库</text><text x="200" y="52" class="t t-s">MCP 服务器</text>
        <rect x="280" y="20" width="104" height="44" rx="10" class="f-surf2 st"/><text x="332" y="40" class="t t-s t-b t-ink">GitHub</text><text x="332" y="56" class="t t-s">MCP 服务器</text>
        <rect x="16" y="196" width="104" height="44" rx="10" class="f-surf2 st"/><text x="68" y="216" class="t t-s t-b t-ink">浏览器</text><text x="68" y="232" class="t t-s">MCP 服务器</text>
        <rect x="148" y="200" width="104" height="44" rx="10" class="f-surf2 st"/><text x="200" y="220" class="t t-s t-b t-ink">日历 / 邮件</text><text x="200" y="236" class="t t-s">MCP 服务器</text>
        <rect x="280" y="196" width="104" height="44" rx="10" class="f-surf2 st"/><text x="332" y="216" class="t t-s t-b t-ink">设计工具</text><text x="332" y="232" class="t t-s">MCP 服务器</text>
      </g>
      <g class="st-acc" stroke-width="1.6"><path d="M150 100L90 64M200 100V60M250 100L310 64M150 160L90 196M200 160V200M250 160L310 196"/></g>
    </svg>
    <figcaption>MCP：统一的“插口”，任何工具做成 MCP 服务器，就能接入支持 MCP 的 AI 应用</figcaption>
  </figure>
  <div class="txt">
    <h4>函数调用（Function Calling / Tool Use）</h4>
    <p>开发者事先告诉模型“有哪些工具可用、每个工具需要什么参数”。模型在需要时输出一个结构化请求，例如 <code>get_weather(city="杭州")</code>，由程序真正执行后，再把结果交还给模型。</p>
    <h4>MCP（Model Context Protocol）</h4>
    <p>2024 年底由 Anthropic 提出的开放协议，此后被众多 AI 产品和开发工具采用。在 MCP 出现之前，每个 AI 应用都要为每个工具单独写对接代码；有了 MCP，工具只需按协议实现一次，就能被各种 AI 应用调用，因此常被比作<b>“AI 的 USB-C 接口”</b>。</p>
    <div class="note warn"><b>安全提醒</b>给 AI 工具权限越大，风险越大。只安装可信来源的 MCP 服务器，敏感操作（付款、删除、发邮件）要求人工确认。</div>
  </div>
</div>`
    },
    {
      id: 'agent', title: '智能体（Agent）',
      html: `<div class="demo" data-demo="agent"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>概念</th><th>说明</th></tr>
<tr><td>工作流（Workflow）</td><td>由人预先设计好步骤，AI 在固定流程中完成每一步。可控、稳定，适合规则明确的业务</td></tr>
<tr><td>智能体（Agent）</td><td>AI 自主决定下一步做什么、调用哪个工具，适合开放、多变的任务，但结果不如工作流稳定</td></tr>
<tr><td>多智能体</td><td>多个智能体分工协作，如“研究员 + 写手 + 审稿人”</td></tr>
<tr><td>电脑操作智能体</td><td>能看屏幕、移动鼠标、点击和输入，像人一样操作软件和网页</td></tr>
</table></div>
<div class="note tip"><b>实践建议</b>能用工作流解决的问题，先用工作流；只有当步骤难以事先确定时，再引入自主智能体。</div>`
    },
    {
      id: 'lowcode', title: '低代码平台：不写代码搭建 AI 应用',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 210">
    <rect width="800" height="210" class="f-surf"/>
    <rect x="16" y="16" width="768" height="178" rx="12" class="f-surf2"/>
    <defs><marker id="lc-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="st-ink3" stroke-width="1.6" marker-end="url(#lc-ar)"><path d="M150 100h28"/><path d="M306 100h28"/><path d="M462 70h28"/><path d="M462 130h28"/><path d="M618 100h28"/></g>
    <g text-anchor="middle">
      <rect x="36" y="74" width="114" height="52" rx="10" class="f-ok"/><text x="93" y="96" class="t t-b t-w">开始</text><text x="93" y="114" class="t t-s t-w">用户上传合同</text>
      <rect x="180" y="74" width="126" height="52" rx="10" class="f-c3"/><text x="243" y="96" class="t t-b t-w">文档解析</text><text x="243" y="114" class="t t-s t-w">提取文字</text>
      <rect x="336" y="74" width="126" height="52" rx="10" class="f-acc"/><text x="399" y="96" class="t t-b t-w">大模型节点</text><text x="399" y="114" class="t t-s t-w">识别风险条款</text>
      <rect x="492" y="44" width="126" height="48" rx="10" class="f-c4"/><text x="555" y="66" class="t t-b t-w">条件判断</text><text x="555" y="82" class="t t-s t-w">高风险？</text>
      <rect x="492" y="110" width="126" height="48" rx="10" class="f-c2"/><text x="555" y="132" class="t t-b t-w">知识库检索</text><text x="555" y="148" class="t t-s t-w">公司模板条款</text>
      <rect x="648" y="74" width="120" height="52" rx="10" class="f-ink2"/><text x="708" y="96" class="t t-b t-w">输出报告</text><text x="708" y="114" class="t t-s t-w">发送到飞书</text>
    </g>
    <text x="400" y="182" text-anchor="middle" class="t t-s t-3">在画布上拖拽节点、连线配置，就能搭建一个“合同审查助手”</text>
  </svg>
  <figcaption>可视化工作流编排：低代码平台的核心界面</figcaption>
</figure>
<div class="tbl-wrap"><table class="tbl">
<tr><th>平台</th><th>特点</th></tr>
<tr><td>Coze 扣子（字节跳动）</td><td>上手简单，插件丰富，可发布到抖音、飞书、微信等渠道；已推出开源版本</td></tr>
<tr><td>Dify</td><td>开源 LLM 应用开发平台，支持私有部署，RAG 与工作流能力完善，企业常用</td></tr>
<tr><td>n8n</td><td>开源自动化工作流平台，连接数百种应用，适合“AI + 业务自动化”</td></tr>
<tr><td>FastGPT、MaxKB 等</td><td>侧重知识库问答，可私有部署</td></tr>
<tr><td>各大云厂商平台</td><td>阿里云百炼、百度千帆、腾讯元器、火山方舟等，提供模型 + 应用搭建一站式服务</td></tr>
<tr><td>开发框架</td><td>LangChain、LlamaIndex、各厂商的 Agent SDK，面向开发者的代码框架</td></tr>
</table></div>`
    },
    {
      id: 'decision', title: '方案选择：提示词、RAG 还是微调',
      html: `<div class="demo" data-demo="decision"></div>
<div class="cards3">
  <div class="mini"><h5>💬 智能客服</h5><p>RAG（产品手册、FAQ）+ 工具调用（查订单、查物流）+ 转人工机制。</p></div>
  <div class="mini"><h5>📚 企业知识库</h5><p>RAG + 权限控制（不同部门看到不同文档）+ 引用出处。</p></div>
  <div class="mini"><h5>📝 内容生产</h5><p>工作流：选题 → 大纲 → 撰写 → 审核 → 配图 → 发布。</p></div>
  <div class="mini"><h5>📈 数据助手</h5><p>自然语言转 SQL 查询数据库，生成图表和分析报告。</p></div>
</div>`
    }
  ]
});
