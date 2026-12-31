/* 2027年 投資の未来予言スロット — 3Dシーン（Three.js同梱・プログラム生成のみ）
   トゥーン調＋黒フチ、ゆるいギャグ漫画風。外部アセットなし。 */
import * as THREE from './three.v1.js';

const FONT = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",Meiryo,sans-serif';
const INK = 0x2a1810;

function gradientMap() {
  const data = new Uint8Array([90, 150, 210, 255]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}
let GRAD = null;
function toon(color, opts = {}) {
  return new THREE.MeshToonMaterial({ color, gradientMap: GRAD, ...opts });
}
function outline(mesh, scale = 1.045) {
  const o = new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }));
  o.scale.setScalar(scale);
  mesh.add(o);
  return mesh;
}
function box(w, h, d, color, opts = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), opts.mat || toon(color));
  if (opts.edges !== false) {
    const e = new THREE.LineSegments(
      new THREE.EdgesGeometry(m.geometry),
      new THREE.LineBasicMaterial({ color: INK })
    );
    m.add(e);
  }
  if (opts.pos) m.position.set(...opts.pos);
  if (opts.rot) m.rotation.set(...opts.rot);
  return m;
}
function ball(r, color, opts = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, opts.seg || 20, opts.seg || 16), opts.mat || toon(color));
  if (opts.outline) outline(m, opts.outlineScale || 1.05);
  if (opts.pos) m.position.set(...opts.pos);
  if (opts.scale) m.scale.set(...opts.scale);
  return m;
}
function cyl(rt, rb, h, color, opts = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, opts.seg || 20), opts.mat || toon(color));
  if (opts.pos) m.position.set(...opts.pos);
  if (opts.rot) m.rotation.set(...opts.rot);
  return m;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ---------- リールテクスチャ ---------- */
