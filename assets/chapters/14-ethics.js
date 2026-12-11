CHAPTERS.push({
  id: 'ethics', num: '14', title: 'AI 伦理、安全与法规', en: 'Ethics, Safety & Regulation', color: '#e0484d',
  summary: '版权归属、深度伪造与诈骗、隐私与数据安全、偏见、国内外法规与 AI 内容标识、职业影响与未来趋势。',
  intro: 'AI 能力越强，被误用的后果就越严重。作为 AI 的使用者和创作者，需要了解<b>哪些事不能做、哪些风险要防范、法律有什么要求</b>。这一章不是为了让人害怕 AI，而是帮你安心、负责任地使用它。',
  sections: [
    {
      id: 'copyright', title: '版权：AI 生成的内容归谁？',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 240">
      <rect width="400" height="240" class="f-surf"/>
      <path d="M30 190H370" class="st-ink3"/>
      <defs><linearGradient id="cp-g" x1="0" x2="1"><stop offset="0" stop-color="var(--ink-3)"/><stop offset="1" stop-color="var(--ok)"/></linearGradient></defs>
      <rect x="30" y="170" width="340" height="12" rx="6" fill="url(#cp-g)"/>
      <g class="t t-s" text-anchor="middle">
        <circle cx="60" cy="140" r="22" class="f-surf2 st"/><text x="60" y="144">一句话</text><text x="60" y="212">只输入简单提示词</text>
        <circle cx="200" cy="130" r="30" class="f-soft st-acc"/><text x="200" y="126">反复调参</text><text x="200" y="140">挑选修改</text><text x="200" y="212">有一定创作投入</text>
        <circle cx="340" cy="120" r="38" class="f-oks st-ok"/><text x="340" y="114">大量构思</text><text x="340" y="128">精修重绘</text><text x="340" y="142">人工创作</text><text x="340" y="212">人的独创性贡献显著</text>
      </g>
      <text x="200" y="30" text-anchor="middle" class="t t-b t-ink">人的创作投入越多，越可能获得著作权保护</text>
      <text x="200" y="50" text-anchor="middle" class="t t-s t-3">（各国规则不同，仍在发展中）</text>
    </svg>
    <figcaption>关键看“人”的独创性智力投入</figcaption>
  </figure>
  <div class="txt">
    <h4>两个核心问题</h4>
    <ul>
      <li><b>输出端：AI 生成内容有没有版权？</b>我国已有法院判例认为，当使用者通过设计提示词、反复调整参数、挑选修改等方式体现了独创性智力投入时，AI 生成的图片可以构成作品。美国版权局则认为纯 AI 生成的部分不受版权保护，人类创作部分可以受保护。</li>
      <li><b>输入端：用别人的作品训练 AI 合法吗？</b>这是全球争议焦点，作家、画师、新闻机构、唱片公司与 AI 公司之间有多起诉讼，也有越来越多的授权合作。</li>
    </ul>
    <div class="note warn"><b>使用者需要注意</b>即使 AI 生成的内容本身没问题，如果它与已有作品（如知名动漫角色、商标、明星肖像）高度相似，使用者仍可能承担侵权责任。保留创作过程记录（提示词、修改过程），有助于证明自己的创作贡献。</div>
  </div>
</div>`
    },
    {
      id: 'deepfake', title: '深度伪造与 AI 诈骗',
      html: `
<div class="kp rev">
  <figure class="fig">
    <svg viewBox="0 0 400 230">
      <rect width="400" height="230" class="f-surf"/>
      <rect x="20" y="20" width="160" height="190" rx="16" class="f-surf2 st"/>
      <circle cx="100" cy="80" r="34" fill="#f2c9a0"/><rect x="60" y="120" width="80" height="50" rx="20" class="f-ink2"/>
      <rect x="30" y="180" width="140" height="22" rx="11" class="f-bad"/><text x="100" y="195" text-anchor="middle" class="t t-s t-w">视频通话：妈，我急用钱</text>
      <g class="t t-s"><text x="200" y="40" class="t t-b t-bad">常见骗局</text><text x="200" y="62">· 冒充亲友视频/语音借钱</text><text x="200" y="82">· 冒充领导要求紧急转账</text><text x="200" y="102">· 伪造名人推荐理财产品</text><text x="200" y="122">· 伪造不雅图片敲诈勒索</text>
      <text x="200" y="152" class="t t-b t-ok">防范方法</text><text x="200" y="174">· 涉及转账，换渠道核实</text><text x="200" y="194">· 和家人约定“暗号”</text><text x="200" y="214">· 少在公开平台发高清正脸和语音</text></g>
    </svg>
    <figcaption>“眼见不一定为实，耳听不一定为真”</figcaption>
  </figure>
  <div class="txt">
    <p><b>深度伪造（Deepfake）</b>指用 AI 生成或篡改人脸、声音、视频，制造逼真的虚假内容。它可以用于影视特效和创意娱乐，但也被用于诈骗、造谣和侵犯人格权。</p>
    <h4>识别可疑内容的线索</h4>
    <ul>
      <li>视频通话中让对方转头、用手在脸前挥动，伪造画面容易出现扭曲；</li>
      <li>注意眨眼、口型与声音是否自然同步，光照是否一致；</li>
      <li>查看内容是否带有 AI 生成标识，信息来源是否权威；</li>
      <li>情绪煽动强、要求立即行动、涉及钱款的，先冷静核实。</li>
    </ul>
    <div class="note warn"><b>红线</b>未经同意使用他人的肖像和声音生成内容、制作虚假新闻和谣言、生成色情或侮辱他人的内容，都可能违法甚至构成犯罪。</div>
  </div>
</div>`
    },
    {
      id: 'privacy', title: '隐私、数据安全与偏见',
      html: `
<div class="cards3">
  <div class="mini"><h5>🔒 不要输入敏感信息</h5><p>身份证号、银行卡、病历、合同、公司源代码、客户名单。部分服务可能会用对话数据改进模型，使用前查看隐私设置。</p></div>
  <div class="mini"><h5>🏢 企业使用</h5><p>制定 AI 使用规范；使用企业版或私有部署；对上传的数据进行脱敏和分级管理。</p></div>
  <div class="mini"><h5>⚖ 偏见与歧视</h5><p>训练数据中的社会偏见会被模型学到，例如在招聘筛选中对某些性别、地域产生不公平。关键决策不能只交给 AI。</p></div>
  <div class="mini"><h5>🧠 过度依赖</h5><p>长期让 AI 代劳，可能削弱独立思考和写作能力。学生尤其应把 AI 当作学习辅助，而不是答案机器。</p></div>
  <div class="mini"><h5>🛡 安全攻击</h5><p>提示词注入、恶意网页诱导智能体执行危险操作、“越狱”绕过安全限制等，是 AI 应用需要防范的新型风险。</p></div>
  <div class="mini"><h5>🌱 资源消耗</h5><p>训练和运行大模型消耗大量电力和水资源，按需使用、选择合适大小的模型也是一种责任。</p></div>
</div>`
    },
    {
      id: 'law', title: '国内外主要法规与 AI 内容标识',
      html: `
<div class="tbl-wrap"><table class="tbl">
<tr><th>法规 / 标准</th><th>施行时间</th><th>要点</th></tr>
<tr><td>《互联网信息服务深度合成管理规定》</td><td>2023 年 1 月</td><td>规范深度合成（换脸、合成语音等）服务，要求对可能导致公众混淆的内容进行显著标识</td></tr>
<tr><td>《生成式人工智能服务管理暂行办法》</td><td>2023 年 8 月</td><td>我国首部专门规范生成式 AI 服务的部门规章：内容安全、训练数据合法、尊重知识产权、保护个人信息；面向公众提供服务需履行备案等程序</td></tr>
<tr><td>《人工智能生成合成内容标识办法》<br>及配套国家标准 GB 45438-2025</td><td>2025 年 9 月 1 日</td><td>AI 生成合成的文本、图片、音频、视频、虚拟场景应添加<b>显式标识</b>（用户能看到的文字、角标、语音提示）和<b>隐式标识</b>（文件元数据中的信息）；平台要核验和提示；用户发布时应主动声明</td></tr>
<tr><td>欧盟《人工智能法》（EU AI Act）</td><td>2024 年生效，2025–2027 年分阶段适用</td><td>按风险分级监管：禁止社会评分等不可接受风险的应用；高风险应用严格合规；通用大模型需履行透明度义务；深度伪造须披露</td></tr>
</table></div>
<figure class="fig full">
  <svg viewBox="0 0 800 170">
    <rect width="800" height="170" class="f-surf"/>
    <g transform="translate(40 20)">
      <rect width="200" height="130" rx="10" class="f-c4" opacity=".75"/><path d="M14 116l50-50 36 30 40-46 46 66z" fill="#fff" opacity=".5"/>
      <rect x="128" y="104" width="64" height="20" rx="4" fill="#000" opacity=".55"/><text x="160" y="118" text-anchor="middle" font-size="11" fill="#fff">AI 生成</text>
    </g>
    <text x="140" y="166" text-anchor="middle" class="t t-s">显式标识：图片角标</text>
    <g transform="translate(300 20)">
      <rect width="200" height="130" rx="10" class="f-surf2 st"/>
      <text x="16" y="28" class="t t-s t-b t-ink">文件元数据</text>
      <g class="t t-s t-m"><text x="16" y="52">AIGC: true</text><text x="16" y="70">Producer: XX 平台</text><text x="16" y="88">ContentID: 7f3a…</text><text x="16" y="106" class="t t-s t-3">（肉眼不可见）</text></g>
    </g>
    <text x="400" y="166" text-anchor="middle" class="t t-s">隐式标识：元数据 / 数字水印</text>
    <g transform="translate(560 20)">
      <rect width="200" height="130" rx="10" class="f-surf2 st"/>
      <rect x="14" y="14" width="172" height="70" rx="6" class="f-c2" opacity=".5"/>
      <rect x="14" y="94" width="172" height="24" rx="12" class="f-warns"/><text x="100" y="110" text-anchor="middle" class="t t-s">ⓘ 作者声明：内容由 AI 生成</text>
    </g>
    <text x="660" y="166" text-anchor="middle" class="t t-s">平台提示：发布时主动声明</text>
  </svg>
  <figcaption>AI 生成合成内容标识的三种形式（示意）</figcaption>
</figure>
<div class="note tip"><b>普通用户怎么做</b>在社交平台发布 AI 生成的图片、视频、文章时，使用平台提供的“AI 生成”声明功能；不要删除或篡改 AI 工具自动添加的标识。法规会持续更新，请以官方最新发布为准。</div>`
    },
    {
      id: 'future', title: 'AI 对职业的影响与未来趋势',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 240">
      <rect width="400" height="240" class="f-surf"/>
      <text x="200" y="24" text-anchor="middle" class="t t-b t-ink">任务层面的变化（而不是整个职业消失）</text>
      <g>
        <rect x="20" y="40" width="170" height="180" rx="12" class="f-bads"/>
        <text x="105" y="64" text-anchor="middle" class="t t-b t-bad">被 AI 大量接手</text>
        <g class="t t-s" text-anchor="middle"><text x="105" y="90">重复性的文案初稿</text><text x="105" y="110">基础翻译与转写</text><text x="105" y="130">简单素材与配图</text><text x="105" y="150">样板代码</text><text x="105" y="170">信息检索与汇总</text></g>
        <rect x="210" y="40" width="170" height="180" rx="12" class="f-oks"/>
        <text x="295" y="64" text-anchor="middle" class="t t-b t-ok">人的价值更加凸显</text>
        <g class="t t-s" text-anchor="middle"><text x="295" y="90">定义问题与目标</text><text x="295" y="110">审美与判断力</text><text x="295" y="130">复杂沟通与协作</text><text x="295" y="150">承担责任与决策</text><text x="295" y="170">真实经验与创意</text><text x="295" y="190">驾驭 AI 的能力</text></g>
      </g>
    </svg>
    <figcaption>“AI 不会取代你，但会用 AI 的人可能会”</figcaption>
  </figure>
  <div class="txt">
    <h4>值得关注的趋势</h4>
    <ul>
      <li><b>智能体化</b>：AI 从回答问题走向独立完成多步骤任务，“AI 同事”逐渐普及；</li>
      <li><b>多模态融合</b>：一个模型同时理解和生成文字、图像、声音、视频；</li>
      <li><b>端侧 AI</b>：手机、电脑、汽车上直接运行的小模型，更快、更保护隐私；</li>
      <li><b>具身智能</b>：AI 进入机器人，在物理世界中行动；</li>
      <li><b>成本持续下降</b>：同等能力的模型价格快速下降，AI 应用越来越普及；</li>
      <li><b>治理与标准</b>：标识、评测、安全规范逐步完善。</li>
    </ul>
    <div class="note ok"><b>给学习者的建议</b>保持好奇，每周花一点时间尝试新工具；把 AI 用进自己的真实工作；同时继续打磨专业基本功和判断力，这是 AI 时代最稳的“护城河”。</div>
  </div>
</div>`
    }
  ]
});
