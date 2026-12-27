{
  const $ = (i) => document.getElementById(i);
  // Legend: number, part id, position, name. Numbers follow fig. 7 of the installation manual, letters belong to this model.
  const L = [
    [
      "Inside the module",
      [
        ["1", "reg", [22, 140, 36], "Electrical box, tilts forward"],
        ["2", "rgl", [0, 148, 36], "Controller with display"],
        ["3", "blok", [-14, 134, 2], "Hydraulic block with circulation pump"],
        ["V", "klep", [-20, 126.6, -15], "3-way valve, inside part 3"],
        ["12", "veil", [-17.5, 184, -6], "Safety valve"],
        ["13", "ont", [-4, 167.6, 6], "Automatic air vents (three)"],
        ["14", "exp", [0, 162, 16], "Expansion vessel"],
        ["15", "wis", [21, 137, 8], "Condenser (plate heat exchanger)"],
        ["16", "elem", [11, 146, -8], "Electric heating element"],
        ["17", "filt", [-4, 154, 7], "Dirt separator with filter"],
        ["18", "kr", [4.8, 160.3, -4], "Valves at the dirt separator (two)"],
        ["19", "veil", [-20.6, 178, 1], "Pressure gauge"],
        ["20", "afk", [-15, 26.6, 33], "Drain valve"],
        ["21", "deb", [2, 132.4, 1], "Flow meter"],
        ["22", "r22", [0.6, 31.6, 32], "Electric heating element, hot water"],
        ["23", "an", [-2, 34.9, 16], "Anode"],
        ["24", "reset", [6.4, 165.6, 1], "Reset button, overheating"],
        ["25", "s25", [1.6, 136, -13], "Heat pump outlet sensor (supply)"],
        ["26", "s26", [6, 143, 3.4], "Heat pump inlet sensor (return)"],
        ["27", "c27", [25, 159.4, -8.6], "Condensing sensor (probably here)"],
        ["28", "s28", [2.5, 32.8, 31], "Hot water sensor"],
      ],
    ],
    [
      "On top of the cabinet",
      [
        ["4", "f4", [-21.5, 184, -13], "Return from the floor, heat pump inlet"],
        ["5", "f5", [-11.5, 177, -18], "Supply to the floor, heat pump outlet"],
        ["6/7", "z2", [-0.7, 172, -21], "Zone 2, not in use"],
        ["8/9", "tap", [14, 177, -15], "Cold and hot tap water"],
        ["10", "g10", [21.5, 178, -2], "Refrigerant gas"],
        ["11", "g11", [25, 178, -9.4], "Refrigerant liquid"],
      ],
    ],
    [
      "Outside the cabinet",
      [
        ["A", "buffer", [-60, 133, 0], "NIBE UKV 40 buffer tank"],
        ["B", "p4", [-42, 212, -21], "Pipe from buffer tank to return"],
        ["C", "p5", [-11.5, 190, -42], "Supply pipe to manifold"],
        ["D", "pb", [-60, 50, -42], "Return pipe from manifold"],
        ["E", "byp", [-60, 80, -34], "Bypass valve, type 222.010"],
        ["F", "vul", [-35.8, 80, -30], "Fill and drain valve"],
        ["G", "boiler", [14, 60, 26], "Hot water tank, 190 litres"],
        ["H", "klm", [-24, 108, 33], "Low-voltage terminal block"],
        ["I", "ink", [14.5, 142.6, -32], "Safety group, cold water inlet"],
        ["J", "elk", [19.4, 100, 36], "230 V junction box"],
        ["N", "kraan", [14.5, 76, -34], "Tap with filling hose"],
        ["M", "mod", [-6, 131, 37], "Modbus connection"],
        ["S", "spir", [-12, 50, 17], "Coil in the hot water tank"],
        ["O", "doorv", [20.6, 122.6, -22.6], "Cable grommets (two)"],
      ],
    ],
  ];
  // Parts: name, description, status (bare = uninsulated metal that gets cold)
  const P = {
    kast: ["Cabinet", "592 x 647 mm. Dimensions and connections follow figure 1 of the installation manual."],
    boiler: ["Hot water tank, 190 litres", "Stores hot tap water, heated by a coil inside the tank."],
    buffer: [
      "NIBE UKV 40 buffer tank",
      "Sits in the return from the floor. Vapour-tight insulation according to NIBE, suitable from 6 °C.",
    ],
    r4: ["Return, connection 4", "Water comes back from the floor here, through the buffer tank."],
    r5: ["Supply, connection 5", "Water leaves for the floor here."],
    f5: ["Fittings on connection 5", "Brass coupling and check valve, directly on the cabinet.", "bare"],
    f4: ["Valves and couplings in the return", "Brass and steel, not insulated.", "bare"],
    f5b: ["Valves and couplings in the supply", "Brass and steel, not insulated.", "bare"],
    p4: ["Steel pipe to the buffer tank", "Galvanised steel, not insulated.", "bare"],
    p5: ["Steel pipe to the manifold", "Galvanised steel, not insulated.", "bare"],
    pb: ["Steel pipe below the buffer tank", "Return from the manifold, with drain valve.", "bare"],
    veil: ["Safety valve and pressure gauge", "The valve releases water when the system pressure gets too high."],
    z2: ["Capped connection, zone 2", "For a second heating zone. Not used here and closed with blank caps.", "bare"],
    g10: ["Refrigerant gas, connection 10", "Flare coupling with adapter. Never loosen it: the refrigerant is under pressure.", "bare"],
    g11: ["Refrigerant liquid, connection 11", "Flare coupling with adapter. Never loosen it: the refrigerant is under pressure.", "bare"],
    kl: ["Refrigerant lines", "Run to the outdoor unit in white insulation."],
    tap: ["Cold and hot tap water, 8 and 9", "Connections for tap water."],
    filt: ["Dirt separator, part 17", "Plastic housing with filter and magnet. Catches dirt from the water."],
    kr: [
      "Valves next to the dirt separator, part 18",
      "Two ball valves, so the filter can be cleaned without draining the system.",
      "bare",
    ],
    bocht: ["Curved pipe to the heat exchanger", "With factory insulation."],
    deb: ["Flow meter, part 21", "Measures how much water flows. The wires go to X3: blue on terminal 5, red on 6 and yellow on 7."],
    wis: [
      "Condenser, part 15",
      "Plate heat exchanger in an insulating shell. The refrigerant gives its heat to the water here, and the other way round when cooling.",
    ],
    elem: [
      "Electric heating element, part 16",
      "3 kW, rated for 0 to 85 °C according to the label. Water passes through it after the heat exchanger.",
    ],
    ont: ["Automatic air vent, part 13", "Lets air escape from the water."],
    blok: ["Hydraulic block with pump, part 3", "Contains the circulation pump and the 3-way valve."],
    sl: [
      "Hoses to the hot water tank",
      "Run from the hydraulic block to the coil in the tank. Only used for hot water; when cooling, the water in them stands still.",
    ],
    s26: [
      "Sensor 26, return",
      "Measures the water entering the heat pump. According to the diagram, the red and black wires go to X3, terminals 3 and 4.",
    ],
    s25: [
      "Sensor 25, supply",
      "Measures the water leaving the heat pump. Located behind the flow meter on the left, low on the pipe to connection 5. According to the diagram, the red and black wires go to X3, terminals 1 and 2.",
    ],
  };
  const START = { c: [-16, 117, -10], e: [88, 172, 392] };
  const webgl = () => {
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  };
  if (!window.THREE || !THREE.OrbitControls) {
    $("view").innerHTML = '<p style="padding:20px">The 3D model could not load. Refresh the page to try again.</p>';
  } else if (!webgl()) {
    $("view").innerHTML =
      '<p style="padding:20px">This browser cannot show 3D because WebGL is unavailable. Turn on hardware acceleration or try another browser.</p>';
  } else {
    const T = THREE,
      V = (a) => new T.Vector3(...a),
      view = $("view");
    const ren = new T.WebGLRenderer({ antialias: true, alpha: true });
    ren.setPixelRatio(Math.min(devicePixelRatio, 2));
    ren.outputEncoding = T.sRGBEncoding;
    view.prepend(ren.domElement);
    ren.domElement.style.filter = "brightness(.97) contrast(1.09)";
    const sc = new T.Scene(),
      cam = new T.PerspectiveCamera(36, 1, 1, 2000),
      ctl = new T.OrbitControls(cam, ren.domElement);
    ctl.enableDamping = true;
    ctl.minDistance = 18;
    ctl.maxDistance = 460;
    ctl.maxPolarAngle = 1.75;
    ren.shadowMap.enabled = true;
    ren.shadowMap.type = T.PCFSoftShadowMap;
    ren.shadowMap.autoUpdate = false;
    ren.toneMapping = T.ACESFilmicToneMapping;
    ren.toneMappingExposure = 1.02;
    {
      const e = new T.Scene();
      e.add(new T.Mesh(new T.BoxGeometry(200, 200, 200), new T.MeshBasicMaterial({ color: 0x8c9094, side: T.BackSide })));
      for (const [p, z, c] of [
        [[0, 95, 0], [120, 2, 60], 3.2],
        [[-95, 20, 20], [2, 80, 70], 1.7],
        [[95, 30, 30], [2, 60, 50], 1.2],
        [[0, 0, 95], [90, 70, 2], 0.9],
      ]) {
        const m = new T.Mesh(new T.BoxGeometry(...z), new T.MeshBasicMaterial());
        m.material.color.setScalar(c);
        m.position.set(...p);
        e.add(m);
      }
      const g = new T.PMREMGenerator(ren);
      sc.environment = g.fromScene(e, 0.03).texture;
    }
    {
      const l = new T.DirectionalLight(0xfff6ea, 1.5);
      l.position.set(-95, 330, 190);
      l.target.position.set(-25, 120, -15);
      l.castShadow = true;
      l.shadow.mapSize.set(2048, 2048);
      Object.assign(l.shadow.camera, { left: -125, right: 125, top: 150, bottom: -150, near: 20, far: 600 });
      l.shadow.bias = -0.0006;
      l.shadow.normalBias = 0.35;
      l.shadow.radius = 3;
      sc.add(l, l.target);
      const k = new T.DirectionalLight(0xffffff, 0.45);
      k.position.set(120, 150, 260);
      sc.add(k);
    }
    const tx = (w, h, f, u = 1, v = 1, col) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      f(c.getContext("2d"), w, h);
      const t = new T.CanvasTexture(c);
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.repeat.set(u, v);
      t.anisotropy = 4;
      if (col) t.encoding = T.sRGBEncoding;
      return t;
    };
    let sd = 7;
    const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const noise = (u, v, n = 2600) =>
      tx(
        128,
        128,
        (g, w, h) => {
          g.fillStyle = "#999";
          g.fillRect(0, 0, w, h);
          for (let i = 0; i < n; i++) {
            g.fillStyle = `rgba(${rnd() < 0.5 ? "0,0,0" : "255,255,255"},.28)`;
            g.fillRect(rnd() * w, rnd() * h, 1.6, 1.6);
          }
        },
        u,
        v,
      );
    const B1 = noise(6, 3),
      B2 = noise(5, 4, 900);
    const BG = tx(
      32,
      32,
      (g) => {
        g.fillStyle = "#222";
        g.fillRect(0, 0, 32, 32);
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(16, 16, 12, 0, 7);
        g.fill();
      },
      70,
      14,
    );
    const BR = tx(
      32,
      32,
      (g) => {
        g.fillStyle = "#777";
        g.fillRect(0, 0, 32, 32);
        g.strokeStyle = "#e8e8e8";
        g.lineWidth = 5;
        for (const d of [-32, 0, 32]) {
          g.beginPath();
          g.moveTo(d, 0);
          g.lineTo(d + 32, 32);
          g.stroke();
        }
        g.strokeStyle = "#4c4c4c";
        for (const d of [0, 32, 64]) {
          g.beginPath();
          g.moveTo(d, 0);
          g.lineTo(d - 32, 32);
          g.stroke();
        }
      },
      50,
      3,
      1,
    );
    const EP = tx(
      512,
      512,
      (g, w, h) => {
        g.fillStyle = "#2e3032";
        g.fillRect(0, 0, w, h);
        for (let i = 0; i < 5200; i++) {
          const v = (40 + rnd() * 30) | 0,
            x = rnd() * w,
            y = rnd() * h,
            q = 2.6 + rnd() * 3.6;
          g.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
          for (const a of [0, -w, w])
            for (const b of [0, -h, h]) {
              if (x + a < -9 || x + a > w + 9 || y + b < -9 || y + b > h + 9) continue;
              g.beginPath();
              g.arc(x + a, y + b, q, 0, 7);
              g.fill();
            }
        }
      },
      0.07,
      0.07,
      1,
    );
    const WD = tx(
      512,
      512,
      (g, w, h) => {
        for (let i = 0; i < 4; i++) {
          g.fillStyle = ["#b99a75", "#c2a47f", "#b4946e", "#bd9f79"][i];
          g.fillRect(0, i * 128, w, 128);
          for (let k = 0; k < 60; k++) {
            g.strokeStyle = `rgba(90,62,36,${rnd() * 0.16})`;
            g.beginPath();
            const y = i * 128 + rnd() * 128;
            g.moveTo(0, y);
            g.bezierCurveTo(170, y + rnd() * 8 - 4, 340, y + rnd() * 8 - 4, w, y);
            g.stroke();
          }
          g.fillStyle = "#8a6c4b";
          g.fillRect(0, i * 128, w, 2);
        }
      },
      3,
      3,
      1,
    );
    const hx = (c) => new T.Color(c).convertSRGBToLinear(),
      mt =
        (c, r = 0.7, m = 0, o = {}) =>
        () =>
          new T.MeshStandardMaterial({ color: hx(c), roughness: r, metalness: m, envMapIntensity: m ? 1 : 0.45, ...o });
    const M = {
      brass: mt(0xc79a45, 0.33, 0.9),
      brold: mt(0x8a6a38, 0.5, 0.8),
      steel: mt(0xb4bcc2, 0.38, 0.85),
      cu: mt(0xc4774a, 0.32, 0.9),
      foam: mt(0x2b2d30, 0.92, 0, { bumpMap: B1, bumpScale: 0.05 }),
      plast: mt(0x1d1f22, 0.45),
      white: mt(0xf3f3f0, 0.35),
      wfoam: mt(0xf1f1ed, 0.85, 0, { bumpMap: BG, bumpScale: 0.12 }),
      nick: mt(0xc9c4b8, 0.28, 0.9),
      blue: mt(0x1787d8, 0.42),
      red: mt(0xc4222a, 0.42),
      grey: mt(0x8d959b, 0.7),
      zinc: mt(0xb3b9bd, 0.42, 0.75, { bumpMap: B2, bumpScale: 0.03 }),
      dark: mt(0x34373b, 0.55, 0.4),
      eps: mt(0xffffff, 0.95, 0, { map: EP, bumpMap: EP, bumpScale: 0.09 }),
      duct: mt(0xe6e7e5, 0.55),
      conn: mt(0xf3eeda, 0.5),
      braid: mt(0xffffff, 0.35, 0.75, { map: BR }),
      hemp: mt(0xe9e4d6, 1),
      wall: mt(0xd3d5d5, 0.95),
      wood: mt(0xffffff, 0.6, 0, { map: WD }),
      alu: mt(0xb9bcbf, 0.45, 0.7),
      green: mt(0x1c4a38, 0.45),
      orange: mt(0xe0691c, 0.5),
      fwit: mt(0xb6bcbf, 0.42),
      fzij: mt(0xadb3b7, 0.45),
      hoek: mt(0x9a6a3c, 0.9),
      cred: mt(0xd01f2c, 0.5),
      cblue: mt(0x1d4fae, 0.5),
      cyel: mt(0xd9c022, 0.5),
      cgrey: mt(0x8b9092, 0.6),
      cwhite: mt(0xe8e5dc, 0.6),
      cblk: mt(0x17181a, 0.55),
      cdr: mt(0x303338, 0.22),
      hose: mt(0x1658c4, 0.4),
      kast: mt(0xffffff, 0.6, 0, { transparent: true, opacity: 0.25, depthWrite: false, side: T.DoubleSide }),
    };
    const parts = {},
      all = [];
    const add = (id, g, m, k) => {
      const o = new T.Mesh(g, M[m]());
      o.userData = { id, k, base: o.material.color.clone() };
      o.castShadow = o.receiveShadow = m !== "kast";
      all.push(o);
      sc.add(o);
      return o;
    };
    const cyl = (id, a, b, r, m, k, r2, seg = 24) => {
      a = V(a);
      b = V(b);
      const d = b.clone().sub(a),
        o = add(id, new T.CylinderGeometry(r2 ?? r, r, d.length(), seg), m, k);
      o.position.copy(a).addScaledVector(d, 0.5);
      o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      return o;
    };
    const box = (id, c, s, m, k) => {
      const o = add(id, new T.BoxGeometry(...s), m, k);
      o.position.set(...c);
      return o;
    };
    const curve = (p, t = 0.5) => new T.CatmullRomCurve3(p.map(V), false, "catmullrom", t);
    const tube = (id, p, r, m, k, t) => add(id, new T.TubeGeometry(curve(p, t), Math.max(24, p.length * 14), r, 16), m, k);
    const hex = (id, p, r, h, m = "brass", ax = [0, 1, 0]) =>
      cyl(id, p, [p[0] + ax[0] * h, p[1] + ax[1] * h, p[2] + ax[2] * h], r, m, undefined, undefined, 6);
    const lines = [];
    // helper shapes
    const thr = (id, p, ax, r, n, m = "brass", st = 0.32) => {
      for (let i = 0; i < n; i++) {
        const o = add(id, new T.TorusGeometry(r, 0.13, 6, 24), M[m] ? m : "brass");
        const d = V(ax);
        o.position.copy(V(p)).addScaledVector(d, i * st);
        o.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d.clone().normalize());
      }
    };
    const ring3 = (id, p, ax, r, t, m) => {
      const o = add(id, new T.TorusGeometry(r, t, 10, 36), m);
      o.position.set(...p);
      o.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), V(ax).normalize());
      return o;
    };
    const ball = (id, p, r, m, sx = 1, sy = 1, sz = 1) => {
      const o = add(id, new T.SphereGeometry(r, 24, 16), m);
      o.position.set(...p);
      o.scale.set(sx, sy, sz);
      return o;
    };
    const decal = (id, p, w, h, f, rx = 0, ry = 0, rz = 0) => {
      const o = add(id, new T.PlaneGeometry(w, h), "white");
      o.material.map = tx(256, Math.round((256 * h) / w), f, 1, 1, 1);
      o.material.transparent = true;
      o.material.polygonOffset = true;
      o.material.polygonOffsetFactor = -2;
      o.castShadow = false;
      o.position.set(...p);
      o.rotation.set(rx, ry, rz);
      return o;
    };
    const clip = (p, ax) => box("muur", p, ax ? [2, 3.6, 3.6] : [3.6, 2, 3.6], "grey");
    // room
    {
      const w = add("muur", new T.PlaneGeometry(260, 250), "wall");
      w.position.set(-30, 125, -47);
      w.castShadow = false;
      const f = add("muur", new T.PlaneGeometry(260, 190), "wood");
      f.rotation.x = -Math.PI / 2;
      f.position.set(-30, 0, 48);
      f.castShadow = false;
    }
    cyl("muur", [-158, 3.8, -42.5], [38, 3.8, -42.5], 3.6, "grey");
    for (const x of [-88, -30]) cyl("muur", [x, 3.8, -42.5], [x + 2.4, 3.8, -42.5], 3.9, "grey");

    box("kl", [-72.95, 26, -47.5], [170.1, 10, 0.3], "duct");
    box("kl", [-72.95, 21.2, -46], [170.1, 0.5, 2.4], "duct");
    box("kl", [-78.15, 30.8, -46], [159.7, 0.5, 2.4], "duct");
    for (const [y, q] of [
      [28.2, 1.9],
      [24, 1.9],
    ])
      cyl("kl", [-158, y, -45.9], [y > 26 ? -5 : 0, y, -45.9], 1.4, "wfoam");
    for (const [y, e] of [
      [8.6, 21.5],
      [11.8, 14.5],
    ]) {
      cyl("tap", [-158, y, -43.4], [e - 2.6, y, -43.4], 0.78, "cu");
      tube(
        "tap",
        [
          [e - 3.2, y, -43.4],
          [e - 1.8, y + 0.1, -43.3],
          [e - 0.4, y + 0.9, -42.7],
          [e, y + 2.6, -41.9],
          [e, y + 4.4, -41.4],
        ],
        0.95,
        "cu",
      );
      ring3("tap", [e - 3.2, y, -43.4], [1, 0, 0], 0.86, 0.18, "cu");
      ring3("tap", [e, y + 4.4, -41.4], [0, 1, 0], 0.86, 0.18, "cu");
    }
    for (const x of [-92, -24]) {
      box("beugel", [x, 12.6, -45.9], [2.2, 17, 1], "zinc");
      for (const [y, q] of [
        [8.6, 1.1],
        [11.8, 1.1],
        [15.4, 1.5],
        [19, 1.5],
      ])
        cyl("beugel", [x - 1.1, y, -43.45], [x + 1.1, y, -43.45], q, "zinc");
    }
    P.beugel = ["Wall bracket", "Holds the pipes to the wall."];
    // tank, base, cabinet
    cyl("boiler", [0, 2, 0], [0, 111, 0], 29, "white", undefined, undefined, 72);
    cyl("boiler", [0, 0, 0], [0, 2, 0], 25, "plast", undefined, undefined, 48);
    {
      const o = add(
        "boiler",
        new T.LatheGeometry(
          [
            [0, 111.4],
            [26.4, 111.4],
            [27.6, 111.25],
            [28.6, 110.8],
            [29.15, 110],
            [29.25, 109.2],
            [29, 108.4],
          ]
            .reverse()
            .map((p) => new T.Vector2(...p)),
          96,
        ),
        "white",
      );
      o.material.side = T.DoubleSide;
    }
    {
      const h = new T.Shape();
      h.moveTo(-17.5, -19.4);
      h.lineTo(17.5, -19.4);
      h.lineTo(25.8, -6);
      h.lineTo(25.8, 6);
      h.lineTo(21.6, 15.2);
      h.lineTo(13, 23);
      h.lineTo(-13, 23);
      h.lineTo(-21.6, 15.2);
      h.lineTo(-25.8, 6);
      h.lineTo(-25.8, -6);
      h.lineTo(-17.5, -19.4);
      const c = new T.Path();
      c.absarc(0, -3, 7.2, 0, 7);
      h.holes.push(c);
      const o = add(
        "bodem",
        new T.ExtrudeGeometry(h, { depth: 6.2, bevelSize: 0.5, bevelThickness: 0.5, bevelSegments: 2, curveSegments: 40 }),
        "eps",
      );
      o.rotation.x = -Math.PI / 2;
      o.position.y = 112;
      P.bodem = ["Polystyrene insulation base", "Separates the technical section from the hot water tank."];
    }
    cyl("boiler", [0, 112.2, 3], [0, 112.8, 3], 7.4, "alu");
    for (const [x, z] of [
      [-18, 12],
      [-9, 14],
      [17, 14],
      [-6, 9],
    ])
      ring3("bodem", [x, 118.8, z], [0, 1, 0], 2.6, 0.12, "plast");
    for (const [x, z, a] of [
      [9, -13, 0.7],
      [12, -14, 0.5],
      [10.5, -16, 0.9],
      [7.5, -15.5, 0.4],
    ])
      ring3("bodem", [x, 118.85, z], [0, 1, 0], a, 0.09, "cwhite");
    {
      const h = new T.Shape();
      h.moveTo(-29.6, 0);
      h.lineTo(29.6, 0);
      h.lineTo(29.6, 12.6);
      h.lineTo(13.3, 29.2);
      h.lineTo(-13.3, 29.2);
      h.lineTo(-29.6, 12.6);
      h.lineTo(-29.6, 0);
      const o = add("kast", new T.ExtrudeGeometry(h, { depth: 0.5, bevelEnabled: false }), "white");
      o.rotation.x = -Math.PI / 2;
      o.position.y = 171;
    }
    const ovaal = (p, b, h, x = 0, y = 0) => {
      const q = h - b;
      p.moveTo(x + b, y - q);
      p.lineTo(x + b, y + q);
      p.absarc(x, y + q, b, 0, Math.PI, false);
      p.lineTo(x - b, y - q);
      p.absarc(x, y - q, b, Math.PI, 2 * Math.PI, false);
      return p;
    };
    {
      const a = (x1, z1, x2, z2, m) => {
        const L = Math.hypot(x2 - x1, z2 - z1),
          o = box("kast", [(x1 + x2) / 2, 141.5, (z1 + z2) / 2], [L, 59, 0.4], m);
        o.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      };
      a(-13.3, -29, 13.3, -29, "white");
      for (const q of [-1, 1]) {
        const L = Math.hypot(16.1, 16.4),
          sh = new T.Shape();
        sh.moveTo(-L / 2, -29.5);
        sh.lineTo(L / 2, -29.5);
        sh.lineTo(L / 2, 29.5);
        sh.lineTo(-L / 2, 29.5);
        sh.lineTo(-L / 2, -29.5);
        sh.holes.push(ovaal(new T.Path(), 2.45, 3.8, 1.8, -18.8));
        const o = add(
          "kast",
          new T.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -0.2),
          "white",
        );
        o.position.set(q * 21.35, 141.5, -20.8);
        o.rotation.y = -Math.atan2(-16.4, -q * 16.1);
      }
      a(-29.4, 0, -29.4, -12.6, "white");
      a(29.4, 0, 29.4, -12.6, "white");
    }
    box("kast", [0, 169.4, 0.1], [58.6, 3, 0.35], "zinc");
    box("kast", [-1, 170.8, 1.2], [27, 0.3, 2.4], "zinc");
    for (const x of [-28.6, 28.6]) box("kast", [x, 142, -0.3], [1.4, 57, 0.6], "zinc");
    for (const s of [-1, 1]) {
      for (const [d, w] of [
        [0, 1.6],
        [2.2, 0.7],
        [4, 0.7],
        [5.9, 1.6],
      ])
        box("kast", [s * (26.5 - d), 169.6, 0.5], [w, 1.7, 0.5], "cwhite");
      box("kast", [s * 27.2, 167, -0.3], [3, 3, 0.3], "zinc");
      box("zij", [s * 28.2, 123.6, 20.5], [0.3, 23.6, 27], "dark");
      for (const [y, z] of [
        [133, 9.6],
        [126, 31],
        [119, 31],
        [113, 27],
        [113, 31],
      ])
        cyl("zij", [s * 28.2, y, z], [s * 29.1, y, z], y < 115 ? 0.4 : 0.65, "steel");
    }
    cyl("kast", [-1, 171.4, 0.6], [-1, 172.2, 0.6], 0.55, "steel", undefined, undefined, 6);
    P.reset = ["Reset button, part 24", "Protects against overheating, probably of the electric heating element. Trips at 90 °C."];
    box("reset", [7.6, 165.6, 0.1], [6.8, 5.6, 0.3], "zinc");
    cyl("reset", [6.4, 165.6, 0.2], [6.4, 165.6, 0.8], 0.75, "brass", undefined, undefined, 6);
    cyl("reset", [6.4, 165.6, 0.7], [6.4, 165.6, 1.3], 0.42, "conn");
    const panel = [];
    {
      const FB = 22.5,
        FT = 168.9,
        FO = 19,
        FZ = 35.5,
        rr = (p, x, y, w, h, q) => {
          p.moveTo(x + q, y);
          p.lineTo(x + w - q, y);
          p.quadraticCurveTo(x + w, y, x + w, y + q);
          p.lineTo(x + w, y + h - q);
          p.quadraticCurveTo(x + w, y + h, x + w - q, y + h);
          p.lineTo(x + q, y + h);
          p.quadraticCurveTo(x, y + h, x, y + h - q);
          p.lineTo(x, y + q);
          p.quadraticCurveTo(x, y, x + q, y);
          return p;
        };
      const pl = (sh, d, z, m = "fwit") => {
        const o = add("front", new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 12 }), m);
        o.position.z = z;
        panel.push(o);
      };
      const gat = () => rr(new T.Path(), -6.2, 134.4, 12.4, 14.6, 1.2),
        H = FT - FO,
        f = rr(new T.Shape(), -FB + 2.6, FO, 2 * FB - 5.2, H, 0.2);
      f.holes.push(gat());
      pl(f, 0.7, FZ - 0.7);
      {
        const w = rr(new T.Shape(), -7.6, 133, 15.2, 17.4, 0.4);
        w.holes.push(rr(new T.Path(), -5.7, 135.2, 11.4, 12.6, 0.3));
        pl(w, 0.25, FZ - 1.05, "white");
        const g = rr(new T.Shape(), -7.65, 129.35, 15.3, 22.8, 1.5);
        g.holes.push(gat());
        pl(g, 0.14, FZ - 0.02, "grey");
      }
      const b = rr(new T.Shape(), -7.5, 129.5, 15, 22.5, 1.4);
      b.holes.push(gat());
      pl(b, 0.8, FZ, "white");
      for (const q of [-1, 1]) {
        const g = new T.CylinderGeometry(2.6, 2.6, H, 20, 1, true, q < 0 ? -Math.PI / 2 : 0, Math.PI / 2),
          o = add("front", g, "fwit");
        o.position.set(q * (FB - 2.6), FO + H / 2, FZ - 2.6);
        panel.push(o);
        panel.push(box("front", [q * (FB - 0.2), FO + H / 2, 25.9], [0.4, H, 14], "fwit"));
        const a0 = Math.asin(FB / 29.6),
          k = new T.CylinderGeometry(29.6, 29.6, 57, 40, 1, true, q > 0 ? a0 : -Math.PI / 2, Math.PI / 2 - a0),
          m = add("front", k, "fzij");
        m.material.side = T.DoubleSide;
        m.position.set(0, 140.1, 0);
        panel.push(m);
      }
      {
        const h = new T.Shape();
        h.moveTo(29.6, 0);
        for (let i = 0; i <= 20; i++) {
          const a = (i / 20) * (Math.PI / 2 - Math.asin(FB / 29.6));
          h.lineTo(29.6 * Math.cos(a), -29.6 * Math.sin(a));
        }
        for (let i = 0; i <= 20; i++) {
          const a = Math.PI / 2 + Math.asin(FB / 29.6) + (i / 20) * (Math.PI / 2 - Math.asin(FB / 29.6));
          h.lineTo(29.6 * Math.cos(a), -29.6 * Math.sin(a));
        }
        h.lineTo(29.6, 0);
        const o = add("front", new T.ExtrudeGeometry(h, { depth: 0.5, bevelEnabled: false }), "fzij");
        o.rotation.x = -Math.PI / 2;
        o.position.y = 168.05;
        panel.push(o);
        const d = new T.Shape();
        d.moveTo(-FB, -19.2);
        d.lineTo(FB, -19.2);
        d.lineTo(FB, -(FZ - 2.6));
        d.quadraticCurveTo(FB, -FZ, FB - 2.6, -FZ);
        d.lineTo(-FB + 2.6, -FZ);
        d.quadraticCurveTo(-FB, -FZ, -FB, -(FZ - 2.6));
        d.lineTo(-FB, -19.2);
        for (const [y, h2] of [
          [FT - 0.5, 0.5],
          [FO, 0.5],
        ]) {
          const p = add("front", new T.ExtrudeGeometry(d, { depth: h2, bevelEnabled: false }), "fwit");
          p.rotation.x = -Math.PI / 2;
          p.position.y = y;
          panel.push(p);
        }
        panel.push(box("front", [0, 168.62, 0.1], [59, 0.1, 0.25], "grey"));
      }
      panel.push(
        decal("front", [0, 131.4, FZ + 0.86], 9, 2, (g, w, h) => {
          g.clearRect(0, 0, w, h);
          g.fillStyle = "#7c8489";
          g.font = "500 " + h * 0.62 + "px sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText("Loria Duo", w / 2, h / 2);
        }),
        decal(
          "front",
          [18.4, 158.6, FZ + 0.06],
          13,
          3.4,
          (g, w, h) => {
            g.clearRect(0, 0, w, h);
            g.fillStyle = "#9a9ea0";
            g.font = "600 " + h * 0.86 + "px sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText("atlantic", w / 2, h * 0.46);
          },
          0,
          0,
          Math.PI / 2,
        ),
        decal("front", [1, 33, FZ + 0.06], 8.6, 15.4, (g, w, h) => {
          g.fillStyle = "#d5d9da";
          g.fillRect(0, 0, w, h);
          g.strokeStyle = "#5d656a";
          g.lineWidth = 2;
          g.strokeRect(w * 0.28, h * 0.12, w * 0.44, h * 0.74);
          g.strokeRect(w * 0.4, h * 0.2, w * 0.18, h * 0.09);
          g.beginPath();
          g.moveTo(w * 0.12, h * 0.3);
          g.lineTo(w * 0.12, h * 0.16);
          g.lineTo(w * 0.05, h * 0.21);
          g.moveTo(w * 0.12, h * 0.16);
          g.lineTo(w * 0.19, h * 0.21);
          g.moveTo(w * 0.42, h * 0.96);
          g.lineTo(w * 0.42, h * 0.88);
          g.moveTo(w * 0.58, h * 0.96);
          g.lineTo(w * 0.58, h * 0.88);
          g.stroke();
        }),
      );
    }
    P.front = ["Front panel", "Hooks in at the bottom. According to the drawing on the panel, you lift it and tilt it forward."];
    for (const [x, z] of [
      [-4.5, -22],
      [3, -20],
    ])
      cyl("kast", [x, 171.5, z], [x, 171.75, z], 2.3, "plast", undefined, undefined, 36);
    // valve columns
    const comp = (id, p, ax, r = 2.1) => {
      const a = V(ax),
        q = V(p),
        t = (k) => q.clone().addScaledVector(a, k).toArray();
      cyl(id, t(0), t(0.9), r * 0.86, "brass");
      thr(id, t(0.15), ax, r * 0.88, 2);
      hex(id, t(0.8), r, 1.5, "brass", ax);
      cyl(id, t(2.3), t(2.7), r * 0.86, "brass", undefined, r * 0.72);
    };
    const ext = (id, x, z, y0, dir) => {
      hex(id, [x, y0, z], 2.6, 2.6);
      cyl(id, [x, y0 + 2.6, z], [x, y0 + 3.6, z], 2.2, "brass");
      comp(id, [x, y0 + 3.4, z], [0, 1, 0]);
      cyl(id, [x, y0 + 5.8, z], [x, y0 + 10.4, z], 1.1, "steel");
      comp(id, [x, y0 + 12.8, z], [0, -1, 0]);
      cyl(id, [x, y0 + 12.6, z], [x, y0 + 18.6, z], 1.95, "brass");
      ball(id, [x, y0 + 15.6, z], 2.65, "brass", 1, 1.05, 1);
      cyl(id, [x, y0 + 15.6, z], [x, y0 + 15.6, z + 3.4], 1.05, "brass");
      hex(id, [x, y0 + 15.6, z + 3.2], 1.4, 1, "brass", [0, 0, 1]);
      cyl(id, [x, y0 + 15.6, z], [x + 3.4, y0 + 15.6, z], 1.1, "brass");
      cyl("hend", [x + 3.2, y0 + 15.6, z], [x + 4, y0 + 15.6, z], 1, "nick");
      cyl("hend", [x + 3.9, y0 + 15.6, z], [x + 4.6, y0 + 15.6, z], 0.5, "steel", undefined, undefined, 6);
      box("hend", [x + 3.9, y0 + 13.8, z], [0.35, 3.4, 1.9], "nick").rotation.z = 0.18;
      {
        const l = tube(
          "hend",
          [
            [x + 3.7, y0 + 13, z],
            [x + 4.6, y0 + 11.5, z],
            [x + 5.2, y0 + 9.5, z],
            [x + 5.4, y0 + 6, z],
            [x + 5.4, y0 + 2, z],
          ],
          1.05,
          "blue",
        );
        l.scale.x = 1;
      }
      cyl(id, [x, y0 + 15.6, z - 1.5], [x, y0 + 15.6, z - 4], 0.8, "brass");
      cyl("hend", [x, y0 + 15.6, z - 4], [x, y0 + 15.6, z - 6.2], 1.05, "plast");
      cyl("hend", [x, y0 + 15.6, z - 6], [x, y0 + 15.6, z - 6.8], 1.5, "plast", undefined, undefined, 8);
      box("hend", [x, y0 + 17, z - 5], [0.7, 1, 0.9], "plast");
      comp(id, [x, y0 + 18.4, z], [0, 1, 0]);
      cyl(id, [x, y0 + 20.8, z], [x, y0 + 25, z], 1.1, "steel");
      comp(id, [x, y0 + 27.2, z], [0, -1, 0]);
      cyl(id, [x, y0 + 27, z], [x, y0 + 34, z], 1.8, "brass");
      ball(id, [x, y0 + 30.5, z], 2, "brass");
      cyl(id, [x, y0 + 30.5, z], [x + dir[0] * 3, y0 + 30.5, z + dir[2] * 3], 1.6, "brass");
      hex(id, [x + dir[0] * 2.6, y0 + 30.5, z + dir[2] * 2.6], 2.3, 1.7, "brass", dir);
      cyl("hemp", [x, y0 + 34, z], [x, y0 + 34.8, z], 1.75, "hemp");
      hex(id, [x, y0 + 34.8, z], 1.6, 1.6);
      cyl("dop", [x, y0 + 36.4, z], [x, y0 + 43, z], 1.9, "brass");
      ring3("dop", [x, y0 + 42.6, z], [0, 1, 0], 1.8, 0.25, "brass");
      cyl("dop", [x, y0 + 43, z], [x, y0 + 44.4, z], 1.15, "red");
    };
    Object.assign(P, {
      hend: ["Handle and shut-off valve", "Operates the valve."],
      hemp: ["Hemp seal", "Makes the thread watertight."],
      dop: ["Brass cap with red top", "Probably an automatic air vent."],
      byp: [
        "Bypass between supply and return",
        "Lets water through when the zones close. It therefore gets cold too when cooling.",
        "bare",
      ],
      vul: ["Fill and drain valve", "The blue hose comes from the tap behind the tank. Disconnect it after filling."],
      m5: ["Nut below connection 5", "Brass, on the supply pipe.", "bare"],
    });
    // return 4
    tube(
      "r4",
      [
        [-21.5, 171, -15],
        [-21.5, 150, -15],
        [-21.5, 136, -15],
        [-20.5, 131, -9],
      ],
      2.4,
      "foam",
    );
    cyl("r4", [-21.5, 171.4, -15], [-21.5, 180, -15], 2.75, "foam");
    cyl("hemp", [-21.5, 180, -15], [-21.5, 180.9, -15], 2.1, "hemp");
    ring3("kast", [-21.5, 171.6, -15], [0, 1, 0], 2.9, 0.3, "plast");
    ext("f4", -21.5, -15, 180.8, [-0.97, 0, -0.24]);
    ext("f5b", -11.5, -21, 180.8, [0, 0, -1]);
    ring3("kast", [-11.5, 171.6, -21], [0, 1, 0], 2.7, 0.3, "plast");
    cyl("f5", [-11.5, 171, -21], [-11.5, 172.4, -21], 1.4, "cu");
    cyl("f5", [-11.5, 172.2, -21], [-11.5, 173.4, -21], 2.3, "brass");
    thr("f5", [-11.5, 172.4, -21], [0, 1, 0], 2.3, 3);
    hex("f5", [-11.5, 173.4, -21], 2.6, 2.4);
    cyl("f5", [-11.5, 175.8, -21], [-11.5, 180, -21], 1.75, "brass");
    cyl("f5", [-11.5, 178, -21], [-11.5, 178, -18.7], 0.75, "brass");
    cyl("hemp", [-11.5, 180, -21], [-11.5, 180.9, -21], 2, "hemp");
    // outside pipes: buffer tank, manifold, bypass
    const BX = -60,
      BZ = -23,
      RX = -60,
      FX = -11.5,
      WZ = -43.5,
      Q4 = [
        [-24.8, 211.3, -15.8],
        [-30, 211.4, -17],
        [-38, 211.8, -20.6],
        [-46, 212, -22.6],
        [-56, 212, BZ],
      ],
      Q5 = [
        [FX, 211.3, -24],
        [FX, 211.3, -33],
        [FX, 210, -38.6],
        [FX, 205.6, -42.8],
        [FX, 199, WZ],
      ];
    const press = (id, p, ax) => {
      const a = V(ax),
        q = (k) => V(p).addScaledVector(a, k).toArray();
      cyl(id, q(-2.6), q(2.6), 1.24, "steel");
      for (const k of [-2.4, 2.4]) ring3(id, q(k), ax, 1.3, 0.26, "steel");
      ring3(id, q(0), ax, 1.2, 0.12, "steel");
    };
    tube("p4", Q4, 1.1, "steel");
    tube(
      "p4",
      [
        [-56, 212, BZ],
        [-59, 211.4, BZ],
        [BX, 208.6, BZ],
      ],
      1.24,
      "steel",
    );
    ring3("p4", [-55.6, 212, BZ], [1, 0, 0], 1.32, 0.26, "steel");
    ring3("p4", [BX, 207.6, BZ], [0, 1, 0], 1.32, 0.26, "steel");
    cyl("p4", [BX, 209, BZ], [BX, 161, BZ], 1.1, "steel");
    comp("p4", [BX, 160.2, BZ], [0, 1, 0]);
    cyl("hemp", [BX, 159.2, BZ], [BX, 160.2, BZ], 1.7, "hemp");
    cyl("p4", [BX, 157.6, BZ], [BX, 159.2, BZ], 1.9, "plast");
    cyl("buffer", [BX, 112, BZ], [BX, 154, BZ], 22, "white", undefined, undefined, 72);
    cyl("buffer", [BX, 154, BZ], [BX, 158, BZ], 22.3, "white", undefined, 20.5, 72);
    cyl("buffer", [BX, 108.6, BZ], [BX, 112, BZ], 20, "white", undefined, 22.3, 72);
    for (const y of [154, 112]) ring3("buffer", [BX, y, BZ], [0, 1, 0], 22.1, 0.3, "white");
    cyl("buffer", [BX, 108.2, BZ], [BX, 108.7, BZ], 8, "white", undefined, undefined, 48);
    cyl("buffer", [BX, 157.9, BZ], [BX, 158.3, BZ], 10, "white", undefined, undefined, 48);
    cyl("buffer", [BX + 16, 109.6, BZ + 6], [BX + 16, 110, BZ + 6], 1.4, "cyel");
    box("buffer", [BX, 133, -45], [26, 30, 3], "grey");
    const wrap = (id, cx, cz, R, a, y, w, h, W, H, f) => {
      const o = add(id, new T.CylinderGeometry(R, R, h, 28, 1, true, a - w / R / 2, w / R), "white"),
        c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const x = c.getContext("2d");
      f(x, W, H);
      const m = new T.CanvasTexture(c);
      m.encoding = T.sRGBEncoding;
      m.anisotropy = 8;
      o.material = new T.MeshStandardMaterial({ map: m, roughness: 0.55 });
      o.userData.base = o.material.color.clone();
      o.position.set(cx, y, cz);
      o.castShadow = false;
      return o;
    };
    wrap("buffer", BX, BZ, 22.06, 0.385, 144, 9.2, 3.1, 512, 172, (g, w, h) => {
      g.fillStyle = "#62676b";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#fff";
      g.font = "600 74px sans-serif";
      g.textBaseline = "middle";
      g.fillText("NIBE", 62, h / 2 + 4);
      g.font = "400 66px sans-serif";
      g.fillText("UKV", 300, h / 2 + 4);
    });
    tube("p5", Q5, 1.1, "steel");
    cyl("p5", [FX, 199, WZ], [FX, 22, WZ], 1.1, "steel");
    tube(
      "p5",
      [
        [FX, 22, WZ],
        [FX - 0.8, 18.4, WZ],
        [FX - 3.4, 16, WZ],
        [FX - 7, 15.4, WZ],
        [FX - 12, 15.4, WZ],
      ],
      1.1,
      "steel",
    );
    cyl("p5", [FX - 11.8, 15.4, WZ], [-158, 15.4, WZ], 1.1, "steel");
    for (const y of [164, 118, 66]) clip([FX, y, WZ - 1.2]);
    press("p5", [FX, 34, WZ], [0, 1, 0]);
    press("p5", [-84, 15.4, WZ], [1, 0, 0]);
    cyl("pbk", [BX, 106.6, BZ], [BX, 108.2, BZ], 1.9, "plast");
    cyl("hemp", [BX, 105.8, BZ], [BX, 106.6, BZ], 1.6, "hemp");
    hex("pb", [BX, 104, BZ], 2.1, 1.8, "brold");
    ball("pb", [BX, 102.6, BZ - 0.6], 1.8, "brold");
    cyl("pb", [BX, 102.6, BZ - 0.6], [BX, 100.4, BZ - 3], 1.5, "brold");
    hex("pb", [BX, 100.8, BZ - 2.6], 1.95, 1.5, "brold", [0, -0.7, -0.72]);
    tube(
      "pb",
      [
        [BX, 99.8, BZ - 3.6],
        [BX, 96.4, BZ - 9],
        [BX, 93.4, BZ - 16],
        [BX, 90.4, WZ + 1],
        [BX, 86, WZ],
      ],
      1.1,
      "steel",
    );
    cyl("pb", [RX, 88, WZ], [RX, 27, WZ], 1.1, "steel");
    tube(
      "pb",
      [
        [RX, 27, WZ],
        [RX - 0.8, 22.8, WZ],
        [RX - 3.4, 19.8, WZ],
        [RX - 7.4, 19, WZ],
        [RX - 12, 19, WZ],
      ],
      1.1,
      "steel",
    );
    cyl("pb", [RX - 11.8, 19, WZ], [-158, 19, WZ], 1.1, "steel");
    P.pbk = ["Connection below the buffer tank", "In the centre of the base."];
    for (const y of [88.4, 48]) clip([RX, y, WZ - 1.2]);
    press("pb", [-80, 19, WZ], [1, 0, 0]);
    const YZ = WZ + 7.4,
      BY = 80;
    for (const [x, id] of [
      [RX, "pb"],
      [FX, "p5"],
    ]) {
      cyl(id, [x, BY - 4, WZ], [x, BY + 4, WZ], 1.55, "brold");
      hex(id, [x, BY + 3.4, WZ], 1.95, 1.6, "brold");
      hex(id, [x, BY - 5, WZ], 1.95, 1.6, "brold");
      cyl(id, [x, BY, WZ], [x, BY, WZ + 4], 1.45, "brold");
      hex(id, [x, BY, WZ + 3], 1.95, 1.6, "brold", [0, 0, 1]);
    }
    hex("byp", [RX, BY, WZ + 4.8], 1.95, 1.5, "nick", [0, 0, 1]);
    cyl("byp", [RX, BY, WZ + 6], [RX, BY, YZ], 1.6, "nick");
    ball("byp", [RX, BY, YZ], 2, "nick");
    cyl("byp", [RX, BY, YZ], [RX, BY, YZ + 2.1], 1.45, "nick");
    cyl("byp", [RX, BY, YZ], [RX + 4.4, BY, YZ], 1.5, "nick");
    hex("byp", [RX + 4, BY, YZ], 2.05, 2.2, "nick", [1, 0, 0]);
    cyl("byp", [RX - 1.4, BY, YZ], [RX - 3, BY, YZ], 1.5, "nick", undefined, 1.15);
    cyl("byp2", [RX - 2.8, BY, YZ], [RX - 5.4, BY, YZ], 1.05, "nick");
    cyl("byp2", [RX - 4.4, BY, YZ], [RX - 8.4, BY, YZ], 1.85, "red", undefined, 1.5);
    for (const a of [0.8, 2.4, 3.9, 5.5]) {
      const o = box("byp2", [RX - 6.4, BY + Math.sin(a) * 1.62, YZ + Math.cos(a) * 1.62], [3.8, 0.25, 0.25], "red");
      o.rotation.x = -a;
    }
    cyl("byp2", [RX - 8.4, BY, YZ], [RX - 12.4, BY, YZ], 1.22, "red");
    box("byp2", [RX - 10.2, BY, YZ + 1.14], [3, 0.5, 0.2], "cblk");
    box("byp2", [RX - 8.9, BY, YZ + 1.25], [0.35, 0.44, 0.3], "cwhite");
    for (let i = 0; i < 5; i++) {
      const o = box("byp2", [RX - 8.8 - i * 0.52, BY + 0.72, YZ + 1], [0.07, 0.75, 0.06], "cwhite");
      o.rotation.x = -0.62;
    }
    Object.assign(P, {
      byp: [
        "Bypass between supply and return",
        "Type 222.010, with adjustable differential pressure. Lets water through when the zones close. It therefore gets cold too when cooling.",
        "bare",
      ],
      byp2: ["Bypass adjustment knob", "The white pointer in the slot shows the setting."],
    });
    const FXm = -35.8;
    cyl("byp", [RX + 6, BY, YZ], [FXm - 2.4, BY, YZ], 1.1, "steel");
    cyl("byp", [FXm + 2.4, BY, YZ], [FX, BY, YZ], 1.1, "steel");
    comp("byp", [FXm - 1.6, BY, YZ], [-1, 0, 0], 1.95);
    comp("byp", [FXm + 1.6, BY, YZ], [1, 0, 0], 1.95);
    cyl("byp", [FXm - 2, BY, YZ], [FXm + 2, BY, YZ], 1.45, "brold");
    ball("byp", [FX, BY, YZ], 1.7, "brold");
    comp("byp", [FX - 1.4, BY, YZ], [-1, 0, 0], 1.95);
    cyl("byp", [FX, BY, YZ], [FX, BY, WZ + 4], 1.45, "brold");
    cyl("vul", [FXm, BY, YZ], [FXm, BY, YZ + 3], 1.15, "brold");
    cyl("vul", [FXm, BY, YZ + 2.6], [FXm, BY, YZ + 6.4], 1.1, "nick");
    ball("vul", [FXm, BY, YZ + 4.4], 1.5, "nick");
    cyl("vul", [FXm - 1, BY, YZ + 4.4], [FXm - 3, BY, YZ + 4.4], 0.9, "red");
    box("vul", [FXm - 3.5, BY + 0.6, YZ + 4.4], [1.1, 6.4, 1.9], "red");
    for (let i = -3; i < 4; i++) box("vul", [FXm - 3.5, BY + 0.6 + i * 0.8, YZ + 5.4], [1.15, 0.22, 0.2], "cred");
    cyl("vul", [FXm + 1, BY, YZ + 4.6], [FXm + 3.4, BY, YZ + 4.6], 1.1, "nick", undefined, undefined, 10);
    cyl("vul", [FXm, BY - 0.2, YZ + 6], [FXm + 0.4, BY - 1.6, YZ + 8.4], 1.55, "cwhite", undefined, undefined, 10);
    cyl("vul", [FXm + 0.4, BY - 1.6, YZ + 8.4], [FXm + 0.9, BY - 3.6, YZ + 10.4], 0.95, "nick");
    tube(
      "vul",
      [
        [FXm + 0.9, BY - 3.6, YZ + 10.4],
        [-33, 70, YZ + 13],
        [-31.4, 48, YZ + 10],
        [-31, 24, YZ + 6],
        [-28, 6, YZ + 2],
        [-20, 1.4, YZ + 1],
        [0, 1.4, -35.4],
        [20, 1.4, -35],
        [34, 1.4, -33],
        [41, 1.4, -25],
        [36, 1.4, -15],
        [31.5, 4, -20],
        [29, 14, -28],
        [23, 34, -33],
        [16.6, 54, -35.4],
        [14.5, 66.4, -36.3],
      ],
      0.95,
      "hose",
    );
    // safety valve and riser
    tube(
      "st",
      [
        [-17.5, 170.5, -7],
        [-17.5, 160, -7],
        [-17.5, 146.6, -7],
      ],
      2.5,
      "foam",
    );
    box("st", [-18.2, 158, -4.55], [0.12, 23, 0.1], "plast");
    P.st = ["Riser behind the pump", "With factory insulation."];
    cyl("st", [-17.5, 145.6, -7], [-17.5, 146.8, -7], 1.4, "cu");
    ring3("kast", [-17.5, 171.6, -7], [0, 1, 0], 2.4, 0.35, "foam");
    cyl("veil", [-17.5, 171, -7], [-17.5, 173.4, -7], 1.4, "cu");
    hex("veil", [-17.5, 173.2, -7], 1.8, 1.6);
    cyl("hemp", [-17.5, 174.8, -7], [-17.5, 175.6, -7], 1.5, "hemp");
    cyl("veil", [-17.5, 175.6, -7], [-17.5, 181.5, -7], 1.75, "brass");
    ball("veil", [-17.5, 178, -7], 2.1, "brass");
    cyl("veil", [-17.5, 181.5, -7], [-17.5, 182.2, -7], 2.1, "cred");
    cyl("veil", [-17.5, 182.2, -7], [-17.5, 186.4, -7], 2.1, "red", undefined, 1.55, 12);
    cyl("veil", [-17.5, 178, -7], [-13.4, 178, -8], 1.1, "brass");
    {
      const n = V([0.971, 0, -0.237]),
        c = V([-13.6, 178, -7.95]),
        e = (k) => c.clone().addScaledVector(n, k).toArray();
      hex("veil", e(-0.9), 1.35, 1.1, "brass", n.toArray());
      cyl("veil", e(0), e(4.2), 0.72, "brass");
      for (let i = 0; i < 4; i++) cyl("veil", e(0.4 + i * 0.95), e(1.3 + i * 0.95), 1.08, "brass", undefined, 0.76, 32);
      cyl("veil", e(4.18), e(4.22), 0.5, "cblk");
    }
    cyl("veil", [-18.4, 178, -5], [-19.6, 178, -2.6], 1, "brass");
    {
      const n = V([-0.42, 0, 0.9]).normalize(),
        c = V([-20.2, 178, -1.6]);
      const e = (k) => c.clone().addScaledVector(n, k).toArray();
      cyl("veil", e(-1.4), e(1.6), 3.5, "plast", undefined, undefined, 48);
      ring3("veil", e(1.6), n.toArray(), 3.5, 0.22, "nick");
      const o = decal("veil", e(1.75), 6.8, 6.8, (g, w, h) => {
        const m = 128;
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(m, m, 126, 0, 7);
        g.fill();
        g.strokeStyle = "#1c4e9c";
        g.fillStyle = "#1c4e9c";
        g.lineWidth = 4;
        g.font = "600 26px sans-serif";
        g.textAlign = "center";
        for (let i = 0; i <= 20; i++) {
          const a = ((135 + i * 13.5) * Math.PI) / 180,
            l = i % 5 ? 100 : 90;
          g.beginPath();
          g.moveTo(m + Math.cos(a) * l, m + Math.sin(a) * l);
          g.lineTo(m + Math.cos(a) * 114, m + Math.sin(a) * 114);
          g.stroke();
          if (i % 5 === 0) g.fillText(i / 5, m + Math.cos(a) * 68, m + Math.sin(a) * 68 + 9);
        }
        g.fillText("bar", m, m + 62);
        const a = ((135 + 1.9 * 67.5) * Math.PI) / 180;
        g.strokeStyle = "#111";
        g.lineWidth = 7;
        g.beginPath();
        g.moveTo(m - Math.cos(a) * 30, m - Math.sin(a) * 30);
        g.lineTo(m + Math.cos(a) * 96, m + Math.sin(a) * 96);
        g.stroke();
        g.beginPath();
        g.arc(m, m, 9, 0, 7);
        g.fillStyle = "#111";
        g.fill();
      });
      o.lookAt(c.clone().addScaledVector(n, 60));
    }
    tube(
      "st",
      [
        [-17.5, 152, -7],
        [-11, 152, -7],
        [-5.5, 152, -8],
        [-3.4, 152, -11],
        [-3.2, 152, -13],
      ],
      2.05,
      "foam",
    );
    cyl("z2", [-3.2, 152, -13], [-3.2, 152, -14.4], 1.2, "cu");
    thr("z2", [-3.2, 152, -14.2], [0, 0, -1], 1.7, 2);
    hex("z2", [-3.2, 152, -14.8], 2.1, 1.8, "brass", [0, 0, -1]);
    ring3("z2", [-3.2, 152, -16.8], [0, 0, 1], 2, 0.3, "brass");
    // supply 5 inside
    tube(
      "r5",
      [
        [-11.5, 171, -21],
        [-11.5, 150, -21],
        [-11.5, 134, -21],
      ],
      2.3,
      "foam",
    );
    cyl("z2", [-9.4, 164, -21], [-8, 164, -21], 1.1, "cu");
    hex("z2", [-8.2, 164, -21], 2, 1.8, "brold", [1, 0, 0]);
    cyl("z2", [-6.4, 164, -21], [-5.5, 164, -21], 1.75, "brold");
    ring3("z2", [-5.4, 164, -21], [1, 0, 0], 1.9, 0.28, "brold");
    tube(
      "r5",
      [
        [-11.5, 136, -21],
        [-11.4, 132.5, -20.6],
        [-10.6, 131.4, -18],
        [-10, 131, -16.4],
      ],
      2.1,
      "foam",
    );
    hex("m5", [-10, 131, -16.6], 2.3, 1.7, "brass", [0.15, -0.06, 0.98]);
    cyl("m5", [-9.8, 130.9, -15], [-9.65, 130.8, -14], 1.9, "brass");
    // dirt separator
    const w9 = () =>
      tube(
        "bev",
        [
          [11.2, 150.8, -7.4],
          [11.4, 148.4, -6.6],
          [11.2, 145.6, -6.4],
          [12.4, 143.4, -5.2],
          [14.2, 142.6, -2],
          [14.2, 146, 1.6],
          [16, 151.4, -1.4],
          [21, 152, -3.4],
        ],
        0.2,
        "cblk",
      );
    cyl("filt", [-4, 149.4, 3], [-4, 163, 3], 4.1, "plast", undefined, undefined, 48);
    cyl("filt", [-4, 163, 3], [-4, 163.7, 3], 4.1, "plast", undefined, 3.4, 48);
    cyl("filt", [-4, 145, 3], [-4, 149, 3], 4.5, "plast", undefined, undefined, 48);
    cyl("filt", [-4, 149, 3], [-4, 149.6, 3], 5, "plast", undefined, 4.4, 48);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * 6.283;
      const o = box("filt", [-4 + Math.cos(a) * 4.65, 146.9, 3 + Math.sin(a) * 4.65], [0.5, 3.6, 0.55], "plast");
      o.rotation.y = -a;
    }
    ring3("filt", [-4, 145.2, 3], [0, 1, 0], 4.6, 0.25, "plast");
    hex("filt", [-4, 142.6, 3], 1.9, 2.2, "plast");
    box("filt", [-3.9, 157, 7.06], [0.1, 11, 0.1], "dark");
    cyl("ont", [-4, 163.5, 3], [-4, 164.9, 3], 1.45, "plast");
    cyl("ont", [-4, 164.9, 3], [-4, 166.24, 3], 2.5, "plast");
    cyl("ont", [-4, 166.36, 3], [-4, 167.25, 3], 2.75, "plast");
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * 6.283;
      box("ont", [-4 + Math.cos(a) * 2.75, 167.03, 3 + Math.sin(a) * 2.75], [0.22, 0.4, 0.22], "plast");
    }
    cyl("ont", [-4, 167.25, 3], [-4, 168.6, 3], 2, "plast");
    cyl("ont", [-4, 167.81, 4.6], [-4, 167.81, 5.2], 1.05, "plast");
    ring3("ont", [-4, 167.81, 5.2], [0, 0, 1], 0.8, 0.2, "dark");
    cyl("ont", [-4, 168.6, 3], [-4, 170.05, 3], 0.95, "grey");
    cyl("filt", [-4, 160.3, 1], [-4, 160.3, -3], 2.6, "plast");
    cyl("filt", [-4, 160.3, -3], [-4, 160.3, -5.6], 3.6, "plast", undefined, undefined, 40);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283;
      box("filt", [-4 + Math.cos(a) * 3.65, 160.3 + Math.sin(a) * 3.65, -4.3], [0.35, 0.35, 2.4], "plast");
    }
    cyl("filt", [-6.9, 160.3, -6.6], [-1.1, 160.3, -6.6], 2.1, "plast");
    for (const s of [-1, 1]) {
      const X = (k) => -4 + s * k,
        y = 160.3,
        z = -6.6;
      cyl("kr", [X(2.6), y, z], [X(3.3), y, z], 1.9, "nick");
      hex("kr", [X(3.2), y, z], 2.3, 2.2, "nick", [s, 0, 0]);
      cyl("kr", [X(5.4), y, z], [X(6.8), y, z], 1.55, "nick");
      hex("kr", [X(6.4), y, z], 1.7, 0.8, "nick", [s, 0, 0]);
      cyl("kr", [X(7.2), y, z], [X(11), y, z], 1.7, "nick");
      ball("kr", [X(8.8), y, z], 2.25, "nick", 1.1, 1, 1);
      cyl("kr", [X(8.8), y, z + 1.6], [X(8.8), y, z + 3.2], 0.75, "nick");
      thr("kr", [X(11), y, z], [s, 0, 0], 1.75, 3);
      hex("kr", [X(11.9), y, z], 2.1, 1.6, "brass", [s, 0, 0]);
      const h = z + 3.4;
      cyl("hend", [X(8.8), y, h - 0.4], [X(8.8), y, h + 0.5], 1.25, "blue");
      for (const t of [-1, 1]) {
        const a = box("hend", [X(8.8) + t * 2.4, y + 0.25, h + 0.2], [3, 1.5, 0.5], "blue");
        a.rotation.z = t * 0.12;
        const b = box("hend", [X(8.8) + t * 4.2, y + 0.55, h + 0.35], [1.2, 1.9, 0.5], "blue");
        b.rotation.z = t * 0.12;
      }
      cyl("hend", [X(8.8), y, h + 0.5], [X(8.8), y, h + 0.9], 0.75, "steel", undefined, undefined, 6);
      cyl("hend", [X(8.8), y, h + 0.9], [X(8.8), y, h + 1.3], 0.38, "brass");
    }
    P.hend = ["Handle", "Operates the valve."];
    cyl("kr", [-17.4, 160.3, -6.7], [-17, 160.3, -6.6], 1.2, "cu");
    cyl("kr", [-14.2, 160.3, -6.7], [-20, 160.3, -6.7], 1.15, "cu");
    cyl("kr", [9.4, 160.3, -6.6], [11, 160.3, -6.6], 1.15, "cu");
    // bend, sensor 26, flow meter
    tube(
      "bocht",
      [
        [10.2, 160.3, -6.6],
        [13, 160.2, -6.6],
        [14.8, 158.2, -6],
        [13.6, 154.6, -4],
        [9.4, 150.6, -1.4],
        [6.6, 146.8, -0.2],
        [6, 143, 0],
        [6, 139.6, 0],
      ],
      2.05,
      "foam",
    );
    const sens = (id, p, ry = 0) => {
      const g = (q, s, m, rz = 0) => {
        const v = V(q).applyAxisAngle(new T.Vector3(0, 1, 0), ry),
          o = box(id, [p[0] + v.x, p[1] + v.y, p[2] + v.z], s, m);
        o.rotation.y = ry;
        o.rotation.z = rz;
        return o;
      };
      g([0, 0, 2.2], [5, 5.4, 0.5], "foam");
      for (const t of [0, 1]) {
        const q = [0.35 - t * 0.3, 0.5 - t * 0.9, 3.5];
        g(q, [0.75, 0.62, 2.5], "conn");
        g([q[0], q[1], q[2] + 1.1], [0.5, 0.38, 0.5], "plast");
      }
    };
    sens("s26", [6, 142.4, 0], 0.12);
    cyl("deb", [6, 138.4, 0], [6, 139.8, 0], 2.3, "plast");
    ring3("deb", [6, 139.8, 0], [0, 1, 0], 2.15, 0.25, "plast");
    cyl("deb", [6, 136.6, 0], [6, 138.4, 0], 1.6, "plast", undefined, 2.2);
    cyl("deb", [6, 130.6, 0], [6, 136.6, 0], 1.6, "plast");
    cyl("deb", [6, 129, 0], [6, 130.6, 0], 2.1, "plast", undefined, 1.6);
    cyl("deb", [6, 127.6, 0], [6, 129, 0], 2.4, "plast");
    for (const y of [137.6, 127.2]) {
      box("klem", [7, y + 0.6, 2.3], [2.6, 0.25, 1.4], "steel");
      box("klem", [7, y - 0.1, 3], [2.6, 1.4, 0.2], "steel");
    }
    P.klem = ["Spring clip", "Holds the coupling in place. The water behind it is under pressure."];
    decal("deb", [6.1, 133.6, 1.66], 1.1, 4.2, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#8d9194";
      g.strokeStyle = "#8d9194";
      g.lineWidth = 14;
      g.save();
      g.translate(128, h * 0.34);
      g.rotate(-Math.PI / 2);
      g.font = "600 170px sans-serif";
      g.textAlign = "center";
      g.fillText("DN 20", -60, 60);
      g.restore();
      g.beginPath();
      g.moveTo(40, h * 0.78);
      g.lineTo(128, h * 0.95);
      g.lineTo(216, h * 0.78);
      g.closePath();
      g.stroke();
    });
    cyl("deb", [3, 132.4, 0.4], [6, 132.4, 0], 1.7, "plast");
    cyl("deb", [1.6, 132.4, 0.6], [3.2, 132.4, 0.4], 2, "plast");
    cyl("deb", [2.1, 132.4, 0.55], [2.6, 132.4, 0.5], 2.06, "conn");
    box("deb", [2, 134.7, 0.6], [2.8, 0.7, 1.4], "plast");
    box("deb", [1, 132.2, 1.2], [1.4, 1.7, 2], "conn");
    tube(
      "bocht3",
      [
        [6, 127.6, 0],
        [6.1, 125.2, -0.2],
        [8, 123.4, -0.6],
        [12, 123.2, -1.4],
        [16, 124, -2],
      ],
      2,
      "foam",
    );
    P.bocht3 = ["Pipe to the heat exchanger", "With factory insulation."];
    // heat exchanger and element
    {
      const h = new T.Shape(),
        w = 6.3,
        q = 14.6,
        k = 3.4;
      h.moveTo(-w + k, -q);
      h.lineTo(w - k, -q);
      h.quadraticCurveTo(w, -q, w, -q + k);
      h.lineTo(w, q - k);
      h.quadraticCurveTo(w, q, w - k, q);
      h.lineTo(-w + k, q);
      h.quadraticCurveTo(-w, q, -w, q - k);
      h.lineTo(-w, -q + k);
      h.quadraticCurveTo(-w, -q, -w + k, -q);
      const o = (z, d, s, m) => {
        const g = add(
          "wis",
          new T.ExtrudeGeometry(h, { depth: d, bevelSize: 0.5, bevelThickness: 0.5, bevelSegments: 4, curveSegments: 16 }),
          m,
        );
        g.position.set(21, 135.4, z);
        g.scale.set(s, s, 1);
      };
      o(-8, 4, 1.02, "plast");
      o(-3.4, 9.6, 1, "foam");
      o(6.6, 1.2, 0.9, "plast");
      box("wis", [21, 135.4, 8.4], [5.2, 22, 0.15], "foam");
    }
    decal(
      "wis",
      [14.35, 139, -1],
      1.6,
      5,
      (g, w, h) => {
        g.fillStyle = "#f4f4f2";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#222";
        for (let i = 0; i < 22; i++) g.fillRect(60, 240 + i * 18, 110, 4 + (i % 3) * 4);
      },
      0,
      -Math.PI / 2,
    );
    cyl("elem", [11, 121, -11], [11, 148.6, -11], 3.9, "foam", undefined, undefined, 40);
    cyl("elem", [11, 148.6, -11], [11, 150.8, -11], 3.9, "foam", undefined, 2.6, 40);
    cyl("elem", [11, 121, -11], [11, 125, -11], 4.05, "cblk", undefined, undefined, 40);
    cyl("elem", [11, 150.6, -11], [11, 153, -11], 1.2, "nick");
    hex("ont", [11, 153, -11], 1.2, 1.8, "brold");
    cyl("ont", [11, 154.8, -11], [11, 157, -11], 1.9, "brold");
    cyl("ont", [11, 157, -11], [11, 158.2, -11], 2.2, "brold");
    cyl("ont", [11, 158.2, -11], [11, 160.6, -11], 1.8, "brold");
    cyl("ont", [11, 159.4, -9.4], [11, 159.4, -8.9], 0.8, "plast");
    cyl("ont", [11, 160.6, -11], [11, 161.6, -11], 0.6, "brold");
    decal(
      "elem",
      [9.2, 139, -7.45],
      3,
      8,
      (g, w, h) => {
        g.fillStyle = "#d9dbdc";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#333";
        for (let i = 0; i < 9; i++) g.fillRect(30 + i * 20, 40, 6, 380);
        g.fillRect(60, 520, 120, 110);
        g.fillStyle = "#d9dbdc";
        for (let i = 0; i < 40; i++) g.fillRect(64 + rnd() * 104, 524 + rnd() * 96, 11, 11);
      },
      0,
      -0.45,
    );
    P.bev = [
      "Overheating protection sensor",
      "Probable: a thin cable runs under this loose patch on top of the element. It would then belong to the reset button, number 24.",
    ];
    {
      const o = box("bev", [11, 151.6, -8.4], [5, 0.6, 4.4], "foam");
      o.rotation.x = 0.3;
      o.rotation.y = 0.12;
    }
    w9();
    hex("moer", [16.6, 149, -7], 1.9, 1.5, "brass", [-0.75, 0, -0.66]);
    P.moer = ["Nut between heat exchanger and element", "Brass, just after the heat exchanger.", "bare"];
    tube(
      "elem",
      [
        [18.5, 149, -5.4],
        [17, 149, -6.6],
      ],
      1.6,
      "foam",
    );
    tube(
      "elem",
      [
        [15.4, 149, -8.2],
        [13.6, 149, -9.6],
        [12, 148, -10.6],
      ],
      2.3,
      "foam",
    );
    tube(
      "r5",
      [
        [3.7, 136, -15.5],
        [2, 135.6, -16.5],
        [-2, 131.4, -18],
        [-6, 129.6, -19.6],
        [-9.6, 130.6, -20.6],
        [-11.5, 134, -21],
      ],
      2.1,
      "foam",
    );
    sens("s25", [1.6, 135.8, -16.2], -0.15);
    // refrigerant
    for (const [id, x, z, r, q] of [
      ["g10", 21.5, -4, 1.6, 3.4],
      ["g11", 25, -11, 1.05, 3.1],
    ]) {
      tube(
        "kl",
        [
          [x - 1, 150, z],
          [x - 0.6, 158, z],
          [x, 163, z],
          [x, 171, z],
        ],
        r + 1,
        "foam",
      );
      ring3("kast", [x, 171.9, z], [0, 1, 0], q - 0.4, 0.55, "plast");
      cyl(id, [x, 171, z], [x, 173, z], r * 0.62, "cu");
      cyl(id, [x, 172.6, z], [x, 173.2, z], r * 0.95, "brold");
      hex(id, [x, 173, z], r * 1.18, 2.6, "brold");
      thr(id, [x, 175.8, z], [0, 1, 0], r * 0.95, 2);
      hex(id, [x, 176.2, z], r * 1.34, 3.2);
      cyl(id, [x, 179.4, z], [x, 180.2, z], r * 0.95, "brass");
      thr(id, [x, 179.5, z], [0, 1, 0], r * 0.95, 2);
      hex(id, [x, 180.1, z], r * 1.12, 1.5);
      cyl(id, [x, 181.6, z], [x, 182.8, z], r * 1.1, "brass", undefined, r * 0.75);
      cyl(id, [x, 182.4, z], [x, 186.4, z], r * 0.55, "cu");
    }
    tube(
      "kl",
      [
        [21.5, 185, -4],
        [21.5, 196, -5],
        [19.6, 205, -9],
        [14.6, 208.6, -17],
        [9.4, 206, -29],
        [6.4, 197, -38.4],
        [5, 187, -43],
        [5, 178, -44],
      ],
      2.1,
      "wfoam",
    );
    tube(
      "kl",
      [
        [25, 185, -11],
        [25, 195, -12.5],
        [22.6, 203, -17],
        [16.4, 205.4, -23],
        [12, 202, -32],
        [9.6, 193, -40],
        [8.9, 184, -43.4],
        [8.9, 177, -44],
      ],
      1.6,
      "wfoam",
    );
    box("kl", [6.9, 105.5, -47.5], [10.4, 149, 0.3], "duct");
    box("kl", [6.9, 107, -42], [10.4, 146, 0.4], "duct");
    box("kl", [1.9, 105.5, -44.7], [0.4, 149, 5.5], "duct");
    box("kl", [11.9, 107, -44.7], [0.4, 146, 5.5], "duct");
    box("kl", [11.9, 27.5, -46], [0.4, 13, 2.9], "duct");
    tube(
      "kl",
      [
        [4.5, 44, -44.2],
        [4.5, 35.4, -44.2],
        [3.9, 31.8, -44.6],
        [1.6, 29.2, -45.4],
        [-2, 28.3, -45.8],
        [-5.4, 28.2, -45.9],
      ],
      1.4,
      "wfoam",
    );
    tube(
      "kl",
      [
        [9, 44, -44.2],
        [9, 31.4, -44.2],
        [8.4, 27.6, -44.6],
        [6.2, 25, -45.4],
        [3, 24.1, -45.8],
        [-0.4, 24, -45.9],
      ],
      1.4,
      "wfoam",
    );
    P.c27 = [
      "Condensing sensor, part 27",
      "Probably under this loose piece of insulation on the thin refrigerant line. That position matches figure 7.",
    ];
    cyl("c27", [24.5, 156.6, -11], [24.9, 161.4, -11], 2.55, "foam");
    {
      const o = box("c27", [25.6, 160.4, -8.5], [2.2, 2.6, 0.4], "foam");
      o.rotation.y = 0.35;
    }
    ring3("dr", [20.7, 156.4, -4], [0.15, 1, 0], 2.65, 0.16, "cblk");
    // tap water
    for (const [x, z] of [
      [10, -18],
      [16.5, -13],
    ]) {
      cyl("tap", [x, 171.4, z], [x, 173.4, z], 1.7, "brold");
      cyl("hemp", [x, 173.4, z], [x, 174, z], 1.6, "hemp");
      cyl("tap", [x, 174, z], [x, 176.8, z], 1.9, "brass");
      ball("tap", [x, 176.8, z], 1.75, "brass");
      const e = z < -15 ? 14.5 : 21.5,
        d = V([e - x, 0, -41 - z]).normalize(),
        q = (k) => [x + d.x * k, 176.8, z + d.z * k];
      cyl("tap", q(0), q(3), 1.2, "brass");
      hex("tap", q(2.6), 1.7, 1.4, "brass", d.toArray());
      const n = q(V([e - x, 0, -41 - z]).length());
      tube(
        "tap",
        [q(4), q(8), [n[0] - d.x * 7, 176.4, n[2] - d.z * 7], [n[0] - d.x * 2.4, 174.4, n[2] - d.z * 2.4], [e, 170, -41], [e, 164, -41.4]],
        0.78,
        "cu",
      );
      cyl("tap", [e, 164, -41.4], [e, e < 20 ? 16 : 12.8, -41.4], 0.78, "cu");
      cyl("beugel", [e, 118, -41.4], [e, 120.4, -41.4], 1.1, "zinc");
    }
    cyl("ink", [14.5, 136, -41.4], [14.5, 149, -41.4], 1.15, "brold");
    for (const y of [135.4, 148.4]) hex("ink", [14.5, y, -41.4], 1.55, 1.6, "brold");
    cyl("ink", [14.5, 142.6, -41.4], [14.5, 142.6, -36], 1.35, "brold");
    cyl("ink", [14.5, 142.6, -36.4], [14.5, 142.6, -32], 1.75, "green", undefined, 1.65);
    box("ink", [14.5, 144.1, -33.6], [0.7, 0.5, 1.6], "cblk");
    cyl("ink", [14.5, 142, -38], [14.5, 137.4, -34.8], 0.9, "brold");
    cyl("ink", [14.5, 134.6, -34.8], [14.5, 137.6, -34.8], 1.5, "plast", undefined, 1.9);
    cyl("ink", [14.5, 142.6, -41.4], [17, 142.6, -41.4], 0.9, "brold");
    cyl("ink", [17, 142.6, -41.4], [18, 142.6, -41.4], 1.05, "plast");
    tube(
      "ink",
      [
        [14.5, 134.8, -34.8],
        [14.5, 124, -34.8],
        [15.6, 121, -35.2],
        [21, 116.4, -36.4],
        [26, 112, -39.2],
        [28, 107, -41.4],
        [28, 70, -41.4],
      ],
      0.78,
      "cu",
    );
    for (const p of [
      [14.7, 122.6, -35],
      [25, 113, -38.6],
    ])
      ring3("ink", p, [0.3, -0.8, -0.4], 0.85, 0.2, "cu");
    P.ink = ["Safety group, cold water inlet", "Connections for tap water."];
    box("beugel", [18, 119.2, -43.6], [9, 1.6, 0.5], "zinc");
    for (const x of [14.5, 21.5]) box("beugel", [x + 1.3, 119.2, -43], [0.4, 1.6, 3.4], "zinc");
    ring3("sbl", [2.4, 113.4, 0.5], [0, 1, 0], 1.7, 0.5, "cblue");
    ring3("sro", [-1.6, 113.4, 6], [0, 1, 0], 1.9, 0.5, "cred");
    P.sbl = P.sro = P.tap;
    Object.assign(P, {
      pvc: ["Drain with trap", "Catches the water from the safety group."],
      kraan: [
        "Tap with filling hose",
        "Used to top up the heating water through the fill valve below the buffer tank. Disconnect the hose after filling.",
      ],
    });
    cyl("pvc", [28, 76, -41.4], [28, 22, -41.4], 2.5, "grey");
    cyl("pvc", [28, 76.05, -41.4], [28, 76.15, -41.4], 2.1, "cblk");
    cyl("pvc", [28, 28, -41.4], [28, 22, -41.4], 2.9, "grey");
    tube(
      "pvc",
      [
        [28, 24, -41.4],
        [28, 14, -41.4],
        [29.4, 10.6, -41.4],
        [32, 10.6, -41.4],
        [33.4, 14, -41.4],
        [33.6, 19, -41.4],
        [35.4, 22.6, -41.4],
        [38.6, 22.6, -41.4],
        [40.2, 19, -41.4],
        [40.2, 9, -41.4],
        [39.4, 6, -41.8],
        [37, 4.6, -42.3],
        [33, 4, -42.5],
      ],
      2.15,
      "grey",
    );

    cyl("kraan", [14.5, 80, -41.4], [14.5, 72.6, -41.4], 1.3, "brass");
    cyl("kraan", [14.5, 76, -41.4], [14.5, 76, -37], 1.05, "nick");
    cyl("kraan", [14.5, 76.4, -37.2], [14.5, 76.4, -34.6], 2.7, "cblk", undefined, 2.2, 3);
    cyl("kraan", [14.5, 76.4, -34.6], [14.5, 76.4, -34.4], 0.9, "cblue");
    cyl("kraan", [14.5, 75.6, -38], [14.5, 70.8, -37], 0.85, "nick");
    cyl("kraan", [14.5, 71.2, -37], [14.5, 68.8, -36.6], 1.75, "cwhite", undefined, undefined, 12);
    cyl("kraan", [14.5, 68.8, -36.6], [14.5, 65.6, -36.2], 0.95, "nick");
    for (const [x, z, pts, f] of [
      [
        2.4,
        0.5,
        [
          [2.4, 118, 0.5],
          [1.6, 121, -1.6],
          [0.4, 123, -3.6],
        ],
        [
          [-0.2, 124, -4.6],
          [-2.4, 129, -9],
          [-3.4, 137, -13],
          [-2, 147, -16],
          [4, 159, -18],
          [10, 170.6, -18],
        ],
      ],
      [
        -1.6,
        6,
        [
          [-1.6, 118, 6],
          [-0.6, 120.4, 5.4],
          [1.8, 121, 4.4],
        ],
        [
          [2.8, 121, 4],
          [7, 121, 1],
          [12, 121.6, -6],
          [16, 126, -13],
          [17, 146, -16],
          [16.5, 170.6, -13],
        ],
      ],
    ]) {
      hex("tap", [x, 114, z], 1.6, 1.8);
      cyl("tap", [x, 115.6, z], [x, 118, z], 0.95, "nick");
      tube("tap", pts, 0.95, "nick");
      const a = pts[2],
        b = f[0];
      cyl(
        "tap",
        a,
        b.map((v, i) => a[i] + (v - a[i]) * 1.3),
        1.35,
        "nick",
      );
      tube("tap", f, 1.85, "foam");
    }
    // hydraulic block, pump, hoses
    box("blok", [-22, 133, -5], [7, 17, 12], "plast");
    cyl("blok", [-22, 141.4, -1.6], [-22, 144.4, -1.6], 2.5, "plast");
    cyl("blok", [-22, 144.4, -1.6], [-22, 146, -1.6], 2.9, "brass", undefined, undefined, 40);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * 6.283;
      const o = box("blok", [-22 + Math.cos(a) * 2.9, 145.2, -1.6 + Math.sin(a) * 2.9], [0.14, 1.5, 0.24], "brass");
      o.rotation.y = -a;
    }
    cyl("blok", [-21.4, 146, -0.3], [-21.4, 146.6, -0.3], 0.95, "brass");
    cyl("blok", [-21.4, 146.5, -0.3], [-21.4, 147.9, -0.3], 0.7, "plast");
    for (const [y, z, q] of [
      [137, 3.2, 1.7],
      [130.4, 3.2, 1.4],
    ]) {
      cyl("blok", [-23, y, z - 2], [-23.4, y, z + 1.4], q, "plast");
      ring3("blok", [-23.4, y, z + 1.4], [-0.1, 0, 1], q - 0.25, 0.3, "plast");
      cyl("blok", [-23.4, y, z + 1.3], [-23.42, y, z + 1.42], q - 0.5, "cblk");
    }
    box("blok", [-23.2, 140.4, 3.4], [2.6, 2, 2.4], "plast");
    cyl("blok", [-17.5, 142, -7], [-17.5, 145.8, -7], 1.9, "plast");
    box("blok", [-17.5, 144.4, -7], [4.6, 1, 3.4], "plast");
    ring3("blok", [-15, 144.4, -6], [0, 1, 0], 1, 0.14, "steel");
    cyl("blok", [-18.6, 134.6, -3.4], [-15.6, 134.6, -3.4], 4.4, "plast", undefined, undefined, 40);
    cyl("blok", [-15.6, 134.6, -3.4], [-9.6, 134.6, -3.4], 3.9, "alu", undefined, undefined, 40);
    cyl("blok", [-9.6, 134.6, -3.4], [-8.9, 134.6, -3.4], 3.9, "alu", undefined, 3.3, 40);
    decal(
      "blok",
      [-8.85, 134.6, -3.4],
      6.4,
      6.4,
      (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.fillStyle = "#17181a";
        g.beginPath();
        g.arc(128, 128, 127, 0, 7);
        g.fill();
        g.fillStyle = "#d8dadb";
        g.font = "600 24px sans-serif";
        g.textAlign = "center";
        g.fillText("UPM2 15-70", 128, 62);
        g.font = "18px sans-serif";
        g.fillText("230 V  IP44", 128, 206);
        g.fillStyle = "#a9acad";
        g.beginPath();
        g.arc(128, 128, 33, 0, 7);
        g.fill();
        g.strokeStyle = "#5b5e60";
        g.lineWidth = 6;
        g.beginPath();
        g.moveTo(108, 148);
        g.lineTo(148, 108);
        g.stroke();
      },
      0,
      Math.PI / 2,
    );
    box("blok", [-13.2, 132.8, 3.8], [8, 11, 5.6], "plast");
    box("blok", [-13.2, 132.8, 6.7], [7.4, 10.2, 0.5], "cblk");
    ring3("blok", [-13.2, 132.2, 7], [0, 0, 1], 2.7, 0.35, "plast");
    cyl("blok", [-13.2, 132.2, 6.9], [-13.2, 132.2, 7], 2.5, "cblk", undefined, undefined, 40);
    decal(
      "blok",
      [-13.2, 138.36, 4],
      5,
      1.5,
      (g, w, h) => {
        g.fillStyle = "#fff";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#111";
        for (let x = 24; x < 232; x += 5 + rnd() * 6) g.fillRect(x, 10, 2 + rnd() * 3, 42);
      },
      -Math.PI / 2,
    );
    cyl("blok", [-13.2, 137.6, 6.8], [-13.2, 137.6, 7.2], 0.5, "dark");
    cyl("slx", [-21.8, 140.6, -5.9], [-21.8, 143.6, -5.9], 1.35, "plast");
    ring3("slx", [-21.8, 143, -5.9], [0, 1, 0], 1.5, 0.13, "steel");
    tube(
      "slx",
      [
        [-21.8, 142.6, -5.9],
        [-21.8, 145.6, -5.9],
        [-21.4, 147.6, -5],
        [-20.4, 148.3, -3.4],
        [-19.4, 147.8, -1.8],
      ],
      0.8,
      "nick",
    );
    cyl("slx", [-19.7, 148, -2.3], [-18.7, 146.8, -0.4], 1.15, "nick");
    P.slx = ["Hose to the expansion vessel", "Runs from the hydraulic block to the vessel behind the electrical box."];
    tube(
      "sl",
      [
        [-18.2, 128.3, 9],
        [-15.8, 126.2, 12],
        [-12.8, 122.8, 17],
        [-10.6, 119, 25],
        [-9.6, 111, 31.6],
        [-13, 97, 32.4],
        [-18, 80, 33],
        [-20.6, 60, 30.6],
      ],
      2.3,
      "foam",
    );
    tube(
      "sl",
      [
        [-9.7, 130.8, -14],
        [-8, 128.6, -7],
        [-5.8, 124.4, 4],
        [-4.2, 120.8, 14],
        [-3, 118.6, 24],
        [-2.8, 111, 31.6],
        [-4, 96, 32.6],
        [-6.4, 78, 32.2],
        [-6.9, 62.6, 31.8],
      ],
      2.3,
      "foam",
    );
    hex("sl", [-20.8, 56.4, 30.4], 2, 3.4, "brass");
    {
      const h = new T.Shape();
      h.moveTo(-4.6, 0);
      h.lineTo(4.6, 0);
      h.lineTo(3.8, -8);
      h.quadraticCurveTo(2.6, -14, 0, -14);
      h.quadraticCurveTo(-2.6, -14, -3.8, -8);
      h.lineTo(-4.6, 0);
      const o = add("vatk", new T.ExtrudeGeometry(h, { depth: 9, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 2 }), "foam");
      o.position.set(-20.4, 58.6, 25.4);
      o.rotation.y = -0.5;
    }
    cyl("sl", [-6.9, 63, 31.8], [-7, 58.4, 31.8], 1.55, "nick", undefined, undefined, 32);
    ring3("sl", [-7, 58.6, 31.8], [0, 1, 0], 1.5, 0.2, "nick");
    tube(
      "sl",
      [
        [-7, 58.6, 31.8],
        [-7, 55.2, 31.6],
        [-6.4, 53.6, 30.8],
        [-5.4, 53.2, 29.4],
      ],
      1.05,
      "nick",
    );
    hex("sl", [-5.7, 53.2, 29.8], 1.9, 1.7, "nick", [0.35, 0, -0.94]);
    {
      const n = V([-0.46, 0, 0.89]).normalize(),
        c = V([-20.4, 52.6, 30]),
        e = (k) => c.clone().addScaledVector(n, k).toArray();
      cyl("sl", e(-11), e(0), 1.5, "brass");
      hex("sl", e(-6.6), 2.7, 2.6, "brass", n.toArray());
      cyl("sl", [-20.6, 58, 30.4], e(0), 1.5, "brass");
      ball("sl", e(0), 1.7, "brass");
    }
    for (const [a, w] of [
      [-0.62, 0.44],
      [-0.2, 0.44],
      [-0.41, 0.42],
    ]) {
      if (a === -0.41) {
        const o = add("isp", new T.CylinderGeometry(29.5, 29.5, 9, 20, 1, true, a - w / 2, w), "grey");
        o.position.y = 52.8;
      } else {
        const p = [Math.sin(a) * 28.2, 53, Math.cos(a) * 28.2],
          q = [Math.sin(a) * 29.6, 53, Math.cos(a) * 29.6];
        cyl("isp", p, q, 6.6, "grey", undefined, undefined, 40);
        cyl("isp", q, [q[0] * 1.003, 53, q[2] * 1.003], 4.9, "cblk", undefined, undefined, 40);
      }
    }
    P.isp = ["Connections on the tank", "The two hoses enter the hot water tank here."];
    P.afk = ["Drain valve, part 20", "Behind the black cap, at the bottom left of the hot water tank."];
    P.vatk = ["Connection on the hot water tank", "Insulated with this block. The hose from the hydraulic block enters the tank here."];
    cyl("afk", [-16.6, 27, 22], [-19.6, 26.4, 30.6], 3.3, "plast", undefined, undefined, 36);
    ring3("afk", [-16.9, 27, 23.4], [-0.33, -0.07, 0.94], 3.6, 0.4, "plast");
    {
      const lab = (a, y, w, h, W, H, f) => {
        const g = new T.CylinderGeometry(29.16, 29.16, h, 24, 1, true, a - w / 58, w / 29),
          o = add("boiler", g, "white"),
          c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        const x = c.getContext("2d");
        x.fillStyle = "#fafafa";
        x.fillRect(0, 0, W, H);
        x.fillStyle = "#1a1a1a";
        f(x);
        const m = new T.CanvasTexture(c);
        m.encoding = T.sRGBEncoding;
        m.anisotropy = 8;
        o.material = new T.MeshStandardMaterial({ map: m, roughness: 0.6 });
        o.position.y = y;
        o.castShadow = false;
      };
      const bar = (g, x, y, w, h) => {
        g.fillStyle = "#1a1a1a";
        for (let i = x; i < x + w; i += 3 + rnd() * 6) g.fillRect(i, y, 1 + rnd() * 3, h);
      };
      lab(0.1, 82, 15.6, 16, 512, 524, (g) => {
        g.font = "600 40px sans-serif";
        g.fillText("Tank 190 L", 30, 110);
        bar(g, 30, 330, 130, 130);
        g.fillRect(360, 60, 100, 100);
        g.fillStyle = "#fafafa";
        for (let i = 0; i < 70; i++) g.fillRect(362 + rnd() * 92, 62 + rnd() * 92, 8, 8);
      });
      lab(-0.48, 54.6, 20.8, 10.6, 512, 262, (g) => {
        g.font = "600 22px sans-serif";
        g.fillText("Module 023 011", 280, 44);
        g.strokeStyle = "#333";
        g.lineWidth = 2;
        for (let i = 0; i < 7; i++) {
          g.beginPath();
          g.moveTo(16, 20 + i * 32);
          g.lineTo(255, 20 + i * 32);
          g.stroke();
        }
        for (const x of [16, 130, 172, 214, 255]) {
          g.beginPath();
          g.moveTo(x, 20);
          g.lineTo(x, 212);
          g.stroke();
        }
        bar(g, 430, 120, 60, 100);
      });
      lab(-0.02, 46.6, 15, 5.6, 512, 192, (g) => {
        bar(g, 30, 80, 220, 70);
        g.font = "600 26px sans-serif";
        g.fillText("190 L", 300, 150);
      });
    }
    P.r22 = ["Electric heating element, hot water, part 22", "Drawn without its cover. Carries 230 V."];
    P.s28 = ["Hot water sensor, part 28", "The black cable goes through the hole into the tank."];
    {
      const X = 0.6,
        Y = 31.6,
        h = new T.Shape(),
        q = new T.Path();
      h.absarc(0, 0, 10.4, 0, 6.2832);
      q.absarc(0, 0, 9.5, 0, 6.2832);
      h.holes.push(q);
      const o = add("r22", new T.ExtrudeGeometry(h, { depth: 4.4, bevelEnabled: false, curveSegments: 48 }), "white");
      o.position.set(X, Y, 28);
      const f = (x, y, a, b, r0, m, k) => cyl("r22", [X + x, Y + y, a], [X + x, Y + y, b], r0, m, undefined, k, 48);
      f(0, 0, 28, 29.2, 9.5, "grey");
      f(0.2, 0.4, 29, 29.6, 8.4, "dark");
      ring3("r22", [X + 0.2, Y + 0.4, 29.6], [0, 0, 1], 5, 0.25, "dark");
      f(0.2, 0.4, 29.5, 29.9, 4.9, "dark", 4.4);
      for (let i = 0; i < 6; i++) {
        const a = i * 1.0472,
          x = X + 0.2 + Math.cos(a) * 7,
          y = Y + 0.4 + Math.sin(a) * 7;
        cyl("r22", [x, y, 29.5], [x, y, 29.8], 0.95, "steel");
        hex("r22", [x, y, 29.8], 0.75, 0.6, "steel", [0, 0, 1]);
        cyl("r22", [x, y, 30.3], [x, y, 31], 0.36, "steel");
      }
      f(1.1, -1.8, 29.8, 32, 2.75, "conn");
      f(2.2, -2, 32, 32.15, 1.05, "white");
      f(2.2, -2, 32.1, 32.4, 0.75, "cblk");
      for (const [x, y, sx, sy] of [
        [-2.6, -1.5, 2.4, 1.1],
        [0.9, -5.2, 1.1, 2.4],
      ])
        box("r22", [X + x, Y + y, 31.2], [sx, sy, 1], "conn");
      tube(
        "r22",
        [
          [X - 3.6, Y - 1.8, 31.2],
          [X - 2.4, Y - 3, 32],
          [X + 1, Y - 4, 32.4],
          [X + 4, Y - 5.4, 31.6],
        ],
        0.2,
        "cblue",
      );
      tube(
        "r22",
        [
          [X + 0.9, Y - 6.3, 31.2],
          [X + 2.6, Y - 5.8, 32],
          [X + 3.4, Y - 3.6, 32],
          [X + 5, Y - 4.4, 31.4],
          [X + 4.4, Y - 6, 31.2],
        ],
        0.2,
        "cred",
      );
      cyl("s28", [X + 2, Y + 1.6, 29.7], [X + 2, Y + 1.6, 30.05], 0.75, "cblk");
      tube(
        "s28",
        [
          [X + 2, Y + 1.6, 29.8],
          [X + 2.6, Y + 1.4, 31.6],
          [X + 4, Y - 1, 32.2],
          [X + 3.6, Y - 5, 32],
          [X + 1, Y - 7.6, 31.6],
          [X - 4, Y - 6.6, 31.4],
          [X - 8, Y - 2.6, 31.4],
          [X - 8.6, Y + 3, 32],
        ],
        0.26,
        "cblk",
      );
    }
    P.elk = ["230 V junction box", "Only open when all circuits are switched off."];
    P.zij = ["Side plate with guide", "The electrical box tilts in this plate."];
    box("elk", [19.8, 105, 31.4], [18.4, 30, 7], "zinc");
    decal("elk", [19.4, 111.6, 34.96], 12.6, 13.4, (g, w, h) => {
      g.fillStyle = "#fafafa";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "#111";
      g.lineWidth = w * 0.03;
      g.beginPath();
      g.moveTo(w * 0.5, h * 0.15);
      g.lineTo(w * 0.85, h * 0.8);
      g.lineTo(w * 0.15, h * 0.8);
      g.closePath();
      g.stroke();
      g.beginPath();
      g.moveTo(w * 0.54, h * 0.32);
      g.lineTo(w * 0.43, h * 0.54);
      g.lineTo(w * 0.56, h * 0.54);
      g.lineTo(w * 0.46, h * 0.73);
      g.stroke();
    });
    P.klm = [
      "Low-voltage terminal block",
      "According to fig. 32 of the manual. Sensors 25 and 26 are not connected here: they go to X3 on the control board.",
    ];
    box("klm", [-24, 105.6, 28.6], [11, 17, 1], "zinc");
    for (let i = 0; i < 12; i++) {
      box("klm", [-28.8 + i * 0.87, 108, 30.2], [0.8, 4.6, 2.6], i % 2 ? "orange" : "grey");
      box("klm", [-28.8 + i * 0.87, 107.4, 31.7], [0.5, 1.6, 0.5], "conn");
    }
    box("kast", [0, 117.6, 30.6], [58, 3, 2], "dark");
    // wiring
    P.dr = ["Wiring", "Cables for the sensors, pump and controls."];
    const w = (c, r, ...p) => tube("dr", p, r, c);
    for (const [c, k] of [
      ["cred", 0],
      ["cred", 0.5],
      ["cblue", 1],
      ["cyel", -0.55],
    ])
      w(
        c,
        0.3,
        [10 + k, 167, -1.2],
        [13, 167.8 + k * 0.3, -1.2],
        [16.5 + k, 166.6, -1.4],
        [18.6 + k, 161, -0.6],
        [21 + k, 155, -0.5],
        [24.4 + k, 153.4, -0.8],
        [27.4 + k * 0.5, 153.4, -2.6 - k * 0.4],
        [28.6, 150.6, -4.6 - k * 0.7],
        [28.7, 145, -6 - k * 0.7],
        [28.7, 126, -6 - k * 0.7],
      );
    w("cred", 0.32, [10, 167, -1.6], [6, 163.4, -1.6], [2.6, 161.8, -1.4], [1.6, 163.6, -1.2], [2.6, 165.8, -1.2], [4.4, 166.4, -0.6]);
    w("cblue", 0.32, [10, 166.6, -1.9], [6, 164.4, -2], [2.4, 165, -1.8], [4.4, 166.9, -0.8]);
    for (const [x, y] of [
      [17.4, 164.6],
      [20.2, 157.2],
    ])
      ring3("dr", [x, y, -0.7], [0.4, -1, 0], 0.95, 0.16, "cwhite");
    w("cblk", 0.55, [15, 168, -3], [17.6, 163, -3], [20.6, 156, -3.6], [24, 150.8, -5]);
    w(
      "cred",
      0.12,
      [6.2, 142, 4.6],
      [5.2, 140.6, 5.2],
      [6.6, 138.4, 3.4],
      [9.4, 133.6, 0.4],
      [11.6, 130, -0.6],
      [12.8, 126, 1.4],
      [11.5, 123.5, 3.2],
    );
    w(
      "cblk",
      0.12,
      [6.4, 142.6, 4.6],
      [5.6, 140.9, 5],
      [6.9, 138.3, 3.3],
      [9.7, 133.5, 0.6],
      [12, 129.8, -0.4],
      [13.2, 126, 1.7],
      [11.6, 123.6, 3.5],
    );
    w(
      "cred",
      0.12,
      [1, 135.5, -12.4],
      [-0.6, 134.4, -11.6],
      [-0.6, 131, -8.6],
      [0.6, 126, -4.4],
      [2.8, 121.9, 0],
      [6.6, 121, 3],
      [9.6, 121.9, 3.6],
      [11.2, 123.1, 3.4],
    );
    w(
      "cdr",
      0.12,
      [1.8, 136.3, -12.2],
      [0.3, 135.4, -11],
      [0, 131.2, -8],
      [1.1, 126.2, -3.9],
      [3.1, 122.3, 0.5],
      [6.7, 121.4, 3.4],
      [9.6, 122.3, 3.9],
      [11.2, 123.3, 3.6],
    );
    for (const [c, k] of [
      ["cyel", 0],
      ["cred", 0.24],
      ["cblue", -0.24],
    ])
      w(
        c,
        0.13,
        [1, 131.6 + k, 2.2],
        [2.2, 129.4 + k, 3],
        [5.6, 129.2 + k, 3],
        [8.4, 131 + k, 2.4],
        [11, 133.4 + k, 1.6],
        [13, 131.2 + k, 1],
        [13.6 + k, 126.4, 2],
        [11.7 + k * 0.4, 123.8, 3.4],
      );
    for (const k of [0, 1.3])
      w(
        "cgrey",
        0.55,
        [18.4 - k * 0.5, 123.2 + k, -20.3 - k * 0.4],
        [16.4 - k * 0.4, 124.6 + k * 0.4, -16.6],
        [10, 126.4, -9.4 + k * 0.5],
        [4, 127.6, -4 + k],
        [-1, 124.4, 2 + k],
        [-4.6 + k, 120.4, 9],
        [-7.4 + k, 119.6, 16],
        [-9 + k, 117, 25],
      );
    w(
      "cblk",
      0.75,
      [4, 117, 31],
      [7.6, 108, 31],
      [7.4, 92, 30.4],
      [7, 74, 30.4],
      [8.6, 58, 30.4],
      [8.8, 50, 30.4],
      [3, 44.4, 31],
      [-6, 42.4, 31.2],
      [-10.6, 38, 31],
      [-8.6, 34.4, 31.4],
    );
    for (const y of [93, 53]) box("dr", [y > 60 ? 7.4 : 8.9, y, 30.2], [3, 2.6, 1.6], "cwhite");
    for (const k of [0, 2.4])
      w(
        "cgrey",
        0.6,
        [4 + k * 0.3, 117, 31],
        [4.6 + k * 0.4, 98, 32 + k * 0.4],
        [8 + k, 80 + k * 2.4, 33],
        [14 + k * 2, 79 + k * 3, 33],
        [17 + k * 2.4, 86, 32],
        [17 + k * 2.8, 91, 32],
      );
    w(
      "cwhite",
      0.36,
      [-23.6, 104, 30],
      [-23, 96, 29],
      [-17, 90, 27],
      [-9, 88, 27.6],
      [0, 89.5, 29.4],
      [5.4, 97, 30],
      [5.4, 106, 31],
      [4, 117, 31],
    );
    w("cyel", 0.18, [9, 115, 32], [12, 113, 34], [11, 107, 34], [10.6, 103, 33]);
    w(
      "cwhite",
      0.32,
      [-18.3, 122.2, -20],
      [-15.6, 121.6, -18.6],
      [-6, 124.4, -14.6],
      [-4.6, 122.6, -6],
      [-6.4, 121, 3],
      [-9.6, 119.6, 13],
      [-11.6, 117.4, 25],
    );
    w("cwhite", 0.5, [-14, 128, -10], [-11.6, 123.6, -3], [-10.4, 121.6, 4], [-11.8, 120.4, 11], [-14, 118, 24]);
    w("cblk", 0.45, [-13.6, 127.2, 4], [-12, 124, 3.6], [-9.4, 122, 2], [-8.6, 120.6, -3]);
    cyl("dr", [-13, 128, 4.4], [-10.4, 125, 3.6], 0.9, "cblk");
    w(
      "dark",
      0.42,
      [18.7, 121.6, -19.9],
      [18.6, 121.6, -13],
      [14, 122.4, 1],
      [6, 122, 5.6],
      [-3, 121.6, 9.4],
      [-14, 120.6, 15],
      [-22, 118.6, 22],
    );
    w("cblk", 0.6, [14, 123.4, 3], [9.4, 122, 6], [7, 120.4, 11], [4.6, 119.8, 17], [2, 119, 28], [3, 117, 32]);
    w("cblk", 0.45, [14.4, 126, 2], [8.6, 123.4, 5], [6.6, 120.8, 11], [4, 119.8, 17], [-2, 118.4, 26]);
    box("dr", [4.8, 119.6, 16.6], [2.6, 1, 2.6], "plast");
    ring3("dr", [5.2, 120, 15.4], [0.3, 0, -1], 0.95, 0.2, "cblue");
    w("cyel", 0.13, [-28, 152, 4], [-24.6, 151.4, 2], [-20, 148, -9], [-13.6, 142, -16], [-9.4, 136, -16], [-10, 130, -10]);
    for (let i = 0; i < 2; i++) box("dr", [-27.9, 152, 4.4 + i], [0.5, 0.6, 1.6], "nick");

    for (const [c, k] of [
      ["cred", 0],
      ["cblue", 0.87],
      ["cyel", 1.74],
    ])
      w(c, 0.12, [-23.6, 103.6, 30.2], [-23.4 + (k - 0.8) * 0.5, 105, 32], [-24 + k, 106.2, 32.4], [-24 + k, 107.2, 31.8]);
    for (const [x, z, q] of [
      [-11.5, -21, 2.7],
      [-17.5, -7, 2.4],
      [21.5, -4, 3.1],
      [25, -11, 2.8],
      [-21.5, -15, 2.9],
    ])
      cyl("kast", [x, 171.4, z], [x, 171.75, z], q, "cblk", undefined, undefined, 36);
    P.steun = ["Polystyrene support", "Belongs to the base and carries the hydraulic block and the pipe."];
    {
      const h = new T.Shape();
      h.moveTo(-4.6, 0);
      h.lineTo(4.6, 0);
      h.lineTo(3.2, 6.6);
      h.lineTo(-3.2, 6.6);
      h.lineTo(-4.6, 0);
      const o = add("steun", new T.ExtrudeGeometry(h, { depth: 8, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 2 }), "eps");
      o.position.set(-20, 118.2, -8.4);
    }
    box("steun", [-10.6, 123.6, -19], [3.6, 10.6, 3], "eps");
    box("steun", [-20, 118.9, 7], [8, 1.2, 2.6], "eps");
    for (const x of [-22, -19]) w("cblk", 0.3, [x, 119, 7], [x + 0.1, 124, 6.6], [x + 0.3, 128.4, 5.6]);
    cyl("dr", [-14.6, 127.2, 4], [-14.6, 124, 4], 0.75, "cblk");
    w("cblk", 0.35, [-14.6, 124, 4], [-14.4, 121, 4.6], [-11.6, 119.6, 6.4], [-8, 119.4, 8]);
    // 3-way valve: small motor low at the back of the hydraulic block
    P.klep = [
      "3-wegklep",
      "Inside the hydraulic block, part 3. From the outside you only see the small motor, low behind the pump. Sends the water to the floor or to the hot water tank.",
    ];
    box("klep", [-20, 126.4, -11.4], [6.4, 6, 1], "plast");
    cyl("klep", [-20, 126.6, -11.6], [-20, 126.6, -13.4], 2.1, "plast", undefined, undefined, 36);
    cyl("klep", [-20, 126.6, -13.2], [-20, 126.6, -16.6], 1.95, "nick", undefined, undefined, 40);
    cyl("klep", [-20, 126.6, -16.6], [-20, 126.6, -16.9], 2.15, "nick", undefined, undefined, 40);
    for (let i = 0; i < 4; i++) {
      const a = 0.78 + i * 1.571;
      cyl(
        "klep",
        [-20 + Math.cos(a) * 1.65, 126.6 + Math.sin(a) * 1.65, -16.8],
        [-20 + Math.cos(a) * 1.65, 126.6 + Math.sin(a) * 1.65, -17.05],
        0.22,
        "dark",
      );
    }
    cyl("klep", [-20, 126.6, -16.9], [-20, 126.6, -17.5], 1.25, "plast", undefined, undefined, 32);
    cyl("klep", [-20, 126.6, -17.4], [-20, 126.6, -18.9], 0.72, "plast");
    box("klep", [-17.6, 124.8, -14.2], [2.6, 2.4, 4.4], "cblk");
    box("klep", [-16.4, 123.6, -13.2], [2.2, 1.6, 2.2], "cblk");
    for (const [i, c] of ["cred", "cyel", "cblue", "cblk"].entries())
      w(
        c,
        0.15,
        [-16 + i * 0.25, 123.2, -12.6],
        [-15.6 + i * 0.3, 121.8, -11.6],
        [-13.6 + i * 0.3, 120, -9.4],
        [-10 + i * 0.2, 119.5, -5 + i * 0.3],
      );
    P.nip = ["Threaded nipple on the element", "Just after the electric heating element.", "bare"];
    cyl("nip", [7.9, 136, -13], [4.9, 136, -14.8], 1.75, "nick");
    thr("nip", [7.2, 136, -13.4], [-0.86, 0, -0.51], 1.8, 4);
    hex("nip", [4.9, 136, -14.8], 2.1, 1.5, "brass", [-0.86, 0, -0.51]);
    panel.push(cyl("r22", [0.6, 31.6, 32.4], [0.6, 31.6, 33.2], 10, "cblk", undefined, undefined, 56));
    P.geel = ["Warning sticker", "Safety unit required. That is the assembly on the cold water pipe, letter I."];
    decal(
      "geel",
      [21.6, 158.6, -21.1],
      12.6,
      7,
      (g, w, h) => {
        g.fillStyle = "#f2cf10";
        g.fillRect(0, 0, w, h);
        g.strokeStyle = "#15171a";
        g.lineWidth = w * 0.014;
        g.strokeRect(w * 0.03, h * 0.05, w * 0.94, h * 0.9);
        g.fillStyle = "#15171a";
        g.font = "600 " + w * 0.105 + "px sans-serif";
        g.fillText("Safety unit", w * 0.07, h * 0.42);
        g.fillText("required", w * 0.07, h * 0.7);
      },
      0,
      2.347,
    );
    Object.assign(P, {
      spir: [
        "Coil in the hot water tank",
        "Heat exchanger as shown in figure 7: nine turns at the top and five below, with a gap between them for the inspection cover. The heating water gives its heat to the tap water here.",
      ],
      kuip: ["Inner tank", "Enamelled steel, with insulation between the tank and the white casing."],
      an: [
        "Anode, part 23",
        "Mounted on the round inspection cover. It slowly dissolves and so protects the tank from rust. According to the manual, replace it when its diameter is below 13 mm.",
      ],
      koud: ["Cold water pipe in the tank", "Carries the cold water from connection 8 to the bottom."],
      warmw: ["Hot water outlet in the tank", "Takes the hottest water from the top of the tank to connection 9."],
    });
    const SP = [],
      spH = (u) => (u < 9.3 ? 62.5 - u * 2.74 : u < 10 ? 37.02 - (u - 9.3) * 16.6 : 25.4 - (u - 10) * 2.64);
    for (let i = 0; i <= 236; i++) {
      const u = (i / 236) * 14.7,
        a = 0.25 + u * 2 * Math.PI;
      SP.push([Math.sin(a) * 20.3, spH(u), Math.cos(a) * 20.3]);
    }
    const SPI = [
        [1.5, 67.1, 29.4],
        [1.5, 67, 27.2],
        [1.6, 66.5, 25],
        [2, 65.5, 22.9],
        [2.8, 64.3, 21.4],
        [3.9, 63.2, 20.4],
      ],
      SPU = [
        [-19.4, 12.2, 2.5],
        [-15.6, 10.8, 6.6],
        [-11, 10, 6.4],
        [-7.6, 10.6, 4.6],
        [-6.5, 14, 3.1],
        [-6.5, 40, 3.1],
        [-6.5, 58, 3.1],
        [-6.7, 63.6, 5.4],
        [-8, 66.2, 11.4],
        [-9.6, 66.6, 19.5],
        [-10.4, 66.6, 24.6],
      ];
    {
      const lijn = new T.CatmullRomCurve3([...SPI, ...SP, ...SPU].map(V)),
        o = add("spir", new T.TubeGeometry(lijn, 900, 1.2, 14), "steel");
      for (const a of [0.55, 2.6, -1.9])
        cyl("spir", [Math.sin(a) * 22, 11.6, Math.cos(a) * 22], [Math.sin(a) * 22, 64, Math.cos(a) * 22], 0.4, "steel");
      const pr = [];
      for (let i = 0; i <= 12; i++) {
        const a = ((i / 12) * Math.PI) / 2;
        pr.push([24.4 * Math.sin(a), 12.5 - 8 * Math.cos(a)]);
      }
      for (let i = 0; i <= 12; i++) {
        const a = ((i / 12) * Math.PI) / 2;
        pr.push([24.4 * Math.cos(a), 100 + 8 * Math.sin(a)]);
      }
      pr[24][0] = 0.01;
      const k = add(
        "kuip",
        new T.LatheGeometry(
          pr.map((p) => new T.Vector2(...p)),
          72,
        ),
        "grey",
      );
      k.material.side = T.DoubleSide;
      k.material.color.setHex(0xc3cdd3);
      k.userData.base = k.material.color.clone();
    }
    tube(
      "koud",
      [
        [2.4, 112.6, 0.5],
        [2.4, 106, 0.5],
        [4.8, 97, 1.6],
        [5.8, 88, 2.8],
        [5.8, 40, 2.8],
        [5.8, 9.2, 2.8],
      ],
      0.85,
      "cwhite",
    );
    cyl("koud", [5.8, 8.4, 2.8], [5.8, 9.4, 2.8], 1.5, "cwhite");
    tube(
      "warmw",
      [
        [-1.6, 112.6, 6],
        [-1.6, 108, 6],
        [-1.6, 105.6, 6],
      ],
      0.95,
      "nick",
    );
    cyl("an", [-2, 34.9, 29], [-2, 34.9, 25], 0.6, "nick");
    cyl("an", [-2, 34.9, 25.2], [-2, 34.9, 8], 1.3, "zinc");
    cyl("s28", [2.6, 33.2, 29], [2.6, 33.2, -11.6], 0.6, "nick");
    cyl("r22", [1.4, 30.1, 29], [1.4, 30.1, -2.6], 0.75, "cu");
    cyl("r22", [0.6, 31.6, 24.6], [0.6, 31.6, 28.4], 8.6, "grey", undefined, undefined, 40);
    cyl("kuip", [-9.3, 27.3, 21.6], [-11, 27, 25.8], 1.2, "brass");
    // tilting electrical box with controller and expansion vessel
    const hv = [
        [-18.9, 147.1, -0.8],
        [-18.2, 144, 1.6],
        [-18.4, 137, 5],
      ],
      RK = [],
      PY = 120.5,
      PZ = 33,
      kg = new T.Group(),
      ki = new T.Group();
    kg.position.set(0, PY, PZ);
    ki.position.set(0, -PY, -PZ);
    kg.add(ki);
    sc.add(kg);
    {
      const n0 = all.length;
      Object.assign(P, {
        reg: ["Electrical box, part 1", "Tilts forward to reach the pipes. Switch off all circuits first."],
        rgl: ["Controller with display, part 2", "This is where you set the heat pump."],
        exp: [
          "Expansion vessel, part 14",
          "Mounted on the back of the electrical box, with a hose to the hydraulic block. Tilt the box gently so the hose is not strained.",
        ],
        mod: [
          "Modbus connection",
          "Four-pole plug at the bottom of the back of the electrical box. The cable runs along the base to the right.",
        ],
      });
      box("reg", [0, 142.8, 29.6], [54, 44.6, 10.8], "cblk");
      box("reg", [0, 142.8, 23.5], [54.6, 45.2, 1.4], "dark");
      box("reg", [0, 147.5, 35.2], [24, 26, 0.8], "cblk");
      box("reg", [21, 146, 35.2], [5, 30, 0.8], "cblk");
      box("reg", [0, 126, 35.1], [50, 0.5, 0.5], "cblk");
      for (const x of [-24, 24]) box("reg", [x, 166, 24], [3, 2.4, 3.4], "cblk");
      for (let i = 0; i < 4; i++) box("reg", [-9 + i * 4.6, 123, 35.05], [1.6, 1.4, 0.2], "dark");
      decal("rgl", [0, 147.6, 35.72], 14.6, 17, (g, w, h) => {
        g.fillStyle = "#f3f3f1";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#a3a7a8";
        g.fillRect(0, h * 0.22, w, h * 0.38);
        g.fillStyle = "#6f7a76";
        g.fillRect(w * 0.36, h * 0.27, w * 0.28, h * 0.28);
        g.fillStyle = "#e9e9e4";
        g.strokeStyle = "#777";
        g.lineWidth = 2;
        for (const [x, y, q] of [
          [0.17, 0.31, 0.055],
          [0.17, 0.5, 0.055],
          [0.83, 0.31, 0.055],
          [0.83, 0.5, 0.055],
          [0.26, 0.77, 0.055],
          [0.5, 0.77, 0.085],
          [0.74, 0.77, 0.055],
        ]) {
          g.beginPath();
          g.arc(x * w, y * h, q * w, 0, 7);
          g.fill();
          g.stroke();
        }
        g.fillStyle = "#555";
        g.font = "600 " + w * 0.07 + "px sans-serif";
        g.textAlign = "center";
        g.fillText("OK", w * 0.5, h * 0.79);
      });
      decal("reg", [17, 128.6, 35.2], 9, 6, (g, w, h) => {
        g.fillStyle = "#f6f6f4";
        g.fillRect(0, 0, w, h);
        g.strokeStyle = "#555";
        g.lineWidth = 3;
        g.strokeRect(w * 0.12, h * 0.2, w * 0.24, h * 0.3);
        g.beginPath();
        g.moveTo(w * 0.6, h * 0.75);
        g.lineTo(w * 0.6, h * 0.3);
        g.lineTo(w * 0.85, h * 0.3);
        g.stroke();
      });
      cyl("exp", [0, 146, 16.4], [0, 146, 17.2], 16.6, "cred", undefined, 15.6, 72);
      cyl("exp", [0, 146, 17.2], [0, 146, 19.4], 18.6, "cred", undefined, 17.4, 72);
      cyl("exp", [0, 146, 20], [0, 146, 22.6], 19.3, "cred", undefined, 18.6, 72);
      ring3("exp", [0, 146, 19.7], [0, 0, 1], 19.4, 0.5, "cred");
      ring3("exp", [0, 146, 17.6], [0, 0, 1], 18, 0.35, "cred");
      cyl("exp", [-10, 161.4, 18], [-11.6, 164.6, 18], 0.8, "cred");
      {
        const h = new T.Shape();
        h.moveTo(-26, 157);
        h.lineTo(26, 157);
        h.lineTo(26, 137);
        h.lineTo(15, 137);
        h.lineTo(6.5, 130.07);
        h.absarc(0, 146, 17.2, -1.183, -2.343, true);
        h.lineTo(-13, 133.4);
        h.lineTo(-26, 133.4);
        h.lineTo(-26, 157);
        const o = add("reg", new T.ExtrudeGeometry(h, { depth: 0.35, bevelEnabled: false, curveSegments: 32 }), "dark");
        o.position.z = 12.6;
      }
      for (const [x, y0] of [
        [-25.8, 133.4],
        [25.8, 137],
      ])
        box("reg", [x, (y0 + 157) / 2, 17.8], [0.4, 157 - y0, 10], "dark");
      for (const x of [-23, 23]) box("reg", [x, 131, 20.6], [4, 8, 4], "dark");
      {
        const n = V([0.632, -0.775, 0]),
          c = V([10.75, 133.54, 14.9]),
          e = (k) => c.clone().addScaledVector(n, k).toArray();
        const p = box("reg", [10.75, 133.54, 14.8], [10.9, 0.35, 4.4], "dark");
        p.rotation.z = 0.684;
        cyl("exp", e(-0.6), e(0.5), 2, "brass", undefined, undefined, 40);
        hex("exp", e(0.4), 1.75, 1.3, "brass", n.toArray());
        cyl("exp", e(1.6), e(3.4), 1.3, "steel");
        thr("exp", e(1.8), n.toArray(), 1.3, 4);
        hex("exp", e(3.2), 1.75, 1.9, "nick", n.toArray());
      }
      for (const x of [-25, -20.6, -1.5, 9, 14, 20.6]) {
        const y = x === -1.5 ? 125 : 124;
        cyl("reg", [x, y, 22.8], [x, y, 22.4], 2.1, "plast", undefined, undefined, 32);
        if (x !== -1.5 && x !== -20.6) cyl("reg", [x, y, 22.6], [x, y, 20.4], 1.7, "plast", undefined, 0.95);
      }
      box("mod", [-6, 124.6, 21.7], [1.7, 2.2, 2.2], "cblk");
      box("mod", [-7.1, 124.6, 22.2], [0.5, 1.2, 1.4], "cblk");
      for (const o of all.slice(n0)) {
        ki.add(o);
        RK.push([o, 3]);
      }
      const st = (v, f) => {
        const n = all.length;
        f();
        for (const o of all.slice(n)) {
          RK.push([o, v]);
          if (v === 4) o.userData.weg = 1;
        }
      };
      const mv = [
        [8.6, 121, 5],
        [12.6, 120.2, -2],
        [13, 120.2, -8],
        [17, 120.4, -14],
        [23, 121, -19],
      ];
      st(1, () => {
        tube(
          "slx",
          [
            [13.4, 138.6, 42.8],
            [14.6, 138.6, 41.2],
            [14.9, 138.4, 39.4],
            [14.4, 138.1, 37.6],
          ],
          0.85,
          "nick",
        );
        cyl("slx", [14.7, 138.2, 38.6], [13.8, 137.7, 36], 1.2, "nick");
        tube(
          "slx",
          [
            [13.9, 137.8, 36.4],
            [11, 136.6, 32.6],
            [3, 134.4, 30],
            [-10, 131.6, 27],
            [-19.6, 129.8, 23.4],
            [-24, 127.4, 19.4],
            [-23.4, 123.4, 15.6],
            [-17.6, 121.4, 9],
            [-17, 125.4, 2.8],
            [-17, 131, 2.4],
            ...hv.slice().reverse(),
          ],
          0.95,
          "braid",
        );
        for (const [c, x, y] of [
          ["cyel", -0.4, 0.5],
          ["cblk", 0.4, 0.5],
          ["cred", -0.4, -0.4],
          ["cblue", 0.4, -0.4],
        ])
          tube(
            "mod",
            [
              [-6 + x, 132.6, 37.3 + y],
              [-6 + x, 133.7, 37 + y * 0.8],
              [-5.7 + x * 0.6, 134.2, 36 + y * 0.4],
              [-5.3 + x * 0.4, 134.1, 34.8],
            ],
            0.17,
            c,
          );
        tube(
          "mod",
          [
            [-5.4, 134.1, 35.2],
            [-5, 134, 34],
            [-4.4, 132.9, 32.2],
            [-3.6, 130.6, 30.4],
          ],
          0.62,
          "plast",
        );
        tube("mod", [[-3.6, 130.6, 30.4], [0, 127, 24], [4, 123, 14], ...mv], 0.42, "cblk");
        w("cblk", 0.95, [-25, 133, 37], [-24.4, 133.6, 32], [-23, 128, 26], [-17, 121.6, 20], [-8, 119.6, 17]);
        w("cgrey", 0.28, [-20.6, 131, 37], [-20, 131.4, 35], [-16, 127, 28], [-8, 121, 22]);
        w("cblk", 0.95, [9, 133, 37], [8, 133, 32], [7, 127, 28], [5, 120.4, 23]);
        tube(
          "kous",
          [
            [12.6, 120.7, 13],
            [12.4, 121, 18],
            [13, 126, 26.5],
            [13.4, 131, 32],
            [14, 132.6, 37],
          ],
          0.75,
          "cblk",
        );
        w("cblk", 0.75, [20.6, 132.8, 37], [19, 133, 32], [14, 129, 25], [9, 122, 19], [6.4, 120.6, 12]);
      });
      {
        P.kous = [
          "Cable for the sensors and flow meter",
          "Seven wires in one sleeve: two from sensor 25, two from sensor 26 and three from the flow meter. They go to connector X3 on the control board.",
        ];
        cyl("kous", [11.2, 123.2, 3.2], [12.2, 122.6, 5], 1.15, "cblk");
        tube(
          "kous",
          [
            [11.6, 123, 4],
            [12.8, 122, 7.6],
            [12.6, 120.7, 13],
          ],
          0.75,
          "cblk",
        );
        const n = all.length;
        tube(
          "kous",
          [
            [12.6, 120.7, 13],
            [11.6, 120.2, 18],
            [9, 120, 23],
          ],
          0.75,
          "cblk",
        );
        all.slice(n).forEach((o) => RK.push([o, 0]));
      }
      st(2, () => {
        tube(
          "kous",
          [
            [12.6, 120.7, 13],
            [13, 121.2, 16.4],
            [13.6, 123, 18.8],
            [14, 124, 21.8],
          ],
          0.75,
          "cblk",
        );
        tube(
          "slx",
          [
            [13.4, 130.3, 14.9],
            [14.6, 128.6, 14.9],
            [14.8, 126.9, 14.9],
            [14.2, 125.4, 14.9],
          ],
          0.85,
          "nick",
        );
        cyl("slx", [14.6, 126.2, 14.9], [13.2, 123.9, 14.9], 1.2, "nick");
        tube(
          "slx",
          [
            [13.4, 124.2, 14.9],
            [10, 122.8, 14.6],
            [2, 124.6, 14.4],
            [-8, 127, 14],
            [-11, 130.6, 12],
            [-15.4, 133, 7.4],
            ...hv.slice().reverse(),
          ],
          0.95,
          "braid",
        );
        for (const [c, x, y] of [
          ["cyel", -0.4, 0.5],
          ["cblk", 0.4, 0.5],
          ["cred", -0.4, -0.4],
          ["cblue", 0.4, -0.4],
        ])
          tube(
            "mod",
            [
              [-6 + x, 124.6 + y, 20.8],
              [-6 + x * 0.8, 124.5 + y * 0.8, 19.8],
              [-5.9 + x * 0.4, 124 + y * 0.4, 18.6],
            ],
            0.17,
            c,
          );
        tube("mod", [[-5.9, 124.2, 19], [-5.6, 123.4, 17.4], [-2, 121.4, 14], [4, 120.8, 9.6], ...mv], 0.42, "cblk");
      });
    }
    {
      const n = all.length;
      tube(
        "slx",
        [...hv, [-17, 131, 2.4], [-17, 125.4, 2.8], [-17.6, 121.2, 9], [-22, 120, 17], [-16, 119.6, 23], [-4, 120, 20], [4, 119.8, 22]],
        0.95,
        "braid",
      );
      cyl("slx", [3.6, 119.8, 21.8], [6, 119.8, 22.8], 1.2, "nick");
      hex("slx", [6, 119.8, 22.8], 1.7, 1.8, "nick", [0.92, 0, 0.38]);
      all.slice(n).forEach((o) => RK.push([o, 0]));
    }
    const RP = [
      null,
      { 1: [17, 128, 70], 2: [0, 121, 52], 14: [2, 140, 76], M: [-4.8, 132.6, 38] },
      { 1: [17, 138.6, 36], 2: [0, 148, 36.4], 14: [2, 167.4, 18], M: [-6, 124.6, 20] },
    ];
    let rk = 0;
    // dimensions from figure 1 of the installation manual (mm): 592 x 647 x 1777, roof at 1686
    const KT = [
      [-21.5, -15, -24.3, -12.5],
      [-11.5, -21, -14, -21.6],
      [-17.5, -7, -19.8, -6.3],
      [-4.5, -22, -6, -21.6],
      [3, -20, 2.4, -21.6],
      [21.5, -4, 23, -5],
      [25, -11, 25, -10.6],
      [10, -18, 11.2, -20.4],
      [16.5, -13, 16.2, -16.7],
    ];
    const cl = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a))),
      ss = (t) => t * t * (3 - 2 * t);
    const naast = (x, z) => {
      let b = null,
        d = 1e9;
      for (const k of KT) {
        const q = Math.hypot(x - k[0], z - k[1]);
        if (q < d) {
          d = q;
          b = k;
        }
      }
      return [b, d];
    };
    const dyM = (x, y) => {
      if (y < 112 || y > 206) return 0;
      const f = y <= 171.5 ? (-2.9 * (y - 112)) / 59.5 : (-2.9 * (206 - y)) / 34.5;
      return f * (1 - cl(-x, 36, 50));
    };
    const wp = (x, y, z, vol = 0) => {
      const [k, d] = naast(x, z);
      let X = x,
        Z = z;
      if (k) {
        const w = vol && d < 9 ? 1 : (1 - ss(cl(d, 3.2, 9))) * ss(cl(y, 150, 169));
        X += (k[2] - k[0]) * w;
        Z += (k[3] - k[1]) * w;
      }
      if (z > 24 && y > 60 && y < 119.4) X = x * (1 - 0.23 * cl(z, 24, 28) * ss(cl(y, 60, 90)));
      return [X, y + dyM(x, y), Z];
    };
    const Wp = (p) => wp(...p);
    {
      const kr = kg.rotation.x;
      kg.rotation.x = 0;
      sc.updateMatrixWorld(true);
      const t = new Map(RK),
        kin = new Set(ki.children),
        niet = new Set(["muur", "front", "buffer", "geel", "boiler", "spir", "kuip", "an", "koud", "warmw"]),
        b = new T.Box3(),
        v = new T.Vector3(),
        c = new T.Vector3(),
        sz = new T.Vector3();
      for (const o of all) {
        const id = o.userData.id;
        if (niet.has(id)) continue;
        b.setFromObject(o);
        b.getCenter(c);
        b.getSize(sz);
        const st = t.get(o),
          vt = ["sl", "vatk", "isp", "afk"].includes(id);
        if (b.max.y < 86 && !vt && !(id === "dr" && b.max.z > 14)) continue;
        if (
          o.geometry.type === "TubeGeometry" &&
          !kin.has(o) &&
          ["dr", "sl", "slx", "kous", "mod"].includes(id) &&
          !(id === "mod" && b.max.z < 5)
        ) {
          const G = o.geometry.parameters,
            N = Math.max(40, G.tubularSegments),
            R = G.radius,
            pt = [];
          for (let i = 0; i <= 60; i++) {
            const p = G.path.getPoint(i / 60);
            let x = p.x,
              y = p.y,
              z = p.z;
            if (id === "sl") {
              const a = 0.24 * (1 - cl(y, 76, 108)),
                X = x * Math.cos(a) + z * Math.sin(a);
              z = z * Math.cos(a) - x * Math.sin(a);
              x = X;
              y += dyM(x, y);
            } else {
              const q = wp(x, y, z),
                w = id === "slx" || !st ? 0 : st === 1 ? cl(z, 26, 34) : cl(z, 12, 18);
              y += (q[1] - y) * (st === 1 ? 1 - cl(z, 26, 34) : 1);
              x = st === 1 || st === 2 ? x * (1 - 0.2 * w) : q[0];
              z = q[2];
            }
            if (y > 109 && y < 137) {
              const m = 20.9 - R,
                v = ss(cl(z, 1, 6.5));
              if (Math.abs(x) > m) x += (Math.sign(x) * m - x) * v;
            }
            if (st === undefined && y < 118 && z > 14) {
              const v = cl(118 - y, 0, 5),
                m = 21.6 - R;
              const xx = Math.max(-m, Math.min(m, x));
              x += (xx - x) * v;
              if (y < 113.5) {
                const q = 29.35 + R;
                if (Math.hypot(x, z) < q) z = Math.sqrt(q * q - x * x);
              }
              if (id === "dr" && R === 0.36 && y < 92 && z > 32.5) z = 34.4;
              z = Math.min(z, id === "sl" ? 34.1 - R : 34.8 - R);
            }
            pt.push(new T.Vector3(x, y, z));
          }
          o.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pt), Math.max(N, 90), R, G.radialSegments);
          continue;
        }
        const mx = Math.max(sz.x, sz.y, sz.z),
          hz = Math.max(sz.x, sz.z),
          inkast = kin.has(o);
        const zijp = id === "zij" ? -Math.sign(c.x) * 7.3 : 0;
        let dx = 0,
          dz = 0,
          dy = 0,
          vast = false;
        const kraanblok =
          (id === "kr" || id === "hend") && c.y > 156 && c.y < 165 && c.x > -18 && c.x < 9.4 && !(c.x < -16.6 && id === "kr") && c.z < 0;
        if (kraanblok) {
          vast = true;
          dy = dyM(0, 160.3);
        } else if (id === "exp" || zijp) {
          vast = true;
          dx = zijp;
          dy = dyM(c.x, c.y);
        } else if (vt || id === "elk") {
        } else if (!inkast && st === undefined && mx <= 24) {
          const [k, d] = naast(c.x, c.z);
          if (c.y > 170 && hz <= 15 && d < 9) {
            vast = true;
            dx = k[2] - k[0];
            dz = k[3] - k[1];
            dy = dyM(c.x, c.y);
          } else if (c.y > 112 && c.y < 171 && id !== "bodem" && !(c.z > 24 && c.y < 119.4)) {
            const q = wp(c.x, c.y, c.z);
            if (hz <= 15 || naast(c.x, c.z)[1] > 12) {
              vast = true;
              dx = q[0] - c.x;
              dy = q[1] - c.y;
              dz = q[2] - c.z;
            }
          }
        }
        const inv = new T.Matrix4().copy(o.matrixWorld).invert();
        const g = (o.geometry = o.geometry.clone()),
          a = g.attributes.position;
        for (let i = 0; i < a.count; i++) {
          v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld);
          let x = v.x,
            y = v.y,
            z = v.z;
          if (vast) {
            x += dx;
            y += dy;
            z += dz;
          } else if (inkast) {
            x *= 0.8;
            y += dyM(0, y);
            if (z > 24) z = 24 + (z - 24) * (id === "mod" ? 1 : 0.8);
            if (id === "rgl") y = 141.8 + (y - 145.9) * 0.84;
          } else if (vt) {
            const w = id === "sl" ? 1 - cl(y, 76, 108) : 1,
              a = 0.24 * w,
              X = x * Math.cos(a) + z * Math.sin(a);
            z = z * Math.cos(a) - x * Math.sin(a);
            x = X;
            y += dyM(x, y);
            if (z > 30.6) z = 30.6 + (z - 30.6) * 0.42;
          } else if (id === "elk") {
            x *= 0.77;
            z -= 0.7;
            y += dyM(x, y);
          } else {
            const q = wp(x, y, z);
            const s1 = st === 1 ? 1 - cl(z, 26, 34) : 1;
            if (st === 1 || st === 2) {
              const w = id === "slx" ? 0 : st === 1 ? cl(z, 26, 34) : cl(z, 12, 18);
              q[0] = x * (1 - 0.2 * w);
            }
            x = q[0];
            y += (q[1] - y) * s1;
            z = q[2];
            if (id === "dr" && st === undefined && z > 32.4 && y < 121) z = 32.4 + (z - 32.4) * 0.3;
            if (id === "dr" && st === undefined && z > 14 && y < 119 && Math.abs(x) > 20.8) {
              const e = Math.hypot(x, z);
              x = Math.sign(x) * (20.8 + (Math.abs(x) - 20.8) * 0.1);
              z = Math.max(z, Math.min(32, Math.sqrt(Math.max(0, e * e - x * x))));
            }
            if (id === "bodem") {
              const m = 13 + 0.982 * (z + 28.8);
              if (z < -12 && Math.abs(x) > m) x = Math.sign(x) * m;
              const r = Math.hypot(x, z);
              if (r > 27) {
                x *= 27 / r;
                z *= 27 / r;
              }
            }
          }
          v.set(x, y, z).applyMatrix4(inv);
          a.setXYZ(i, v.x, v.y, v.z);
        }
        a.needsUpdate = true;
        g.computeBoundingSphere();
        g.computeBoundingBox();
      }
      kg.rotation.x = kr;
    }
    // hose connections on the tank 14 cm higher, as in figure 7 and the photo
    const hoger = (y) => (y >= 108 ? y : y <= 64 ? y + 14 : 78 + ((y - 64) * 30) / 44);
    {
      const v = new T.Vector3(),
        inv = new T.Matrix4();
      for (const o of all) {
        if (!["sl", "vatk", "isp"].includes(o.userData.id)) continue;
        o.updateWorldMatrix(true, false);
        inv.copy(o.matrixWorld).invert();
        const g = (o.geometry = o.geometry.clone()),
          a = g.attributes.position;
        for (let i = 0; i < a.count; i++) {
          v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld);
          v.y = hoger(v.y);
          v.applyMatrix4(inv);
          a.setXYZ(i, v.x, v.y, v.z);
        }
        a.needsUpdate = true;
        g.computeBoundingSphere();
        g.computeBoundingBox();
      }
    }
    // nickel-plated bend from the hydraulic block to the hose
    tube(
      "sl",
      [
        [-23.4, 129.5, 2.6],
        [-23.4, 129.5, 4.7],
        [-22.8, 129.4, 5.4],
        [-21, 129, 5.4],
        [-19.1, 128.2, 7],
        [-17.6, 127.1, 9.6],
      ],
      1.05,
      "nick",
    );
    cyl("sl", [-23.4, 129.5, 3.6], [-23.4, 129.5, 4.9], 1.38, "nick");
    ring3("blok", [-23.4, 129.5, 4.85], [0, 0, 1], 1.75, 0.16, "steel");
    // cable grommets in the angled rear panels
    P.doorv = [
      "Cable grommet",
      "Oval opening with a rubber edge, in both angled rear panels. The cables enter the cabinet here. Drawn without cables on the outside.",
    ];
    for (const q of [-1, 1]) {
      const n = V([q * 0.713, 0, -0.701]),
        c = V([q * 20.09, 122.1, -22.08]),
        deel = (vorm, z, d, m, bev) => {
          const o = add(
            "doorv",
            new T.ExtrudeGeometry(vorm, {
              depth: d,
              curveSegments: 24,
              bevelEnabled: !!bev,
              bevelThickness: 0.12,
              bevelSize: 0.12,
              bevelSegments: 3,
            }),
            m,
          );
          o.position.copy(c).addScaledVector(n, z);
          o.rotation.y = Math.atan2(n.x, n.z);
        },
        ring = (b, h, b2, h2) => {
          const v = ovaal(new T.Shape(), b, h);
          v.holes.push(ovaal(new T.Path(), b2, h2));
          return v;
        };
      deel(ring(2.75, 3.95, 2.25, 3.45), 0.24, 0.2, "plast", 1);
      deel(ring(2.4, 3.6, 2.13, 3.33), -1.5, 1.8, "plast");
      deel(ovaal(new T.Shape(), 2.4, 3.6), -1.7, 0.2, "cblk");
      const b = c.clone().addScaledVector(n, 0.2);
      b.y -= 5;
      const e = b.clone().addScaledVector(n, 0.25),
        a = cyl("kast", [b.x, b.y, b.z], [e.x, e.y, e.z], 0.38, "steel");
    }
    // polystyrene: grain at true scale on every face
    for (const o of all) {
      if ((o.userData.id !== "bodem" && o.userData.id !== "steun") || !o.material.map || o.geometry.type === "TorusGeometry") continue;
      o.updateWorldMatrix(true, false);
      const g = (o.geometry = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry),
        p = g.attributes.position,
        u = [],
        q = [new T.Vector3(), new T.Vector3(), new T.Vector3()],
        n = new T.Vector3(),
        e = new T.Vector3();
      for (let i = 0; i < p.count; i += 3) {
        for (let k = 0; k < 3; k++) q[k].fromBufferAttribute(p, i + k).applyMatrix4(o.matrixWorld);
        n.subVectors(q[1], q[0]).cross(e.subVectors(q[2], q[0]));
        const a = Math.abs(n.x),
          b = Math.abs(n.y),
          c = Math.abs(n.z);
        for (const v of q) b >= a && b >= c ? u.push(v.x, v.z) : a > c ? u.push(v.z + 3, v.y) : u.push(v.x + 7, v.y);
      }
      g.setAttribute("uv", new T.Float32BufferAttribute(u, 2));
      g.computeVertexNormals();
    }
    const cw = (p, t) => curve(p.map(Wp), t);
    // water flow when cooling (schematic, page 28)
    const loop = cw(
      [
        [-150, 19, WZ],
        [-85, 19, WZ],
        [-68, 19, WZ],
        [RX, 28, WZ],
        [RX, 60, WZ],
        [RX, 86, WZ],
        [BX, 94, BZ - 14],
        [BX, 106, BZ],
        [BX, 120, BZ],
        [BX, 160, BZ],
        [BX, 206, BZ],
        [-55, 212, BZ],
        [-40, 211.8, -21],
        [-22, 211, -15.6],
        [-21.5, 190, -15],
        [-21.5, 150, -15],
        [-21, 134, -8],
        [-15, 134, -4],
        [-17.5, 144, -7],
        [-17.5, 158, -7],
        [-14, 160.3, -6.6],
        [-6, 160.3, -4],
        [-4, 155, 2],
        [0, 160.3, -6],
        [10, 160.3, -6.6],
        [14.4, 157, -5.6],
        [9, 150, -1],
        [6, 142, 0],
        [6, 130, 0],
        [10, 123.4, -1],
        [21, 126, 0],
        [21, 146, -2],
        [14, 149, -9.4],
        [11, 142, -11],
        [8, 136, -14],
        [-2, 131.4, -18],
        [-11.5, 135, -21],
        [-11.5, 170, -21],
        [-11.5, 206, -21],
        [FX, 210, -37],
        [FX, 196, WZ],
        [FX, 100, WZ],
        [FX, 24, WZ],
        [-19, 15.4, WZ],
        [-90, 15.4, WZ],
        [-150, 15.4, WZ],
      ],
      0.3,
    );
    const dhw = ((p) =>
      curve(
        p.map((q) => (q[1] < 109 ? q : Wp(q))),
        0.3,
      ))(
      [
        [-21, 128, -8],
        [-15, 134, -4],
        [-17.5, 144, -7],
        [-17.5, 158, -7],
        [-14, 160.3, -6.6],
        [-6, 160.3, -4],
        [-4, 155, 2],
        [0, 160.3, -6],
        [10, 160.3, -6.6],
        [14.4, 157, -5.6],
        [9, 150, -1],
        [6, 142, 0],
        [6, 130, 0],
        [10, 123.4, -1],
        [21, 126, 0],
        [21, 146, -2],
        [14, 149, -9.4],
        [11, 142, -11],
        [8, 136, -14],
        [-2, 131.4, -18],
        [-9.8, 131, -15],
        [-8, 128.6, -7],
        [-4.2, 120.8, 14],
        [-2.8, 111, 31.6],
        [-0.9, 100, 31.8],
        [0.5, 90, 31.8],
        [1.1, 80, 31.8],
        [1.2, 71.5, 31.5],
        ...SPI,
        ...SP.filter((_, i) => i % 4 === 0),
        ...SPU,
        [-12.4, 66.8, 30.8],
        [-12.7, 70.5, 32],
        [-11.7, 80, 32],
        [-10.8, 90, 31.9],
        [-10.3, 100, 31.9],
        [-9.6, 111, 31.6],
        [-14, 124.6, 14],
        [-18.2, 128.3, 9],
        [-21, 129.8, 5.9],
        [-23.4, 130.4, 4.6],
        [-23, 130.4, 0],
      ],
      0.3,
    );
    const kn = (c) => {
      let b = 1e9,
        k = 0.5;
      for (let i = 0; i <= 400; i++) {
        const d = c.getPointAt(i / 400).distanceTo(V([21, 136, -1]));
        if (d < b) {
          b = d;
          k = i / 400;
        }
      }
      return k;
    };
    const WS = {
      koel: {
        c: loop,
        k: kn(loop),
        a: 0x5fc0f0,
        b: 0x0b4fe0,
        l: "floor",
        t: "<b>Cooling.</b> The heat exchanger cools the water. Dark blue goes to the floor, light blue comes back through the buffer tank. The hoses to the hot water tank stand still.",
      },
      warm: {
        c: loop,
        k: kn(loop),
        a: 0xf2a33a,
        b: 0xd6281f,
        l: "floor",
        t: "<b>Heating.</b> Same route as cooling, but now the heat exchanger warms the water. Red goes to the floor, orange comes back.",
      },
      tap: {
        c: dhw,
        k: kn(dhw),
        a: 0xf2a33a,
        b: 0xd6281f,
        l: "hot water",
        t: "<b>Hot water.</b> The 3-way valve sends the water through the coil in the hot water tank. The floor gets nothing for a while. Use a cross-section to see inside.",
      },
    };
    let wm = "koel";
    for (const q in WS) WS[q].n = Math.min(110, Math.round(WS[q].c.getLength() / 9));
    const dots = [];
    for (let i = 0; i < 110; i++) {
      const o = new T.Mesh(new T.SphereGeometry(1, 10, 8), new T.MeshBasicMaterial({ depthTest: false, transparent: true }));
      o.renderOrder = 5;
      o.visible = false;
      sc.add(o);
      dots.push(o);
    }
    const vlak = new T.Plane(V([0, 0, -1]), 0);
    let snede = "",
      dirty = true,
      fly = null,
      sel = null,
      phase = 0;
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

    const hid = new Set(),
      RKm = new Map(),
      KP = new Set(panel);
    for (const [o, t] of RK) RKm.set(o, t);
    let con = null;
    const zicht = () => {
      const dicht = $("kast").checked;
      for (const o of all) {
        const u = o.userData;
        const t = RKm.get(o);
        o.visible = !hid.has(u.id) && (t === undefined || (t === 3 ? rk > 0 : t === rk)) && (!KP.has(o) || dicht);
      }
    };
    const paint = () => {
      const warm = $("bare").checked && !con;
      for (const o of all) {
        const u = o.userData;
        {
          o.material.color.copy(warm && P[u.id] && P[u.id][2] === "bare" ? u.base.clone().lerp(hx(0xff4f12), 0.82) : u.base);
          if (con) o.material.color.copy(con[u.id] ? hx(con[u.id]) : u.id === "muur" ? u.base : u.base.clone().lerp(hx(0xb9c0c4), 0.72));
          if (u.tr === undefined) {
            u.tr = o.material.transparent;
            u.op = o.material.opacity;
          }
          const vatin = ["spir", "an", "koud", "warmw"].includes(sel),
            x = vatin
              ? ["boiler", "kuip", "front", "isp", "r22"].includes(u.id)
              : (sel === "klep" || sel === "c27") &&
                u.id !== sel &&
                u.id !== "boiler" &&
                u.id !== "muur" &&
                !(sel === "c27" && ["g10", "g11"].includes(u.id));
          o.material.transparent = x || u.tr;
          o.material.opacity = x
            ? u.id === "blok"
              ? 0.5
              : sel === "c27" && u.id === "kl"
                ? 0.45
                : vatin && u.id === "r22"
                  ? 0.35
                  : 0.09
            : u.op;
          o.material.depthWrite = !x;
          o.material.emissive.setHex(sel === u.id ? 0x1b4f9c : u.id === "klep" && $("flow").checked ? 0x0f6b3a : 0);
        }
      }
      zicht();
      const f = $("flow").checked;
      dots.forEach((d, i) => (d.visible = f && i < WS[wm].n));
      $("wtl").hidden = !f;
      $("wtl").textContent = "3-way valve: " + WS[wm].l;
      ren.shadowMap.needsUpdate = true;
      dirty = true;
    };
    const cat = L.flatMap((g) => g[1]);
    for (const x of cat) x[2] = Wp(x[2]);
    let pins = [],
      pk = null;
    const legOpen = () => !$("leg").hidden;
    $("leg").innerHTML =
      '<div class="lh"><h2>Legend</h2><button type="button" id="legx">Close</button></div>' +
      L.map(
        ([t, q]) =>
          `<h3>${t}</h3>` +
          q
            .map(
              (x) =>
                `<button type="button" class="rij" aria-pressed="false" data-n="${x[0]}"><span class="nr">${x[0]}</span>${x[3]}</button>`,
            )
            .join(""),
      ).join("") +
      "<p>Numbers follow figure 7 of the installation manual. Letters belong to this model. Use a cross-section to see inside the hot water tank.</p>";
    const setRk = (v) => {
      rk = v;
      kg.rotation.x = v === 1 ? 1.54 : 0;
      zicht();
      $("rkb").textContent = "Electrical box: " + ["hidden", "tilted", "upright"][v];
      for (const x of cat) if (RP[v || 1][x[0]]) x[2] = RP[v || 1][x[0]];
      ren.shadowMap.needsUpdate = true;
      dirty = true;
      if (pins.length) drawPins();
      size();
    };
    const mark = () => {
      document.querySelectorAll(".rij").forEach((b) => b.setAttribute("aria-pressed", b.dataset.n === pk));
      pins.forEach(([d, , n]) => d.classList.toggle("aan", n === pk));
      dirty = true;
    };
    const drawPins = () => {
      pins.forEach((p) => p[0].remove());
      pins = legOpen()
        ? cat
            .filter((x) => rk || !RP[1][x[0]])
            .map((x) => {
              const d = document.createElement("button");
              d.type = "button";
              d.className = "pin";
              d.textContent = x[0];
              d.setAttribute("aria-label", x[3]);
              d.onclick = () => choose(x[0]);
              view.insertBefore(d, $("pick"));
              return [d, V(x[2]), x[0]];
            })
        : [];
      view.classList.toggle("metleg", legOpen());
      $("legb").setAttribute("aria-expanded", legOpen());
      if (!legOpen()) pk = null;
      mark();
    };
    const SPC = {
      blok: ["Grundfos UPM2 15-70, max. head 7 m, max. 63 W, max. 10 bar", "109970", "7738435"],
      klep: ["Stepper motor, plug X7", "150319 of 150328", "7738444"],
      deb: ["DN 20, at least 600 l/h for the 6006", "119441", "7738437"],
      s26: ["NTC 10 kΩ at 25 °C, 12.6 kΩ at 20 °C", "998001", "7738466"],
      s25: ["NTC 10 kΩ at 25 °C, 12.6 kΩ at 20 °C", "998001", "7738466"],
      c27: ["Measures on the refrigerant side", "198762", "7738493"],
      s28: ["", "198792", "7738459"],
      wis: ["R410A up to 41.5 bar, water up to 3 bar", "914011", "7786282"],
      elem: ["3 kW, 230 V, 16 A type C circuit", "168014", "7738477"],
      reset: ["Trips at 90 °C", "179075", "7738454"],
      exp: ["8 litres, pre-charge 1 bar", "188261", "7738455"],
      filt: ["Filter with magnet, supplied with valves", "158804", "7738505"],
      kr: ["Part of the dirt separator", "158804", "7738505"],
      veil: ["Max. system pressure 3 bar. Pressure gauge 0 to 4 bar, separately 149954", "174430", "7738452"],
      ont: ["On the dirt separator: 159425 / 7738445", "159410", "7738447"],
      boiler: ["190 litres, enamelled steel, max. 10 bar", "102077", "7738504"],
      r22: ["1.6 kW, 230 V, 16 A type C circuit", "168015", "7738451"],
      afk: ["", "166711", ""],
      reg: ["Control board 6006/6008. Fuses T3.15A and T6.3A", "909174", "7738485"],
      kous: ["Cable harness X3", "109435", ""],
      g10: ["1/2 inch line, adapter to 5/8 inch", "164643", "7738448"],
      g11: ["1/4 inch line, adapter to 3/8 inch", "164644", "7738449"],
      buffer: ["40 litres, Ø 445 x 495 mm, max. 6 bar", "", ""],
      kast: ["592 x 647 x 1777 mm, 138 kg empty, 332 kg filled", "", ""],
      front: ["Approx. 450 mm wide, 1500 mm high", "937210", ""],
    };
    const show = (t, u) => {
      const p = $("pick");
      p.hidden = false;
      p.innerHTML = "<b></b><span></span>";
      p.firstChild.textContent = t;
      p.lastChild.textContent = u || "";
      {
        const q = sel ? SPC[sel] : null;
        if (q) {
          const e = document.createElement("div");
          e.className = "spc";
          for (const [k, v] of [
            ["Specification", q[0]],
            ["Atlantic code", q[1]],
            ["Remeha code", q[2]],
          ])
            if (v) {
              const r = document.createElement("div"),
                a = document.createElement("span");
              a.textContent = k;
              r.append(a, v);
              e.append(r);
            }
          p.append(e);
        }
      }
      const id = sel;
      if (id && P[id]) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = "Hide";
        b.onclick = () => {
          hid.add(id);
          sel = null;
          pk = null;
          p.hidden = true;
          verb();
          paint();
          mark();
        };
        p.append(b);
      }
    };
    const flyTo = (c, e) => {
      if (calm) {
        ctl.target.copy(c);
        cam.position.copy(e);
        fly = null;
        dirty = true;
      } else fly = { c0: ctl.target.clone(), e0: cam.position.clone(), c, e, t: 0 };
    };
    const choose = (n) => {
      const x = cat.find((q) => q[0] === n);
      if (!x) return;
      if (!/^([A-FNIOP]|2|4|5|8\/9|10|11|12|19)$/.test(n)) open();
      if (hid.delete(x[1])) verb();
      if (RP[1][n] && (!rk || n === "2")) setRk(n === "2" ? 2 : 1);
      pk = n;
      sel = x[1] || null;
      const big = /^[A-GS]$|^(20|22|23|28)$/.test(n),
        c = V(x[2]),
        k = (big ? 150 : n === "1" || n === "14" || n === "N" ? 120 : n === "V" ? 84 : n === "P" ? 88 : 62) * (cam.aspect < 1 ? 1.25 : 1);
      flyTo(
        c,
        c
          .clone()
          .add(
            V(
              n === "27"
                ? [0.3, 0.3, 0.9]
                : n === "N"
                  ? [1, 0.35, 0.35]
                  : n === "O"
                    ? [1, 0.2, -0.6]
                    : n === "23" || n === "S"
                      ? [0.55, 0.3, 0.9]
                      : n === "V"
                        ? [0.75, 0.4, -0.1]
                        : n === "M"
                          ? rk === 2
                            ? [0.1, 1, -0.3]
                            : [0.5, 0.95, 0.1]
                          : n === "14"
                            ? [-0.5, 0.7, 0.6]
                            : [-0.34, 0.3, 0.9],
            ).multiplyScalar(k),
          ),
      );
      show(
        n + "  " + x[3],
        n === "19"
          ? "Shows the water pressure."
          : n === "12"
            ? "The valve releases water when the system pressure gets too high."
            : n === "V"
              ? "From the outside you only see this small motor, low behind the pump. The valve itself is inside the block and sends the water to the floor or to the hot water tank."
              : n === "I"
                ? "Behind the cabinet, on the cold water pipe."
                : n === "6/7"
                  ? "There are two cover plates on top of the cabinet. The blank caps are underneath."
                  : P[x[1]][1],
      );
      if (innerWidth <= 820) {
        $("leg").hidden = true;
        view.classList.remove("metleg");
        $("legb").setAttribute("aria-expanded", false);
      }
      paint();
      mark();
    };
    const toggleLeg = (o) => {
      if (o) hulp(false);
      $("leg").hidden = !o;
      if (!o) {
        sel = null;
        $("pick").hidden = true;
      }
      drawPins();
      paint();
    };
    $("legb").onclick = () => toggleLeg($("leg").hidden);
    $("legx").onclick = () => {
      toggleLeg(false);
      $("legb").focus();
    };
    $("leg").onclick = (e) => {
      const b = e.target.closest(".rij");
      if (b) choose(b.dataset.n);
    };
    const hulp = (o) => {
      if (o && legOpen()) toggleLeg(false);
      $("hulp").hidden = !o;
      view.classList.toggle("methulp", o);
      $("hulpb").setAttribute("aria-expanded", o);
    };
    const seg = (id, k, v) =>
      $(id)
        .querySelectorAll("button")
        .forEach((b) => b.setAttribute("aria-pressed", b.dataset[k] === v));
    const verb = () => {
      const n = hid.size;
      $("terug").hidden = !n;
      $("terug").textContent = "Show all (" + n + ")";
      $("vuit").textContent = n ? "Tap a name to bring the part back." : "Tap a part and choose Hide.";
      $("vlijst").innerHTML = "";
      for (const id of hid) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = P[id][0];
        b.onclick = () => {
          hid.delete(id);
          verb();
          paint();
        };
        $("vlijst").append(b);
      }
      size();
    };
    const AZ = {
      voor: [
        [-16, 112, -10],
        [-16, 128, 330],
      ],
      achter: [
        [-16, 112, -20],
        [-16, 135, -350],
      ],
      links: [
        [-10, 118, -14],
        [-330, 135, -13],
      ],
      rechts: [
        [-4, 118, -14],
        [330, 135, -13],
      ],
      boven: [
        [-14, 160, -12],
        [-14, 430, -10],
      ],
    };
    const kijk = (a) => {
      const c = V(AZ[a][0]),
        e = V(AZ[a][1]),
        f = cam.aspect < 1 ? 1.05 + 0.45 * (1 - cam.aspect) : 1;
      flyTo(c, c.clone().add(e.sub(c).multiplyScalar(f)));
    };
    const LINKSBUITEN = new Set(["buffer", "p4", "pb", "pbk", "byp", "byp2", "vul", "beugel"]),
      SN = { voor: [[0, 0, -1], 38, -40], links: [[1, 0, 0], -30, 28], rechts: [[-1, 0, 0], 30, -29], boven: [[0, -1, 0], 226, 14] };
    const diep = () => {
      if (!snede) return;
      const [n, a, b] = SN[snede],
        q = a + ((b - a) * $("diep").value) / 100;
      vlak.normal.set(...n);
      vlak.constant = snede === "links" ? -q : q;
      dirty = true;
    };
    const snij = (v) => {
      snede = v;
      seg("snij", "s", v);
      $("diep").disabled = !v;
      ren.localClippingEnabled = !!v;
      for (const o of all) {
        const u = o.userData,
          m = o.material;
        if (u.sd === undefined) u.sd = m.side;
        const aan = v && u.id !== "muur" && !(v === "links" && LINKSBUITEN.has(u.id));
        m.clippingPlanes = aan ? [vlak] : null;
        m.side = aan ? T.DoubleSide : u.sd;
        m.needsUpdate = true;
      }
      diep();
      if (v) {
        const [c] = AZ[v],
          z = { voor: [-50, 150, 150], links: [-190, 160, 90], rechts: [190, 160, 90], boven: [-30, 340, 90] }[v];
        const t = V([0, 132, -6]);
        flyTo(t, V(z));
      }
      dirty = true;
    };
    const stand = (v) => {
      if (v) wm = v;
      $("flow").checked = !!v;
      seg("stand", "w", v);
      $("wuit").innerHTML = v ? WS[v].t : "Choose a mode.";
      paint();
    };
    const CI = {
      a: ["f5", "f5b", "p5", "m5", "nip", "moer", "byp", "z2"],
      r: ["f4", "p4", "pb", "pbk", "kr", "filt", "deb", "blok"],
      k: ["g10", "g11"],
    };
    const condens = () => {
      const aan = con !== null,
        nr = (i, d) => {
          const v = parseFloat(String($(i).value).replace(",", "."));
          return Number.isFinite(v) ? Math.max(+$(i).min, Math.min(+$(i).max, v)) : d;
        };
      if (!aan) {
        $("cuit").innerHTML = "";
        return;
      }
      const t = nr("ct", 24),
        v = nr("cv", 65),
        a = nr("ca", 18),
        g = Math.log(v / 100) + (17.62 * t) / (243.12 + t),
        dp = (243.12 * g) / (17.62 - g),
        T2 = { a, r: a + 3, k: a - 6 },
        f = (x) => x.toFixed(1),
        uit = { nat: [], krap: [], droog: [] };
      con = {};
      for (const q in CI)
        for (const id of CI[q]) {
          const m = T2[q] - dp,
            z = m <= 0 ? "nat" : m < 2 ? "krap" : "droog";
          con[id] = { nat: 0xd6281f, krap: 0xf0ae1c, droog: 0x2f9e57 }[z];
          uit[z].push(P[id][0].split(",")[0].toLowerCase());
        }
      const rij = (z, c, n) =>
        uit[z].length ? `<li><i style="background:${c}"></i><span><b>${n}:</b> ${[...new Set(uit[z])].join(", ")}</span></li>` : "";
      $("cuit").innerHTML =
        `<p><b>Dew point ${f(dp)} °C.</b> Keep the supply at ${f(Math.ceil((dp + 2) * 2) / 2)} °C or higher to stay dry everywhere except the refrigerant lines.</p><ul class="uit">${rij("nat", "#d6281f", "Gets wet")}${rij("krap", "#f0ae1c", "Borderline, less than 2 °C margin")}${rij("droog", "#2f9e57", "Stays dry")}</ul><p>Estimate for parts without insulation. Assumed: return 3 °C warmer than the supply, refrigerant 6 °C colder. Grey is insulated or not cold.</p>`;
    };
    const size = () => {
      const tb = document.querySelector(".tools").offsetHeight + 20;
      $("leg").style.bottom = $("pick").style.bottom = tb + "px";
      if (innerWidth <= 820) {
        $("hulp").style.bottom = tb + "px";
        $("hulp").style.maxHeight = "";
      } else {
        $("hulp").style.bottom = "";
        $("hulp").style.maxHeight = view.clientHeight - tb - 12 + "px";
      }
      const w = view.clientWidth,
        h = view.clientHeight;
      ren.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      dirty = true;
    };
    const start = (jump) => {
      const c = V(START.c),
        e = V(START.e),
        f = cam.aspect < 1 ? 1.05 + 0.55 * (1 - cam.aspect) : 1;
      const p = c.clone().add(e.sub(c).multiplyScalar(f));
      if (jump || calm) {
        ctl.target.copy(c);
        cam.position.copy(p);
        fly = null;
        dirty = true;
      } else flyTo(c, p);
    };
    const place = () => {
      const w = view.clientWidth,
        h = view.clientHeight,
        used = [];
      if (!$("wtl").hidden) {
        const d = $("wtl"),
          q = V([-20, 126.6, -16]).project(cam),
          b = d.offsetWidth,
          x = Math.max(b / 2 + 6, Math.min(w - b / 2 - 60, ((q.x + 1) / 2) * w)),
          y = Math.max(20, Math.min(h - 90, ((1 - q.y) / 2) * h));
        d.style.visibility = q.z < 1 ? "visible" : "hidden";
        d.style.transform = `translate(${x - b / 2}px,${y - 13}px)`;
        used.push([x, y, b]);
      }
      {
        const u = [];
        for (const [d, p, n] of pins) {
          const q = p.clone().project(cam),
            b = d.offsetWidth;
          let x = ((q.x + 1) / 2) * w,
            y = ((1 - q.y) / 2) * h;
          const buiten = q.z > 1 || x < -10 || x > w + 10 || y < -10 || y > h + 10;
          d.style.visibility = buiten ? "hidden" : "visible";
          if (buiten) continue;
          for (let i = 0; i < 6; i++) {
            const o = u.find((v) => Math.abs(v[0] - x) < (v[2] + b) / 2 && Math.abs(v[1] - y) < 25);
            if (!o) break;
            y = o[1] + (y >= o[1] ? 25 : -25);
          }
          u.push([x, y, b]);
          d.style.transform = `translate(${x - b / 2}px,${y - 13}px)`;
        }
      }
    };
    let last = 0;
    const tick = (t) => {
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (fly) {
        fly.t = Math.min(1, fly.t + dt / 0.8);
        const k = 1 - (1 - fly.t) ** 3;
        ctl.target.lerpVectors(fly.c0, fly.c, k);
        cam.position.lerpVectors(fly.e0, fly.e, k);
        dirty = true;
        if (fly.t === 1) fly = null;
      }
      if ($("flow").checked) {
        if (!calm) phase = (phase + dt * 0.03) % 1;
        dots.forEach((d, i) => {
          const q = WS[wm];
          if (i >= q.n) return;
          const u = (i / q.n + phase) % 1;
          d.position.copy(q.c.getPointAt(u));
          d.material.color.copy(hx(u < q.k ? q.a : q.b));
        });
        dirty = true;
      }
      if (ctl.update()) dirty = true;
      if (dirty) {
        dirty = false;
        if (document.activeElement !== $("hoog") || fly) $("hoog").value = ctl.target.y;
        ren.render(sc, cam);
        place();
      }
    };
    $("home").onclick = () => {
      sel = null;
      pk = null;
      $("pick").hidden = true;
      start();
      paint();
      mark();
    };
    $("bare").onchange = paint;
    const open = () => {
      if ($("kast").checked) {
        $("kast").checked = false;
        setRk(0);
        paint();
      }
    };
    $("kast").onchange = () => {
      setRk($("kast").checked ? 2 : 0);
      paint();
    };
    $("rkb").onclick = () => {
      const k = $("kast").checked;
      $("kast").checked = false;
      setRk(k ? 1 : (rk + 1) % 3);
      paint();
    };
    setRk(0);
    $("hulpb").onclick = () => hulp($("hulp").hidden);
    $("hulpx").onclick = () => {
      hulp(false);
      $("hulpb").focus();
    };
    const tik = (id, k, f) =>
      ($(id).onclick = (e) => {
        const b = e.target.closest("button");
        if (b) f(b.dataset[k]);
      });
    tik("aanz", "a", kijk);
    tik("snij", "s", snij);
    tik("stand", "w", stand);
    tik("cond", "c", (v) => {
      con = v ? {} : null;
      seg("cond", "c", v);
      condens();
      paint();
    });
    $("diep").oninput = diep;
    const naar = (y) => {
      fly = null;
      y = Math.max(0, Math.min(220, y));
      const d = y - ctl.target.y;
      ctl.target.y = y;
      cam.position.y += d;
      dirty = true;
    };
    $("hoog").oninput = () => naar(+$("hoog").value);
    {
      let t;
      const stop = () => clearInterval(t);
      for (const [id, s] of [
        ["hop", 1],
        ["neer", -1],
      ]) {
        const b = $(id);
        b.onpointerdown = () => {
          stop();
          t = setInterval(() => naar(ctl.target.y + s * 2), 30);
        };
        b.onpointerup = b.onpointerleave = b.onpointercancel = stop;
        b.onclick = (e) => {
          if (!e.detail) naar(ctl.target.y + s * 12);
        };
      }
    }
    view.addEventListener(
      "wheel",
      (e) => {
        if (!e.shiftKey || e.target !== ren.domElement) return;
        e.preventDefault();
        e.stopPropagation();
        naar(ctl.target.y - (e.deltaY || e.deltaX) * 0.08);
      },
      { capture: true, passive: false },
    );
    addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        naar(ctl.target.y + (e.key === "ArrowUp" ? 8 : -8));
      }
    });
    for (const i of ["ct", "cv", "ca"])
      $(i).oninput = () => {
        if (!con) {
          con = {};
          seg("cond", "c", "1");
        }
        condens();
        paint();
      };
    $("flow").onchange = () => stand($("flow").checked ? wm : "");
    $("terug").onclick = () => {
      hid.clear();
      verb();
      paint();
    };
    let dn;
    ren.domElement.addEventListener("pointerdown", (e) => {
      dn = [e.clientX, e.clientY];
      fly = null;
    });
    ren.domElement.addEventListener("pointerup", (e) => {
      if (!dn || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 6) return;
      const r = ren.domElement.getBoundingClientRect(),
        rc = new T.Raycaster();
      rc.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: 1 - ((e.clientY - r.top) / r.height) * 2 }, cam);
      const h = rc
        .intersectObjects(all.filter((o) => o.visible && o.userData.id !== "muur"))
        .find((q) => !snede || !q.object.material.clippingPlanes || vlak.distanceToPoint(q.point) >= 0);
      sel = h ? h.object.userData.id : null;
      const q = sel && P[sel],
        z = cat.find((x) => x[1] === sel);
      pk = z && legOpen() ? z[0] : null;
      $("pick").hidden = !q;
      if (q) show(q[0], q[1]);
      paint();
      mark();
    });
    new ResizeObserver(size).observe(view);
    size();
    start(true);
    paint();
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (legOpen()) toggleLeg(false);
        if (!$("hulp").hidden) hulp(false);
      }
    });
    requestAnimationFrame(tick);
  }
}
