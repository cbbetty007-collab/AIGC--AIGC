CHAPTERS.push({
  id: 'audio', num: '11', title: 'AI 生成音乐与音频', en: 'AI Music & Audio', color: '#14995a',
  summary: '声音的数字表示、AI 作曲（互动编排歌曲结构）、语音合成与声音克隆、音效、语音交互、版权风险。',
  intro: '从输入一句歌词得到一首完整的歌，到用 10 秒录音克隆出自己的声音，AI 音频技术已经让<b>“人人都能作曲、人人都有配音演员”</b>成为现实。这一章介绍音乐生成、语音合成和音效生成三大方向。',
  sections: [
    {
      id: 'sound', title: 'AI 如何“看懂”声音',
      html: `
<div class="kp">
  <figure class="fig">
    <svg viewBox="0 0 400 240">
      <rect width="400" height="240" class="f-surf"/>
      <text x="16" y="22" class="t t-b t-ink">① 波形：声音随时间的振动</text>
      <path d="M16 62 Q 26 30 36 62 T 56 62 T 76 62 Q 84 40 92 62 T 108 62 Q 120 20 132 62 T 156 62 Q 162 50 168 62 T 180 62 Q 196 26 212 62 T 244 62 Q 252 48 260 62 T 276 62 Q 292 30 308 62 T 340 62 Q 352 44 364 62 T 384 62" class="st-acc f-none" stroke-width="1.6"/>
      <text x="16" y="108" class="t t-b t-ink">② 频谱图：把声音“画”成图片</text>
      <g>
        <rect x="16" y="118" width="368" height="80" rx="4" fill="#1a1440"/>
        <g opacity=".9"><rect x="20" y="170" width="40" height="22" fill="#7c3aed"/><rect x="20" y="150" width="40" height="14" fill="#c026d3" opacity=".7"/><rect x="66" y="160" width="50" height="32" fill="#f97316"/><rect x="66" y="132" width="50" height="16" fill="#fbbf24" opacity=".7"/><rect x="122" y="176" width="30" height="16" fill="#7c3aed"/><rect x="158" y="150" width="60" height="42" fill="#f97316"/><rect x="158" y="124" width="60" height="18" fill="#fde047" opacity=".7"/><rect x="224" y="166" width="40" height="26" fill="#c026d3"/><rect x="270" y="156" width="56" height="36" fill="#f97316"/><rect x="270" y="130" width="56" height="16" fill="#fbbf24" opacity=".6"/><rect x="332" y="172" width="48" height="20" fill="#7c3aed"/></g>
      </g>
      <g class="t t-s t-3"><text x="16" y="214">横轴：时间　纵轴：频率（音高）　颜色：能量（响度）</text></g>
      <text x="16" y="232" class="t t-s">③ 也可以把声音压缩成离散的“音频 Token”，像文字一样逐个生成</text>
    </svg>
    <figcaption>声音可以表示为波形、频谱图或音频 Token</figcaption>
  </figure>
  <div class="txt">
    <p>AI 处理声音主要有两条技术路线：</p>
    <ul>
      <li><b>音频 Token + 语言模型</b>：用“神经音频编解码器”把声音压缩成离散 Token，然后像大语言模型生成文字一样，逐个预测音频 Token，最后解码回声音。很多语音合成和音乐模型采用这种方式。</li>
      <li><b>扩散模型</b>：把频谱图或音频潜变量当作“图像”来去噪生成，常用于音乐和音效。</li>
    </ul>
    <p>两种方式也常常结合：语言模型负责“写什么”（结构、歌词、旋律走向），扩散模型或解码器负责“音色质感”。</p>
  </div>
</div>`
    },
    {
      id: 'music', title: 'AI 作曲：一句话生成一首歌',
      html: `
<div class="demo" data-demo="song"></div>
<div class="tbl-wrap"><table class="tbl">
<tr><th>工具</th><th>特点</th></tr>
<tr><td>Suno</td><td>最知名的 AI 歌曲生成工具，输入歌词与风格即可生成带人声、伴奏的完整歌曲，支持延长、替换片段</td></tr>
<tr><td>Udio</td><td>音质和编曲细节较好，适合对质感要求较高的创作</td></tr>
<tr><td>海绵音乐（字节）、Mureka（昆仑万维）等</td><td>国产 AI 音乐工具，对中文歌词和国风更友好</td></tr>
<tr><td>Stable Audio 等</td><td>侧重器乐片段、循环素材和音效</td></tr>
</table></div>
<div class="note tip"><b>写歌词的技巧</b>用 [Verse]、[Chorus] 等结构标签分段；副歌要短、重复、好记；每行字数尽量接近，节奏更整齐；可以先让大语言模型帮你写歌词，再交给音乐模型谱曲演唱。</div>`
    },
    {
      id: 'tts', title: '语音合成（TTS）与声音克隆',
      html: `
<figure class="fig full">
  <svg viewBox="0 0 800 200">
    <rect width="800" height="200" class="f-surf"/>
    <defs><marker id="au-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--ink-3)"/></marker></defs>
    <g class="st-ink3" marker-end="url(#au-ar)"><path d="M180 70h30"/><path d="M400 90h30"/><path d="M600 90h30"/><path d="M180 130h30" /></g>
    <g text-anchor="middle">
      <rect x="20" y="44" width="160" height="52" rx="10" class="f-surf2 st"/><text x="100" y="66" class="t t-s t-ink">“欢迎收听今天的</text><text x="100" y="84" class="t t-s t-ink">AI 早报！”</text>
      <rect x="20" y="108" width="160" height="44" rx="10" class="f-c3"/><text x="100" y="128" class="t t-s t-w t-b">10 秒参考录音</text><text x="100" y="144" class="t t-s t-w">（克隆音色，可选）</text>
      <rect x="216" y="50" width="184" height="90" rx="12" class="f-acc"/><text x="308" y="80" class="t t-b t-w">语音合成模型</text><text x="308" y="100" class="t t-s t-w">理解文字 → 韵律、停顿、情感</text><text x="308" y="118" class="t t-s t-w">+ 目标音色</text>
      <rect x="436" y="60" width="164" height="60" rx="10" class="f-c2"/><text x="518" y="86" class="t t-b t-w">声码器 / 解码器</text><text x="518" y="104" class="t t-s t-w">生成音频波形</text>
      <rect x="636" y="56" width="144" height="68" rx="10" class="f-surf2"/>
      <path d="M650 90 q 6 -20 12 0 t 12 0 q 6 -14 12 0 t 12 0 q 6 -24 12 0 t 12 0 q 6 -10 12 0 t 12 0 q 6 -18 12 0" class="st-ok f-none" stroke-width="2"/>
      <text x="708" y="146" class="t t-s">逼真的语音</text>
    </g>
    <path d="M180 130h20v-40h16" class="st-ink3 f-none"/>
  </svg>
  <figcaption>现代 TTS：只需几秒钟参考音频即可“零样本”克隆音色</figcaption>
</figure>
<div class="cards3">
  <div class="mini"><h5>🎙 配音</h5><p>短视频旁白、有声书、课程讲解、广告配音，可调语速、情绪、停顿。</p></div>
  <div class="mini"><h5>🌐 多语种</h5><p>同一个音色说多种语言，用于视频翻译配音、跨境营销。</p></div>
  <div class="mini"><h5>🧑‍🦯 无障碍</h5><p>为视障人士朗读文字，帮助因病失声的人用自己原来的声音“说话”。</p></div>
</div>
<p>代表工具：ElevenLabs、MiniMax 语音、豆包/火山引擎语音、讯飞配音、阿里 CosyVoice（开源）、GPT-SoVITS（开源社区）等。</p>
<div class="note warn"><b>声音也是个人信息</b>未经本人同意克隆和使用他人声音，可能侵犯声音权益；利用克隆声音冒充亲友进行诈骗已经出现。正规平台通常要求验证声音所有权。</div>`
    },
    {
      id: 'sfx', title: '音效、配乐与语音交互',
      html: `
<div class="kp rev">
  <figure class="fig">
    <svg viewBox="0 0 400 210">
      <rect width="400" height="210" class="f-surf"/>
      <rect x="16" y="16" width="168" height="80" rx="10" class="f-soft"/>
      <text x="28" y="38" class="t t-b t-acc">文字 → 音效</text>
      <text x="28" y="60" class="t t-s">“木门吱呀一声缓缓打开，</text><text x="28" y="76" class="t t-s">远处有雷声”</text>
      <rect x="200" y="16" width="184" height="80" rx="10" class="f-surf2"/>
      <text x="212" y="38" class="t t-b t-ink">视频 → 配乐/音效</text>
      <text x="212" y="60" class="t t-s">分析画面内容和节奏，</text><text x="212" y="76" class="t t-s">自动生成匹配的声音</text>
      <rect x="16" y="110" width="368" height="86" rx="10" class="f-oks"/>
      <text x="28" y="132" class="t t-b t-ok">实时语音对话</text>
      <text x="28" y="154" class="t t-s">语音识别（ASR）→ 大模型理解 → 语音合成（TTS），</text>
      <text x="28" y="172" class="t t-s">新一代模型直接“听”和“说”，延迟更低，</text>
      <text x="28" y="188" class="t t-s">能听出语气、可以被随时打断</text>
    </svg>
    <figcaption>声音生成正在与视频、对话深度融合</figcaption>
  </figure>
  <div class="txt">
    <ul>
      <li><b>音效生成</b>：用文字描述生成脚步声、环境声、UI 提示音、游戏音效，免去搜素材库的时间；</li>
      <li><b>视频配音配乐</b>：部分视频模型可以在生成画面的同时生成对白、音效和背景音乐；</li>
      <li><b>语音识别（ASR）</b>：会议转写、字幕生成，Whisper 等开源模型准确率很高；</li>
      <li><b>声音处理</b>：AI 降噪、人声与伴奏分离、音质修复、变声；</li>
      <li><b>实时语音助手</b>：像打电话一样与 AI 自然交谈，用于口语练习、客服、陪伴。</li>
    </ul>
  </div>
</div>`
    },
    {
      id: 'copyright', title: '音乐版权与使用规范',
      html: `
<div class="dd">
  <div class="do"><b>✓ 推荐</b><ul>
    <li>使用自己原创的歌词</li>
    <li>商用前确认平台的授权条款（通常付费会员才有商用权）</li>
    <li>按规定标注 AI 生成</li>
    <li>把 AI 当作作曲灵感和小样工具，再由人编曲制作</li>
  </ul></div>
  <div class="dont"><b>✗ 避免</b><ul>
    <li>在提示词中要求模仿某位歌手的嗓音或某首歌的旋律</li>
    <li>未经授权使用他人的歌词</li>
    <li>未经同意克隆他人声音</li>
    <li>把 AI 歌曲冒充真人歌手作品发布</li>
  </ul></div>
</div>
<p>AI 音乐的版权问题在全球仍处于争议和诉讼阶段，主要唱片公司与 AI 音乐公司之间既有诉讼也有合作授权。使用前请关注最新的平台规则和法律动态。</p>`
    }
  ]
});
