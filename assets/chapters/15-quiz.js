CHAPTERS.push({
  id: 'quiz', num: '15', title: '知识自测与学习资源', en: 'Self-Test & Resources', color: '#7c5cff',
  summary: '15 道自测题检验学习成果，附推荐的学习路径和权威学习资源。',
  intro: '学完了？用 15 道题检验一下吧。每道题答完都会显示解析，答错的题可以回到对应章节复习。',
  sections: [
    {
      id: 'test', title: 'AIGC 知识自测',
      html: `<div class="demo" data-demo="quiz"></div>`
    },
    {
      id: 'path', title: '从入门到进阶的学习路径',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 200">
    <rect width="800" height="200" class="f-surf"/>
    <path d="M60 150 L 230 120 L 400 90 L 570 60 L 740 30" class="st-acc f-none dash" stroke-width="2"/>
    <g text-anchor="middle">
      <circle cx="60" cy="150" r="24" class="f-c3"/><text x="60" y="155" class="t t-b t-w">1</text>
      <text x="60" y="190" class="t t-b t-ink">会用</text>
      <circle cx="230" cy="120" r="24" class="f-acc"/><text x="230" y="125" class="t t-b t-w">2</text>
      <text x="230" y="168" class="t t-b t-ink">用好</text>
      <circle cx="400" cy="90" r="24" class="f-c2"/><text x="400" y="95" class="t t-b t-w">3</text>
      <text x="400" y="138" class="t t-b t-ink">组合</text>
      <circle cx="570" cy="60" r="24" class="f-c4"/><text x="570" y="65" class="t t-b t-w">4</text>
      <text x="570" y="108" class="t t-b t-ink">搭建</text>
      <circle cx="740" cy="30" r="24" class="f-c5"/><text x="740" y="35" class="t t-b t-w">5</text>
      <text x="740" y="78" class="t t-b t-ink">深入</text>
    </g>
    <g class="t t-s" text-anchor="middle"><text x="60" y="118">每天用 AI 助手</text><text x="60" y="104">问答、写作</text><text x="230" y="84">掌握提示词</text><text x="230" y="70">核查与迭代</text><text x="400" y="54">文字+图片+视频</text><text x="400" y="40">完成一个作品</text><text x="570" y="24">用低代码平台</text><text x="570" y="138">做一个 AI 应用</text><text x="740" y="108">学编程、API</text><text x="740" y="122">RAG 与智能体开发</text></g>
  </svg>
  <figcaption>建议每个阶段都完成一个真实的小项目</figcaption>
</figure>
<div class="cards3">
  <div class="mini"><h5>练习 1：AI 写作</h5><p>用结构化提示词写一篇 800 字的公众号文章，经过至少 3 轮迭代，并核查所有事实。</p></div>
  <div class="mini"><h5>练习 2：AI 视觉</h5><p>为一个虚构品牌生成 Logo 概念、海报和 3 张风格统一的社交媒体配图。</p></div>
  <div class="mini"><h5>练习 3：AI 短片</h5><p>按第 09 章流程完成一支 30 秒短片：剧本 → 分镜 → 关键帧 → 图生视频 → 配音配乐 → 剪辑。</p></div>
  <div class="mini"><h5>练习 4：AI 应用</h5><p>用 Coze 或 Dify 搭建一个基于自己笔记的知识库问答机器人。</p></div>
</div>`
    },
    {
      id: 'resources', title: '推荐学习资源',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>类型</th><th>资源</th><th>说明</th></tr>
<tr><td>官方文档</td><td>各大模型厂商的开放平台文档、提示词指南</td><td>OpenAI、Anthropic、Google、DeepSeek、阿里云百炼、火山方舟等都提供了免费的提示词和 API 教程</td></tr>
<tr><td>入门课程</td><td>吴恩达《AI for Everyone》《ChatGPT Prompt Engineering for Developers》等</td><td>DeepLearning.AI 平台上有大量免费短课程</td></tr>
<tr><td>原理可视化</td><td>3Blue1Brown 神经网络与 Transformer 系列视频</td><td>用动画讲清楚深度学习和注意力机制</td></tr>
<tr><td>深入原理</td><td>Andrej Karpathy 的“从零构建 GPT”系列视频</td><td>适合有编程基础、想动手实现模型的学习者</td></tr>
<tr><td>开源社区</td><td>Hugging Face、ModelScope 魔搭社区、GitHub</td><td>下载开源模型、数据集，体验在线 Demo</td></tr>
<tr><td>AI 绘画</td><td>ComfyUI 官方示例、LiblibAI、Civitai 社区</td><td>学习工作流、LoRA 和提示词</td></tr>
<tr><td>论文原文</td><td>《Attention Is All You Need》（2017）、DDPM（2020）、InstructGPT（2022）</td><td>本站提到的关键技术的原始论文</td></tr>
</table></div>
<div class="note tip"><b>保持更新</b>AI 领域变化以“周”计。关注几家主要厂商的官方发布，加上一两个高质量的资讯来源就足够了，不必追逐每一条新闻。<b>动手用起来，比看资讯更重要。</b></div>`
    }
  ]
});
