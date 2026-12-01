'use strict';
// 3D saha görünümü: krem renkli oyuncak ev / diorama stili (Three.js).
// Örnek yerleşim: gerçek proje verisi KULLANILMAZ.
// Site3D.mount(el, items, onPick) → { dispose() }   items: [{ id, name, type, pct }]
window.Site3D = (function () {
  const STATUS = [0x9aa4b2, 0x5aa0e0, 0xf0b429, 0xf08a3c, 0x4caf74];
  const statusFor = p => p <= 0 ? STATUS[0] : p < 34 ? STATUS[1] : p < 67 ? STATUS[2] : p < 100 ? STATUS[3] : STATUS[4];
  // Modern/minimal palet: sıcak beyaz ve açık gri duvarlar, koyu doğrama, durum rengi yalnız çatı + şeritte
  const WALL = { 'Villa': 0xf5f2eb, 'Apartman': 0xefece5, 'Triplex': 0xf7f4ee, 'Dubleks': 0xf1eee7, 'Müstakil Ev': 0xf6f3ec, 'Biyoloji Merkezi': 0xeeebe4, 'Butik': 0xf4f0e8, 'Kids Club': 0xf8f5ef, 'Havuz ve Mekanik Oda': 0xefece5, 'Arıtma Tesisi': 0xe7e4dd, 'Peyzaj': 0xf1eee7,
    'Depo': 0xe9e5dc, 'Güvenlik Kulübesi': 0xf5f2eb, 'Otopark': 0xe3e0d9, 'Çardak': 0xf3efe7, 'Trafo ve Jeneratör': 0xdedbd4, 'Spor Sahası': 0xece9e2, 'Diğer Yapı': 0xf3f0e9 };
  const TRIM = 0xd9d5cc, BROWN = 0x4a423b, GLASS = 0x7b9bb0, FRAME = 0xfbfaf7, BRICK = 0x6e665f, DARK = 0x353c44;

  function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

  function mount(el, items, onPick) {
    const W = () => el.clientWidth || 320, H = () => el.clientHeight || 400;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(W(), H());
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'none';
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf3efe8);
    const camera = new THREE.PerspectiveCamera(40, W() / H(), 0.5, 500);

    // ---- Malzeme önbelleği ve yardımcılar ----
    const mats = {};
    const M = c => mats[c] || (mats[c] = c === GLASS
      ? new THREE.MeshStandardMaterial({ color: c, roughness: 0.18, metalness: 0.15 })
      : new THREE.MeshStandardMaterial({ color: c, roughness: 0.92, metalness: 0 }));
    const shadowy = m => { m.castShadow = true; m.receiveShadow = true; return m; };

    // Kenar çizgisi yok: temiz yüzeyler, ayrım ışık ve gölgeden gelir (son parametre eski çağrılar için yok sayılır)
    function B(parent, w, h, d, x, y, z, color) {
      const m = shadowy(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(color)));
      m.position.set(x, y + h / 2, z);
      parent.add(m); return m;
    }
    // Üçgen kesitli çatı. ridgeAlongX=false → sırt z boyunca (alın cepheye bakar)
    function gable(parent, span, len, height, color, x, y, z, ridgeAlongX, over) {
      height *= 0.62; over *= 0.7;                              // modern: alçak eğimli, ince saçaklı çatı
      const s = span / 2 + over, depth = len + over * 2;
      const shape = new THREE.Shape(); shape.moveTo(-s, 0); shape.lineTo(s, 0); shape.lineTo(0, height); shape.closePath();
      const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
      g.translate(0, 0, -depth / 2);
      const m = shadowy(new THREE.Mesh(g, M(color)));
      m.position.set(x, y, z); if (ridgeAlongX) m.rotation.y = Math.PI / 2;
      parent.add(m); return m;
    }
    // Pencere: ince koyu doğrama + koyu cam, ortada tek ince dikme
    function win(parent, x, y, z, w, h) {
      w = w || 0.85; h = h || 1.05;
      B(parent, w + 0.1, h + 0.1, 0.08, x, y - 0.05, z, DARK);
      B(parent, w, h, 0.12, x, y, z + 0.02, GLASS);
      B(parent, 0.04, h, 0.14, x, y, z + 0.03, DARK);
    }
    function door(parent, x, y, z, w, h, color) {
      B(parent, (w || 0.95) + 0.08, (h || 1.75) + 0.05, 0.08, x, y, z, DARK);
      B(parent, w || 0.95, h || 1.75, 0.14, x, y, z + 0.03, color || BROWN);
    }
    // Ağaç: ince gövde + yumuşak küre taç, sönük yeşil (geometri paylaşılır)
    const trunkG = new THREE.CylinderGeometry(0.12, 0.18, 1, 8), leafG = new THREE.SphereGeometry(1, 18, 14);
    function tree(parent, x, z, s, r, y) {
      y = y || 0;
      const cols = [0xa9c79a, 0xb8d1a6, 0x9dbb91, 0xc2d6ae];
      const t = shadowy(new THREE.Mesh(trunkG, M(0x8a7a6a)));
      t.scale.set(s, 1.3 * s, s); t.position.set(x, y + 0.65 * s, z);
      const l = shadowy(new THREE.Mesh(leafG, M(cols[Math.floor(r() * cols.length)])));
      l.scale.set(1.1 * s, 1.05 * s, 1.1 * s); l.position.set(x, y + 1.95 * s, z); parent.add(t, l);
    }
    function cyl(parent, r, h, x, y, z, color) {
      const m = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), M(color)));
      m.position.set(x, y + h / 2, z); parent.add(m); return m;
    }

    // ---- Yerleşim ----
    // Izgara düzeni: sıra = listedeki sıra, soldan sağa satır satır dolar.
    // İki satır bir yolun iki yanında durur (blok); bloklar aşağı doğru dizilir. Sahne uzayıp gitmez.
    const PAD_W = 11, PAD_D = 9, CELL = PAD_W + 2, ROAD = 6;
    // Gruplar: her grup kendi alanı (ızgara bloğu + çit + tabela). Grup yoksa tek alan.
    const sorted = items.slice();
    const rowZ = ROAD / 2 + 1 + PAD_D / 2, BLOCK_D = ROAD + 2 * PAD_D + 5, GAP = 8;
    const gmap = new Map();
    sorted.forEach(it => { const g = it.group || ''; if (!gmap.has(g)) gmap.set(g, []); gmap.get(g).push(it); });
    const zones = [...gmap.entries()].map(([name, its]) => {
      const cols = Math.min(5, Math.max(1, Math.round(Math.sqrt(its.length))));
      const rows = Math.ceil(its.length / cols), blocks = Math.ceil(rows / 2);
      return { name, its, cols, blocks, w: cols * CELL + 4, d: blocks * BLOCK_D + 2, pct: Math.round(its.reduce((a, b) => a + b.pct, 0) / its.length) };
    });
    // Alanları satır satır diz (rafa diz): çok grup olsa da sahne tek yöne uzamaz
    const area = zones.reduce((a, z) => a + (z.w + GAP) * (z.d + GAP), 0);
    const rowW = Math.max(...zones.map(z => z.w), Math.sqrt(area) * 1.15);
    let cx = 0, cy = 0, rh = 0, usedW = 0;
    zones.forEach(z => {
      if (cx > 0 && cx + z.w > rowW) { cx = 0; cy += rh + GAP; rh = 0; }
      z.x0 = cx; z.y0 = cy; cx += z.w + GAP; rh = Math.max(rh, z.d); usedW = Math.max(usedW, cx - GAP);
    });
    const totalD = cy + rh;
    zones.forEach(z => { z.cx = z.x0 + z.w / 2 - usedW / 2; z.cz = z.y0 + z.d / 2 - totalD / 2; });
    const plotW = usedW + 4, plotD = totalD + 4;

    // Diorama tabanı
    const base = shadowy(new THREE.Mesh(new THREE.BoxGeometry(plotW + 6, 1.6, plotD + 6), M(0xcdc8be)));
    base.position.y = -1.1; base.castShadow = false; scene.add(base);
    const grass = shadowy(new THREE.Mesh(new THREE.BoxGeometry(plotW + 6, 0.3, plotD + 6), M(0xc9dcb6)));
    grass.position.y = -0.15; grass.castShadow = false; scene.add(grass);
    const zoneBlockZ = (z, b) => z.cz + (b - (z.blocks - 1) / 2) * BLOCK_D;
    zones.forEach(z => {
      const sand = new THREE.Mesh(new THREE.PlaneGeometry(z.w, z.d), M(0xf1eee7));
      sand.rotation.x = -Math.PI / 2; sand.position.set(z.cx, 0.01, z.cz); sand.receiveShadow = true; scene.add(sand);
      for (let b = 0; b < z.blocks; b++) {
        const bz = zoneBlockZ(z, b);
        const road = new THREE.Mesh(new THREE.PlaneGeometry(z.w, ROAD), M(0xc4c1ba));
        road.rotation.x = -Math.PI / 2; road.position.set(z.cx, 0.03, bz); road.receiveShadow = true; scene.add(road);
        for (let x = z.cx - z.w / 2 + 2; x < z.cx + z.w / 2 - 1; x += 3) {
          const d = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.14), M(0xf7f5f0));
          d.rotation.x = -Math.PI / 2; d.position.set(x, 0.04, bz); scene.add(d);
        }
      }
    });
    // Çit
    const post = new THREE.BoxGeometry(0.1, 0.7, 0.1), rail = M(0xd2cec4);
    const fenceRun = (x1, z1, x2, z2) => {
      const len = Math.hypot(x2 - x1, z2 - z1), n = Math.round(len / 2.4);
      for (let i = 0; i <= n; i++) { const p = shadowy(new THREE.Mesh(post, rail)); p.position.set(x1 + (x2 - x1) * i / n, 0.35, z1 + (z2 - z1) * i / n); scene.add(p); }
      const r = shadowy(new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x2 - x1) || 0.05, 0.05, Math.abs(z2 - z1) || 0.05), rail));
      r.position.set((x1 + x2) / 2, 0.6, (z1 + z2) / 2); scene.add(r);
    };
    const rnd = rng(7);
    zones.forEach(z => {
      const x1 = z.cx - z.w / 2, x2 = z.cx + z.w / 2, z1 = z.cz - z.d / 2, z2 = z.cz + z.d / 2;
      fenceRun(x1, z1, x2, z1); fenceRun(x1, z2, x2, z2); fenceRun(x1, z1, x1, z2); fenceRun(x2, z1, x2, z2);
      for (let x = x1 + 3; x < x2 - 2; x += 4.5) { tree(scene, x, z1 + 1.3, 0.9 + rnd() * 0.5, rnd); tree(scene, x + 2, z2 - 1.3, 0.9 + rnd() * 0.5, rnd); }
      for (let b = 0; b < z.blocks - 1; b++) for (let x = x1 + 4; x < x2 - 2; x += 6) if (rnd() > 0.3) tree(scene, x, zoneBlockZ(z, b) + BLOCK_D / 2, 0.8 + rnd() * 0.4, rnd);
    });

    // ---- Yapı üreticileri (ön cephe +z) ----
    const Y0 = 0.3;
    const builders = {
      'Villa'(g, roof, wall) {
        B(g, 6, 2.8, 5, -1.2, Y0, 0, wall);
        B(g, 2.6, 2.1, 3.6, 2.9, Y0, 0.2, wall);                // garaj
        B(g, 2.9, 0.2, 4, 2.9, Y0 + 2.1, 0.2, roof);
        B(g, 1.7, 1.5, 0.1, 2.9, Y0, 2.03, 0xd8d3c8, true);     // garaj kapısı
        gable(g, 5, 6, 1.8, roof, -1.2, Y0 + 2.8, 0, true, 0.4);
        B(g, 0.6, 1.5, 0.6, -2.9, Y0 + 3.0, -0.8, BRICK);       // baca
        door(g, -1.2, Y0, 2.5, 0.95, 1.75); B(g, 2.2, 0.15, 1, -1.2, Y0, 3.0, TRIM);
        win(g, -3.2, Y0 + 1.0, 2.5); win(g, 0.8, Y0 + 1.0, 2.5);
        B(g, 2.6, 0.1, 1.9, 3.2, Y0, -2.6, 0xfffaf0); B(g, 2.3, 0.14, 1.6, 3.2, Y0, -2.6, 0x7ec8e3, true); // havuz
        return 4.6;
      },
      'Apartman'(g, roof, wall) {
        const FH = 2.6, H = FH * 4;
        B(g, 9, H, 6, 0, Y0, 0, wall);
        for (let k = 1; k < 4; k++) B(g, 9.2, 0.14, 6.2, 0, Y0 + k * FH, 0, TRIM, true);
        const cx = [-3.375, -1.125, 1.125, 3.375];
        for (let k = 1; k < 4; k++) for (const x of cx) win(g, x, Y0 + k * FH + 0.8, 3.0);
        win(g, -3.375, Y0 + 0.8, 3.0); win(g, 3.375, Y0 + 0.8, 3.0);
        door(g, 0, Y0, 3.0, 1.4, 2.0, GLASS);
        B(g, 2.6, 0.16, 1.3, 0, Y0 + 2.25, 3.5, roof);          // giriş saçağı (durum rengi)
        for (let k = 1; k < 4; k++) for (const x of [-1.125, 1.125]) {
          B(g, 1.6, 0.14, 0.8, x, Y0 + k * FH, 3.4, 0xe6e2da);
          B(g, 1.6, 0.45, 0.06, x, Y0 + k * FH + 0.14, 3.76, 0xbdb8ad, true);
        }
        B(g, 9.5, 0.3, 6.5, 0, Y0 + H, 0, roof);
        B(g, 1.9, 1.1, 1.9, -2.8, Y0 + H + 0.3, -1.4, wall);
        const t = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.3, 12), M(0xcfd8dc)));
        t.position.set(2.6, Y0 + H + 0.95, -1.4); g.add(t);
        return H + 1.8;
      },
      'Triplex'(g, roof, wall) {
        B(g, 6, 2.3, 5, 0, Y0, 0, wall);
        B(g, 5.2, 2.3, 3.6, 0, Y0 + 2.3, -0.7, wall);
        B(g, 4, 2.3, 2.8, -0.6, Y0 + 4.6, -0.9, wall);
        B(g, 1.6, 0.14, 1.6, 2.1, Y0 + 4.6, -0.9 + 0.2, TRIM);   // üst teras
        B(g, 5.4, 0.45, 0.06, 0, Y0 + 2.3, 2.45, 0xbdb8ad, true);
        B(g, 4.4, 0.3, 3.2, -0.6, Y0 + 6.9, -0.9, roof);
        door(g, 0, Y0, 2.5, 0.95, 1.75); B(g, 1.8, 0.16, 0.9, 0, Y0 + 1.9, 2.95, roof);
        win(g, -2, Y0 + 0.8, 2.5); win(g, 2, Y0 + 0.8, 2.5);
        win(g, -1.6, Y0 + 2.3 + 0.7, 1.1); win(g, 1.6, Y0 + 2.3 + 0.7, 1.1);
        win(g, -1.5, Y0 + 4.6 + 0.7, 0.5); win(g, 0.3, Y0 + 4.6 + 0.7, 0.5);
        return 7.4;
      },
      'Dubleks'(g, roof, wall) {
        for (const s of [-1, 1]) {
          const x0 = s * 1.8;
          B(g, 3.4, 4.8, 5, x0, Y0, 0, wall);
          B(g, 3.5, 0.12, 5.1, x0, Y0 + 2.4, 0, TRIM, true);
          gable(g, 3.4, 5, 1.7, roof, x0, Y0 + 4.8, 0, false, 0.25);
          door(g, x0 - s * 0.75, Y0, 2.5, 0.9, 1.7); win(g, x0 + s * 0.8, Y0 + 0.8, 2.5, 0.8, 1.0);
          win(g, x0 - 0.75, Y0 + 3.0, 2.5, 0.8, 1.0); win(g, x0 + 0.75, Y0 + 3.0, 2.5, 0.8, 1.0);
          B(g, 2.2, 0.12, 0.7, x0, Y0 + 2.4, 2.8, 0xe6e2da);
        }
        B(g, 0.14, 4.85, 5.05, 0, Y0, 0, 0xd9c29a, true);
        return 6.5;
      },
      'Müstakil Ev'(g, roof, wall) {
        B(g, 4.6, 2.4, 4, 0, Y0, 0, wall);
        gable(g, 4.6, 4, 2.4, roof, 0, Y0 + 2.4, 0, false, 0.35);
        const o = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 16), M(FRAME)));
        o.rotation.x = Math.PI / 2; o.position.set(0, Y0 + 3.3, 2.02); g.add(o);
        const o2 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 16), M(GLASS));
        o2.rotation.x = Math.PI / 2; o2.position.set(0, Y0 + 3.3, 2.04); g.add(o2);
        B(g, 0.5, 1.6, 0.5, 1.5, Y0 + 2.9, -1.0, BRICK);
        door(g, -1.0, Y0, 2.0, 0.9, 1.7); win(g, 1.1, Y0 + 0.9, 2.0, 0.8, 0.95);
        for (let x = -4.6; x <= 4.7; x += 1.15) if (Math.abs(x) > 0.7) B(g, 0.14, 0.7, 0.14, x, Y0, 3.9, 0xfffaf0, true);
        B(g, 3.6, 0.08, 0.06, -2.75, Y0 + 0.4, 3.9, 0xfffaf0, true); B(g, 3.6, 0.08, 0.06, 2.75, Y0 + 0.4, 3.9, 0xfffaf0, true);
        tree(g, 3.6, -2.5, 0.7, rnd, Y0);
        return 4.8;
      },
      'Biyoloji Merkezi'(g, roof, wall) {
        B(g, 9, 3.2, 5.5, 0, Y0, -0.3, wall);
        B(g, 9.4, 0.3, 5.9, 0, Y0 + 3.2, -0.3, roof);
        for (const x of [-3.3, -1.7, 1.7, 3.3]) win(g, x, Y0 + 0.9, 2.46, 1.1, 1.7);
        door(g, 0, Y0, 2.46, 1.1, 1.9, GLASS);
        cyl(g, 0.9, 1.3, -2.2, Y0 + 3.5, -0.8, 0xbfe3f2); cyl(g, 0.9, 1.3, 2.2, Y0 + 3.5, -0.8, 0xbfe3f2);
        B(g, 2.4, 0.9, 0.1, 0, Y0 + 2.2, 2.5, FRAME, true);       // tabela
        return 5.4;
      },
      'Butik'(g, roof, wall) {
        B(g, 5, 3, 4, 0, Y0, 0, wall);
        B(g, 5.3, 0.3, 4.3, 0, Y0 + 3, 0, roof);
        B(g, 5.4, 0.18, 1.3, 0, Y0 + 2.3, 2.5, roof);             // tente
        win(g, -1.2, Y0 + 0.5, 2.0, 1.9, 1.5); door(g, 1.4, Y0, 2.0, 0.95, 1.75);
        B(g, 3, 0.55, 0.1, -0.3, Y0 + 2.45, 2.02, FRAME, true);   // tabela
        B(g, 0.9, 0.5, 0.5, -2.8, Y0, 3.0, 0xb3dc93); B(g, 0.9, 0.5, 0.5, 2.8, Y0, 3.0, 0xb3dc93);
        return 4.1;
      },
      'Kids Club'(g, roof, wall) {
        B(g, 6, 2.6, 4.5, -1.7, Y0, 0, wall);
        gable(g, 4.5, 6, 1.5, roof, -1.7, Y0 + 2.6, 0, true, 0.35);
        door(g, -1.7, Y0, 2.25, 1.0, 1.7, 0xf29fa0); win(g, -3.8, Y0 + 0.9, 2.25, 0.9, 1.0); win(g, 0.4, Y0 + 0.9, 2.25, 0.9, 1.0);
        B(g, 1.3, 1.8, 1.3, 3.5, Y0, -1.5, GLASS); B(g, 1.7, 0.2, 1.7, 3.5, Y0 + 1.8, -1.5, roof);
        const sl = B(g, 1.0, 0.14, 2.6, 3.5, Y0 + 0.5, 0.3, 0xf29fa0, true); sl.rotation.x = -0.55;
        B(g, 2.2, 0.2, 2.2, 3.5, Y0, 2.6, 0xe8d39a);
        return 4.2;
      },
      'Havuz ve Mekanik Oda'(g, roof, wall) {
        B(g, 7, 0.14, 5.4, -1.2, Y0, 0, 0xfffaf0);
        B(g, 6.4, 0.2, 4.8, -1.2, Y0, 0, 0x7ec8e3, true);
        B(g, 1.2, 0.1, 0.5, -3.4, Y0 + 0.2, 2.2, 0xfffaf0, true);
        B(g, 2.6, 2.4, 2.8, 3.5, Y0, -1.4, wall);
        B(g, 3.0, 0.25, 3.2, 3.5, Y0 + 2.4, -1.4, roof);
        door(g, 3.5, Y0, 0.02, 0.9, 1.7, BROWN); cyl(g, 0.3, 0.7, 4.3, Y0 + 2.65, -2.1, 0xcfd8dc);
        B(g, 0.2, 0.2, 2.5, 1.9, Y0, 1.0, 0xcfd8dc, true);        // boru
        return 3.6;
      },
      'Arıtma Tesisi'(g, roof, wall) {
        for (const x of [-2.9, 0.9]) { cyl(g, 1.7, 1.6, x, Y0, 0.3, 0xdfe5e8); cyl(g, 1.75, 0.14, x, Y0 + 1.6, 0.3, roof); }
        B(g, 2.2, 0.2, 0.2, -1.0, Y0 + 0.6, 0.3, 0xcfd8dc, true);
        B(g, 2.2, 2.2, 2.4, 4.0, Y0, -0.8, wall); B(g, 2.6, 0.25, 2.8, 4.0, Y0 + 2.2, -0.8, roof);
        door(g, 4.0, Y0, 0.42, 0.9, 1.6, BROWN);
        return 3.2;
      },
      'Peyzaj'(g, roof, wall) {
        B(g, 10, 0.1, 8, 0, Y0, 0, 0xb7dc9b, true);
        B(g, 1.3, 0.14, 8, 0, Y0, 0, 0xeadfc8, true);
        cyl(g, 1.0, 0.45, -3, Y0, -1.2, 0xefe3c8); cyl(g, 0.75, 0.12, -3, Y0 + 0.45, -1.2, 0x7ec8e3);
        for (const [x, z] of [[2.2, -1], [4.2, -1], [2.2, 2], [4.2, 2]]) B(g, 0.2, 2.2, 0.2, x, Y0, z, 0xfffaf0, true);
        B(g, 2.6, 0.16, 3.4, 3.2, Y0 + 2.2, 0.5, roof);
        tree(g, -4, 2.8, 0.8, rnd, Y0); tree(g, -4, -2.8, 0.8, rnd, Y0); tree(g, 0, -3, 0.7, rnd, Y0);
        return 3.6;
      },
      'Depo'(g, roof, wall) {
        B(g, 5.4, 2.6, 4.2, -0.8, Y0, 0, wall);
        gable(g, 4.2, 5.4, 1.1, roof, -0.8, Y0 + 2.6, 0, true, 0.3);
        B(g, 2.6, 2.1, 0.12, -0.8, Y0, 2.15, 0xbdb8ad);                          // sürgülü kapı
        B(g, 0.06, 2.1, 0.14, -0.8, Y0, 2.18, 0xb09a74, true);
        win(g, 1.4, Y0 + 1.4, 2.1, 0.7, 0.6);
        B(g, 1.0, 0.9, 1.0, 3.4, Y0, 1.0, 0xd9b27c); B(g, 1.0, 0.9, 1.0, 3.4, Y0, -0.2, 0xd9b27c); B(g, 0.9, 0.8, 0.9, 3.4, Y0 + 0.9, 0.4, 0xe3c291); // kasalar
        return 4.0;
      },
      'Güvenlik Kulübesi'(g, roof, wall) {
        B(g, 2.6, 2.5, 2.6, -1.5, Y0, 0, wall);
        B(g, 3.2, 0.25, 3.2, -1.5, Y0 + 2.5, 0, roof);
        win(g, -2.2, Y0 + 1.0, 1.32, 1.0, 1.1); door(g, -0.7, Y0, 1.32, 0.8, 1.7, GLASS);
        B(g, 0.3, 1.6, 0.3, 1.6, Y0, 1.8, 0xfffaf0); B(g, 4.2, 0.2, 0.2, 3.5, Y0 + 1.5, 1.8, 0xe5533d);   // bariyer
        for (let k = 0; k < 4; k++) B(g, 0.5, 0.21, 0.21, 2.2 + k * 1.0, Y0 + 1.5, 1.8, 0xfffaf0, true);
        return 3.2;
      },
      'Otopark'(g, roof, wall) {
        B(g, 9.6, 0.1, 7.4, 0, Y0, 0, 0x8f8a83, true);
        for (let k = -3; k <= 3; k++) B(g, 0.12, 0.02, 3.2, k * 1.35, Y0 + 0.1, 0, 0xfffaf0, true);
        const cars = [[-2.7, 0xf29fa0], [0, GLASS], [2.7, 0xf0d08a]];
        cars.forEach(([x, c]) => { B(g, 1.1, 0.6, 2.2, x, Y0 + 0.12, 0, c); B(g, 0.9, 0.5, 1.2, x, Y0 + 0.72, 0.1, 0xdff1fa, true); });
        for (const x of [-4.4, 4.4]) for (const z of [-2.8, 2.8]) B(g, 0.2, 2.6, 0.2, x, Y0, z, 0xfffaf0, true);
        B(g, 9.8, 0.2, 6.4, 0, Y0 + 2.6, 0, roof);
        return 3.4;
      },
      'Çardak'(g, roof, wall) {
        B(g, 6, 0.18, 6, 0, Y0, 0, 0xd9b27c);
        for (const x of [-2.5, 2.5]) for (const z of [-2.5, 2.5]) B(g, 0.3, 2.8, 0.3, x, Y0 + 0.18, z, 0xfffaf0);
        const r = shadowy(new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.8, 4), M(roof)));
        r.rotation.y = Math.PI / 4; r.position.set(0, Y0 + 0.18 + 2.8 + 0.9, 0); g.add(r);
        B(g, 3, 0.35, 0.8, 0, Y0 + 0.18, 1.6, 0xb98a6a); B(g, 3, 0.35, 0.8, 0, Y0 + 0.18, -1.6, 0xb98a6a);
        tree(g, -4.3, 3.2, 0.7, rnd, Y0);
        return 4.0;
      },
      'Trafo ve Jeneratör'(g, roof, wall) {
        B(g, 3.2, 2.4, 2.2, -1.8, Y0, -0.4, 0xd7d0bf);
        B(g, 3.5, 0.22, 2.5, -1.8, Y0 + 2.4, -0.4, roof);
        for (let k = 0; k < 5; k++) B(g, 0.16, 1.2, 0.08, -2.9 + k * 0.5, Y0 + 0.6, 0.75, 0xb8ae98, true);
        B(g, 2.4, 1.8, 1.8, 2.6, Y0, -0.6, 0xe3dcc9); B(g, 2.7, 0.2, 2.1, 2.6, Y0 + 1.8, -0.6, 0xcfc7b3);
        B(g, 0.14, 0.6, 0.14, 2.0, Y0 + 2.0, -0.6, 0xe5533d, true);
        cyl(g, 0.7, 1.4, 2.6, Y0, 2.4, 0xcfd8dc);
        for (let x = -4.8; x <= 4.8; x += 1.2) { B(g, 0.1, 0.9, 0.1, x, Y0, 3.9, 0xfffaf0, true); B(g, 0.1, 0.9, 0.1, x, Y0, -3.9, 0xfffaf0, true); }
        return 3.0;
      },
      'Spor Sahası'(g, roof, wall) {
        B(g, 9.4, 0.12, 6.6, 0, Y0, 0, 0x9fd3a8, true);
        const L = (w, d, x, z) => B(g, w, 0.02, d, x, Y0 + 0.12, z, 0xfffaf0, true);
        L(8.6, 0.12, 0, 3); L(8.6, 0.12, 0, -3); L(0.12, 6, 4.3, 0); L(0.12, 6, -4.3, 0); L(0.12, 6, 0, 0);
        for (const s of [-1, 1]) { B(g, 0.14, 1.6, 0.14, s * 4.3, Y0 + 0.12, 0, 0xfffaf0, true); B(g, 0.1, 0.1, 1.6, s * 4.3, Y0 + 1.6, 0, roof); }
        B(g, 0.08, 1.2, 0.08, -4.6, Y0, 3.2, 0xfffaf0, true); B(g, 0.7, 0.4, 0.06, -4.2, Y0 + 0.8, 3.2, roof, true);
        return 2.6;
      },
      'Diğer Yapı'(g, roof, wall) {
        B(g, 5.4, 3, 4.2, 0, Y0, 0, wall);
        B(g, 5.8, 0.3, 4.6, 0, Y0 + 3, 0, roof);
        door(g, -1.0, Y0, 2.1, 0.95, 1.75); win(g, 1.3, Y0 + 1.0, 2.1, 1.1, 1.0);
        return 3.8;
      }
    };

    // ---- Etiket ----
    function label(name, type, pct) {
      const c = document.createElement('canvas'); c.width = 320; c.height = 132;
      const g = c.getContext('2d');
      // Sade beyaz kapsül, yumuşak gölge; ad solda, yüzde sağda, ince ilerleme çubuğu
      g.save(); g.shadowColor = 'rgba(40,36,30,.18)'; g.shadowBlur = 14; g.shadowOffsetY = 4;
      g.fillStyle = 'rgba(255,255,255,.97)'; g.beginPath(); g.roundRect(12, 10, 296, 96, 28); g.fill(); g.restore();
      g.fillStyle = '#2f3a44'; g.font = '600 32px system-ui,sans-serif'; g.textAlign = 'left';
      g.fillText(name.length > 12 ? name.slice(0, 11) + '…' : name, 34, 54);
      g.textAlign = 'right'; g.fillStyle = '#' + statusFor(pct).toString(16).padStart(6, '0'); g.font = '700 30px system-ui,sans-serif';
      g.fillText('%' + pct, 286, 54);
      g.fillStyle = '#ebe8e1'; g.beginPath(); g.roundRect(34, 72, 252, 10, 5); g.fill();
      g.fillStyle = '#' + statusFor(pct).toString(16).padStart(6, '0');
      if (pct > 0) { g.beginPath(); g.roundRect(34, 72, Math.max(10, 252 * pct / 100), 10, 5); g.fill(); }
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
      s.scale.set(6.4, 2.64, 1); s.renderOrder = 10; return s;
    }

    // ---- Yapıları yerleştir ----
    const groups = [];
    // Grup tabelası (birden çok grup varsa)
    function zoneLabel(name, count, pct) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 128;
      const g = c.getContext('2d');
      g.fillStyle = '#353c44';
      g.beginPath(); g.roundRect(8, 8, 496, 112, 56); g.fill();
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '600 44px system-ui,sans-serif';
      g.fillText(name.length > 18 ? name.slice(0, 17) + '…' : name, 256, 58);
      g.fillStyle = 'rgba(255,255,255,.7)'; g.font = '26px system-ui,sans-serif'; g.fillText(count + ' yapı · %' + pct, 256, 96);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true }));
      s.scale.set(20, 5, 1); s.renderOrder = 11; return s;
    }
    if (zones.length > 1 || zones[0].name) zones.forEach(z => {
      const s = zoneLabel(z.name || 'Grupsuz', z.its.length, z.pct); s.position.set(z.cx, 4.5, z.cz - z.d / 2 - 1.5); s.userData.noPick = true; scene.add(s);
    });
    zones.forEach(z => z.its.forEach((it, i) => {
      const row = Math.floor(i / z.cols), col = i % z.cols, side = row % 2 ? 1 : -1;
      const x = z.cx - (z.cols * CELL) / 2 + CELL / 2 + col * CELL;
      const grp = new THREE.Group(); grp.position.set(x, 0, zoneBlockZ(z, Math.floor(row / 2)) + side * rowZ); grp.userData.baseZ = grp.position.z; grp.userData.baseX = x;
      if (side === 1) grp.rotation.y = Math.PI;
      const color = statusFor(it.pct);
      B(grp, PAD_W, 0.3, PAD_D, 0, 0, 0, 0xe2ded5);
      B(grp, PAD_W + 0.02, 0.34, 0.3, 0, 0, PAD_D / 2 - 0.15, color);   // durum şeridi
      const b = (builders[it.type] || builders['Villa'])(grp, color, WALL[it.type] || WALL['Villa']);
      const lb = label(it.name, it.type, it.pct); lb.position.set(0, Y0 + b + 2.2, 0);
      lb.userData.noPick = true; grp.add(lb);
      grp.userData.id = it.id; scene.add(grp); groups.push(grp);
    }));

    // ---- Işık ----
    scene.add(new THREE.HemisphereLight(0xffffff, 0xe6dfd2, 1.75));
    const sun = new THREE.DirectionalLight(0xfff3e0, 1.25);
    sun.position.set(plotW * 0.35, 60, plotD * 0.5);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera; sc.left = -plotW / 2 - 6; sc.right = plotW / 2 + 6; sc.top = plotD / 2 + 8; sc.bottom = -plotD / 2 - 8; sc.near = 5; sc.far = 100 + Math.hypot(plotW, plotD);
    sun.shadow.bias = -0.0008; scene.add(sun);

    // ---- Kamera (orbit) ----
    // Tek parmak: döndür. İki parmak: yakınlaştır + kaydır. Fare: sağ tuş veya Shift ile kaydır.
    // Bir yapıya dokununca kamera ona yaklaşır; "Tümü" tüm sahayı gösterir, "Üstten" kuş bakışı.
    const target = new THREE.Vector3(0, 1.5, 0);
    const fitDist = () => {
      const asp = W() / H(), need = Math.max(plotW / Math.max(asp, 0.6), plotD * 0.8);
      return Math.max(34, need / 0.73 * 1.1);
    };
    const MAXD = Math.max(120, Math.max(plotW, plotD) * 1.8);
    let yaw = 0.2, pitch = 0.95, dist = fitDist(), dirty = true, alive = true, fly = null;
    const clampTarget = () => { target.x = Math.max(-plotW / 2, Math.min(plotW / 2, target.x)); target.z = Math.max(-plotD / 2, Math.min(plotD / 2, target.z)); };
    const placeCam = () => {
      pitch = Math.min(1.5, Math.max(0.25, pitch)); dist = Math.min(MAXD, Math.max(14, dist)); clampTarget();
      camera.position.set(target.x + dist * Math.cos(pitch) * Math.sin(yaw), target.y + dist * Math.sin(pitch), target.z + dist * Math.cos(pitch) * Math.cos(yaw));
      camera.lookAt(target); dirty = true;
    };
    const pan = (dx, dy) => {
      const k = 0.73 * dist / H(), s = Math.sin(yaw), c = Math.cos(yaw), f = k / Math.max(0.35, Math.sin(pitch));
      target.x += -c * dx * k - s * dy * f;
      target.z += s * dx * k - c * dy * f;
    };
    const flyTo = (x, z, d, p) => { fly = { x, z, d, p: p == null ? pitch : p }; dirty = true; };
    const dom = renderer.domElement, ptrs = new Map();
    let moved = 0, pinch0 = 0;
    const pd = () => { const a = [...ptrs.values()]; return Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) || 1; };
    const mid = () => { const a = [...ptrs.values()]; return [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2]; };
    dom.addEventListener('contextmenu', e => e.preventDefault());
    dom.addEventListener('pointerdown', e => { fly = null; dom.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; if (ptrs.size === 2) pinch0 = pd(); });
    dom.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId)) return;
      const p = ptrs.get(e.pointerId), dx = e.clientX - p[0], dy = e.clientY - p[1];
      const before = ptrs.size === 2 ? mid() : null;
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptrs.size === 1) {
        if ((e.buttons & 2) || e.shiftKey) pan(dx, dy); else { yaw -= dx * 0.008; pitch += dy * 0.006; }
        moved += Math.abs(dx) + Math.abs(dy);
      } else if (ptrs.size === 2) {
        const n = pd(); if (pinch0) dist *= pinch0 / n; pinch0 = n;
        const a = mid(); pan(a[0] - before[0], a[1] - before[1]); moved += 10;
      }
      placeCam();
    });
    dom.addEventListener('pointerup', e => { const one = ptrs.size === 1; ptrs.delete(e.pointerId); pinch0 = 0; if (one && moved < 8) pick(e.clientX, e.clientY); });
    dom.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
    dom.addEventListener('wheel', e => { e.preventDefault(); fly = null; dist *= 1 + e.deltaY * 0.001; placeCam(); }, { passive: false });

    // Düğmeler
    el.style.position = 'relative';
    const bar = document.createElement('div'); bar.className = 'c3dbar';
    const mk = (txt, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.onclick = fn; bar.appendChild(b); return b; };
    mk('Tümü', () => { target.set(0, 1.5, 0); flyTo(0, 0, fitDist(), 0.9); });
    mk('Üstten', () => flyTo(target.x, target.z, Math.max(dist, fitDist() * 0.85), pitch > 1.3 ? 0.9 : 1.5));
    mk('⟳', () => { yaw += Math.PI / 2; placeCam(); });
    el.appendChild(bar);

    const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
    function pick(cx, cy) {
      const r = dom.getBoundingClientRect();
      v2.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(v2, camera);
      const hit = ray.intersectObjects(groups, true).find(h => !h.object.userData.noPick && !h.object.isSprite);
      let id = null;
      if (hit) { let o = hit.object; while (o && !o.userData.id) o = o.parent; id = o && o.userData.id; }
      groups.forEach(g => g.position.y = g.userData.id === id ? 0.5 : 0);
      dirty = true; onPick && onPick(id);
      const sel = id && groups.find(g => g.userData.id === id);
      if (sel) flyTo(sel.userData.baseX, sel.userData.baseZ, Math.min(dist, 50), Math.min(1.0, Math.max(pitch, 0.8)));
    }

    function resize() { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.updateProjectionMatrix(); dirty = true; }
    const ro = new ResizeObserver(resize); ro.observe(el);
    placeCam();
    (function loop() {
      if (!alive) return;
      if (fly) {
        const k = 0.16;
        target.x += (fly.x - target.x) * k; target.z += (fly.z - target.z) * k;
        dist += (fly.d - dist) * k; pitch += (fly.p - pitch) * k; placeCam();
        if (Math.abs(fly.x - target.x) + Math.abs(fly.z - target.z) + Math.abs(fly.d - dist) < 0.15) fly = null;
      }
      if (dirty) { renderer.render(scene, camera); dirty = false; }
      requestAnimationFrame(loop);
    })();

    return {
      dispose() {
        alive = false; ro.disconnect(); bar.remove();
        scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.isSprite) { o.material.map && o.material.map.dispose(); o.material.dispose(); } });
        Object.values(mats).forEach(m => m.dispose());
        renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); dom.remove();
      }
    };
  }
  return { mount };
})();
