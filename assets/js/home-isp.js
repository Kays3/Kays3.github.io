import { startPlayback } from './scene-playback.js';

// Home illustration: Geneformer in silico perturbation, drawn as a scene.
// A cell is written as a ranked list of gene tokens. One token is deleted, the list closes up,
// and the change spreads through a gene network. Decorative only; it does not show data.
// Art credits: images/home-anemone/CREDITS.md
(function () {
  'use strict';
  var figure = document.querySelector('.reading-isp');
  if (!figure) { return; }
  var canvas = figure.querySelector('canvas');
  var ctx = canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) { return; }
  var toggle = figure.querySelector('.anemone-toggle');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w = 0, h = 0, ratio = 1, clock = 0, loaded = false;
  var backdrop = new Image();
  var TOKENS = 8, CYCLE = 7.5;
  var COLORS = ['#f0c98a', '#8fe0d0', '#f7b199', '#c9d27a', '#b9a2e0', '#f0c98a', '#8fe0d0', '#f7b199'];
  var nodes = [], cycle = -1, target = 0, source = 0;

  function seeded(n) { var x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
  var angle = figure.querySelector('.network-angle input');
  var edges = [];
  // An illustrative volume. Rotation changes the projection, never the connections.
  for (var i = 0; i < 36; i += 1) {
    var latitude = 2 * seeded(i + 3) - 1;
    var longitude = i * 2.39996;
    var radius = 0.55 + 0.45 * seeded(i + 51);
    var ring = radius * Math.sqrt(1 - latitude * latitude);
    nodes.push({ x: ring * Math.cos(longitude), y: radius * latitude,
      z: ring * Math.sin(longitude), r: 2.4 + seeded(i + 90) * 1.7 });
  }
  function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z); }
  nodes.forEach(function (a, i) {
    nodes.slice(i + 1).forEach(function (b, offset) {
      if (distance(a, b) < 0.83) edges.push([i, i + 1 + offset]);
    });
  });

  function resize() {
    var box = canvas.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    w = box.width; h = box.height;
    canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
    draw();
  }

  function token(x, y, tw, th, color, alpha, struck) {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.shadowColor = 'rgba(10,8,30,0.6)'; ctx.shadowBlur = 5;
    ctx.fillStyle = color; ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x - tw / 2, y - th / 2, tw, th, th * 0.28); } else { ctx.rect(x - tw / 2, y - th / 2, tw, th); }
    ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(20,16,48,0.55)';
    ctx.fillRect(x - tw * 0.3, y - th * 0.12, tw * 0.6, th * 0.24);
    if (struck) {
      ctx.strokeStyle = '#ff7a5c'; ctx.lineWidth = Math.max(2, th * 0.16); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - tw * 0.36, y - th * 0.36); ctx.lineTo(x + tw * 0.36, y + th * 0.36);
      ctx.moveTo(x + tw * 0.36, y - th * 0.36); ctx.lineTo(x - tw * 0.36, y + th * 0.36); ctx.stroke();
    }
    ctx.restore();
  }

  function draw() {
    if (!loaded || !w) { return; }
    var t = clock, s = w / 360, u = (t % CYCLE) / CYCLE, k;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Backdrop drifts slowly so the painted cells feel alive.
    var pad = w * 0.03;
    ctx.drawImage(backdrop, -pad + Math.sin(t * 0.25) * pad * 0.6, -pad + Math.cos(t * 0.2) * pad * 0.6, w + pad * 2, h + pad * 2);
    ctx.fillStyle = 'rgba(16,12,44,0.28)'; ctx.fillRect(0, 0, w, h);

    // Phases of one cycle: show the ranked tokens, strike one, close the gap, spread, reset.
    var strike = Math.min(1, Math.max(0, (u - 0.14) / 0.1));
    var close = Math.min(1, Math.max(0, (u - 0.3) / 0.14));
    var wave = Math.max(0, (u - 0.4) / 0.45);
    var fade = u > 0.92 ? (1 - u) / 0.08 : Math.min(1, u / 0.06);
    var ease = close * close * (3 - 2 * close);

    // Perspective and a fixed light make front and back readable at phone sizes.
    var yaw = Number(angle.value) * Math.PI / 180 + 0.23 * Math.sin(t * 0.22);
    var cos = Math.cos(yaw), sin = Math.sin(yaw);
    var points = nodes.map(function (node) {
      var depth = node.z * cos - node.x * sin;
      var scale = 3.4 / (3.4 - depth);
      var gap = distance(nodes[source], node) - wave * 2.4;
      var lit = wave > 0 && wave < 1 ? Math.exp(-35 * gap * gap) * (1 - wave * 0.6) : 0;
      return { x: w * (0.5 + (node.x * cos + node.z * sin) * scale * 0.38),
        y: h * (0.62 + node.y * scale * 0.30), depth: depth, radius: (node.r + lit * 2) * scale * s, lit: lit };
    });
    var origin = points[source];
    edges.forEach(function (edge) {
      var a = points[edge[0]], b = points[edge[1]];
      var glow = Math.min(a.lit, b.lit);
      ctx.strokeStyle = glow > 0.1 ? 'rgba(255,214,150,' + (0.4 + glow * 0.6) + ')' :
        'rgba(205,231,247,' + (0.32 + (a.depth + b.depth) * 0.11) + ')';
      ctx.lineWidth = s * (1.1 + 0.23 * (a.depth + b.depth));
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    points.slice().sort(function (a, b) { return a.depth - b.depth; }).forEach(function (p) {
      var r = p.radius;
      var light = ctx.createRadialGradient(p.x - r * 0.32, p.y - r * 0.35, 0, p.x, p.y, r);
      light.addColorStop(0, p.lit > 0.15 ? '#fff3c6' : '#e3f7ff');
      light.addColorStop(0.55, p.lit > 0.15 ? '#f1b572' : '#9ab6d2');
      light.addColorStop(1, p.lit > 0.15 ? '#ae694a' : '#586581');
      ctx.globalAlpha = 0.79 + p.depth * 0.18;
      ctx.fillStyle = light; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 2 * Math.PI); ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (strike > 0) {
      ctx.strokeStyle = 'rgba(255,122,92,' + (0.9 * fade) + ')'; ctx.lineWidth = 2 * s;
      ctx.beginPath(); ctx.arc(origin.x, origin.y, (7 + Math.sin(t * 5) * 1.2) * s, 0, 6.2832); ctx.stroke();
    }

    // Ranked gene tokens across the top.
    var tw = w * 0.092, th = tw * 0.62, step = w * 0.108, x0 = w / 2 - step * (TOKENS - 1) / 2, ty = h * 0.13;
    for (k = 0; k < TOKENS; k += 1) {
      var x = x0 + k * step, alpha = fade;
      if (k === target) {
        token(x, ty - ease * h * 0.05, tw, th, COLORS[k], fade * (1 - ease), strike > 0.2);
      } else {
        if (k > target) { x -= step * ease; }
        token(x, ty, tw, th, COLORS[k], alpha, false);
      }
    }
    // A line links the deleted token to its gene in the network.
    if (strike > 0 && close < 1) {
      ctx.strokeStyle = 'rgba(255,122,92,' + 0.7 * strike * (1 - close) + ')'; ctx.setLineDash([3 * s, 5 * s]); ctx.lineWidth = 1.2 * s;
      ctx.beginPath(); ctx.moveTo(x0 + target * step, ty + th / 2); ctx.lineTo(origin.x, origin.y); ctx.stroke(); ctx.setLineDash([]);
    }
  }

  function advance(dt) {
    clock += dt;
    var now = Math.floor(clock / CYCLE);
    if (now !== cycle) { cycle = now; target = 1 + Math.floor(Math.random() * (TOKENS - 2)); source = Math.floor(Math.random() * nodes.length); }
  }

  backdrop.onload = function () {
    loaded = true;
    canvas.hidden = false;
    figure.querySelector('.scene-poster').hidden = true;
    cycle = 0; target = 3; source = 5; clock = reduce ? CYCLE * 0.5 : 0;
    angle.parentElement.hidden = false;
    angle.addEventListener('input', draw);
    resize();
    if (window.ResizeObserver) { new ResizeObserver(resize).observe(canvas); } else { window.addEventListener('resize', resize); }
    startPlayback(canvas, toggle, function (elapsed) {
      advance(elapsed);
      draw();
    });
  };
  backdrop.src = canvas.getAttribute('data-backdrop');
}());