function reelTexture(items, blurred) {
  const cell = 128;
  const W = cell * items.length, H = 384;
  return canvasTex(W, H, (ctx) => {
    ctx.fillStyle = '#fff8f0';
    ctx.fillRect(0, 0, W, H);
    items.forEach((text, i) => {
      const x = i * cell;
      ctx.fillStyle = i % 2 ? '#fdf1dc' : '#fff8f0';
      ctx.fillRect(x, 0, cell, H);
      ctx.strokeStyle = '#c9a227';
      ctx.lineWidth = 4;
      ctx.strokeRect(x + 3, 3, cell - 6, H - 6);
      ctx.save();
      ctx.translate(x + cell / 2, H / 2);
      ctx.rotate(Math.PI / 2); // 円筒に巻いたとき横読みになる向き
      let size = 62;
      ctx.font = `900 ${size}px ${FONT}`;
      while (size > 30 && ctx.measureText(text).width > H - 36) {
        size -= 3;
        ctx.font = `900 ${size}px ${FONT}`;
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (blurred) {
        ctx.fillStyle = 'rgba(42,24,16,0.20)';
        for (let k = -4; k <= 4; k++) ctx.fillText(text, 0, k * 9);
      }
      ctx.fillStyle = '#2a1810';
      ctx.fillText(text, 0, 0);
      ctx.restore();
    });
  });
}

export function createScene({ container, reels: REELS, onLever, onFps }) {
  GRAD = gradientMap();
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x7a2a4e, 18, 34);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  const camBase = new THREE.Vector3(0, 2.5, 12.6);
  const camReach = new THREE.Vector3(0.3, 2.4, 9.6);
  camera.position.copy(camBase);

  const ambient = new THREE.AmbientLight(0xfff2dd, 1.15);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xffe3b3, 2.0);
  sun.position.set(5, 9, 7);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xbcd2ff, 0.55);
  fill.position.set(-6, 4, 6);
  scene.add(fill);

  const world = new THREE.Group();
  scene.add(world);

  /* ---------- 背景：初詣の神社 ---------- */
  const bg = new THREE.Group();
  world.add(bg);
  // 空（グラデーション板）
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 30),
    new THREE.MeshBasicMaterial({
      map: canvasTex(64, 512, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#26336b'); g.addColorStop(0.45, '#7a2a4e');
        g.addColorStop(0.78, '#c94f30'); g.addColorStop(1, '#e8a04c');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }),
      fog: false
    })
  );
  sky.position.set(0, 6, -16);
  bg.add(sky);
  // 初日の出
  const sunDisc = ball(2.1, 0xffd76a, { mat: new THREE.MeshBasicMaterial({ color: 0xffd76a, fog: false }), pos: [4.6, 4.4, -14] });
  sunDisc.scale.z = 0.15;
  bg.add(sunDisc);
  const sunHalo = ball(2.9, 0xffb84d, {
    mat: new THREE.MeshBasicMaterial({ color: 0xffb84d, transparent: true, opacity: 0.35, fog: false }),
    pos: [4.6, 4.4, -14.2]
  });
  sunHalo.scale.z = 0.1;
  bg.add(sunHalo);
  // 地面
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), toon(0x8e3b4a));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -1.55, -4);
  bg.add(ground);
  const groundSnow = new THREE.Mesh(new THREE.PlaneGeometry(60, 10), toon(0xf7ead2));
  groundSnow.rotation.x = -Math.PI / 2;
  groundSnow.position.set(0, -1.53, 3.5);
  bg.add(groundSnow);

  // 鳥居
  function torii(x, z, s, color) {
    const g = new THREE.Group();
    const mat = toon(color);
    g.add(box(4.6, 0.42, 0.5, color, { mat, pos: [0, 3.6, 0] }));
    g.add(box(3.9, 0.34, 0.44, color, { mat, pos: [0, 2.9, 0] }));
    g.add(box(0.34, 0.8, 0.4, color, { mat, pos: [0, 3.25, 0] }));
    [-1.55, 1.55].forEach((px) => {
      const pillar = cyl(0.26, 0.3, 3.8, color, { mat, pos: [px, 1.7, 0] });
      g.add(pillar);
    });
    g.position.set(x, -1.55, z);
    g.scale.setScalar(s);
    return g;
  }
  bg.add(torii(-6.4, -7.5, 1.25, 0xc1272d));
  bg.add(torii(7.2, -9.5, 1.5, 0xa81f28));

  // 神社の建物シルエット
  const shrine = new THREE.Group();
  shrine.add(box(5.4, 2.2, 1.6, 0x5c2438, { pos: [0, 1.1, 0] }));
  const roof = box(6.4, 0.5, 2.4, 0x3d1a2e, { pos: [0, 2.6, 0] });
  roof.rotation.z = 0.0;
  shrine.add(roof);
  const roofTop = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.3, 4), toon(0x3d1a2e));
  roofTop.position.set(0, 3.5, 0);
  roofTop.rotation.y = Math.PI / 4;
  roofTop.scale.set(1.25, 1, 0.55);
  shrine.add(roofTop);
  shrine.position.set(-5.6, -1.55, -11);
  bg.add(shrine);

  // 提灯
  const lanterns = [];
  function lantern(x, y, z, color) {
    const g = new THREE.Group();
    g.add(cyl(0.045, 0.045, 2.6, 0x4a2c18, { pos: [0, -1.5, 0] }));
    const body = ball(0.34, color, {
      mat: new THREE.MeshBasicMaterial({ color }),
      pos: [0, 0, 0], scale: [1, 1.25, 1]
    });
    g.add(body);
    g.add(cyl(0.16, 0.16, 0.1, 0x2a1810, { pos: [0, 0.46, 0] }));
    g.add(cyl(0.16, 0.16, 0.1, 0x2a1810, { pos: [0, -0.46, 0] }));
    g.position.set(x, y, z);
    lanterns.push(g);
    return g;
  }
  bg.add(lantern(-4.9, 1.7, -3.4, 0xffb84d));
  bg.add(lantern(5.6, 1.9, -3.8, 0xff6b5e));
  bg.add(lantern(-6.8, 2.3, -6.5, 0xffd76a));
  bg.add(lantern(7.6, 2.5, -7, 0xffb84d));

  // 株価ボード
  const boardCanvas = document.createElement('canvas');
  boardCanvas.width = 512; boardCanvas.height = 288;
  const boardTex = new THREE.CanvasTexture(boardCanvas);
  boardTex.colorSpace = THREE.SRGBColorSpace;
  function drawBoard(t) {
    const ctx = boardCanvas.getContext('2d');
    ctx.fillStyle = '#101828'; ctx.fillRect(0, 0, 512, 288);
    ctx.strokeStyle = '#e8be46'; ctx.lineWidth = 8; ctx.strokeRect(6, 6, 500, 276);
    ctx.font = `900 40px ${FONT}`;
    ctx.fillStyle = '#ffd76a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('日経平均', 28, 48);
    const price = 51234 + Math.round(Math.sin(t * 0.7) * 420 + Math.sin(t * 2.3) * 90);
    ctx.fillStyle = '#fff8f0';
    ctx.fillText(price.toLocaleString('ja-JP'), 252, 48);
    ctx.font = `700 30px ${FONT}`;
    ctx.fillStyle = '#ff6b5e';
    ctx.fillText('▲ ' + (1.2 + Math.sin(t * 0.7) * 0.6).toFixed(2) + '%', 28, 102);
    ctx.fillStyle = '#8fd0ff';
    ctx.fillText('2027 大発会', 292, 102);
    // ミニチャート
    ctx.strokeStyle = '#2ecc71'; ctx.lineWidth = 5; ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const x = 28 + i * 19;
      const y = 238 - i * 2.6 - Math.sin(i * 0.9 + t * 1.4) * 17;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    boardTex.needsUpdate = true;
  }
  drawBoard(0);
  const board = new THREE.Group();
  board.add(box(3.5, 2.0, 0.16, 0x2a1810, {}));
  const boardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(3.34, 1.88),
    new THREE.MeshBasicMaterial({ map: boardTex })
  );
  boardFace.position.z = 0.09;
  board.add(boardFace);
  board.add(cyl(0.07, 0.07, 1.6, 0x4a2c18, { pos: [-1.2, -1.7, 0] }));
  board.add(cyl(0.07, 0.07, 1.6, 0x4a2c18, { pos: [1.2, -1.7, 0] }));
  board.position.set(6.3, 3.5, -6.6);
  board.rotation.y = -0.28;
  bg.add(board);

  // 背景のローソク足（リーチで赤が立ち上がる）
  const bgCandles = new THREE.Group();
  const candleMeshes = [];
  for (let i = 0; i < 11; i++) {
    const up = i % 2 === 0;
    const h = 0.8 + ((i * 37) % 10) / 6;
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshBasicMaterial({ color: up ? 0xff5252 : 0x2ecc71, transparent: true, opacity: 0.85 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, h, 0.42), bodyMat);
    body.position.y = h / 2;
    const wick = new THREE.Mesh(new THREE.BoxGeometry(0.07, h + 0.7, 0.07), bodyMat);
    wick.position.y = h / 2;
    g.add(body, wick);
    g.position.set(-7.5 + i * 1.5, -1.55, -8.6 - (i % 3));
    g.userData = { up, baseH: h };
    bgCandles.add(g);
    candleMeshes.push(g);
  }
  bg.add(bgCandles);

  // 雪パーティクル
  const SNOW_N = 320;
  const snowGeo = new THREE.BufferGeometry();
  const snowPos = new Float32Array(SNOW_N * 3);
  for (let i = 0; i < SNOW_N; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 24;
    snowPos[i * 3 + 1] = Math.random() * 11 - 1.5;
    snowPos[i * 3 + 2] = -8 + Math.random() * 11;
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({
    color: 0xffffff, size: 0.09, transparent: true, opacity: 0.85, depthWrite: false
  }));
  bg.add(snow);

  /* ---------- スロット台 ---------- */
  const cabinet = new THREE.Group();
  cabinet.position.set(0.55, -1.55, 0);
  world.add(cabinet);
  const cabParts = []; // プレミア変形で飛ばす部品

  const body = box(5.9, 6.1, 1.7, 0xb81d22, { pos: [0, 3.05, 0] });
  cabinet.add(body); cabParts.push(body);
  const bodyInner = box(5.35, 5.55, 0.18, 0x8e171c, { pos: [0, 3.05, 0.88] });
  cabinet.add(bodyInner); cabParts.push(bodyInner);
  // 金の縁
  const trimMat = toon(0xe8be46);
  [[0, 6.16, 6.05, 0.22], [0, -0.06, 6.05, 0.22]].forEach(([x, y, w, h]) => {
    const t = box(w, h, 1.85, 0, { mat: trimMat, pos: [x, y, 0] });
    cabinet.add(t); cabParts.push(t);
  });
  [-3.02, 3.02].forEach((x) => {
    const t = box(0.22, 6.3, 1.85, 0, { mat: trimMat, pos: [x, 3.05, 0] });
    cabinet.add(t); cabParts.push(t);
  });
  // 台座
  const base = box(6.5, 0.5, 2.5, 0x7a1218, { pos: [0, -0.28, 0.25] });
  cabinet.add(base); cabParts.push(base);

  // マーキー（看板）
  const marquee = new THREE.Group();
  marquee.position.set(0, 5.35, 0.95);
  const marqueeBoard = box(5.3, 1.25, 0.22, 0x571016, {});
  marquee.add(marqueeBoard);
  const marqueeFace = new THREE.Mesh(
    new THREE.PlaneGeometry(5.14, 1.12),
    new THREE.MeshBasicMaterial({
      map: canvasTex(1024, 224, (ctx, w, h) => {
        ctx.fillStyle = '#571016'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#e8be46'; ctx.lineWidth = 8; ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `700 44px ${FONT}`;
        ctx.fillStyle = '#e8be46';
        ctx.fillText('◆ 2027 投資の未来予言 ◆', w / 2, 58);
        ctx.font = `900 92px ${FONT}`;
        ctx.fillStyle = '#fff8f0';
        ctx.strokeStyle = '#2a1810'; ctx.lineWidth = 10;
        ctx.strokeText('予言スロット', w / 2, 152);
        ctx.fillText('予言スロット', w / 2, 152);
      })
    })
  );
  marqueeFace.position.z = 0.12;
  marquee.add(marqueeFace);
  cabinet.add(marquee); cabParts.push(marquee);

  // ローソク足ネオン管（マーキー下）
  const neonCandles = [];
  for (let i = 0; i < 9; i++) {
    const up = i % 2 === 0;
    const mat = new THREE.MeshBasicMaterial({ color: up ? 0xff5252 : 0x2ecc71 });
    const g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.34, 0.1), mat);
    const wick = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.56, 0.06), mat);
    g.add(b, wick);
    g.position.set(-2.2 + i * 0.55, 4.52 + (up ? 0.06 : -0.06), 1.02);
    cabinet.add(g);
    neonCandles.push({ g, mat, up });
  }

  // しめ縄＋紙垂
  const shime = new THREE.Group();
  const rope = new THREE.Mesh(
    new THREE.TorusGeometry(2.75, 0.14, 10, 40, Math.PI),
    toon(0xd8b868)
  );
  rope.rotation.z = Math.PI;
  rope.scale.y = 0.34;
  shime.add(rope);
  for (let i = 0; i < 5; i++) {
    const shide = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, 0.52),
      new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: GRAD, side: THREE.DoubleSide })
    );
    const a = Math.PI * (0.18 + i * 0.16);
    shide.position.set(Math.cos(a) * 2.75, -Math.sin(a) * 0.94 - 0.2, 0.05);
    shide.rotation.z = (i - 2) * 0.14;
    shime.add(shide);
  }
  shime.position.set(0, 6.28, 0.95);
  cabinet.add(shime); cabParts.push(shime);

  // 門松
  function kadomatsu(x) {
    const g = new THREE.Group();
    const pot = cyl(0.52, 0.58, 0.72, 0xd8b868, { pos: [0, 0.36, 0] });
    outline(pot, 1.03);
    g.add(pot);
    g.add(box(1.1, 0.14, 0.1, 0xb02a2a, { pos: [0, 0.42, 0.55], edges: false }));
    [[-0.26, 1.5, 0x6da02f], [0, 2.0, 0x8cc044], [0.26, 1.72, 0x78ac36]].forEach(([bx, bh, col]) => {
      const bamboo = cyl(0.13, 0.13, bh, col, { pos: [bx, 0.7 + bh / 2, 0] });
      outline(bamboo, 1.06);
      g.add(bamboo);
      const cut = cyl(0.125, 0.125, 0.05, 0xf4efb0, { pos: [bx, 0.7 + bh + 0.01, 0], rot: [0.5, 0, 0] });
      g.add(cut);
    });
    const pine = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.15, 10), toon(0x1f6b3a));
    pine.position.set(0, 2.15, -0.12);
    outline(pine, 1.04);
    g.add(pine);
    const pine2 = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.9, 10), toon(0x2a7d46));
    pine2.position.set(-0.3, 1.8, 0.16);
    g.add(pine2);
    g.add(ball(0.13, 0xb81d22, { pos: [0.34, 1.55, 0.3], outline: true }));
    g.position.set(x, -0.05, 0.95);
    return g;
  }
  const kadoL = kadomatsu(-3.55);
  const kadoR = kadomatsu(3.55);
  cabinet.add(kadoL, kadoR);
  cabParts.push(kadoL, kadoR);

  // リール窓＋円筒リール
  const REEL_R = 1.12;
  const reelGroups = [];
  const reelMats = [];
  REELS.forEach((items, i) => {
    const x = (i - 1) * 1.78;
    const frame = box(1.66, 2.14, 0.24, 0xe8be46, { mat: trimMat, pos: [x, 2.95, 0.92] });
    cabinet.add(frame); cabParts.push(frame);
    const hole = box(1.5, 1.98, 0.1, 0x2a1810, { pos: [x, 2.95, 1.0], edges: false });
    cabinet.add(hole);
    const sharp = reelTexture(items, false);
    const blurred = reelTexture(items, true);
    sharp.wrapS = THREE.RepeatWrapping;
    blurred.wrapS = THREE.RepeatWrapping;
    const mat = new THREE.MeshBasicMaterial({ map: sharp });
    const geo = new THREE.CylinderGeometry(REEL_R, REEL_R, 1.42, 56, 1, true);
    geo.rotateZ(Math.PI / 2); // 軸をX方向に
    const reel = new THREE.Mesh(geo, mat);
    const holder = new THREE.Group();
    holder.position.set(x, 2.95, 0.42);
    holder.add(reel);
    // 両端の円盤
    [-0.72, 0.72].forEach((dx) => {
      const disc = cyl(REEL_R * 0.99, REEL_R * 0.99, 0.07, 0xc9a227, { rot: [0, 0, Math.PI / 2], pos: [dx, 0, 0] });
      holder.add(disc);
    });
    cabinet.add(holder);
    reelGroups.push(reel);
    reelMats.push({ mat, sharp, blurred, spinning: false });
    // ペイライン
    const pay = box(1.56, 0.045, 0.05, 0xff3b30, {
      mat: new THREE.MeshBasicMaterial({ color: 0xff3b30 }),
      pos: [x, 2.95, 1.58], edges: false
    });
    cabinet.add(pay);
  });
  // リール下の飾り（小判）
  for (let i = 0; i < 3; i++) {
    const koban = ball(0.3, 0xf0c94d, { pos: [(i - 1) * 1.78, 1.28, 1.0], scale: [1, 1.35, 0.32], outline: true });
    cabinet.add(koban);
    const mark = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 0.34),
      new THREE.MeshBasicMaterial({
        map: canvasTex(128, 128, (ctx) => {
          ctx.clearRect(0, 0, 128, 128);
          ctx.font = `900 76px ${FONT}`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = '#7a5210';
          ctx.fillText('億', 64, 68);
        }),
        transparent: true
      })
    );
    mark.position.set((i - 1) * 1.78, 1.28, 1.11);
    cabinet.add(mark);
  }
  // 払い出し口
  const tray = box(4.6, 0.62, 0.5, 0x571016, { pos: [0, 0.52, 0.95] });
  cabinet.add(tray); cabParts.push(tray);

  // レバー（右側・クリックで回す）
  const leverBase = cyl(0.3, 0.36, 0.5, 0xc9a227, { rot: [0, 0, Math.PI / 2], pos: [3.25, 3.6, 0.4] });
  cabinet.add(leverBase);
  const lever = new THREE.Group();
  lever.position.set(3.45, 3.6, 0.4);
  const leverRod = cyl(0.09, 0.09, 1.9, 0xd9d9d9, { pos: [0, 0.95, 0] });
  outline(leverRod, 1.12);
  lever.add(leverRod);
  const leverKnob = ball(0.34, 0xff3b30, { pos: [0, 1.98, 0], outline: true });
  lever.add(leverKnob);
  lever.rotation.z = -0.18;
  cabinet.add(lever);
  const leverHit = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 3.0, 1.3),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  leverHit.position.set(3.6, 4.4, 0.4);
  cabinet.add(leverHit);

  /* ---------- ひつじ案内役 ---------- */
  const sheep = buildSheep(false);
  sheep.group.position.set(-3.4, -1.55, 1.5);
  sheep.group.rotation.y = 0.32;
  world.add(sheep.group);

  // プレミア用 巨大金色ひつじロボ（最初は隠す）
  const robot = buildSheep(true);
  robot.group.scale.setScalar(2.5);
  robot.group.position.set(0.55, -6.5, -1.3);
  robot.group.visible = false;
  const antenna = cyl(0.05, 0.05, 1.1, 0xc9a227, { pos: [0, 3.6, 0] });
  robot.group.add(antenna);
  robot.group.add(ball(0.22, 0xff3b30, { mat: new THREE.MeshBasicMaterial({ color: 0xff3b30 }), pos: [0, 4.25, 0] }));
  const chestCoin = cyl(0.55, 0.55, 0.16, 0xf0c94d, { rot: [Math.PI / 2, 0, 0], pos: [0, 1.5, 1.02] });
  robot.group.add(chestCoin);
  world.add(robot.group);

  /* ---------- 演出オブジェクト ---------- */
  // チャート板（台の後ろ）
  const chartCanvas = document.createElement('canvas');
  chartCanvas.width = 1024; chartCanvas.height = 512;
  const chartTex = new THREE.CanvasTexture(chartCanvas);
  chartTex.colorSpace = THREE.SRGBColorSpace;
  const chart = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 5.5),
    new THREE.MeshBasicMaterial({ map: chartTex, transparent: true, opacity: 0 })
  );
  chart.position.set(0.4, 2.6, -3.4);
  world.add(chart);
  function drawChart(progress, dir) {
    const ctx = chartCanvas.getContext('2d');
    ctx.clearRect(0, 0, 1024, 512);
    ctx.strokeStyle = 'rgba(255,248,240,0.25)';
    ctx.lineWidth = 2;
    for (let i = 1; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(0, i * 102); ctx.lineTo(1024, i * 102); ctx.stroke();
    }
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const base = dir > 0 ? 430 - Math.pow(t, 2.4) * 390 : 90 + Math.pow(t, 2.0) * 380;
      pts.push([30 + t * 960, base + Math.sin(i * 1.7) * 13]);
    }
    const upto = Math.max(2, Math.floor(pts.length * progress));
    ctx.strokeStyle = dir > 0 ? '#ff5252' : '#2ecc71';
    ctx.lineWidth = 13; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath();
    pts.slice(0, upto).forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    // ローソク足
    for (let i = 0; i < upto - 2; i += 3) {
      const [x, y] = pts[i];
      const up = dir > 0 ? i % 4 !== 3 : i % 4 === 3;
      ctx.fillStyle = up ? '#ff5252' : '#2ecc71';
      ctx.fillRect(x - 13, y - 34, 26, 68);
      ctx.fillRect(x - 3, y - 54, 6, 108);
    }
    chartTex.needsUpdate = true;
  }

  // おみくじ紙
  const paperCanvas = document.createElement('canvas');
  paperCanvas.width = 384; paperCanvas.height = 640;
  const paperTex = new THREE.CanvasTexture(paperCanvas);
  paperTex.colorSpace = THREE.SRGBColorSpace;
  const paper = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 2.5),
    new THREE.MeshBasicMaterial({ map: paperTex, side: THREE.DoubleSide, transparent: true })
  );
  paper.visible = false;
  world.add(paper);
  function drawPaper(rank) {
    const ctx = paperCanvas.getContext('2d');
    ctx.fillStyle = '#f7f0e1'; ctx.fillRect(0, 0, 384, 640);
    ctx.strokeStyle = '#b81d22'; ctx.lineWidth = 10; ctx.strokeRect(14, 14, 356, 612);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#7a1218';
    ctx.font = `700 40px ${FONT}`;
    ctx.fillText('投資みくじ', 192, 84);
    ctx.fillStyle = '#b81d22';
    ctx.font = `900 150px ${FONT}`;
    ctx.fillText(rank, 192, 300);
    ctx.fillStyle = '#2a1810';
    ctx.font = `700 36px ${FONT}`;
    ctx.fillText('2027年', 192, 430);
    ctx.fillText('自己責任で', 192, 492);
    ctx.fillText('よろしく', 192, 554);
    paperTex.needsUpdate = true;
  }

  // 紙吹雪＋小判（InstancedMesh）
  const CONF_N = 240;
  const confetti = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.17, 0.26),
    new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
    CONF_N
  );
  const confettiData = [];
  const confColors = [0xe8be46, 0xb81d22, 0xfff8f0, 0xf4d268, 0xff6b6b, 0x2ecc71];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < CONF_N; i++) {
    confettiData.push({
      pos: new THREE.Vector3(0, -20, 0), vel: new THREE.Vector3(),
      rot: new THREE.Euler(Math.random() * 3, Math.random() * 3, Math.random() * 3),
      vr: new THREE.Vector3(Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3),
      active: false, delay: 0
    });
    confetti.setColorAt(i, new THREE.Color(confColors[i % confColors.length]));
    dummy.position.set(0, -20, 0);
    dummy.updateMatrix();
    confetti.setMatrixAt(i, dummy.matrix);
  }
  confetti.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  world.add(confetti);
  function burstConfetti(count, power) {
    let launched = 0;
    for (const p of confettiData) {
      if (launched >= count) break;
      if (p.active) continue;
      p.active = true;
      p.delay = Math.random() * 0.35;
      p.pos.set(0.55 + (Math.random() - 0.5) * 4.6, 2.2 + Math.random() * 1.6, 1.6);
      p.vel.set((Math.random() - 0.5) * 3.4 * power, (4.6 + Math.random() * 3.4) * power, 1.2 + Math.random() * 1.6);
      launched++;
    }
  }

  // ロケット（宇宙/イーロン）
  const rocket = new THREE.Group();
  const rocketBody = cyl(0.34, 0.4, 1.7, 0xfff8f0, { pos: [0, 0, 0] });
  outline(rocketBody, 1.05);
  rocket.add(rocketBody);
  const rocketNose = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.8, 20), toon(0xb81d22));
  rocketNose.position.y = 1.25;
  outline(rocketNose, 1.05);
  rocket.add(rocketNose);
  [-1, 1].forEach((d) => {
    const fin = box(0.12, 0.7, 0.5, 0xb81d22, { pos: [d * 0.44, -0.75, 0] });
    fin.rotation.z = d * 0.35;
    rocket.add(fin);
  });
  const rocketWindow = ball(0.17, 0x8fd0ff, { pos: [0, 0.45, 0.34], scale: [1, 1, 0.5] });
  rocket.add(rocketWindow);
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.3, 1.1, 16),
    new THREE.MeshBasicMaterial({ color: 0xffa02e, transparent: true, opacity: 0.9 })
  );
  flame.rotation.x = Math.PI;
  flame.position.y = -1.35;
  rocket.add(flame);
  rocket.position.set(4.4, -1.2, -1.5);
  rocket.visible = false;
  world.add(rocket);

  // 大統領の旗＋たすき、伝説の光輪
  const flag = new THREE.Group();
  flag.add(cyl(0.05, 0.05, 3.4, 0x8a6a1f, { pos: [0, 1.7, 0] }));
  const flagCloth = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 1.05),
    new THREE.MeshBasicMaterial({
      map: canvasTex(256, 160, (ctx, w, h) => {
        ctx.fillStyle = '#fff8f0'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#b81d22';
        ctx.beginPath(); ctx.arc(w / 2, h / 2, 42, 0, Math.PI * 2); ctx.fill();
        ctx.font = `900 34px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#2a1810';
        ctx.fillText('大統領', w / 2, h - 18);
      }),
      side: THREE.DoubleSide
    })
  );
  flagCloth.position.set(0.88, 2.85, 0);
  flag.add(flagCloth);
  flag.position.set(-5.2, -1.55, 0.6);
  flag.visible = false;
  world.add(flag);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.09, 10, 36),
    new THREE.MeshBasicMaterial({ color: 0xffd76a })
  );
  halo.rotation.x = Math.PI / 2.4;
  halo.visible = false;
  world.add(halo);
  const lightCone = new THREE.Mesh(
    new THREE.ConeGeometry(1.7, 5.2, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
  );
  lightCone.visible = false;
  world.add(lightCone);

  /* ---------- 状態・アニメーション ---------- */
  const anim = {
    leverPull: -1,       // 0..1
    reach: false,
    reachBlend: 0,
    sheepMood: 'normal',
    sheepDance: 0,       // 残り時間
    sheepFall: 0,        // 0..1 倒れ具合
    woolOff: 0,          // 0..1 毛が抜ける
    chartAnim: -1, chartDir: 1,
    paperAnim: -1,
    rocketAnim: -1,
    premiumAnim: -1,
    cabinetShake: 0,
    time: 0
  };
  const cabPartHome = cabParts.map((p) => ({ p, pos: p.position.clone(), rot: p.rotation.clone() }));

  function setMood(mood) {
    anim.sheepMood = mood;
    sheep.setFace(mood);
    sheep.sweat.visible = mood === 'sweat';
    sheep.foam.visible = mood === 'bad';
    sheep.catEars.visible = mood === 'cat';
  }
  setMood('normal');

  function resetEffects() {
    chart.material.opacity = 0;
    anim.chartAnim = -1;
    paper.visible = false;
    anim.paperAnim = -1;
    rocket.visible = false;
    anim.rocketAnim = -1;
    flag.visible = false;
    halo.visible = false;
    lightCone.visible = false;
    anim.sheepFall = 0;
    anim.woolOff = 0;
    anim.sheepDance = 0;
    if (anim.premiumAnim >= 0 || robot.group.visible) {
      anim.premiumAnim = -1;
      robot.group.visible = false;
      robot.group.position.y = -6.5;
      cabPartHome.forEach(({ p, pos, rot }) => { p.position.copy(pos); p.rotation.copy(rot); });
    }
    sheep.group.rotation.z = 0;
    sheep.group.position.y = -1.55;
    sheep.wool.forEach((w) => w.scale.copy(w.userData.baseScale));
    sheep.bodyPink.visible = false;
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  renderer.domElement.addEventListener('pointerdown', (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.intersectObject(leverHit).length || raycaster.intersectObject(lever, true).length) {
      onLever();
    }
  });

  function resize() {
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 320;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // 狭い画面では引いて全体を入れる
    camBase.z = camera.aspect < 0.85 ? 16.2 : camera.aspect < 1.15 ? 14.8 : 12.8;
    camReach.z = camBase.z - 2.8;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  let lite = false;
  let raf = 0;
  let last = performance.now();
  let fpsAccum = 0, fpsFrames = 0, fpsTime = 0, warmup = 0;
  let boardTimer = 0;

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    anim.time += dt;
    const t = anim.time;

    // FPS計測（3秒ウォームアップ後、2秒ごとに報告）
    warmup += dt;
    if (warmup > 3) {
      fpsAccum += dt; fpsFrames++; fpsTime += dt;
      if (fpsTime >= 2) {
        if (onFps) onFps(Math.round(fpsFrames / fpsAccum));
        fpsAccum = 0; fpsFrames = 0; fpsTime = 0;
      }
    }

    boardTimer += dt;
    if (boardTimer > 0.5) { boardTimer = 0; drawBoard(t); }

    // カメラ（緩やかに揺れ、リーチで寄る）
    anim.reachBlend += ((anim.reach ? 1 : 0) - anim.reachBlend) * Math.min(1, dt * 3.2);
    const target = camBase.clone().lerp(camReach, anim.reachBlend);
    camera.position.set(
      target.x + Math.sin(t * 0.35) * 0.35,
      target.y + Math.sin(t * 0.5) * 0.14,
      target.z
    );
    camera.lookAt(0.1, 1.9, 0);

    // 明るさ（リーチで暗転）
    ambient.intensity = 1.15 - anim.reachBlend * 0.55;
    sun.intensity = 2.0 - anim.reachBlend * 0.9;

    // 提灯ゆらゆら
    lanterns.forEach((l, i) => { l.rotation.z = Math.sin(t * 1.3 + i * 1.7) * 0.07; });
    // ネオン点滅
    neonCandles.forEach((n, i) => {
      const on = Math.sin(t * 6 + i * 1.1) > -0.55;
      n.mat.color.setHex(n.up ? (on ? 0xff5252 : 0x7a2222) : (on ? 0x2ecc71 : 0x1a5c38));
    });
    // 背景ローソク足（リーチで赤が立ち上がる／通常はゆっくり上下）
    candleMeshes.forEach((g, i) => {
      const targetScale = anim.reach && g.userData.up ? 3.4 : 1 + Math.sin(t * 0.9 + i) * 0.14;
      g.scale.y += (targetScale - g.scale.y) * Math.min(1, dt * 2.4);
    });
    // 雪
    const pos = snowGeo.attributes.position;
    const step = lite ? 2 : 1;
    for (let i = 0; i < SNOW_N; i += step) {
      let y = pos.getY(i) - dt * (0.55 + (i % 5) * 0.09);
      if (y < -1.6) y = 9.5;
      pos.setY(i, y);
      pos.setX(i, pos.getX(i) + Math.sin(t * 1.2 + i) * dt * 0.25);
    }
    pos.needsUpdate = true;

    // レバー引き下げ
    if (anim.leverPull >= 0) {
      anim.leverPull += dt / 0.85;
      const p = Math.min(1, anim.leverPull);
      const pull = p < 0.35 ? p / 0.35 : 1 - (p - 0.35) / 0.65;
      lever.rotation.x = pull * 1.85;
      if (p >= 1) { anim.leverPull = -1; lever.rotation.x = 0; }
    }

    // 台の揺れ（リーチ/停止）
    if (anim.cabinetShake > 0) anim.cabinetShake = Math.max(0, anim.cabinetShake - dt * 2.2);
    const shakeAmp = anim.reach ? 0.035 : anim.cabinetShake * 0.05;
    cabinet.position.x = 0.55 + (Math.random() - 0.5) * shakeAmp * 2;
    cabinet.position.y = -1.55 + (Math.random() - 0.5) * shakeAmp;

    // ひつじ
    const sg = sheep.group;
    if (anim.sheepDance > 0) {
      anim.sheepDance -= dt;
      sg.position.y = -1.55 + Math.abs(Math.sin(t * 9)) * 0.42;
      sg.rotation.y = 0.32 + Math.sin(t * 9) * 0.4;
      sheep.armL.rotation.z = 2.4 + Math.sin(t * 12) * 0.7;
      sheep.armR.rotation.z = -2.4 - Math.cos(t * 12) * 0.7;
    } else if (anim.sheepFall > 0) {
      anim.sheepFall = Math.min(1, anim.sheepFall + dt * 1.6);
      const e = 1 - Math.pow(1 - anim.sheepFall, 3);
      sg.rotation.z = e * 1.35;
      sg.position.y = -1.55 + e * 0.15;
      sg.position.x = -3.4 + e * 0.6;
      sheep.armL.rotation.z = 0.5;
      sheep.armR.rotation.z = -0.5;
    } else {
      sg.position.y = -1.55 + Math.sin(t * 2.1) * 0.045;
      sg.rotation.y = 0.32 + Math.sin(t * 0.7) * 0.1;
      sheep.armL.rotation.z = 0.45 + Math.sin(t * 2.1) * 0.12;
      sheep.armR.rotation.z = -0.45 - Math.sin(t * 2.1) * 0.12;
      if (anim.reach) { // 冷や汗で小刻みに震える
        sg.position.x = -3.4 + (Math.random() - 0.5) * 0.05;
      } else sg.position.x = -3.4;
    }
    if (anim.woolOff > 0 && anim.woolOff < 1) {
      anim.woolOff = Math.min(1, anim.woolOff + dt * 1.4);
      const s = Math.max(0.001, 1 - anim.woolOff);
      sheep.wool.forEach((w) => w.scale.copy(w.userData.baseScale).multiplyScalar(s));
      if (anim.woolOff > 0.35) sheep.bodyPink.visible = true;
    }
    if (sheep.sweat.visible) {
      sheep.sweat.children.forEach((drop, i) => {
        drop.position.y = 2.85 - ((t * 1.6 + i * 0.33) % 1) * 0.85;
        drop.material.opacity = 0.9;
      });
    }

    // チャート演出
    if (anim.chartAnim >= 0) {
      anim.chartAnim = Math.min(1, anim.chartAnim + dt / 1.7);
      chart.material.opacity = Math.min(0.95, anim.chartAnim * 2.2);
      drawChart(anim.chartAnim, anim.chartDir);
      if (anim.chartAnim >= 1) anim.chartAnim = -2; // 表示維持
    }
    // おみくじ紙
    if (anim.paperAnim >= 0) {
      anim.paperAnim = Math.min(1, anim.paperAnim + dt / 1.15);
      const p = anim.paperAnim;
      const e = 1 - Math.pow(1 - p, 3);
      paper.position.set(0.55, 0.4 + e * 3.1, 2.5);
      paper.scale.set(0.25 + e * 0.75, 0.06 + e * 0.94, 1);
      paper.rotation.z = Math.sin(p * Math.PI * 2.2) * 0.16 * (1 - p);
      paper.rotation.y = Math.sin(p * Math.PI) * 0.5;
      if (p >= 1) anim.paperAnim = -2;
    }
    // ロケット
    if (anim.rocketAnim >= 0) {
      anim.rocketAnim = Math.min(1, anim.rocketAnim + dt / 2.4);
      const p = anim.rocketAnim;
      rocket.position.y = -1.2 + Math.pow(p, 1.7) * 13;
      rocket.position.x = 4.4 + Math.sin(p * 9) * 0.14 * (1 - p);
      flame.scale.y = 0.8 + Math.random() * 0.7;
      if (p >= 1) { anim.rocketAnim = -1; rocket.visible = false; }
    }
    if (halo.visible) {
      halo.position.set(sg.position.x, sg.position.y + 3.35 + Math.sin(t * 2.4) * 0.09, sg.position.z);
      halo.rotation.z = t * 1.4;
      lightCone.position.set(sg.position.x, sg.position.y + 2.6, sg.position.z);
    }
    if (flag.visible) flagCloth.rotation.y = Math.sin(t * 3.2) * 0.22;

    // プレミア変形
    if (anim.premiumAnim >= 0) {
      anim.premiumAnim = Math.min(1, anim.premiumAnim + dt / 2.6);
      const p = anim.premiumAnim;
      const fly = Math.min(1, p / 0.42);
      const fe = 1 - Math.pow(1 - fly, 2);
      cabPartHome.forEach(({ p: part, pos, rot }, i) => {
        const dir = (i % 2 ? 1 : -1);
        part.position.set(
          pos.x + dir * fe * (2.6 + (i % 4) * 0.7),
          pos.y + fe * (1.4 + (i % 3) * 0.9),
          pos.z - fe * 1.4
        );
        part.rotation.z = rot.z + dir * fe * 0.85;
        part.rotation.x = rot.x + fe * 0.5;
      });
      const rise = Math.max(0, Math.min(1, (p - 0.3) / 0.55));
      const re = 1 - Math.pow(1 - rise, 3);
      robot.group.position.y = -6.5 + re * 5.1;
      robot.group.rotation.y = Math.sin(t * 2.2) * 0.16;
      robot.armL.rotation.z = 2.6 + Math.sin(t * 7) * 0.5;
      robot.armR.rotation.z = -2.6 - Math.cos(t * 7) * 0.5;
      if (p >= 1) anim.premiumAnim = -2;
    }

    // 紙吹雪物理
    let confDirty = false;
    confettiData.forEach((p, i) => {
      if (!p.active) return;
      if (p.delay > 0) { p.delay -= dt; return; }
      p.vel.y -= 5.4 * dt;
      p.vel.x *= (1 - dt * 0.7);
      p.vel.z *= (1 - dt * 0.7);
      p.pos.addScaledVector(p.vel, dt);
      p.rot.x += p.vr.x * dt; p.rot.y += p.vr.y * dt; p.rot.z += p.vr.z * dt;
      if (p.pos.y < -1.7) {
        p.active = false;
        dummy.position.set(0, -20, 0);
      } else {
        dummy.position.copy(p.pos);
        dummy.rotation.copy(p.rot);
      }
      dummy.updateMatrix();
      confetti.setMatrixAt(i, dummy.matrix);
      confDirty = true;
    });
    if (confDirty) confetti.instanceMatrix.needsUpdate = true;

    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(frame);

  return {
    setReel(i, offset, spinning) {
      const n = REELS[i].length;
      // offset セルが正面に来る角度（テクスチャ配置に合わせて調整）
      reelGroups[i].rotation.x = (offset / n) * Math.PI * 2 + Math.PI / n;
      const m = reelMats[i];
      if (m.spinning !== spinning) {
        m.spinning = spinning;
        m.mat.map = spinning ? m.blurred : m.sharp;
        m.mat.needsUpdate = true;
      }
    },
    onSpin() {
      resetEffects();
      setMood('normal');
      anim.leverPull = 0;
      anim.cabinetShake = 0.7;
    },
    onReelStop(i) {
      anim.cabinetShake = Math.max(anim.cabinetShake, 0.55);
    },
    onReach(on) {
      anim.reach = on;
      if (on) setMood('sweat');
      else if (anim.sheepMood === 'sweat') setMood('normal');
    },
    onResult(o, opts = {}) {
      const absurd = !!opts.absurd;
      if (opts.premium) {
        robot.group.visible = true;
        anim.premiumAnim = 0;
        burstConfetti(240, 1.25);
        setMood('white');
        anim.sheepDance = 3.2;
        anim.chartDir = 1;
        anim.chartAnim = 0;
        return;
      }
      if (o.fx === 'jackpot') {
        burstConfetti(220, 1.1);
        setMood(absurd && o.ending === '猫になる' ? 'cat' : 'white');
        anim.sheepDance = 3.4;
        anim.chartDir = 1;
        anim.chartAnim = 0;
      } else if (o.fx === 'bad') {
        setMood('bad');
        anim.sheepFall = 0.0001;
        anim.woolOff = 0.0001;
        anim.chartDir = -1;
        anim.chartAnim = 0;
      } else if (absurd) {
        setMood(o.ending === '猫になる' ? 'cat' : 'spiral');
        anim.sheepDance = 2.2;
        burstConfetti(90, 0.8);
      } else if (o.fx === 'good') {
        setMood('happy');
        anim.sheepDance = 1.8;
        burstConfetti(80, 0.75);
        drawPaper(o.rank);
        paper.visible = true;
        anim.paperAnim = 0;
      } else {
        setMood('normal');
        drawPaper(o.rank);
        paper.visible = true;
        anim.paperAnim = 0;
      }
      // ぶっ飛び専用小ネタ
      if (o.ending === '宇宙に行く' || o.ending === 'イーロン・マスクを超える') {
        rocket.visible = true;
        rocket.position.set(4.4, -1.2, -1.5);
        anim.rocketAnim = 0;
      } else if (o.ending === '大統領になる') {
        flag.visible = true;
      } else if (o.ending === '伝説になる') {
        halo.visible = true;
        lightCone.visible = true;
      }
    },
    setLite(on) {
      lite = on;
      renderer.setPixelRatio(on ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      snow.visible = !on;
      resize();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };
}

/* ---------- ひつじ生成 ---------- */
function buildSheep(gold) {
  const group = new THREE.Group();
  const woolColor = gold ? 0xf0c94d : 0xfff8f0;
  const faceColor = gold ? 0xe8be46 : 0xf3d9b0;
  const wool = [];

  // 脚
  [-0.34, 0.34].forEach((x) => {
    const leg = cyl(0.13, 0.15, 0.62, faceColor, { pos: [x, 0.31, 0] });
    outline(leg, 1.08);
    group.add(leg);
    group.add(ball(0.17, 0x2a1810, { pos: [x, 0.08, 0.07], scale: [1, 0.6, 1.35] }));
  });
  // 丸裸ボディ（毛が抜けたとき用）
  const bodyPink = ball(0.78, 0xf6c6c6, { pos: [0, 1.18, 0], scale: [1, 1.08, 0.92], outline: true });
  bodyPink.visible = false;
  group.add(bodyPink);
  // 体のもこもこ
  const bodyPuffs = [
    [0, 1.25, 0, 0.82], [-0.55, 1.05, 0.18, 0.55], [0.55, 1.05, 0.18, 0.55],
    [-0.5, 1.5, -0.1, 0.52], [0.5, 1.5, -0.1, 0.52], [0, 0.82, 0.3, 0.55],
    [0, 1.62, 0.22, 0.55], [-0.62, 1.32, -0.3, 0.48], [0.62, 1.32, -0.3, 0.48]
  ];
  bodyPuffs.forEach(([x, y, z, r]) => {
    const w = ball(r, woolColor, { pos: [x, y, z], outline: true, outlineScale: 1.035 });
    w.userData.baseScale = w.scale.clone();
    wool.push(w);
    group.add(w);
  });
  // ネクタイ（投資家）
  const tieKnot = box(0.2, 0.2, 0.12, 0xb81d22, { pos: [0, 1.78, 0.78] });
  group.add(tieKnot);
  const tie = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.72, 4), toon(0xb81d22));
  tie.position.set(0, 1.32, 0.82);
  tie.rotation.x = Math.PI;
  tie.rotation.y = Math.PI / 4;
  tie.scale.z = 0.45;
  group.add(tie);
  // 腕
  function arm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.78, 1.52, 0.1);
    const a = cyl(0.11, 0.13, 0.78, faceColor, { pos: [side * 0.18, -0.34, 0] });
    outline(a, 1.08);
    pivot.add(a);
    pivot.add(ball(0.17, woolColor, { pos: [side * 0.3, -0.72, 0], outline: true }));
    pivot.rotation.z = side * 0.45;
    group.add(pivot);
    return pivot;
  }
  const armL = arm(-1);
  const armR = arm(1);

  // 頭
  const head = new THREE.Group();
  head.position.set(0, 2.42, 0.08);
  group.add(head);
  [-1, 1].forEach((d) => {
    const ear = ball(0.3, faceColor, { pos: [d * 0.72, 0.02, -0.05], scale: [1.25, 0.62, 0.5], outline: true });
    ear.rotation.z = d * -0.45;
    head.add(ear);
    const horn = new THREE.Mesh(
      new THREE.TorusGeometry(0.3, 0.11, 10, 24, Math.PI * 1.45),
      toon(gold ? 0xb8963c : 0xc9a227)
    );
    horn.position.set(d * 0.58, 0.42, -0.08);
    horn.rotation.z = d > 0 ? -0.5 : Math.PI + 0.5 - Math.PI * 0.45;
    outline(horn, 1.06);
    head.add(horn);
  });
  const headPuffs = [
    [0, 0.52, 0, 0.44], [-0.42, 0.36, 0.05, 0.36], [0.42, 0.36, 0.05, 0.36],
    [-0.58, 0, 0, 0.32], [0.58, 0, 0, 0.32], [-0.36, -0.34, 0.1, 0.3], [0.36, -0.34, 0.1, 0.3]
  ];
  headPuffs.forEach(([x, y, z, r]) => {
    const w = ball(r, woolColor, { pos: [x, y, z], outline: true, outlineScale: 1.04 });
    w.userData.baseScale = w.scale.clone();
    wool.push(w);
    head.add(w);
  });
  const face = ball(0.52, faceColor, { pos: [0, -0.02, 0.24], scale: [0.94, 1.05, 0.82], outline: true, outlineScale: 1.03 });
  head.add(face);

  // 表情（キャンバス板を顔の前に）
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 256; faceCanvas.height = 256;
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  const facePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.92),
    new THREE.MeshBasicMaterial({ map: faceTex, transparent: true })
  );
  facePlane.position.set(0, -0.02, 0.68);
  head.add(facePlane);
  function setFace(mood) {
    const ctx = faceCanvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    ctx.strokeStyle = '#2a1810';
    ctx.fillStyle = '#2a1810';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    const eye = (x, kind) => {
      if (kind === 'white') {
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(x, 104, 27, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2a1810';
        ctx.beginPath(); ctx.arc(x, 88, 9, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'x') {
        ctx.beginPath();
        ctx.moveTo(x - 17, 88); ctx.lineTo(x + 17, 120);
        ctx.moveTo(x + 17, 88); ctx.lineTo(x - 17, 120);
        ctx.stroke();
      } else if (kind === 'spiral') {
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 5; a += 0.35) {
          const rad = a * 4.4;
          const px = x + Math.cos(a) * rad, py = 104 + Math.sin(a) * rad;
          if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      } else if (kind === 'happy') {
        ctx.beginPath(); ctx.arc(x, 112, 21, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      } else if (kind === 'sweat') {
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(x, 104, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2a1810';
        ctx.beginPath(); ctx.arc(x + 7, 110, 8, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(x, 104, 11, 0, Math.PI * 2); ctx.fill();
      }
    };
    if (mood === 'white') { eye(86, 'white'); eye(170, 'white'); }
    else if (mood === 'bad') { eye(86, 'x'); eye(170, 'x'); }
    else if (mood === 'spiral' || mood === 'cat') { eye(86, 'spiral'); eye(170, 'spiral'); }
    else if (mood === 'happy') { eye(86, 'happy'); eye(170, 'happy'); }
    else if (mood === 'sweat') { eye(86, 'sweat'); eye(170, 'sweat'); }
    else { eye(86, 'normal'); eye(170, 'normal'); }
    ctx.beginPath();
    if (mood === 'white' || mood === 'happy') ctx.arc(128, 148, 34, Math.PI * 0.08, Math.PI * 0.92);
    else if (mood === 'bad') ctx.arc(128, 196, 27, Math.PI * 1.12, Math.PI * 1.88);
    else if (mood === 'spiral' || mood === 'cat' || mood === 'sweat') ctx.arc(128, 166, 18, 0, Math.PI * 2);
    else { ctx.moveTo(106, 168); ctx.lineTo(150, 168); }
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,120,120,.55)';
    [58, 198].forEach((x) => {
      ctx.beginPath(); ctx.ellipse(x, 146, 20, 13, 0, 0, Math.PI * 2); ctx.fill();
    });
    faceTex.needsUpdate = true;
  }

  // 冷や汗
  const sweat = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const drop = ball(0.09, 0x8fd0ff, {
      mat: new THREE.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.9 }),
      pos: [0.78, 2.85 - i * 0.3, 0.35], scale: [0.8, 1.35, 0.8]
    });
    sweat.add(drop);
  }
  sweat.visible = false;
  group.add(sweat);
  // 泡
  const foam = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    foam.add(ball(0.09 + (i % 3) * 0.035, 0xffffff, {
      pos: [(Math.random() - 0.5) * 0.55, 2.14 + Math.random() * 0.24, 0.72 + Math.random() * 0.14],
      outline: true, outlineScale: 1.06
    }));
  }
  foam.visible = false;
  group.add(foam);
  // 猫耳
  const catEars = new THREE.Group();
  [-1, 1].forEach((d) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.52, 4), toon(woolColor));
    ear.position.set(d * 0.42, 0.98, 0);
    ear.rotation.z = d * -0.22;
    ear.rotation.y = Math.PI / 4;
    outline(ear, 1.05);
    catEars.add(ear);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 4), toon(0xffa8b8));
    inner.position.set(d * 0.42, 0.94, 0.1);
    inner.rotation.y = Math.PI / 4;
    catEars.add(inner);
  });
  catEars.visible = false;
  head.add(catEars);

  return { group, head, armL, armR, wool, bodyPink, sweat, foam, catEars, setFace };
}
