/* AIGC 知识库 · 互动演示
 * 所有演示均为原理示意，数值是为了说明概念而设定，不代表任何真实模型的输出。 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function title(t) { return '<div class="demo-title">互动：' + t + '</div>'; }
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pickGroup(el, name, opts, multi, defIdx) {
    var html = '<div class="pick" data-group="' + name + '"><b>' + name + '</b><div class="opts">' +
      opts.map(function (o, i) { var on = multi ? (defIdx || []).indexOf(i) >= 0 : i === (defIdx || 0); return '<button type="button" data-i="' + i + '" class="' + (on ? 'on' : '') + '">' + esc(o) + '</button>'; }).join('') + '</div></div>';
    return html;
  }
  function bindPicks(el, multiGroups, cb) {
    $$('.pick', el).forEach(function (g) {
      var multi = multiGroups.indexOf(g.dataset.group) >= 0;
      $$('button', g).forEach(function (b) {
        b.addEventListener('click', function () {
          if (multi) b.classList.toggle('on');
          else { $$('button', g).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); }
          cb();
        });
      });
    });
  }
  function picked(el, name) { return $$('.pick[data-group="' + name + '"] button.on', el).map(function (b) { return +b.dataset.i; }); }

  var D = {};

  /* ===== 1. AI 发展时间线 ===== */
  D.timeline = function (el) {
    var eras = [['萌芽与起伏', '#0fa89b'], ['机器学习', '#8b5cf6'], ['深度学习', '#4a63f5'], ['大模型与 AIGC', '#f2711c']];
    var ev = [
      [1950, 0, '图灵测试', '图灵发表《计算机器与智能》，提出“模仿游戏”：如果人无法分辨对面是人还是机器，就可以认为机器具有智能。'],
      [1956, 0, '达特茅斯会议', '麦卡锡、明斯基、香农等人在达特茅斯会议上首次提出“人工智能”（Artificial Intelligence）一词，AI 成为一门学科。'],
      [1957, 0, '感知机', 'Rosenblatt 提出感知机（Perceptron），最早的可以“学习”的人工神经元模型，是今天神经网络的祖先。'],
      [1966, 0, 'ELIZA', 'MIT 的 ELIZA 通过简单的规则匹配模拟心理咨询师对话，是最早的聊天机器人之一。'],
      [1969, 0, '第一次寒冬', '《感知机》一书指出单层感知机连“异或”问题都解决不了，加上算力和数据不足、承诺无法兑现，70 年代 AI 经费锐减，进入第一次寒冬。'],
      [1980, 1, '专家系统', '把专家知识写成大量“如果…那么…”规则的专家系统开始商业化。但规则难以维护、无法自我学习，80 年代末泡沫破裂，迎来第二次寒冬。'],
      [1986, 1, '反向传播', 'Rumelhart、Hinton、Williams 系统阐述并推广反向传播算法，多层神经网络终于可以有效训练。'],
      [1997, 1, '深蓝', 'IBM 深蓝击败国际象棋世界冠军卡斯帕罗夫。它依靠的是强大的搜索算力，而不是今天意义上的“学习”。'],
      [2006, 1, '深度学习提出', 'Hinton 等人提出深度信念网络的逐层预训练方法，“深度学习”这一说法开始流行。'],
      [2012, 2, 'AlexNet', 'AlexNet 在 ImageNet 图像识别大赛中以巨大优势夺冠。GPU 算力 + 大数据 + 深度卷积网络，引爆深度学习浪潮。'],
      [2014, 2, 'GAN', 'Goodfellow 提出生成对抗网络（GAN）：生成器和判别器互相博弈，AI 开始能“画”出逼真的人脸。'],
      [2016, 2, 'AlphaGo', 'DeepMind 的 AlphaGo 以 4:1 击败围棋世界冠军李世石，深度学习 + 强化学习震惊世界。'],
      [2017, 2, 'Transformer', 'Google 发表论文《Attention Is All You Need》，提出 Transformer 架构。它是今天几乎所有大语言模型的基础。'],
      [2018, 2, 'GPT-1 / BERT', 'OpenAI 发布 GPT-1，Google 发布 BERT，“先在海量文本上预训练，再针对任务微调”的范式确立。'],
      [2020, 2, 'GPT-3 / 扩散模型', 'GPT-3 拥有 1750 亿参数，只给几个例子就能完成新任务（少样本学习）；同年 DDPM 论文让扩散模型走向实用。'],
      [2021, 2, 'CLIP / DALL·E', 'OpenAI 发布图文对齐模型 CLIP 和文生图模型 DALL·E，“用文字生成图片”成为现实。'],
      [2022, 3, 'AIGC 元年', 'Midjourney、Stable Diffusion（开源）引爆 AI 绘画；11 月 30 日 ChatGPT 发布，约两个月用户破亿，生成式 AI 进入大众视野。'],
      [2023, 3, '百模大战', 'GPT-4 发布并支持图像理解；Meta 开放 Llama 权重带动开源生态；文心一言、通义千问、智谱、Kimi 等国产大模型密集发布。'],
      [2024, 3, '视频与推理', '2 月 Sora 视频生成演示引发轰动，可灵等国产视频模型相继上线；GPT-4o 带来实时语音对话；9 月 o1 开启“先思考再回答”的推理模型时代。'],
      [2025, 3, '开源推理与智能体', 'DeepSeek-R1 以开源推理模型引发全球关注；编程智能体和 MCP 协议普及；视频模型开始同时生成画面和声音。'],
      [2026, 3, '智能体时代', 'AI 从“会聊天”走向“能做事”：可长时间自主完成复杂任务的智能体、多模态融合、端侧模型成为主要方向（持续发展中）。']
    ];
    el.innerHTML = title('点击年份查看 AI 发展的关键事件') +
      '<div class="tl-legend">' + eras.map(function (e) { return '<span style="--cc:' + e[1] + '">' + e[0] + '</span>'; }).join('') + '</div>' +
      '<div class="tl-track">' + ev.map(function (e, i) { return '<button class="tl-node" data-i="' + i + '" style="--cc:' + eras[e[1]][1] + '"><i></i><span>' + e[0] + '</span><small>' + e[2] + '</small></button>'; }).join('') + '</div>' +
      '<div class="tl-card" data-card></div><div class="demo-row" style="margin:10px 0 0"><button class="btn" data-prev>← 上一个</button><button class="btn" data-next>下一个 →</button></div>';
    var cur = ev.length - 5;
    function show(i) {
      cur = Math.max(0, Math.min(ev.length - 1, i));
      var e = ev[cur], card = $('[data-card]', el);
      card.style.setProperty('--cc', eras[e[1]][1]);
      card.innerHTML = '<h5>' + e[0] + ' · ' + e[2] + '</h5><p>' + e[3] + '</p>';
      $$('.tl-node', el).forEach(function (n) { n.classList.toggle('on', +n.dataset.i === cur); });
      var node = $('.tl-node.on', el), track = $('.tl-track', el);
      track.scrollLeft = node.offsetLeft - track.clientWidth / 2 + 39;
    }
    $$('.tl-node', el).forEach(function (n) { n.addEventListener('click', function () { show(+n.dataset.i); }); });
    $('[data-prev]', el).addEventListener('click', function () { show(cur - 1); });
    $('[data-next]', el).addEventListener('click', function () { show(cur + 1); });
    show(cur);
  };

  /* ===== 2. 神经元 ===== */
  D.neuron = function (el) {
    el.innerHTML = title('一个神经元如何做决定：“周末要不要去看电影？”') +
      '<div class="row2"><div>' +
      '<label>x₁ 电影评分 <input type="range" min="0" max="1" step="0.05" value="0.8" data-k="x1"> <output></output></label><br>' +
      '<label>x₂ 有朋友约 <input type="range" min="0" max="1" step="1" value="0" data-k="x2"> <output></output></label><br>' +
      '<label>w₁ 评分的权重 <input type="range" min="-4" max="4" step="0.1" value="3" data-k="w1"> <output></output></label><br>' +
      '<label>w₂ 朋友的权重 <input type="range" min="-4" max="4" step="0.1" value="2" data-k="w2"> <output></output></label><br>' +
      '<label>b 偏置（懒得出门） <input type="range" min="-5" max="2" step="0.1" value="-3" data-k="b"> <output></output></label>' +
      '</div><svg class="dsvg" viewBox="0 0 320 200" data-svg></svg></div>' +
      '<div class="demo-out" data-o></div>' +
      '<p class="muted-s">神经元把输入乘以权重后相加，再加上偏置，最后经过激活函数（这里是 Sigmoid）压缩到 0–1 之间。“训练”就是自动调整 w 和 b，让输出越来越接近正确答案。一个大模型里有数十亿到上万亿个这样的参数。</p>';
    var v = {};
    function upd() {
      $$('input', el).forEach(function (i) { v[i.dataset.k] = +i.value; i.nextElementSibling.textContent = (+i.value).toFixed(i.dataset.k === 'x2' ? 0 : 2); });
      var z = v.x1 * v.w1 + v.x2 * v.w2 + v.b, y = 1 / (1 + Math.exp(-z));
      function lw(w) { return Math.max(1, Math.abs(w) * 2); }
      function lc(w) { return w >= 0 ? 'var(--acc)' : 'var(--bad)'; }
      $('[data-svg]', el).innerHTML =
        '<line x1="50" y1="60" x2="160" y2="100" stroke="' + lc(v.w1) + '" stroke-width="' + lw(v.w1) + '"/>' +
        '<line x1="50" y1="140" x2="160" y2="100" stroke="' + lc(v.w2) + '" stroke-width="' + lw(v.w2) + '"/>' +
        '<line x1="160" y1="100" x2="260" y2="100" class="st-ink" stroke-width="2"/>' +
        '<circle cx="50" cy="60" r="22" class="f-surf st-ink3"/><text x="50" y="65" text-anchor="middle" class="t t-b t-ink">' + v.x1.toFixed(2) + '</text>' +
        '<circle cx="50" cy="140" r="22" class="f-surf st-ink3"/><text x="50" y="145" text-anchor="middle" class="t t-b t-ink">' + v.x2 + '</text>' +
        '<text x="100" y="66" class="t t-s">w₁=' + v.w1.toFixed(1) + '</text><text x="100" y="146" class="t t-s">w₂=' + v.w2.toFixed(1) + '</text>' +
        '<circle cx="160" cy="100" r="30" class="f-acc"/><text x="160" y="96" text-anchor="middle" class="t t-s t-w">Σ + b</text><text x="160" y="112" text-anchor="middle" class="t t-s t-w">z=' + z.toFixed(2) + '</text>' +
        '<rect x="226" y="80" width="40" height="40" rx="8" class="f-c2"/><path d="M230 112c12 0 14-24 32-24" stroke="#fff" stroke-width="2" fill="none"/>' +
        '<circle cx="292" cy="100" r="22" fill="' + (y >= 0.5 ? 'var(--ok)' : 'var(--ink-3)') + '"/><text x="292" y="105" text-anchor="middle" class="t t-b t-w">' + y.toFixed(2) + '</text>' +
        '<text x="50" y="186" text-anchor="middle" class="t t-s">输入</text><text x="160" y="186" text-anchor="middle" class="t t-s">加权求和</text><text x="246" y="146" text-anchor="middle" class="t t-s">激活函数</text><text x="292" y="186" text-anchor="middle" class="t t-s">输出</text>';
      $('[data-o]', el).innerHTML = 'z = ' + v.x1.toFixed(2) + '×' + v.w1.toFixed(1) + ' + ' + v.x2 + '×' + v.w2.toFixed(1) + ' + (' + v.b.toFixed(1) + ') = <b>' + z.toFixed(2) + '</b>　→　sigmoid(z) = <b>' + y.toFixed(2) + '</b>　→　决定：<b>' + (y >= 0.5 ? '去看电影 🎬' : '在家休息 🛋') + '</b>';
    }
    $$('input', el).forEach(function (i) { i.addEventListener('input', upd); });
    upd();
  };

  /* ===== 3. 梯度下降 ===== */
  D.gradient = function (el) {
    el.innerHTML = title('梯度下降：调整学习率，看模型如何“下山”找到误差最低点') +
      '<div class="demo-row"><label>学习率 <input type="range" min="0.2" max="7" step="0.1" value="1.2" data-lr> <output></output></label>' +
      '<button class="btn on" data-step>走一步</button><button class="btn" data-auto>连走 10 步</button><button class="btn" data-reset>重置</button></div>' +
      '<svg class="dsvg" viewBox="0 0 440 230" data-svg></svg><div class="demo-out" data-o></div>';
    var lrI = $('[data-lr]', el), x = 0.6, trail = [];
    function f(x) { return 0.15 * (x - 6) * (x - 6) + 1; }
    function X(x) { return 30 + x / 12 * 380; } function Y(y) { return 205 - (y - 1) / 6 * 170; }
    var path = ''; for (var i = 0; i <= 120; i++) { var xx = i / 10; path += (i ? 'L' : 'M') + X(xx).toFixed(1) + ' ' + Y(f(xx)).toFixed(1); }
    function draw(msg) {
      var lr = +lrI.value; $('output', el).textContent = lr.toFixed(1);
      var dots = trail.map(function (p, i) { return '<circle cx="' + X(p).toFixed(1) + '" cy="' + Math.max(8, Y(f(p))).toFixed(1) + '" r="3" fill="var(--c4)" opacity="' + (0.3 + 0.7 * i / Math.max(1, trail.length)) + '"/>'; }).join('');
      var lines = trail.map(function (p, i) { if (!i) return ''; var a = trail[i - 1]; return '<line x1="' + X(a) + '" y1="' + Math.max(8, Y(f(a))) + '" x2="' + X(p) + '" y2="' + Math.max(8, Y(f(p))) + '" stroke="var(--c4)" stroke-dasharray="3 3"/>'; }).join('');
      var cx = Math.max(10, Math.min(430, X(x))), cy = Math.max(8, Y(f(x)));
      $('[data-svg]', el).innerHTML = '<path d="M30 205H420M30 205V20" class="st-ink3"/><path d="' + path + '" class="st-acc f-none" stroke-width="3"/>' +
        '<text x="226" y="224" text-anchor="middle" class="t t-s">参数 w</text><text x="12" y="110" class="t t-s" transform="rotate(-90 12 110)" text-anchor="middle">误差 Loss</text>' +
        '<circle cx="' + X(6) + '" cy="' + Y(1) + '" r="5" class="f-ok"/><text x="' + X(6) + '" y="' + (Y(1) - 10) + '" text-anchor="middle" class="t t-s t-ok">最低点</text>' + lines + dots +
        '<circle cx="' + cx + '" cy="' + cy + '" r="9" class="f-bad"/>';
      var g = 0.3 * (x - 6);
      $('[data-o]', el).innerHTML = '当前 w = <b>' + x.toFixed(2) + '</b>，误差 = <b>' + f(x).toFixed(3) + '</b>，梯度（坡度）= ' + g.toFixed(2) + '<br>' + (msg || '每一步：w ← w − 学习率 × 梯度。沿着坡度向下走。');
    }
    function step() {
      var lr = +lrI.value; trail.push(x); x = x - lr * 0.3 * (x - 6); if (trail.length > 30) trail.shift();
      var k = lr * 0.3, msg;
      if (Math.abs(x) > 1e4) { x = Math.sign(x) * 1e4; }
      if (k < 0.5) msg = '学习率较小：稳定但走得慢，需要很多步。';
      else if (k <= 1.05) msg = '学习率合适：很快接近最低点。';
      else if (k < 2) msg = '学习率偏大：在最低点两侧来回震荡，但仍在收敛。';
      else msg = '学习率过大：步子迈得太大，越跳越远，训练“发散”了！';
      draw(msg);
    }
    $('[data-step]', el).addEventListener('click', step);
    $('[data-auto]', el).addEventListener('click', function () { var n = 0; var t = setInterval(function () { step(); if (++n >= 10) clearInterval(t); }, 180); });
    $('[data-reset]', el).addEventListener('click', function () { x = 0.6; trail = []; draw(); });
    lrI.addEventListener('input', function () { draw(); });
    draw();
  };

  /* ===== 4. 分词 Tokenizer ===== */
  D.tokenizer = function (el) {
    var dict = ['人工', '智能', '模型', '生成', '我们', '今天', '天气', '学习', '数据', '图片', '视频', '设计', '知识', '中国', '一个', '什么', '可以', '没有', '因为', '所以', '问题', '时间', '世界', '工作', '音乐', '代码', '大家', '自己', '已经', '非常', '喜欢', '这个', '那个', '应用', '内容'];
    el.innerHTML = title('输入任意文字，看看模型“眼中”的 Token') +
      '<textarea data-in>AIGC 让人工智能生成图片、视频和音乐。Transformers are amazing! 2026</textarea>' +
      '<div class="demo-row" style="margin-top:8px"><span class="kv">字符数 <b data-c></b></span><span class="kv">Token 数 <b data-t></b></span><span class="kv">平均每个 Token <b data-r></b> 个字符</span></div>' +
      '<div class="tok-wrap" data-o></div><div class="tok-ids" data-ids></div>' +
      '<p class="muted-s">这是简化的示意分词器：常见中文词合并为一个 Token，英文按词根/后缀拆分，数字每 3 位一组。真实模型使用 BPE 等算法从海量语料中“学”出词表，不同模型的切分结果不同。一般来说，中文 1 个 Token 约 1–2 个汉字，英文 1 个 Token 约 4 个字母。</p>';
    var colors = ['#c7d2fe', '#fde68a', '#bbf7d0', '#fecaca', '#ddd6fe', '#a5f3fc', '#fed7aa', '#fbcfe8'];
    function tokenize(s) {
      var out = [], re = /[一-鿿]+|\s?[A-Za-z]+|\d+|\s+|[^\sA-Za-z\d一-鿿]/g, m;
      while ((m = re.exec(s))) {
        var t = m[0];
        if (/^[一-鿿]+$/.test(t)) {
          for (var i = 0; i < t.length;) { var two = t.substr(i, 2); if (two.length === 2 && dict.indexOf(two) >= 0) { out.push(two); i += 2; } else { out.push(t[i]); i++; } }
        } else if (/^\s?[A-Za-z]+$/.test(t)) {
          var w = t, suf = ['ing', 'tion', 'ers', 'ed', 'er', 'ly', 'es', 's'], done = false;
          if (w.trim().length > 5) for (var k = 0; k < suf.length; k++) { var sf = suf[k]; if (w.length - sf.length >= 4 && w.slice(-sf.length) === sf) { var head = w.slice(0, -sf.length); if (head.trim().length > 6) { out.push(head.slice(0, Math.ceil(head.length / 2))); out.push(head.slice(Math.ceil(head.length / 2))); } else out.push(head); out.push(sf); done = true; break; } }
          if (!done) { if (w.trim().length > 8) { out.push(w.slice(0, Math.ceil(w.length / 2))); out.push(w.slice(Math.ceil(w.length / 2))); } else out.push(w); }
        } else if (/^\d+$/.test(t)) { for (var j = 0; j < t.length; j += 3) out.push(t.substr(j, 3)); }
        else out.push(t);
      }
      return out;
    }
    function upd() {
      var s = $('[data-in]', el).value, toks = tokenize(s);
      $('[data-o]', el).innerHTML = toks.map(function (t, i) { return '<span class="tok" style="background:' + colors[i % colors.length] + '">' + esc(t.replace(/ /g, '·').replace(/\n/g, '↵')) + '</span>'; }).join('');
      $('[data-ids]', el).textContent = 'Token ID：[' + toks.map(function (t) { return hash(t) % 100000; }).join(', ') + ']';
      $('[data-c]', el).textContent = s.length; $('[data-t]', el).textContent = toks.length; $('[data-r]', el).textContent = toks.length ? (s.length / toks.length).toFixed(2) : 0;
    }
    $('[data-in]', el).addEventListener('input', upd); upd();
  };

  /* ===== 5. 词向量 Embedding ===== */
  D.embedding = function (el) {
    var W = [['猫', 20, 72, 0], ['狗', 27, 79, 0], ['老虎', 12, 83, 0], ['兔子', 31, 66, 0], ['苹果', 66, 82, 1], ['香蕉', 76, 74, 1], ['葡萄', 72, 89, 1], ['西瓜', 82, 85, 1], ['手机', 74, 32, 2], ['电脑', 83, 24, 2], ['芯片', 88, 36, 2], ['汽车', 52, 50, 3], ['火车', 59, 57, 3], ['飞机', 47, 59, 3], ['男人', 16, 40, 4], ['女人', 32, 34, 4], ['国王', 20, 18, 4], ['女王', 36, 12, 4]];
    var cc = ['var(--c4)', 'var(--ok)', 'var(--acc)', 'var(--c2)', 'var(--c5)'];
    el.innerHTML = title('点击一个词，看看语义空间里离它最近的词') +
      '<div class="demo-row"><button class="btn" data-ana>演示向量运算：国王 − 男人 + 女人 ≈ ?</button></div>' +
      '<svg class="dsvg" viewBox="0 0 440 300" data-svg></svg><div class="demo-out" data-o>点击图中任意一个词。</div>' +
      '<p class="muted-s">真实的词向量有几百到几千个维度，这里压缩成 2 维方便观察。意思相近的词在空间中靠得近；而且“方向”也有含义：从“男人”到“女人”的方向，和从“国王”到“女王”的方向几乎一样。这就是模型“理解”语义的方式，也是 RAG 检索、推荐、以图搜图的基础。</p>';
    function X(v) { return 20 + v * 4; } function Y(v) { return 290 - v * 2.8; }
    function draw(sel, extra) {
      var s = '';
      if (sel != null) {
        var a = W[sel];
        var ds = W.map(function (w, i) { return [i, Math.hypot(w[1] - a[1], w[2] - a[2])]; }).filter(function (d) { return d[0] !== sel; }).sort(function (p, q) { return p[1] - q[1]; }).slice(0, 3);
        ds.forEach(function (d) { var b = W[d[0]]; s += '<line x1="' + X(a[1]) + '" y1="' + Y(a[2]) + '" x2="' + X(b[1]) + '" y2="' + Y(b[2]) + '" stroke="var(--acc)" stroke-width="2" stroke-dasharray="4 3"/>'; });
        $('[data-o]', el).innerHTML = '与 <b>' + a[0] + '</b> 最相近的词：' + ds.map(function (d) { return '<b>' + W[d[0]][0] + '</b>（相似度 ' + Math.exp(-d[1] / 30).toFixed(2) + '）'; }).join('、');
      }
      if (extra) s += extra;
      W.forEach(function (w, i) {
        s += '<g class="clk" data-i="' + i + '"><circle cx="' + X(w[1]) + '" cy="' + Y(w[2]) + '" r="' + (i === sel ? 8 : 6) + '" fill="' + cc[w[3]] + '"/><text x="' + (X(w[1]) + 10) + '" y="' + (Y(w[2]) + 4) + '" class="t ' + (i === sel ? 't-b t-ink' : '') + '">' + w[0] + '</text></g>';
      });
      $('[data-svg]', el).innerHTML = '<g class="t t-s t-3"><text x="30" y="205">人物</text><text x="30" y="60">动物</text><text x="380" y="28">水果</text><text x="400" y="170">科技</text><text x="262" y="106">交通</text></g>' + s;
      $$('[data-svg] .clk', el).forEach(function (g) { g.addEventListener('click', function () { draw(+g.dataset.i); }); });
    }
    $('[data-ana]', el).addEventListener('click', function () {
      var m = W[14], w = W[15], k = W[16], q = W[17];
      var arr = '<defs><marker id="emb-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c4)"/></marker></defs>' +
        '<line x1="' + X(m[1]) + '" y1="' + Y(m[2]) + '" x2="' + X(w[1]) + '" y2="' + Y(w[2]) + '" stroke="var(--c4)" stroke-width="2.5" marker-end="url(#emb-ar)"/>' +
        '<line x1="' + X(k[1]) + '" y1="' + Y(k[2]) + '" x2="' + X(q[1]) + '" y2="' + Y(q[2]) + '" stroke="var(--c4)" stroke-width="2.5" marker-end="url(#emb-ar)"/>' +
        '<circle cx="' + X(q[1]) + '" cy="' + Y(q[2]) + '" r="14" fill="none" stroke="var(--c4)" stroke-width="2"/>';
      draw(null, arr);
      $('[data-o]', el).innerHTML = '国王 − 男人 + 女人 ≈ <b>女王</b>。两个橙色箭头方向和长度几乎相同，表示“性别”这个语义被编码成了空间里的一个方向。';
    });
    draw(null);
  };

  /* ===== 6. 注意力 ===== */
  D.attention = function (el) {
    var S = {
      tired: ['小猫', '没有', '跳上', '桌子', '，', '因为', '它', '太', '累', '了'],
      high: ['小猫', '没有', '跳上', '桌子', '，', '因为', '它', '太', '高', '了']
    };
    var special = {
      tired: { 6: { 0: 6, 8: 2.2, 3: 0.6 }, 8: { 6: 3, 0: 2.5, 7: 1.5 }, 2: { 0: 3, 3: 3 }, 3: { 2: 3, 0: 1 }, 0: { 2: 2.5, 6: 1.5 } },
      high: { 6: { 3: 6, 8: 2.2, 0: 0.6 }, 8: { 6: 3, 3: 2.5, 7: 1.5 }, 2: { 0: 3, 3: 3 }, 3: { 2: 3, 8: 1.5, 6: 1.2 }, 0: { 2: 2.5 } }
    };
    el.innerHTML = title('点击一个词，看它在“注意”哪些词') +
      '<div class="demo-row"><button class="btn on" data-s="tired">句子 A：…因为它太累了</button><button class="btn" data-s="high">句子 B：…因为它太高了</button></div>' +
      '<div class="attn-tokens" data-t></div><svg class="dsvg" viewBox="0 0 440 150" data-svg></svg><div class="demo-out" data-o></div>' +
      '<p class="muted-s">“它”指的是谁？人一看就懂，机器靠的是<b>自注意力机制</b>：每个词都会计算自己与句子中其他所有词的相关程度（注意力权重），再按权重汇总信息。对比 A、B 两句话，只改了最后一个词，“它”的注意力就从“小猫”转向了“桌子”。真实模型有几十层、每层几十个“注意力头”，各自关注不同的关系。</p>';
    var mode = 'tired', sel = 6;
    function weights() {
      var toks = S[mode], sp = (special[mode][sel]) || {};
      var raw = toks.map(function (t, j) { var v = Math.exp(-Math.abs(j - sel) * 0.8) * 1.2; if (j === sel) v = 1.2; if (t === '，' || t === '了') v *= 0.3; if (sp[j]) v += sp[j]; return v; });
      var sum = raw.reduce(function (a, b) { return a + b; }, 0);
      return raw.map(function (v) { return v / sum; });
    }
    function draw() {
      var toks = S[mode], w = weights();
      $('[data-t]', el).innerHTML = toks.map(function (t, i) { return '<button class="' + (i === sel ? 'src' : '') + '" data-i="' + i + '">' + t + '<span class="w" style="width:' + (i === sel ? 0 : Math.round(w[i] * 100 / Math.max.apply(null, w.filter(function (_, k) { return k !== sel; })) )) + '%"></span></button>'; }).join('');
      $$('[data-t] button', el).forEach(function (b) { b.addEventListener('click', function () { sel = +b.dataset.i; draw(); }); });
      var n = toks.length, gx = function (i) { return 25 + i * (390 / (n - 1)); }, s = '';
      toks.forEach(function (t, i) {
        if (i !== sel) s += '<path d="M' + gx(sel) + ' 30 Q ' + ((gx(sel) + gx(i)) / 2) + ' ' + (30 + Math.abs(i - sel) * 9 + 30) + ' ' + gx(i) + ' 120" fill="none" stroke="var(--c4)" stroke-width="' + (1 + w[i] * 24).toFixed(1) + '" opacity="' + (0.15 + w[i] * 2.4).toFixed(2) + '"/>';
      });
      toks.forEach(function (t, i) { s += '<text x="' + gx(i) + '" y="22" text-anchor="middle" class="t ' + (i === sel ? 't-b t-acc' : '') + '">' + t + '</text><text x="' + gx(i) + '" y="140" text-anchor="middle" class="t">' + t + '</text>'; });
      $('[data-svg]', el).innerHTML = s;
      var top = w.map(function (v, i) { return [i, v]; }).filter(function (p) { return p[0] !== sel; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3);
      $('[data-o]', el).innerHTML = '「<b>' + toks[sel] + '</b>」最关注：' + top.map(function (p) { return '<b>' + toks[p[0]] + '</b> ' + (p[1] * 100).toFixed(0) + '%'; }).join('，');
    }
    $$('[data-s]', el).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.s; $$('[data-s]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }); });
    draw();
  };

  /* ===== 7. 下一个词预测 + 温度 + Top-p ===== */
  D.nexttoken = function (el) {
    var ctx = '今天天气很好，我们一起去';
    var cand = [['公园', 3.2], ['爬山', 2.7], ['吃饭', 2.2], ['看电影', 1.8], ['海边', 1.5], ['图书馆', 0.6], ['上班', 0.1], ['写作业', -0.2], ['月球', -1.8]];
    el.innerHTML = title('大模型如何“接话”：调节温度和 Top-p，看概率分布如何变化') +
      '<div class="gen-line" data-g></div>' +
      '<div class="demo-row" style="margin-top:10px"><label>温度 Temperature <input type="range" min="0.1" max="2" step="0.05" value="1" data-T> <output></output></label>' +
      '<label>Top-p <input type="range" min="0.1" max="1" step="0.05" value="0.9" data-P> <output></output></label></div>' +
      '<div data-bars></div>' +
      '<div class="demo-row" style="margin-top:8px"><button class="btn on" data-one>采样 1 次</button><button class="btn" data-many>采样 20 次看分布</button></div>' +
      '<div class="demo-out" data-o>模型先算出每个候选词的分数，转成概率，再从中“抽签”选出下一个词。</div>';
    var T = $('[data-T]', el), P = $('[data-P]', el);
    function probs() {
      var t = +T.value, ex = cand.map(function (c) { return Math.exp(c[1] / t); }), s = ex.reduce(function (a, b) { return a + b; }, 0);
      var pr = ex.map(function (v) { return v / s; });
      var order = pr.map(function (p, i) { return [i, p]; }).sort(function (a, b) { return b[1] - a[1]; });
      var cum = 0, keep = {};
      for (var k = 0; k < order.length; k++) { keep[order[k][0]] = true; cum += order[k][1]; if (cum >= +P.value) break; }
      return { pr: pr, keep: keep };
    }
    function draw() {
      $('output', T.parentNode).textContent = (+T.value).toFixed(2); $('output', P.parentNode).textContent = (+P.value).toFixed(2);
      var r = probs(), mx = Math.max.apply(null, r.pr);
      $('[data-bars]', el).innerHTML = cand.map(function (c, i) { return '<div class="pb ' + (r.keep[i] ? '' : 'out') + '"><span>' + c[0] + '</span><div class="bar"><i style="width:' + (r.pr[i] / mx * 100).toFixed(1) + '%"></i></div><span class="p">' + (r.pr[i] * 100).toFixed(1) + '%</span></div>'; }).join('');
    }
    function sample() {
      var r = probs(), ids = Object.keys(r.keep).map(Number), s = ids.reduce(function (a, i) { return a + r.pr[i]; }, 0), x = Math.random() * s;
      for (var k = 0; k < ids.length; k++) { x -= r.pr[ids[k]]; if (x <= 0) return ids[k]; }
      return ids[ids.length - 1];
    }
    $('[data-g]', el).innerHTML = esc(ctx) + '<mark>？</mark>';
    $('[data-one]', el).addEventListener('click', function () { var i = sample(); $('[data-g]', el).innerHTML = esc(ctx) + '<mark>' + cand[i][0] + '</mark>'; $('[data-o]', el).innerHTML = '这次抽到了「<b>' + cand[i][0] + '</b>」。多点几次，结果可能不同，这就是同一个问题 AI 每次回答不一样的原因。'; });
    $('[data-many]', el).addEventListener('click', function () {
      var cnt = {}; for (var k = 0; k < 20; k++) { var i = sample(); cnt[i] = (cnt[i] || 0) + 1; }
      var t = +T.value;
      $('[data-o]', el).innerHTML = '20 次采样结果：' + Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).map(function (i) { return cand[i][0] + ' ×' + cnt[i]; }).join('，') +
        '<br>' + (t < 0.4 ? '温度很低：几乎总是选概率最高的词，回答稳定但单调，适合写代码、做数学、提取信息。' : t > 1.4 ? '温度很高：低概率的词也常被选中，更有创意，但也更容易“胡说”。' : '温度适中：在稳定和多样之间平衡，适合日常对话和写作。');
    });
    T.addEventListener('input', draw); P.addEventListener('input', draw); draw();
  };

  /* ===== 8. 上下文窗口 ===== */
  D.context = function (el) {
    var msgs = [['系统', '你是一位耐心的旅行规划助手。', 30, 1], ['用户', '我想 10 月去云南玩 7 天，预算 6000 元。', 40], ['AI', '好的！推荐昆明—大理—丽江路线……（详细行程）', 420], ['用户', '我不吃辣，也不想太早起床。', 30], ['AI', '已调整：每天 9 点后出发，餐厅都选了不辣的……', 380], ['用户', '大理那天能加一个骑行洱海吗？', 30], ['AI', '可以，把第 3 天下午改为环洱海骑行……', 260], ['用户', '帮我把住宿换成民宿。', 20], ['AI', '已替换为 6 家评分 4.8 以上的民宿……', 300], ['用户', '再算一下总花费。', 16], ['AI', '交通 1800 + 住宿 2100 + 餐饮 1200 + 门票 600 = 5700 元。', 140], ['用户', '对了，我刚才说的饮食要求还记得吗？', 30]];
    el.innerHTML = title('上下文窗口：模型一次能“看到”的内容是有限的') +
      '<div class="demo-row"><label>上下文窗口 <input type="range" min="300" max="1800" step="50" value="800" data-w> <output></output> Token</label></div>' +
      '<div class="log" data-o></div><div class="demo-out" data-r></div>' +
      '<p class="muted-s">每次对话，模型都会重新读一遍窗口内的全部内容。超出窗口的早期内容会被截掉（不同产品的处理方式不同，也可能被压缩成摘要），模型就“忘了”。当前主流模型的窗口从几万到上百万 Token 不等，但窗口越长，成本越高，中间部分的信息也越容易被忽视。</p>';
    function upd() {
      var w = +$('[data-w]', el).value; $('output', el).textContent = w;
      var used = msgs[0][2], vis = {}; vis[0] = true;
      for (var i = msgs.length - 1; i > 0; i--) { if (used + msgs[i][2] <= w) { used += msgs[i][2]; vis[i] = true; } else break; }
      $('[data-o]', el).innerHTML = msgs.map(function (m, i) {
        var cls = m[0] === '用户' ? 'user' : m[0] === 'AI' ? 'think' : 'obs';
        return '<div class="ln ' + cls + '" style="opacity:' + (vis[i] ? 1 : 0.28) + ';animation:none"><b>' + m[0] + '</b>' + esc(m[1]) + ' <span class="kv">（' + m[2] + ' Token）' + (vis[i] ? '' : ' · 已超出窗口') + '</span></div>';
      }).join('');
      $('[data-r]', el).innerHTML = '窗口内已使用 <b>' + used + '</b> / ' + w + ' Token。' + (vis[3] ? '模型还能看到“我不吃辣”，可以正确回答最后的问题 ✅' : '“我不吃辣”已经被挤出窗口，模型很可能答不上来，甚至编造一个答案 ❌');
    }
    $('[data-w]', el).addEventListener('input', upd); upd();
  };

  /* ===== 9. 术语卡片 ===== */
  D.flashcards = function (el) {
    var T = [
      ['基础', 'AI 人工智能', 'Artificial Intelligence', '让机器表现出类似人类智能的技术总称，包括感知、推理、学习、决策等。'],
      ['基础', '机器学习', 'Machine Learning', '不直接编写规则，而是让计算机从数据中自己总结规律的方法。'],
      ['基础', '深度学习', 'Deep Learning', '使用多层神经网络的机器学习方法，是当今 AI 的主流技术。'],
      ['基础', '神经网络', 'Neural Network', '受大脑启发、由大量“神经元”按层连接的计算模型。'],
      ['基础', '参数', 'Parameters', '神经网络中可以被训练调整的数值（权重和偏置）。“7B 模型”指约 70 亿个参数。'],
      ['基础', '算力', 'Compute', '训练和运行模型所需的计算能力，通常以 GPU 数量和运算次数衡量。'],
      ['模型', '大语言模型', 'LLM', '在海量文本上训练、能理解和生成自然语言的超大规模模型。'],
      ['模型', 'Transformer', 'Transformer', '2017 年提出的神经网络架构，核心是自注意力机制，是大模型的基础。'],
      ['模型', 'Token 词元', 'Token', '模型处理文本的最小单位，可能是一个字、一个词或词的一部分。计费和长度限制都按 Token 计算。'],
      ['模型', '上下文窗口', 'Context Window', '模型一次能处理的最大 Token 数，包括输入和输出。'],
      ['模型', '多模态', 'Multimodal', '能同时理解或生成文字、图像、音频、视频等多种类型信息。'],
      ['模型', '推理模型', 'Reasoning Model', '回答前先进行较长的“内部思考”，擅长数学、编程、复杂分析。'],
      ['模型', '混合专家', 'MoE', '模型由多个“专家”子网络组成，每次只激活其中一部分，参数多但计算省。'],
      ['模型', '开源 / 开放权重', 'Open Weights', '公开模型权重，任何人可下载、本地部署和二次训练（许可协议各有不同）。'],
      ['训练', '预训练', 'Pre-training', '在海量无标注数据上学习“预测下一个词”，获得通用知识和语言能力。'],
      ['训练', '微调', 'Fine-tuning', '在预训练模型基础上，用特定领域的少量数据继续训练，使其更擅长某类任务。'],
      ['训练', 'RLHF', '人类反馈强化学习', '让人类对模型回答打分排序，再用强化学习让模型更符合人类偏好。'],
      ['训练', 'LoRA', 'Low-Rank Adaptation', '只训练很少一部分额外参数的轻量微调方法，常用于定制画风、角色。'],
      ['训练', '蒸馏', 'Distillation', '用大模型的输出来训练小模型，让小模型以更低成本获得接近的能力。'],
      ['训练', '对齐', 'Alignment', '让 AI 的行为符合人类的意图和价值观，安全、有用、诚实。'],
      ['生成', '提示词', 'Prompt', '给 AI 的输入指令。提示词写得越清楚，结果通常越好。'],
      ['生成', '幻觉', 'Hallucination', '模型一本正经地编造不存在的事实、数据或引用。'],
      ['生成', '温度', 'Temperature', '控制输出随机性的参数。低温稳定保守，高温多样有创意。'],
      ['生成', '扩散模型', 'Diffusion Model', '从纯噪声开始逐步“去噪”生成图像/视频的模型，是 AI 绘画的主流技术。'],
      ['生成', '随机种子', 'Seed', '决定初始噪声的数字。同样的提示词和种子可以复现同样的图。'],
      ['生成', 'CFG 引导系数', 'CFG Scale', '控制图像生成时“听提示词的话”的程度，过高会导致画面生硬。'],
      ['生成', '负面提示词', 'Negative Prompt', '告诉模型不要出现的内容，如“模糊、多余的手指”。'],
      ['生成', 'ControlNet', 'ControlNet', '用线稿、姿势、深度图等额外条件精确控制图像构图的技术。'],
      ['生成', '思维链', 'Chain of Thought', '让模型把推理过程一步步写出来，提升复杂问题的准确率。'],
      ['应用', 'RAG 检索增强生成', 'Retrieval-Augmented Generation', '先从知识库检索相关资料，再交给模型回答，减少幻觉、可用私有知识。'],
      ['应用', '向量数据库', 'Vector Database', '存储和检索向量（Embedding）的数据库，按语义相似度查找内容。'],
      ['应用', 'Embedding 向量', 'Embedding', '把文字、图片转换成一串数字（向量），语义相近的内容向量也相近。'],
      ['应用', '智能体', 'AI Agent', '能自主规划、调用工具、多步执行任务的 AI 系统。'],
      ['应用', '函数调用', 'Function Calling', '模型按约定格式输出“要调用哪个工具、传什么参数”，由程序执行后把结果返回。'],
      ['应用', 'MCP', 'Model Context Protocol', '连接 AI 应用与外部工具/数据源的开放协议，被称为“AI 的 USB-C 接口”。'],
      ['应用', 'API', '应用程序接口', '开发者通过网络调用模型能力的方式，通常按 Token 计费。'],
      ['应用', '工作流', 'Workflow', '把多个 AI 步骤和工具按固定流程串起来，结果更可控。'],
      ['应用', '本地部署', 'Local Deployment', '把开源模型下载到自己的电脑或服务器上运行，数据不出本地。']
    ];
    var cats = ['全部', '基础', '模型', '训练', '生成', '应用'];
    el.innerHTML = title('点击卡片翻面，先猜一猜意思再看答案') +
      '<div class="demo-row">' + cats.map(function (c, i) { return '<button class="btn' + (i ? '' : ' on') + '" data-c="' + c + '">' + c + '</button>'; }).join('') +
      '<button class="btn" data-flip>全部翻面</button><button class="btn" data-shuffle>打乱顺序</button></div><div class="fc-grid" data-g></div>';
    var cat = '全部', list = T.slice();
    function draw() {
      $('[data-g]', el).innerHTML = list.filter(function (t) { return cat === '全部' || t[0] === cat; }).map(function (t) {
        return '<button class="fc" type="button"><span class="fc-in"><span class="fc-f"><em>' + t[0] + '</em><b>' + t[1] + '</b><small>' + t[2] + '</small></span><span class="fc-b"><b>' + t[1] + '</b>' + t[3] + '</span></span></button>';
      }).join('');
      $$('.fc', el).forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('flip'); }); });
    }
    $$('[data-c]', el).forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.c; $$('[data-c]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }); });
    var allFlip = false;
    $('[data-flip]', el).addEventListener('click', function () { allFlip = !allFlip; $$('.fc', el).forEach(function (c) { c.classList.toggle('flip', allFlip); }); });
    $('[data-shuffle]', el).addEventListener('click', function () { for (var i = list.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = list[i]; list[i] = list[j]; list[j] = t; } draw(); });
    draw();
  };

  /* ===== 10. 模型名录 ===== */
  D.directory = function (el) {
    // [名称, 机构, 地区 cn/gl, 类型[], 开源 0闭源 1开源 2部分开源, 特点]
    var M = [
      ['GPT 系列（ChatGPT）', 'OpenAI', 'gl', ['文本', '多模态', '推理'], 2, 'ChatGPT 背后的模型，开启了本轮生成式 AI 浪潮；主力模型闭源，也发布过开放权重的 gpt-oss'],
      ['Claude 系列', 'Anthropic', 'gl', ['文本', '多模态', '代码'], 0, '长文本理解、写作和编程能力突出，重视安全与可靠性'],
      ['Gemini 系列', 'Google', 'gl', ['文本', '多模态', '推理'], 0, '原生多模态，支持超长上下文，与搜索、办公等 Google 生态深度整合'],
      ['Gemma', 'Google', 'gl', ['文本', '多模态'], 1, 'Google 的开放权重小模型，适合本地和端侧部署'],
      ['Llama 系列', 'Meta', 'gl', ['文本', '多模态'], 1, '影响力最大的开放权重模型家族之一，带动了开源生态'],
      ['Grok', 'xAI', 'gl', ['文本', '多模态', '推理'], 0, '接入 X（原 Twitter）平台的实时信息'],
      ['Mistral 系列', 'Mistral AI（法国）', 'gl', ['文本', '代码'], 2, '欧洲代表性大模型公司，模型精简高效，部分开源'],
      ['DeepSeek', '深度求索', 'cn', ['文本', '推理', '代码'], 1, 'V3 与 R1 以较低训练成本和开源推理模型闻名全球'],
      ['通义千问 Qwen', '阿里巴巴', 'cn', ['文本', '多模态', '代码', '推理'], 2, '开源模型尺寸与种类最全的家族之一，全球开发者使用广泛'],
      ['文心 ERNIE', '百度', 'cn', ['文本', '多模态'], 2, '国内最早推出的对话大模型之一（文心一言），后续开源了部分模型'],
      ['豆包', '字节跳动', 'cn', ['文本', '多模态', '推理'], 0, '用户量很大的 AI 助手；模型通过火山引擎对外提供 API'],
      ['混元', '腾讯', 'cn', ['文本', '多模态', '图像', '视频', '3D'], 2, '开源了图像、视频、3D 生成等多款模型'],
      ['Kimi', '月之暗面', 'cn', ['文本', '推理', '代码'], 2, '以超长上下文阅读起家，K2 系列为开源模型'],
      ['GLM / 智谱清言', '智谱 AI', 'cn', ['文本', '多模态', '代码'], 2, '源自清华大学团队，GLM 系列持续开源'],
      ['MiniMax', 'MiniMax 稀宇科技', 'cn', ['文本', '音频', '视频'], 2, '覆盖文本、语音、视频（海螺）的多模态公司，部分模型开源'],
      ['讯飞星火', '科大讯飞', 'cn', ['文本', '音频'], 0, '语音技术积累深厚，在教育、办公、医疗场景应用广'],
      ['Midjourney', 'Midjourney', 'gl', ['图像', '视频'], 0, '画面审美和艺术感出众，设计师和插画师常用'],
      ['GPT 图像生成', 'OpenAI', 'gl', ['图像'], 0, '集成在 ChatGPT 中，擅长理解复杂指令、渲染文字和多轮修改'],
      ['Gemini / Imagen 图像', 'Google', 'gl', ['图像'], 0, 'Gemini 中的图像生成与编辑，擅长保持人物一致和局部修改'],
      ['Stable Diffusion', 'Stability AI', 'gl', ['图像'], 1, '开源生态最丰富：LoRA、ControlNet、ComfyUI 工作流等'],
      ['FLUX', 'Black Forest Labs（德国）', 'gl', ['图像'], 2, '由 Stable Diffusion 核心成员创立，画质与提示词遵循度高'],
      ['Adobe Firefly', 'Adobe', 'gl', ['图像', '视频'], 0, '强调训练数据授权，深度集成在 Photoshop 等设计软件中'],
      ['即梦（Seedream / Seedance）', '字节跳动', 'cn', ['图像', '视频'], 0, '国内常用的一站式图片与视频创作平台'],
      ['通义万相（Wan）', '阿里巴巴', 'cn', ['图像', '视频'], 2, '万相视频模型已开源，是开源视频生成的重要选择'],
      ['可图 Kolors', '快手', 'cn', ['图像'], 1, '开源文生图模型，中文理解较好'],
      ['Sora', 'OpenAI', 'gl', ['视频'], 0, '2024 年的演示震动业界；后续版本可同步生成音频'],
      ['Veo', 'Google DeepMind', 'gl', ['视频'], 0, '画质与物理表现出色，Veo 3 起支持同步生成对白和音效'],
      ['Runway', 'Runway', 'gl', ['视频'], 0, '专业创作者常用，提供丰富的视频生成与编辑工具'],
      ['Pika', 'Pika Labs', 'gl', ['视频'], 0, '操作简单、特效玩法多样'],
      ['Luma Dream Machine', 'Luma AI', 'gl', ['视频', '3D'], 0, '视频生成，并在 3D 捕捉领域有积累'],
      ['可灵 Kling', '快手', 'cn', ['视频'], 0, '国产视频模型代表，人物运动和物理表现好'],
      ['海螺 Hailuo', 'MiniMax', 'cn', ['视频'], 0, '画面表现力强，擅长人物表情和动作'],
      ['Vidu', '生数科技', 'cn', ['视频'], 0, '清华系团队，支持多主体参考，角色一致性好'],
      ['PixVerse 拍我', '爱诗科技', 'cn', ['视频'], 0, '特效模板丰富，适合短视频创作'],
      ['Meshy', 'Meshy', 'gl', ['3D'], 0, '文/图生成 3D 模型与贴图，游戏和 3D 打印常用'],
      ['Tripo', 'VAST', 'cn', ['3D'], 2, '生成速度快、拓扑较规整，可导出常用 3D 格式'],
      ['Rodin（Hyper3D）', '影眸科技', 'cn', ['3D'], 0, '高精度 3D 资产生成，支持多视图输入'],
      ['混元 3D', '腾讯', 'cn', ['3D'], 1, '开源的 3D 资产生成模型，几何+纹理两阶段生成'],
      ['TRELLIS', '微软', 'gl', ['3D'], 1, '开源 3D 生成模型，可输出网格、高斯泼溅等多种格式'],
      ['Suno', 'Suno', 'gl', ['音频'], 0, '输入歌词和风格即可生成带人声的完整歌曲'],
      ['Udio', 'Udio', 'gl', ['音频'], 0, '音乐生成，音质和编曲细节较好'],
      ['ElevenLabs', 'ElevenLabs', 'gl', ['音频'], 0, '逼真的语音合成、声音克隆和多语种配音'],
      ['Stable Audio', 'Stability AI', 'gl', ['音频'], 2, '音乐片段与音效生成，有开源版本'],
      ['Mureka', '昆仑万维', 'cn', ['音频'], 0, '国产 AI 音乐生成平台'],
      ['海绵音乐', '字节跳动', 'cn', ['音频'], 0, '面向大众的 AI 歌曲创作应用'],
      ['CosyVoice', '阿里巴巴', 'cn', ['音频'], 1, '开源语音合成模型，支持少量样本声音克隆'],
      ['GitHub Copilot', 'GitHub / 微软', 'gl', ['代码'], 0, '最早普及的 AI 编程助手，集成在 VS Code 等编辑器中'],
      ['Cursor', 'Anysphere', 'gl', ['代码'], 0, '以 AI 为核心重新设计的代码编辑器'],
      ['Claude Code', 'Anthropic', 'gl', ['代码'], 0, '在终端和 IDE 中运行的编程智能体，可自主读写代码、运行命令'],
      ['Codex', 'OpenAI', 'gl', ['代码'], 0, 'OpenAI 的编程智能体，可在云端或本地执行编程任务'],
      ['通义灵码', '阿里巴巴', 'cn', ['代码'], 0, '国产 AI 编程助手，支持主流 IDE'],
      ['Trae', '字节跳动', 'cn', ['代码'], 0, '字节推出的 AI 原生 IDE'],
      ['文心快码 Comate', '百度', 'cn', ['代码'], 0, '百度的 AI 编程助手']
    ];
    var types = ['全部', '文本', '多模态', '推理', '代码', '图像', '视频', '3D', '音频'];
    el.innerHTML = title('国内外 AI 模型与产品名录（可筛选）') +
      '<div class="dir-filters">' + types.map(function (t, i) { return '<button class="btn' + (i ? '' : ' on') + '" data-t="' + t + '">' + t + '</button>'; }).join('') + '</div>' +
      '<div class="dir-filters"><button class="btn on" data-r="all">全部地区</button><button class="btn" data-r="cn">国内</button><button class="btn" data-r="gl">国外</button><span class="sep"></span><button class="btn" data-os>只看开源/开放权重</button><input type="text" data-q placeholder="搜索名称或机构" style="max-width:220px"></div>' +
      '<div class="dir-count" data-n></div><div class="tbl-wrap" style="margin:0"><table class="tbl"><thead><tr><th>名称</th><th>机构</th><th>类型</th><th>开源</th><th>特点</th></tr></thead><tbody data-b></tbody></table></div>' +
      '<p class="muted-s">名录按 2026 年年中前的公开信息整理，覆盖主流但不是全部。模型迭代极快，版本号、能力和开源情况请以官方最新信息为准。</p>';
    var st = { t: '全部', r: 'all', os: false, q: '' };
    function draw() {
      var rows = M.filter(function (m) {
        return (st.t === '全部' || m[3].indexOf(st.t) >= 0) && (st.r === 'all' || m[2] === st.r) && (!st.os || m[4] > 0) &&
          (!st.q || (m[0] + m[1]).toLowerCase().indexOf(st.q.toLowerCase()) >= 0);
      });
      $('[data-n]', el).textContent = '共 ' + rows.length + ' 项';
      $('[data-b]', el).innerHTML = rows.map(function (m) {
        return '<tr><td>' + esc(m[0]) + '<br><span class="tag ' + m[2] + '">' + (m[2] === 'cn' ? '国内' : '国外') + '</span></td><td>' + esc(m[1]) + '</td><td>' + m[3].map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</td><td>' + ['<span class="tag">闭源</span>', '<span class="tag os">开源</span>', '<span class="tag os">部分开源</span>'][m[4]] + '</td><td>' + esc(m[5]) + '</td></tr>';
      }).join('') || '<tr><td colspan="5">没有符合条件的结果</td></tr>';
    }
    $$('[data-t]', el).forEach(function (b) { b.addEventListener('click', function () { st.t = b.dataset.t; $$('[data-t]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }); });
    $$('[data-r]', el).forEach(function (b) { b.addEventListener('click', function () { st.r = b.dataset.r; $$('[data-r]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }); });
    $('[data-os]', el).addEventListener('click', function () { st.os = !st.os; this.classList.toggle('on', st.os); draw(); });
    $('[data-q]', el).addEventListener('input', function () { st.q = this.value.trim(); draw(); });
    draw();
  };

  /* ===== 11. 文本提示词构建器 ===== */
  D.promptText = function (el) {
    el.innerHTML = title('结构化提示词构建器：填得越完整，AI 越懂你') +
      '<div class="row2"><div>' +
      '<p class="kv" style="margin:0 0 4px">① 角色</p><select data-k="role"><option value="">（不设定）</option><option selected>资深新媒体营销文案</option><option>小学语文老师</option><option>资深 UI 设计师</option><option>严谨的数据分析师</option><option>耐心的编程导师</option></select>' +
      '<p class="kv" style="margin:10px 0 4px">② 任务（做什么）</p><textarea data-k="task">为我们的新品“燕麦拿铁”写朋友圈推广文案</textarea>' +
      '<p class="kv" style="margin:10px 0 4px">③ 背景（给什么信息）</p><textarea data-k="ctx">目标人群：25–35 岁上班族；卖点：低糖、燕麦奶口感顺滑、提神不心慌；门店在写字楼一楼；本周第二杯半价。</textarea>' +
      '</div><div>' +
      '<p class="kv" style="margin:0 0 4px">④ 要求与限制</p><textarea data-k="req">每条不超过 80 字；语气轻松自然；可以用 1 个 emoji；不要夸大功效，不说“最”“第一”。</textarea>' +
      '<p class="kv" style="margin:10px 0 4px">⑤ 输出格式</p><select data-k="fmt"><option value="">（不指定）</option><option selected>给出 3 个不同风格的版本，分别标注风格名称</option><option>用 Markdown 表格输出</option><option>只输出 JSON，字段为 title 和 content</option><option>分点列出，每点一句话</option></select>' +
      '<p class="kv" style="margin:10px 0 4px">⑥ 示例（可选，给 AI 参考）</p><textarea data-k="ex" placeholder="例如：去年爆款文案“周一续命水，今天第二杯半价”"></textarea>' +
      '</div></div>' +
      '<div class="score"><span>提示词完整度</span><div class="meter"><i data-m class="good"></i></div><b data-s></b></div>' +
      '<div class="demo-out mono" data-o></div><div class="demo-out" data-tip style="background:var(--warn-soft)"></div>';
    var keys = [['role', '角色'], ['task', '任务'], ['ctx', '背景'], ['req', '要求'], ['fmt', '输出格式'], ['ex', '示例']];
    function upd() {
      var v = {}; keys.forEach(function (k) { v[k[0]] = $('[data-k="' + k[0] + '"]', el).value.trim(); });
      var out = '';
      if (v.role) out += '# 角色\n你是一位' + v.role + '。\n\n';
      if (v.task) out += '# 任务\n' + v.task + '\n\n';
      if (v.ctx) out += '# 背景信息\n' + v.ctx + '\n\n';
      if (v.req) out += '# 要求\n' + v.req + '\n\n';
      if (v.fmt) out += '# 输出格式\n' + v.fmt + '\n\n';
      if (v.ex) out += '# 参考示例\n' + v.ex + '\n';
      $('[data-o]', el).textContent = out.trim() || '（请至少填写任务）';
      var w = { role: 10, task: 30, ctx: 20, req: 20, fmt: 15, ex: 5 }, sc = 0, miss = [];
      keys.forEach(function (k) { if (v[k[0]]) sc += w[k[0]]; else miss.push(k[1]); });
      var vague = /(好一点|随便|写好|优化一下|弄一下|差不多)/.test(v.task + v.req);
      if (vague) sc -= 10;
      if (v.task && v.task.length < 8) sc -= 10;
      sc = Math.max(0, Math.min(100, sc));
      $('[data-m]', el).style.width = sc + '%'; $('[data-s]', el).textContent = sc + ' 分';
      var tips = [];
      if (miss.length) tips.push('还可以补充：' + miss.join('、'));
      if (vague) tips.push('出现了“好一点 / 优化一下”这类模糊词，AI 不知道“好”的标准是什么，请换成具体要求。');
      if (v.task && v.task.length < 8) tips.push('任务描述太短，说清楚对象、目的和使用场景。');
      if (!tips.length) tips.push('很好！这是一个结构清晰的提示词。复制到任意大模型对话框里试试看。');
      $('[data-tip]', el).innerHTML = '💡 ' + tips.join('<br>💡 ');
    }
    $$('[data-k]', el).forEach(function (i) { i.addEventListener('input', upd); i.addEventListener('change', upd); });
    upd();
  };

  /* ===== 12. 扩散去噪 ===== */
  D.diffusion = function (el) {
    el.innerHTML = title('扩散模型：从一团噪声中一步步“雕刻”出图像') +
      '<div class="cv-wrap"><canvas width="192" height="128" data-cv></canvas><div class="cv-side">' +
      '<div class="kv">提示词：<b>雪山脚下的湖泊，日落，暖色调</b></div>' +
      '<div class="demo-row" style="margin-top:10px"><label>去噪步数 <input type="range" min="0" max="50" value="0" data-s> <output></output></label></div>' +
      '<div class="stage-pills" data-p></div>' +
      '<div class="demo-row"><button class="btn on" data-play>▶ 播放去噪过程</button><button class="btn" data-seed>🎲 换个随机种子</button></div>' +
      '<div class="demo-out" data-o></div></div></div>' +
      '<p class="muted-s">示意动画：训练时，模型学习“给图片加噪声后，如何预测并去掉噪声”；生成时，从纯随机噪声出发，在提示词的引导下反复去噪。真实模型通常在压缩后的“潜空间”中去噪，最后再解码成图片。随机种子决定初始噪声，所以同一提示词、不同种子会得到不同的构图。</p>';
    var cv = $('[data-cv]', el), ctx = cv.getContext('2d'), Wd = 192, Ht = 128, seed = 7, target, noise;
    function makeTarget() {
      var r = rng(seed * 9973), c = document.createElement('canvas'); c.width = Wd; c.height = Ht; var g = c.getContext('2d');
      var hue = 20 + r() * 25, sunX = 40 + r() * 112;
      var sky = g.createLinearGradient(0, 0, 0, 80); sky.addColorStop(0, 'hsl(' + (hue + 200) + ',45%,35%)'); sky.addColorStop(1, 'hsl(' + hue + ',85%,65%)');
      g.fillStyle = sky; g.fillRect(0, 0, Wd, 80);
      g.fillStyle = 'hsl(' + (hue + 20) + ',100%,75%)'; g.beginPath(); g.arc(sunX, 60, 12, 0, 7); g.fill();
      function mtn(base, h, col, snow) {
        g.fillStyle = col; g.beginPath(); g.moveTo(0, 80); var pts = [];
        for (var x = 0; x <= Wd; x += 24) { var y = base - r() * h; pts.push([x, y]); g.lineTo(x, y); }
        g.lineTo(Wd, 80); g.closePath(); g.fill();
        if (snow) { g.fillStyle = 'rgba(255,255,255,.85)'; pts.forEach(function (p) { if (p[1] < base - h * 0.55) { g.beginPath(); g.moveTo(p[0] - 7, p[1] + 9); g.lineTo(p[0], p[1]); g.lineTo(p[0] + 7, p[1] + 9); g.fill(); } }); }
      }
      mtn(70, 45, 'hsl(' + (hue + 230) + ',25%,35%)', true); mtn(80, 22, 'hsl(' + (hue + 140) + ',25%,25%)', false);
      var lake = g.createLinearGradient(0, 80, 0, Ht); lake.addColorStop(0, 'hsl(' + hue + ',70%,55%)'); lake.addColorStop(1, 'hsl(' + (hue + 210) + ',40%,25%)');
      g.fillStyle = lake; g.fillRect(0, 80, Wd, 48);
      g.fillStyle = 'hsla(' + (hue + 20) + ',100%,80%,.6)'; for (var i = 0; i < 6; i++) g.fillRect(sunX - 14 + i * 2, 86 + i * 6, 28 - i * 4, 2);
      g.fillStyle = 'hsl(' + (hue + 120) + ',30%,15%)'; for (var t = 0; t < 3; t++) { var tx = r() * Wd; g.beginPath(); g.moveTo(tx, 64); g.lineTo(tx - 6, 84); g.lineTo(tx + 6, 84); g.fill(); }
      target = g.getImageData(0, 0, Wd, Ht).data;
      var rn = rng(seed * 31 + 5); noise = new Float32Array(Wd * Ht * 3);
      for (var k = 0; k < noise.length; k++) { var u = rn() || 1e-6, v = rn(); noise[k] = Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); }
    }
    function render(step) {
      var t = 1 - step / 50, ab = Math.pow(Math.cos(t * Math.PI / 2), 2), a = Math.sqrt(ab), b = Math.sqrt(1 - ab);
      var img = ctx.createImageData(Wd, Ht), d = img.data;
      for (var p = 0, q = 0; p < d.length; p += 4, q += 3) {
        for (var ch = 0; ch < 3; ch++) { var x0 = target[p + ch] / 127.5 - 1; var xt = a * x0 + b * noise[q + ch] * 0.9; d[p + ch] = Math.max(0, Math.min(255, (xt + 1) * 127.5)); }
        d[p + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      $('output', el).textContent = step + ' / 50';
      $('[data-p]', el).innerHTML = new Array(10).join('.').split('.').map(function (_, i) { return '<span class="' + (i < Math.round(step / 5) ? 'on' : '') + '"></span>'; }).join('');
      var pct = Math.round(b * b * 100);
      $('[data-o]', el).innerHTML = '剩余噪声约 <b>' + pct + '%</b>　·　随机种子 <b>' + seed + '</b><br>' +
        (step < 10 ? '一开始几乎全是噪声，模型只能确定大致的明暗和色块分布。' : step < 30 ? '构图逐渐成形：天空、山、湖的位置被确定下来。' : step < 50 ? '细节越来越清晰：雪顶、倒影、树木的轮廓出现。' : '去噪完成，得到最终图像。');
    }
    var sI = $('[data-s]', el), timer;
    sI.addEventListener('input', function () { render(+sI.value); });
    $('[data-play]', el).addEventListener('click', function () { clearInterval(timer); var s = 0; timer = setInterval(function () { sI.value = s; render(s); if (++s > 50) clearInterval(timer); }, 70); });
    $('[data-seed]', el).addEventListener('click', function () { seed = 1 + Math.floor(Math.random() * 9999); makeTarget(); render(+sI.value); });
    makeTarget(); render(0);
  };

  /* ===== 13. 图像提示词构建器 ===== */
  D.promptImage = function (el) {
    var G = [
      ['主体', [['一只橘猫', 'an orange tabby cat'], ['一位年轻宇航员', 'a young astronaut'], ['一座未来城市', 'a futuristic city'], ['一杯拿铁咖啡', 'a cup of latte'], ['一位穿汉服的少女', 'a girl in traditional Hanfu']]],
      ['动作 / 场景', [['坐在窗边看雨', 'sitting by the window watching the rain'], ['漂浮在星空中', 'floating among the stars'], ['在樱花树下', 'under cherry blossom trees'], ['在热闹的夜市', 'in a bustling night market'], ['放在木质桌面上', 'on a wooden table']]],
      ['风格', [['摄影写实', 'photorealistic photography'], ['水彩插画', 'watercolor illustration'], ['赛博朋克', 'cyberpunk style'], ['日系动画风', 'Japanese anime style'], ['3D 黏土', '3D clay render'], ['国风水墨', 'Chinese ink painting'], ['像素艺术', 'pixel art']]],
      ['光线', [['黄金时刻暖光', 'golden hour lighting'], ['霓虹灯光', 'neon lights'], ['柔和自然光', 'soft natural light'], ['逆光剪影', 'backlit silhouette'], ['电影感布光', 'cinematic lighting']]],
      ['构图 / 镜头', [['特写', 'close-up shot'], ['全身', 'full body shot'], ['俯拍', 'top-down view'], ['广角远景', 'wide angle landscape'], ['浅景深背景虚化', 'shallow depth of field, bokeh']]],
      ['画面比例', [['1:1', '--ar 1:1'], ['16:9', '--ar 16:9'], ['9:16', '--ar 9:16'], ['3:4', '--ar 3:4']]]
    ];
    el.innerHTML = title('图像提示词搭积木：点选组合，生成中英文提示词') +
      G.map(function (g, i) { return pickGroup(el, g[0], g[1].map(function (o) { return o[0]; }), false, i === 2 ? 0 : 0); }).join('') +
      pickGroup(el, '画质增强（可多选）', ['高细节', '8K 超清', '杰作', '锐利对焦'], true, [0]) +
      '<div class="demo-out" data-cn></div><div class="demo-out mono" data-en></div><div class="demo-out" data-neg style="background:var(--bad-soft)"></div>' +
      '<p class="muted-s">通用公式：<b>主体 + 动作/场景 + 风格 + 光线 + 构图 + 画质</b>。不同模型的语法略有区别：Midjourney 用 --ar 设比例；Stable Diffusion 系列支持负面提示词和 (词:1.2) 权重；ChatGPT、即梦等对话式工具直接用自然语言描述即可。</p>';
    var Q = ['高细节', '8K 超清', '杰作', '锐利对焦'], QE = ['highly detailed', '8k', 'masterpiece', 'sharp focus'];
    function upd() {
      var cn = [], en = [], ar = '';
      G.forEach(function (g) { var i = picked(el, g[0])[0]; if (i == null) return; if (g[0] === '画面比例') { ar = g[1][i][1]; cn.push('画面比例 ' + g[1][i][0]); } else { cn.push(g[1][i][0]); en.push(g[1][i][1]); } });
      var q = picked(el, '画质增强（可多选）');
      q.forEach(function (i) { cn.push(Q[i]); en.push(QE[i]); });
      $('[data-cn]', el).innerHTML = '<b>中文提示词：</b>' + esc(cn.join('，'));
      $('[data-en]', el).textContent = 'Prompt: ' + en.join(', ') + ' ' + ar;
      $('[data-neg]', el).innerHTML = '<b>负面提示词（SD 类工具）：</b>模糊，低质量，变形，多余的手指，水印，文字 / blurry, low quality, deformed, extra fingers, watermark, text';
    }
    bindPicks(el, ['画质增强（可多选）'], upd); upd();
  };

  /* ===== 14. 运镜 ===== */
  D.camera = function (el) {
    var moves = [
      ['推镜头', 'push', '镜头向主体靠近，景别由大变小，用于强调人物情绪或关键细节。', '镜头缓慢推近人物 / slow push in'],
      ['拉镜头', 'pull', '镜头远离主体，逐渐展现环境，常用于开场或结尾。', '镜头缓缓拉远，展现全景 / slow pull out'],
      ['摇镜头', 'pan', '机位不动，镜头水平转动，像人转头环顾。', '镜头从左向右缓慢平摇 / pan left to right'],
      ['移镜头', 'truck', '摄影机整体横向移动，前后景产生视差，更有空间感。', '镜头横向平移跟拍 / tracking shot, truck right'],
      ['升降镜头', 'crane', '摄影机垂直升起或降下，展现宏大场面。', '镜头缓缓升起，俯瞰全景 / crane up, aerial reveal'],
      ['环绕镜头', 'orbit', '镜头围绕主体旋转，突出主体的立体感和氛围。', '镜头 360° 环绕人物 / orbit around the subject'],
      ['跟随镜头', 'follow', '镜头跟随移动的主体，主体在画面中位置基本不变。', '镜头跟随人物向前行走 / follow shot'],
      ['手持晃动', 'shake', '模拟手持拍摄的轻微晃动，带来纪实感和紧张感。', '手持拍摄，轻微晃动 / handheld camera'],
      ['固定镜头', 'static', '机位与镜头都不动，让画面内的动作说话。', '固定机位 / static shot, locked camera']
    ];
    var scene = '<svg viewBox="0 0 700 330" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="cam-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa7d8"/><stop offset="1" stop-color="#cfe6f5"/></linearGradient></defs>' +
      '<rect width="700" height="330" fill="url(#cam-sky)"/><circle cx="560" cy="70" r="30" fill="#ffd166"/>' +
      '<path d="M0 210L90 120L170 190L260 100L360 200L450 130L560 200L640 140L700 180V330H0z" fill="#7d93b5"/>' +
      '<path d="M0 240L120 190L240 235L380 185L520 240L700 200V330H0z" fill="#5d8a5a"/><rect y="255" width="700" height="75" fill="#8fb46a"/>' +
      '<g fill="#3f6b3f"><path d="M80 260l18-50 18 50z"/><path d="M150 262l14-40 14 40z"/><path d="M560 262l18-52 18 52z"/><path d="M620 262l14-38 14 38z"/></g>' +
      '<g><rect x="430" y="210" width="70" height="52" fill="#f2e6d0"/><path d="M420 214l45-34 45 34z" fill="#b5523b"/><rect x="456" y="232" width="18" height="30" fill="#7a4a2c"/></g></svg>' +
      '<div class="cam-subject"><svg viewBox="0 0 40 90"><circle cx="20" cy="12" r="10" fill="#f2c9a0"/><rect x="9" y="24" width="22" height="34" rx="8" fill="#e0484d"/><rect x="11" y="56" width="7" height="30" rx="3" fill="#2b3a55"/><rect x="22" y="56" width="7" height="30" rx="3" fill="#2b3a55"/></svg></div>';
    el.innerHTML = title('AI 视频的镜头语言：点击运镜方式，看画面怎么动') +
      '<div class="demo-row">' + moves.map(function (m, i) { return '<button class="btn' + (i ? '' : ' on') + '" data-i="' + i + '">' + m[0] + '</button>'; }).join('') + '</div>' +
      '<div class="cam-stage"><div class="cam-scene" data-sc>' + scene + '</div><div class="cam-frame"></div><div class="cam-rec">REC</div></div>' +
      '<div class="demo-out" data-o></div>';
    var sc = $('[data-sc]', el), sub = $('.cam-subject', el), anims = [];
    function play(i) {
      anims.forEach(function (a) { a.cancel(); }); anims = [];
      var k = moves[i][1], kf, sk = null, o = { duration: 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' };
      if (k === 'push') kf = [{ transform: 'scale(1)' }, { transform: 'scale(1.7) translateY(-4%)' }];
      else if (k === 'pull') kf = [{ transform: 'scale(1.8) translateY(-4%)' }, { transform: 'scale(1)' }];
      else if (k === 'pan') kf = [{ transform: 'scale(1.3) rotateY(12deg)' }, { transform: 'scale(1.3) rotateY(-12deg)' }];
      else if (k === 'truck') kf = [{ transform: 'scale(1.3) translateX(9%)' }, { transform: 'scale(1.3) translateX(-9%)' }];
      else if (k === 'crane') kf = [{ transform: 'scale(1.35) translateY(-10%)' }, { transform: 'scale(1.1) translateY(9%)' }];
      else if (k === 'orbit') { kf = [{ transform: 'scale(1.3) rotateY(-28deg)' }, { transform: 'scale(1.3) rotateY(28deg)' }]; }
      else if (k === 'follow') { kf = [{ transform: 'scale(1.2) translateX(10%)' }, { transform: 'scale(1.2) translateX(-10%)' }]; sk = [{ transform: 'translateX(-125%)' }, { transform: 'translateX(125%)' }]; o = { duration: 4000, iterations: Infinity, easing: 'linear', direction: 'alternate' }; }
      else if (k === 'shake') { kf = [0, 1, 2, 3, 4, 5, 6].map(function (n) { return { transform: 'scale(1.15) translate(' + (Math.sin(n * 2.1) * 1.2) + '%,' + (Math.cos(n * 1.7) * 1) + '%) rotate(' + (Math.sin(n) * 0.6) + 'deg)' }; }); o = { duration: 1400, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }; }
      else { kf = [{ transform: 'scale(1)' }, { transform: 'scale(1)' }]; sk = [{ transform: 'translateX(0)' }, { transform: 'translateX(140%)' }]; }
      if (sc.animate) { anims.push(sc.animate(kf, o)); if (sk) anims.push(sub.animate(sk, o)); }
      $('[data-o]', el).innerHTML = '<b>' + moves[i][0] + '</b>：' + moves[i][2] + '<br>提示词写法：<code>' + moves[i][3] + '</code>';
      $$('[data-i]', el).forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); });
    }
    $$('[data-i]', el).forEach(function (b) { b.addEventListener('click', function () { play(+b.dataset.i); }); });
    play(0);
  };

  /* ===== 15. 歌曲结构 ===== */
  D.song = function (el) {
    var SEC = { 'Intro': ['前奏', '#64748b', 8], 'Verse': ['主歌', '#4a63f5', 20], 'Pre-Chorus': ['导歌', '#8b5cf6', 10], 'Chorus': ['副歌', '#e2508f', 20], 'Bridge': ['桥段', '#0fa89b', 14], 'Instrumental': ['间奏', '#e8930c', 10], 'Outro': ['尾奏', '#475569', 10] };
    var hint = { 'Intro': '（纯音乐或一句轻声哼唱，营造氛围）', 'Verse': '（交代场景和故事，4 行左右，旋律平稳）', 'Pre-Chorus': '（情绪逐渐上扬，为副歌蓄力，2 行）', 'Chorus': '（全曲最抓耳的部分，重复核心句子，4 行）', 'Bridge': '（换个角度或情绪转折，2–4 行）', 'Instrumental': '（乐器独奏，无歌词）', 'Outro': '（重复副歌最后一句，渐弱结束）' };
    var seq = ['Intro', 'Verse', 'Pre-Chorus', 'Chorus', 'Verse', 'Chorus', 'Bridge', 'Chorus', 'Outro'];
    el.innerHTML = title('AI 作曲：搭建歌曲结构，生成风格描述和歌词模板') +
      '<div class="demo-row">' + Object.keys(SEC).map(function (k) { return '<button class="btn" data-add="' + k + '">+ ' + SEC[k][0] + '</button>'; }).join('') + '<button class="btn" data-clear>清空</button><button class="btn" data-def>恢复默认</button></div>' +
      '<div class="song-tl" data-tl></div><div class="kv" data-dur style="margin-bottom:6px"></div>' +
      pickGroup(el, '曲风', ['流行', '民谣', '摇滚', '电子', '国风', '说唱', 'Lo-fi', '爵士'], false, 0) +
      pickGroup(el, '情绪', ['温暖治愈', '青春热血', '伤感怀旧', '浪漫甜蜜', '轻松慵懒'], false, 0) +
      pickGroup(el, '人声', ['女声', '男声', '男女对唱', '纯音乐'], false, 0) +
      pickGroup(el, '主要乐器（可多选）', ['钢琴', '木吉他', '电吉他', '合成器', '古筝', '弦乐', '鼓组'], true, [0, 1]) +
      '<div class="demo-row"><label>速度 BPM <input type="range" min="60" max="160" value="92" data-bpm> <output></output></label></div>' +
      '<div class="row2"><div class="demo-out" data-style></div><div class="demo-out mono" data-lyr style="max-height:260px;overflow:auto"></div></div>' +
      '<p class="muted-s">Suno 等工具通常分为两栏：<b>风格描述</b>（曲风、情绪、乐器、人声、速度）和<b>歌词</b>（用 [Verse]、[Chorus] 等结构标签分段）。点击时间轴上的色块可以删除段落。</p>';
    var STY = { '曲风': ['pop', 'folk', 'rock', 'electronic', 'Chinese traditional', 'hip-hop', 'lo-fi', 'jazz'], '情绪': ['warm, healing', 'energetic, youthful', 'melancholic, nostalgic', 'romantic, sweet', 'chill, relaxed'], '人声': ['female vocals', 'male vocals', 'male & female duet', 'instrumental'], '主要乐器（可多选）': ['piano', 'acoustic guitar', 'electric guitar', 'synthesizer', 'guzheng', 'strings', 'drums'] };
    function upd() {
      $('[data-tl]', el).innerHTML = seq.map(function (k, i) { return '<div data-rm="' + i + '" title="点击删除" style="flex:' + SEC[k][2] + ';background:' + SEC[k][1] + '">' + SEC[k][0] + '</div>'; }).join('') || '<div style="flex:1;color:var(--ink-3)">点击上方按钮添加段落</div>';
      $$('[data-rm]', el).forEach(function (d) { d.addEventListener('click', function () { seq.splice(+d.dataset.rm, 1); upd(); }); });
      var bpm = +$('[data-bpm]', el).value; $('output', $('[data-bpm]', el).parentNode).textContent = bpm;
      var sec = seq.reduce(function (a, k) { return a + SEC[k][2]; }, 0) * 92 / bpm;
      $('[data-dur]', el).textContent = '共 ' + seq.length + ' 段，按 ' + bpm + ' BPM 估算时长约 ' + Math.floor(sec / 60) + ' 分 ' + Math.round(sec % 60) + ' 秒';
      var parts = []; Object.keys(STY).forEach(function (g) { picked(el, g).forEach(function (i) { parts.push(STY[g][i]); }); });
      $('[data-style]', el).innerHTML = '<b>风格描述（Style）</b><br><code>' + esc(parts.join(', ') + ', ' + bpm + ' bpm') + '</code>';
      var cnt = {};
      $('[data-lyr]', el).textContent = seq.map(function (k) { cnt[k] = (cnt[k] || 0) + 1; var lab = (k === 'Verse') ? 'Verse ' + cnt[k] : k; return '[' + lab + ']\n' + hint[k]; }).join('\n\n') || '（空）';
    }
    $$('[data-add]', el).forEach(function (b) { b.addEventListener('click', function () { seq.push(b.dataset.add); upd(); }); });
    $('[data-clear]', el).addEventListener('click', function () { seq = []; upd(); });
    $('[data-def]', el).addEventListener('click', function () { seq = ['Intro', 'Verse', 'Pre-Chorus', 'Chorus', 'Verse', 'Chorus', 'Bridge', 'Chorus', 'Outro']; upd(); });
    $('[data-bpm]', el).addEventListener('input', upd);
    bindPicks(el, ['主要乐器（可多选）'], upd); upd();
  };

  /* ===== 通用分步演示 ===== */
  function stepper(el, heading, flowNames, steps) {
    el.innerHTML = title(heading) + '<div class="flow" data-f></div><div class="stepper-nav"><button class="btn" data-p>← 上一步</button><button class="btn on" data-n>下一步 →</button><button class="btn" data-a>▶ 自动播放</button><span class="cnt" data-c></span></div><div class="step-card" data-card></div>';
    var cur = 0, timer;
    function show(i) {
      cur = Math.max(0, Math.min(steps.length - 1, i)); var s = steps[cur];
      $('[data-f]', el).innerHTML = flowNames.map(function (n, k) { return (k ? '<em>→</em>' : '') + '<span class="' + (k === s[0] ? 'on' : k < s[0] ? 'done' : '') + '">' + n + '</span>'; }).join('');
      $('[data-card]', el).innerHTML = '<h5>' + s[1] + '</h5>' + s[2] + (s[3] ? '<pre>' + esc(s[3]) + '</pre>' : '');
      $('[data-c]', el).textContent = (cur + 1) + ' / ' + steps.length;
    }
    $('[data-p]', el).addEventListener('click', function () { clearInterval(timer); show(cur - 1); });
    $('[data-n]', el).addEventListener('click', function () { clearInterval(timer); show(cur + 1); });
    $('[data-a]', el).addEventListener('click', function () { clearInterval(timer); show(0); timer = setInterval(function () { if (cur >= steps.length - 1) clearInterval(timer); else show(cur + 1); }, 2600); });
    show(0);
  }

  /* ===== 16. RAG ===== */
  D.rag = function (el) {
    stepper(el, 'RAG 检索增强生成：一步步看“企业知识库问答”是怎么工作的',
      ['准备文档', '切块', '向量化', '存入向量库', '用户提问', '检索', '组装提示词', '生成回答'], [
      [0, '① 准备知识库文档', '把企业内部的资料收集起来，这些内容大模型训练时从没见过。', '📄 员工手册.pdf\n📄 差旅报销制度.docx\n📄 IT 常见问题.md'],
      [1, '② 切块（Chunking）', '长文档被切成几百字的小段，并保留一点重叠，方便后面精确检索。', '块 #12：“国内出差住宿标准：一线城市每晚不超过 600 元，其他城市不超过 450 元……”\n块 #13：“超出标准部分需部门负责人审批……”\n块 #40：“笔记本电脑报修请提交 IT 工单……”'],
      [2, '③ 向量化（Embedding）', '用 Embedding 模型把每个文本块转换成一串数字（向量），语义相近的文字，向量也相近。', '块 #12 → [0.12, -0.53, 0.88, 0.07, …]（共 1024 维）\n块 #13 → [0.10, -0.49, 0.79, 0.15, …]\n块 #40 → [-0.71, 0.33, -0.02, 0.64, …]'],
      [3, '④ 存入向量数据库', '向量和原文一起存进向量数据库（如 Milvus、Chroma、pgvector），建立索引。这一步只需做一次，文档更新时增量更新即可。', ''],
      [4, '⑤ 用户提问', '用户提问时，问题本身也会被转换成向量。', '问：“去上海出差，住酒店每晚最多能报多少？”\n→ [0.11, -0.50, 0.85, 0.09, …]'],
      [5, '⑥ 相似度检索', '在向量库中找出与问题向量最相似的几个文本块（Top-K）。注意：问题里没有出现“住宿标准”这几个字，但语义相近照样能找到。', '#12 相似度 0.91 ✅\n#13 相似度 0.84 ✅\n#40 相似度 0.12 ✗'],
      [6, '⑦ 组装提示词', '把检索到的资料和用户问题一起放进提示词，并要求模型只根据资料回答。', '请仅根据以下资料回答问题，资料中没有的内容请回答“不知道”，并注明出处。\n【资料1】国内出差住宿标准：一线城市每晚不超过 600 元……\n【资料2】超出标准部分需部门负责人审批……\n【问题】去上海出差，住酒店每晚最多能报多少？'],
      [7, '⑧ 大模型生成回答', '模型结合资料作答，并能标注来源，既能用上私有知识，又大大减少了胡编乱造。', '答：上海属于一线城市，住宿每晚报销上限为 600 元；如需超出，需要部门负责人审批。（来源：《差旅报销制度》第 3 条）']
    ]);
  };

  /* ===== 17. 智能体 ===== */
  D.agent = function (el) {
    var L = [
      ['user', '用户', '帮我查一下明天杭州的天气，如果下雨，就在日历里加一条早上 8 点“带伞”的提醒。'],
      ['think', '思考', '需要两步：先查天气，再根据结果决定是否创建日历事件。先调用天气工具。'],
      ['act', '行动', 'get_weather(city="杭州", date="明天")'],
      ['obs', '观察', '{"weather": "中雨", "temp": "16~21°C", "rain_prob": 85}'],
      ['think', '思考', '明天中雨，降雨概率 85%，满足条件。调用日历工具创建提醒。'],
      ['act', '行动', 'calendar.create_event(title="带伞", time="明天 08:00", remind=true)'],
      ['obs', '观察', '{"status": "success", "event_id": "evt_2048"}'],
      ['think', '思考', '两个子任务都已完成，可以给用户回复。'],
      ['ans', '回答', '明天杭州中雨，16~21°C，降雨概率 85%。已在日历中添加明早 8:00 的“带伞”提醒 ☔']
    ];
    el.innerHTML = title('智能体（Agent）的工作循环：思考 → 行动 → 观察') +
      '<div class="stepper-nav"><button class="btn on" data-n>下一步 →</button><button class="btn" data-a>▶ 自动播放</button><button class="btn" data-r>重新开始</button><span class="cnt" data-c></span></div><div class="log" data-l></div>' +
      '<p class="muted-s">这就是经典的 ReAct（推理 + 行动）模式。模型本身不会真的去查天气，它只是输出“要调用哪个工具、用什么参数”，由程序实际执行，再把结果交还给模型继续思考，直到任务完成。</p>';
    var n = 0, timer;
    function draw() { $('[data-l]', el).innerHTML = L.slice(0, n).map(function (l) { return '<div class="ln ' + l[0] + '"><b>' + l[1] + '</b>' + esc(l[2]) + '</div>'; }).join(''); $('[data-c]', el).textContent = n + ' / ' + L.length; }
    $('[data-n]', el).addEventListener('click', function () { clearInterval(timer); if (n < L.length) { n++; draw(); } });
    $('[data-a]', el).addEventListener('click', function () { clearInterval(timer); n = 0; draw(); timer = setInterval(function () { if (n >= L.length) clearInterval(timer); else { n++; draw(); } }, 1300); });
    $('[data-r]', el).addEventListener('click', function () { clearInterval(timer); n = 1; draw(); });
    n = 1; draw();
  };

  /* ===== 18. 选型决策：提示词 / RAG / 微调 ===== */
  D.decision = function (el) {
    var Qs = ['AI 需要用到你自己的私有资料，或者最新的信息吗？', '这些资料内容多，或者经常更新吗？', '你希望模型稳定地掌握一种特定的风格、格式或专业行为，而提示词怎么写都达不到吗？', '你手上有几百到几千条高质量的“输入→理想输出”示例数据吗？'];
    el.innerHTML = title('选方案：提示词、RAG 还是微调？回答 4 个问题') +
      Qs.map(function (q, i) { return '<div class="dec-q"><p>' + (i + 1) + '. ' + q + '</p><div class="demo-row" style="margin:0"><button class="btn" data-q="' + i + '" data-v="1">是</button><button class="btn" data-q="' + i + '" data-v="0">否</button></div></div>'; }).join('') +
      '<div class="demo-out" data-o>请回答以上问题。</div>';
    var a = {};
    function upd() {
      if (Object.keys(a).length < 4) { $('[data-o]', el).textContent = '还有 ' + (4 - Object.keys(a).length) + ' 个问题未回答。'; return; }
      var r = [];
      if (a[0]) r.push(a[1] ? '✅ <b>RAG（检索增强生成）</b>：资料多且常更新，放进知识库检索，比写进模型更灵活、更新成本低，还能标注出处。' : '✅ <b>提示词中直接附上资料</b>：资料不多时，直接粘贴进提示词或上传文件即可；资料变多后再升级为 RAG。');
      if (a[2]) r.push(a[3] ? '✅ <b>微调</b>：有足够的示例数据，可以通过微调（如 LoRA）让模型稳定掌握特定风格或行为。' : '⚠️ <b>先用提示词 + 少样本示例</b>：数据还不够微调。先在提示词中放几个示例，同时积累数据，之后再考虑微调。');
      if (!r.length) r.push('✅ <b>提示词工程就够了</b>：通用模型已具备所需知识和能力，把提示词写清楚（角色、任务、背景、要求、格式）即可，成本最低、见效最快。');
      r.push('<span class="kv">经验法则：先试提示词 → 需要知识用 RAG → 需要行为用微调，三者也可以组合使用。</span>');
      $('[data-o]', el).innerHTML = r.join('<br>');
    }
    $$('[data-q]', el).forEach(function (b) { b.addEventListener('click', function () { a[b.dataset.q] = +b.dataset.v; $$('[data-q="' + b.dataset.q + '"]', el).forEach(function (x) { x.classList.toggle('on', x === b); }); upd(); }); });
  };

  /* ===== 19. 测验 ===== */
  D.quiz = function (el) {
    var Q = [
      ['AIGC 的全称是？', ['人工智能生成内容 AI Generated Content', '人工智能通用计算', '自动图像生成工具', '人工智能治理委员会'], 0, 'AIGC = AI Generated Content，与 PGC（专业生产内容）、UGC（用户生产内容）相对。'],
      ['今天几乎所有大语言模型的基础架构是？', ['卷积神经网络 CNN', 'Transformer', '决策树', '专家系统'], 1, '2017 年提出的 Transformer，核心是自注意力机制。'],
      ['大语言模型最核心的训练任务是？', ['给图片分类', '预测下一个 Token', '下围棋', '检索数据库'], 1, '通过海量文本上的“预测下一个词”学到语言和知识。'],
      ['把“温度”参数调低，模型的输出会？', ['更随机更有创意', '更稳定更确定', '速度更快', '字数更多'], 1, '低温度让概率最高的词更容易被选中，输出更稳定。'],
      ['模型一本正经地编造不存在的论文引用，这种现象叫？', ['过拟合', '幻觉', '蒸馏', '对齐'], 1, '幻觉（Hallucination）。可以通过 RAG、要求标注来源、人工核查来缓解。'],
      ['Stable Diffusion、Midjourney 等 AI 绘画工具的主流技术是？', ['GAN', '扩散模型', '专家系统', '强化学习'], 1, '扩散模型从噪声出发逐步去噪生成图像。'],
      ['想让 AI 回答公司内部制度相关问题，最合适且成本较低的方案通常是？', ['从零训练一个大模型', 'RAG 检索增强生成', '调高温度', '换一个更大的模型'], 1, 'RAG 把私有资料放进知识库检索，无需重新训练。'],
      ['LoRA 在 AI 绘画中常用来？', ['提高分辨率', '用少量图片训练特定画风或角色', '去除水印', '加快生成速度'], 1, 'LoRA 是轻量微调方法，只训练少量参数。'],
      ['同一个提示词每次生成的图都不同，想复现某张图，应该固定？', ['画面比例', '随机种子 Seed', '负面提示词', 'CFG'], 1, '种子决定初始噪声，固定种子和参数可以复现结果。'],
      ['下列哪项不属于好的提示词要素？', ['明确的任务', '背景信息', '输出格式', '尽量模糊让 AI 自由发挥'], 3, '模糊的指令只会得到模糊的结果。'],
      ['智能体（Agent）区别于普通聊天机器人的关键能力是？', ['回答更快', '能规划并调用工具执行多步任务', '界面更好看', '只能回答固定问题'], 1, 'Agent 会循环“思考 → 行动 → 观察”，自主完成任务。'],
      ['MCP（Model Context Protocol）主要解决什么问题？', ['压缩模型体积', '统一 AI 应用连接外部工具和数据的方式', '生成音乐', '提高图片画质'], 1, 'MCP 是连接 AI 与外部工具/数据源的开放协议。'],
      ['3D 生成中常见的“文生 3D”流程，第一步通常是？', ['直接输出 FBX 动画', '先生成多视角图像，再重建 3D', '手工建模', '扫描真实物体'], 1, '许多方法先用扩散模型生成多视角图，再重建几何和贴图。'],
      ['根据我国相关规定，AI 生成合成的内容应当？', ['无需任何处理', '按规定添加显式或隐式标识', '只能用于科研', '必须人工重绘'], 1, '《人工智能生成合成内容标识办法》自 2025 年 9 月 1 日起施行。'],
      ['使用 AI 编程工具时，最重要的好习惯是？', ['生成后直接上线', '审查和测试 AI 写的代码', '永远不看代码', '只让 AI 写注释'], 1, 'AI 生成的代码可能有 bug 或安全漏洞，必须审查和测试。']
    ];
    var i = 0, res = [];
    function draw() {
      var bar = '<div class="qz-bar">' + Q.map(function (_, k) { return '<span class="' + (k < res.length ? (res[k] ? 'r' : 'w') : k === i ? 'c' : '') + '"></span>'; }).join('') + '</div>';
      if (i >= Q.length) {
        var sc = res.filter(Boolean).length;
        el.innerHTML = title('AIGC 知识自测') + bar + '<div class="qz-end"><b>' + sc + ' / ' + Q.length + '</b><p>' + (sc >= 13 ? '太棒了！你已经掌握了 AIGC 的核心知识 🎉' : sc >= 9 ? '不错！回头看看答错题目对应的章节，查漏补缺。' : '继续加油！建议从第 01–06 章再读一遍基础部分。') + '</p><button class="btn on" data-re>重新测验</button></div>';
        $('[data-re]', el).addEventListener('click', function () { i = 0; res = []; draw(); });
        return;
      }
      var q = Q[i];
      el.innerHTML = title('AIGC 知识自测（共 ' + Q.length + ' 题）') + bar + '<div class="kv">第 ' + (i + 1) + ' 题</div><div class="qz-q">' + q[0] + '</div><div class="qz-opts">' +
        q[1].map(function (o, k) { return '<button data-k="' + k + '">' + 'ABCD'[k] + '. ' + o + '</button>'; }).join('') + '</div><div data-x></div>';
      $$('.qz-opts button', el).forEach(function (b) {
        b.addEventListener('click', function () {
          var k = +b.dataset.k, ok = k === q[2];
          $$('.qz-opts button', el).forEach(function (x) { x.disabled = true; if (+x.dataset.k === q[2]) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          res.push(ok);
          $('[data-x]', el).innerHTML = '<div class="qz-exp">' + (ok ? '✅ 回答正确。' : '❌ 正确答案是 ' + 'ABCD'[q[2]] + '。') + q[3] + '</div><div class="demo-row" style="margin-top:10px"><button class="btn on" data-nx>' + (i === Q.length - 1 ? '查看成绩' : '下一题 →') + '</button></div>';
          $('[data-nx]', el).addEventListener('click', function () { i++; draw(); });
        });
      });
    }
    draw();
  };

  window.DEMOS = D;
})();
