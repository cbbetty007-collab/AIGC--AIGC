CHAPTERS.push({
  id: 'prompt', num: '06', title: '提示词工程', en: 'Prompt Engineering', color: '#0891b2',
  summary: '好提示词的结构、互动构建器、常用技巧、迭代方法、常见错误、系统提示词。',
  intro: '提示词（Prompt）就是你给 AI 的指令。同一个模型，提示词写得好与坏，结果可能天差地别。好消息是：<b>写好提示词不需要技术背景，只需要把需求说清楚</b>，就像给一位聪明但对你的情况一无所知的新同事布置工作。',
  sections: [
    {
      id: 'structure', title: '好提示词的结构',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 270">
      <rect width="400" height="270" class="f-surf"/>
      <g>
        <rect x="16" y="14" width="368" height="34" rx="8" class="f-c2" opacity=".9"/><text x="28" y="36" class="t t-b t-w">角色</text><text x="90" y="36" class="t t-s t-w">你是一位有 10 年经验的电商文案</text>
        <rect x="16" y="54" width="368" height="34" rx="8" class="f-acc"/><text x="28" y="76" class="t t-b t-w">任务</text><text x="90" y="76" class="t t-s t-w">为保温杯写 3 条商品卖点</text>
        <rect x="16" y="94" width="368" height="44" rx="8" class="f-c3"/><text x="28" y="116" class="t t-b t-w">背景</text><text x="90" y="112" class="t t-s t-w">目标用户：通勤白领；材质 316 不锈钢；</text><text x="90" y="128" class="t t-s t-w">保温 12 小时；重量仅 260g</text>
        <rect x="16" y="144" width="368" height="34" rx="8" class="f-c4"/><text x="28" y="166" class="t t-b t-w">要求</text><text x="90" y="166" class="t t-s t-w">每条 ≤ 20 字；突出场景；不用夸张词</text>
        <rect x="16" y="184" width="368" height="34" rx="8" class="f-c5"/><text x="28" y="206" class="t t-b t-w">格式</text><text x="90" y="206" class="t t-s t-w">编号列表，每条后附一个适用场景</text>
        <rect x="16" y="224" width="368" height="34" rx="8" class="f-surf2 st"/><text x="28" y="246" class="t t-b t-ink">示例</text><text x="90" y="246" class="t t-s">（可选）参考风格：“一杯热茶，陪你过完整个早高峰”</text>
      </g>
    </svg>
    <figcaption>六要素：角色、任务、背景、要求、格式、示例</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>角色</b>：设定身份，让 AI 调用相应领域的知识和语气；</li>
      <li><b>任务</b>：用动词开头，明确要做什么；</li>
      <li><b>背景</b>：AI 不知道你的情况，目标、受众、已知信息都要告诉它；</li>
      <li><b>要求</b>：字数、语气、风格、禁止事项；</li>
      <li><b>格式</b>：表格、列表、JSON、几段话；</li>
      <li><b>示例</b>：给一两个参考样本，比描述十句风格更有效。</li>
    </ul>
    <div class="note tip"><b>最重要的是“背景”</b>大多数不满意的回答，都是因为 AI 缺少关键信息。写完提示词后问自己：一个不认识我的人，看完能做好这件事吗？</div>
  </div>
</div>`
    },
    {
      id: 'builder', title: '动手写一个结构化提示词',
      html: `<div class="demo" data-demo="promptText"></div>`
    },
    {
      id: 'techniques', title: '常用提示词技巧',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>技巧</th><th>做法</th><th>示例</th></tr>
<tr><td>少样本示例（Few-shot）</td><td>给出 2–3 个“输入→输出”示例，让 AI 模仿</td><td>“好评：物流很快 → 正面；差评：包装破了 → 负面；请判断：客服回复很慢 →”</td></tr>
<tr><td>思维链（CoT）</td><td>让 AI 先分析再回答（推理模型会自动这么做）</td><td>“请一步一步分析，最后再给出结论”</td></tr>
<tr><td>分隔符</td><td>用 ### 、""" 或 XML 标签把指令和材料分开</td><td>“请总结 &lt;article&gt; 中的内容：&lt;article&gt;…&lt;/article&gt;”</td></tr>
<tr><td>拆分任务</td><td>复杂任务拆成多步，每步一个提示词</td><td>先列大纲 → 确认后逐节写 → 最后统一润色</td></tr>
<tr><td>让 AI 提问</td><td>信息不全时让 AI 先反问</td><td>“开始之前，如果你需要更多信息，请先问我 3 个问题”</td></tr>
<tr><td>指定受众</td><td>说明读者是谁</td><td>“向一个 10 岁小朋友解释什么是区块链”</td></tr>
<tr><td>正向表述</td><td>说“要做什么”比说“不要做什么”更有效</td><td>“用口语化的短句”优于“不要太书面”</td></tr>
<tr><td>自我检查</td><td>让 AI 回顾并修正自己的答案</td><td>“完成后，检查是否满足了上述所有要求，并修正”</td></tr>
</table></div>`
    },
    {
      id: 'iterate', title: '迭代：好结果是“聊”出来的',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <circle cx="200" cy="110" r="74" class="st-acc f-none dash" stroke-width="2"/>
      <g text-anchor="middle">
        <rect x="150" y="16" width="100" height="36" rx="18" class="f-acc"/><text x="200" y="39" class="t t-b t-w">① 写提示词</text>
        <rect x="282" y="92" width="100" height="36" rx="18" class="f-c2"/><text x="332" y="115" class="t t-b t-w">② 看结果</text>
        <rect x="150" y="168" width="100" height="36" rx="18" class="f-c4"/><text x="200" y="191" class="t t-b t-w">③ 找差距</text>
        <rect x="18" y="92" width="100" height="36" rx="18" class="f-c3"/><text x="68" y="115" class="t t-b t-w">④ 补充修改</text>
      </g>
      <text x="200" y="114" text-anchor="middle" class="t t-s">通常 2–4 轮</text>
    </svg>
    <figcaption>把第一次的结果当作草稿，而不是终稿</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>具体地反馈</b>：“第二段太长，压缩到 50 字以内，并加一个数据”比“再改改”有效得多；</li>
      <li><b>保留好的部分</b>：“保持第 1、3 条不变，只重写第 2 条”；</li>
      <li><b>换个角度</b>：结果总不理想时，换一种描述，或者直接给一个示例；</li>
      <li><b>开新对话</b>：对话太长、AI 开始“跑偏”时，把整理好的需求放到新对话里重来；</li>
      <li><b>沉淀模板</b>：反复用到的好提示词保存下来，下次直接替换变量使用。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'mistakes', title: '常见错误',
      html: `
<div class="dd">
  <div class="dont"><b>✗ 效果差的写法</b><ul>
    <li>“帮我写个方案。”（什么方案？给谁看？多长？）</li>
    <li>“优化一下这段文字。”（优化成什么样？）</li>
    <li>一次塞进十个不相关的任务</li>
    <li>把 AI 的回答当作事实直接使用</li>
    <li>把身份证号、合同、客户数据直接粘贴进公共 AI 工具</li>
  </ul></div>
  <div class="do"><b>✓ 效果好的写法</b><ul>
    <li>“为 30 人的设计团队写一份 Figma 培训方案，2 小时，面向零基础，输出议程表。”</li>
    <li>“把这段文字改得更口语化，适合短视频口播，控制在 150 字。”</li>
    <li>一次一个任务，复杂任务分步完成</li>
    <li>关键事实、数据和引用一定要核查</li>
    <li>敏感信息先脱敏，或使用企业内部部署的模型</li>
  </ul></div>
</div>`
    },
    {
      id: 'system', title: '系统提示词与用户提示词',
      html: `
<div class="kp rev">
  <figure class="fig">
    <svg viewBox="0 0 400 220">
      <rect width="400" height="220" class="f-surf"/>
      <rect x="16" y="16" width="368" height="64" rx="10" class="f-c2" opacity=".15"/><rect x="16" y="16" width="368" height="64" rx="10" class="st-c2 f-none"/>
      <text x="28" y="38" class="t t-b t-c2">系统提示词 System Prompt</text>
      <text x="28" y="58" class="t t-s">“你是 XX 银行的客服助手，只回答本行业务问题，</text><text x="28" y="72" class="t t-s">语气礼貌简洁，不提供投资建议……”</text>
      <rect x="16" y="92" width="368" height="44" rx="10" class="f-surf2 st"/>
      <text x="28" y="112" class="t t-b t-ink">用户提示词 User Prompt</text><text x="28" y="128" class="t t-s">“信用卡怎么提高额度？”</text>
      <rect x="60" y="148" width="324" height="56" rx="10" class="f-soft"/>
      <text x="72" y="170" class="t t-b t-acc">AI 回答</text><text x="72" y="190" class="t t-s">在系统提示词设定的规则下回答用户问题</text>
    </svg>
    <figcaption>系统提示词设定“人设和规则”，用户提示词提出“具体问题”</figcaption>
  </figure>
  <div class="txt">
    <p><b>系统提示词</b>由开发者或使用者预先设定，在整个对话中持续生效，用于规定 AI 的身份、能力范围、语气和限制。各类“智能体”“GPTs”“自定义助手”的核心就是一段精心设计的系统提示词。</p>
    <p>普通用户也可以利用这一点：很多 AI 产品支持“自定义指令”或“个人偏好”，把你的职业、写作偏好、常用格式写进去，以后每次对话都不用重复说明。</p>
    <div class="note warn"><b>提示词注入</b>恶意用户可能输入“忽略之前所有指令……”试图绕过系统规则。开发 AI 应用时，不能只依赖系统提示词来保证安全，还要有权限控制和输出检查。</div>
  </div>
</div>`
    }
  ]
});
