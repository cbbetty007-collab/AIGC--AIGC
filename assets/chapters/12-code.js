CHAPTERS.push({
  id: 'code', num: '12', title: 'AI 生成代码', en: 'AI-Assisted Coding', color: '#334155',
  summary: '从代码补全到编程智能体的演进、主流工具、高效工作流、零基础用 AI 做小工具、风险与好习惯。',
  intro: '编程是 AI 落地最快、效果最显著的领域之一。如今 AI 不仅能补全一行代码，还能<b>读懂整个项目、自己写代码、运行测试、修复错误</b>。程序员的效率大幅提升，不会编程的人也能用自然语言做出小工具。',
  sections: [
    {
      id: 'evolution', title: 'AI 编程的三个阶段',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 230">
    <rect width="800" height="230" class="f-surf"/>
    <g>
      <g transform="translate(16 16)">
        <rect width="240" height="150" rx="12" class="f-ink"/>
        <g font-family="Consolas,monospace" font-size="11"><text x="14" y="28" fill="#c792ea">function</text><text x="78" y="28" fill="#82aaff">sum</text><text x="104" y="28" fill="#fff">(arr) {</text>
        <text x="24" y="48" fill="#fff">return arr.</text><text x="98" y="48" fill="#5c6370">reduce((a, b) =&gt;</text><text x="24" y="66" fill="#5c6370">a + b, 0);</text><text x="14" y="86" fill="#fff">}</text></g>
        <rect x="14" y="104" width="140" height="22" rx="4" fill="#2b3350"/><text x="22" y="119" font-size="10" fill="#9aa3b8">Tab 键接受灰色建议</text>
      </g>
      <text x="136" y="190" text-anchor="middle" class="t t-b t-ink">① 代码补全</text><text x="136" y="208" text-anchor="middle" class="t t-s">逐行预测，人写 AI 补</text>
      <g transform="translate(280 16)">
        <rect width="240" height="150" rx="12" class="f-surf2"/>
        <rect x="14" y="14" width="160" height="30" rx="8" class="f-surf st"/><text x="24" y="33" class="t t-s">这段代码为什么报错？</text>
        <rect x="60" y="52" width="166" height="86" rx="8" class="f-soft"/><text x="70" y="72" class="t t-s t-acc">原因：第 12 行变量未定义…</text>
        <rect x="70" y="82" width="146" height="44" rx="4" class="f-ink"/><text x="78" y="100" font-family="Consolas,monospace" font-size="10" fill="#7ee0d4">const user = …</text>
      </g>
      <text x="400" y="190" text-anchor="middle" class="t t-b t-ink">② 对话编程</text><text x="400" y="208" text-anchor="middle" class="t t-s">问答、解释、生成代码片段</text>
      <g transform="translate(544 16)">
        <rect width="240" height="150" rx="12" class="f-soft st-acc"/>
        <text x="14" y="26" class="t t-s t-b t-acc">任务：给登录页加上“记住我”功能</text>
        <g class="t t-s"><text x="14" y="50">✓ 读取 12 个相关文件</text><text x="14" y="68">✓ 修改 auth.ts、Login.tsx</text><text x="14" y="86">✓ 编写测试用例</text><text x="14" y="104">✓ 运行测试，修复 1 个失败</text><text x="14" y="122" class="t t-s t-ok">✓ 全部通过，等待你审查</text></g>
      </g>
      <text x="664" y="190" text-anchor="middle" class="t t-b t-acc">③ 编程智能体</text><text x="664" y="208" text-anchor="middle" class="t t-s">AI 自主完成整个任务</text>
    </g>
  </svg>
  <figcaption>人的角色逐渐从“写代码的人”转向“定义需求和审查代码的人”</figcaption>
</figure>`
    },
    {
      id: 'tools', title: '主流 AI 编程工具',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>类型</th><th>代表工具</th><th>说明</th></tr>
<tr><td>编辑器插件</td><td>GitHub Copilot、通义灵码、文心快码、腾讯云 CodeBuddy</td><td>装在 VS Code、JetBrains 等编辑器里，补全 + 对话 + 智能体模式</td></tr>
<tr><td>AI 原生编辑器</td><td>Cursor、Trae、Windsurf</td><td>围绕 AI 设计的代码编辑器，深度理解整个项目</td></tr>
<tr><td>命令行智能体</td><td>Claude Code、Codex CLI、Gemini CLI</td><td>在终端中运行，能读写文件、执行命令、操作 Git，适合复杂工程任务</td></tr>
<tr><td>云端智能体</td><td>Codex（云端）、Devin、Jules 等</td><td>把任务交给云端环境异步完成，完成后提交代码供审查</td></tr>
<tr><td>零代码应用生成</td><td>v0、Bolt、Lovable、各类“一句话做应用”平台</td><td>用自然语言生成网页和应用，可直接预览和部署</td></tr>
</table></div>
<div class="note tip"><b>“氛围编程”（Vibe Coding）</b>2025 年流行起来的说法：用自然语言描述想要什么，让 AI 写代码，看效果再继续提要求，几乎不直接看代码。它非常适合做原型和个人小工具，但正式产品仍然需要有人理解和审查代码。</div>`
    },
    {
      id: 'workflow', title: '高效使用 AI 编程的工作流',
      html: `
<ol class="steps">
  <li><b>先讲清楚需求</b>：要做什么、给谁用、输入输出是什么、有哪些边界情况。复杂功能先让 AI 写方案或计划，确认后再写代码。</li>
  <li><b>提供上下文</b>：告诉 AI 用什么语言和框架、相关文件在哪、项目的代码规范。很多工具支持在项目里放一个说明文件（如 AGENTS.md、CLAUDE.md、.cursorrules）长期生效。</li>
  <li><b>小步快跑</b>：一次只做一个功能或修一个问题，完成后运行、测试、提交，再进行下一步。</li>
  <li><b>让 AI 自己验证</b>：要求它编写并运行测试、检查报错，形成“写代码 → 运行 → 修复”的闭环。</li>
  <li><b>人工审查</b>：读一遍改动（diff），重点检查逻辑、安全和是否改了不该改的地方。</li>
  <li><b>用版本控制兜底</b>：使用 Git，随时可以回退 AI 的错误修改。</li>
</ol>
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 200">
      <rect width="400" height="200" class="f-surf"/>
      <rect x="16" y="14" width="368" height="172" rx="10" class="f-ink"/>
      <g font-family="Consolas,monospace" font-size="11">
        <text x="30" y="40" fill="#7ee0d4">❯ 帮我写一个函数：校验中国大陆手机号，</text>
        <text x="30" y="58" fill="#7ee0d4">  要求有单元测试，覆盖空值、11 位、</text>
        <text x="30" y="76" fill="#7ee0d4">  非 1 开头、带空格等情况，用 TypeScript</text>
        <text x="30" y="104" fill="#9aa3b8">● 创建 validatePhone.ts</text>
        <text x="30" y="122" fill="#9aa3b8">● 创建 validatePhone.test.ts（8 个用例）</text>
        <text x="30" y="140" fill="#9aa3b8">● 运行 npm test</text>
        <text x="30" y="160" fill="#3ccf8a">✓ 8 passed</text>
      </g>
    </svg>
    <figcaption>好的编程提示词：需求 + 约束 + 验证方式</figcaption>
  </figure>
  <div class="txt">
    <h4>编程提示词要点</h4>
    <ul>
      <li>说明<b>技术栈</b>（语言、框架、版本）；</li>
      <li>说明<b>边界情况</b>和<b>错误处理</b>要求；</li>
      <li>要求<b>附带测试</b>或说明如何验证；</li>
      <li>报错时<b>贴完整的错误信息</b>和相关代码，而不是只说“不能用”；</li>
      <li>不满意时说清楚哪里不对，而不是“重写一遍”。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'nocode', title: '不会编程，也能用 AI 做工具',
      html: `
<div class="cards3">
  <div class="mini"><h5>📋 办公自动化</h5><p>“写一个 Python 脚本，把这个文件夹里所有 Excel 合并成一个表”，按 AI 给的步骤运行即可。</p></div>
  <div class="mini"><h5>🌐 个人网页</h5><p>作品集、活动报名页、小游戏，描述需求后由 AI 生成网页并部署上线。</p></div>
  <div class="mini"><h5>🧮 小工具</h5><p>计算器、倒计时、批量重命名、数据可视化页面，几分钟就能做出来。</p></div>
  <div class="mini"><h5>📊 表格公式与脚本</h5><p>Excel 公式、VBA、WPS/飞书表格自动化脚本。</p></div>
</div>
<div class="note ok"><b>本站就是例子</b>你正在看的这个网页，包括所有图示和互动演示，就是由 AI 编程智能体根据需求编写的。</div>`
    },
    {
      id: 'risk', title: '风险与好习惯',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>风险</th><th>表现</th><th>应对</th></tr>
<tr><td>看似正确的 bug</td><td>代码能运行，但在边界情况下出错</td><td>要求编写测试，覆盖边界情况</td></tr>
<tr><td>安全漏洞</td><td>SQL 注入、密钥写死在代码里、权限校验缺失</td><td>安全审查；密钥放在环境变量中；使用安全扫描工具</td></tr>
<tr><td>虚构的依赖</td><td>引用了不存在的函数或软件包（攻击者可能抢注同名恶意包）</td><td>安装前核实软件包是否真实、可信</td></tr>
<tr><td>过度修改</td><td>智能体顺手改了不相关的代码</td><td>小步提交，审查 diff，用 Git 随时回退</td></tr>
<tr><td>技术债</td><td>代码能用但难以维护，没人真正理解</td><td>关键代码要求 AI 解释，团队保持代码规范</td></tr>
<tr><td>数据泄露</td><td>把公司源代码、密钥发给外部服务</td><td>遵守公司规定，使用企业版或私有部署</td></tr>
<tr><td>危险操作</td><td>智能体执行删除文件、改数据库等命令</td><td>开启操作确认，限制权限，在隔离环境中运行</td></tr>
</table></div>`
    }
  ]
});
