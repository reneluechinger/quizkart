(function () {
  'use strict';

  let _0x13f1a1 = 210;
  const _0x1af490 = 1.1;
  const _0x3838bb = Math.round(_0x1af490 * 4000);
  const _0x4a856e = Math.round(_0x1af490 * 2250);
  const _0x24c82f = "quizkart-v1-";
  const _0x5712c1 = ["#E24B4A", "#378ADD", "#FAC775", "#7F77DD", "#1D9E75", "#F0997B", "#D4537E", "#85B7EB", "#97C459", "#EF9F27", "#5DCAA5", "#ED93B1", "#AFA9EC", "#ffffff", "#888780", "#3B6D11", "#1B3A8C", "#8B4513", "#FFE600", "#00C2C7"];
  const _0xa42843 = 24;
  const _0x364e71 = ["turbo", "rocket", "oil", "freeze", "teleport", "monster", "bomb", "slime", "fire", "timebomb", "ultra"];
  const _0x494d96 = {
    turbo: "⚡",
    rocket: "🚀",
    oil: "🛢️",
    freeze: "❄️",
    teleport: "🌀",
    monster: "🛻",
    bomb: "🧨",
    slime: "🟢",
    fire: "🔥",
    timebomb: "💣",
    ultra: "🌟"
  };
  const _0x33ae05 = {
    turbo: "Turbo",
    rocket: "Geschoss",
    oil: "Ölfleck",
    freeze: "Alle einfrieren",
    teleport: "Teleport",
    monster: "Monster Truck",
    bomb: "Motorbombe",
    slime: "Schleimbombe",
    fire: "Feuerballkanone",
    timebomb: "Bombe",
    ultra: "ULTRACAR"
  };
  const _0xbd1a6b = 3;
  const _0x437a4b = 10;
  const _0x2efc98 = 2;
  const _0x4fafae = 10;
  const _0x426615 = 5;
  const _0x6193d5 = _0x13f1a1 / 2 + 25;
  const _0x440631 = {
    race: 0,
    question: 1,
    flat: 2,
    spin: 3,
    frozen: 4,
    done: 5,
    squash: 6,
    smoke: 7,
    fall: 8
  };
  const _0x4b9a46 = ["Blitz", "Komet", "Flitzer", "Rakete", "Wirbel", "Pfeil", "Donner", "Funke", "Zickzack", "Sprinti", "Brummi", "Rasant", "Turbo-Tom", "Speedy", "Düse", "Wusel", "Zack", "Hui", "Kurvi"];
  const _0x44bedd = 30;
  const _0x410798 = 265;
  const _0x46b277 = 450;
  const _0x50b939 = 350;
  const _0x4e81dc = 650;
  const _0x73607e = -100;
  const _0x53d3ff = 2.7;
  const _0x2e5f59 = [{
    id: "wiese",
    name: "Grüne Wiese",
    level: "leicht",
    text: "QUIZ-KART",
    textPos: [1650, 1130],
    ctrl: [[320, 1125], [320, 700], [440, 420], [720, 300], [1300, 300], [1900, 300], [2300, 380], [2520, 620], [2740, 820], [3120, 840], [3480, 720], [3700, 900], [3700, 1350], [3580, 1720], [3280, 1940], [2700, 1960], [2100, 1960], [1500, 1960], [900, 1960], [560, 1860], [380, 1600]],
    feats: [{
      t: "tunnel",
      a: 0.19,
      b: 0.235
    }, {
      t: "hill",
      a: 0.43,
      b: 0.565,
      h: 160
    }, {
      t: "hill",
      a: 0.815,
      b: 0.86,
      h: 45
    }, {
      t: "bridge",
      c: 0.7,
      w: 0.012,
      water: "#4aa3df",
      lake: 1
    }],
    gates: [0.07, 0.29, 0.4, 0.61, 0.79, 0.88]
  }, {
    id: "candy",
    name: "Candy Race",
    level: "mittel",
    text: "CANDY RACE",
    textPos: [880, 1160],
    ctrl: [[300, 1200], [300, 700], [450, 400], [800, 300], [1300, 300], [1560, 450], [1620, 750], [1760, 1000], [2050, 1060], [2260, 860], [2310, 560], [2500, 340], [2900, 300], [3300, 330], [3600, 500], [3700, 800], [3500, 1060], [3150, 1170], [3060, 1420], [3300, 1660], [3650, 1760], [3650, 2010], [3200, 2080], [2600, 2050], [2200, 1850], [1900, 1600], [1500, 1600], [1200, 1850], [800, 2000], [450, 1900], [300, 1600]],
    feats: [{
      t: "hill",
      a: 0.075,
      b: 0.172,
      h: 150
    }, {
      t: "hill",
      a: 0.515,
      b: 0.555,
      h: 50
    }, {
      t: "tunnel",
      a: 0.369,
      b: 0.4,
      cake: 1
    }, {
      t: "bridge",
      c: 0.698,
      w: 0.011,
      water: "#3a1c0b",
      lake: 1
    }],
    gates: [0.2, 0.31, 0.45, 0.63, 0.77, 0.91]
  }, {
    id: "vulkan",
    name: "Vulkaninsel",
    level: "schwer",
    text: "",
    textPos: null,
    volcano: [1020, 1180],
    ctrl: [[850, 1950], [1300, 1810], [1650, 1450], [2000, 1125], [2350, 800], [2620, 560], [2900, 560], [3150, 330], [3560, 400], [3790, 760], [3560, 1110], [3790, 1450], [3640, 1830], [3150, 1960], [2800, 1880], [2650, 1640], [2350, 1450], [2000, 1125], [1650, 800], [1430, 560], [1180, 600], [950, 350], [520, 380], [260, 700], [470, 1050], [300, 1300], [250, 1560], [470, 1860]],
    feats: [{
      t: "hill",
      a: 0.243,
      b: 0.312,
      h: 120
    }, {
      t: "bridge",
      c: 0.515,
      w: 0.012,
      water: "#ff6a1a",
      lake: 1,
      lava: 1
    }, {
      t: "over",
      c: 0.6357,
      h: 130
    }, {
      t: "tunnel",
      a: 0.903,
      b: 0.938
    }],
    gates: [0.05, 0.21, 0.33, 0.45, 0.75, 0.86]
  }, {
    id: "grusel",
    name: "Gruselpfad",
    level: "lang",
    text: "",
    textPos: null,
    ctrl: [[300, 1350], [300, 800], [420, 450], [750, 290], [1000, 330], [1080, 700], [1250, 1020], [1440, 880], [1420, 560], [1480, 330], [1700, 500], [1720, 820], [2000, 1125], [2350, 1450], [2520, 1800], [2800, 1990], [3400, 2010], [3780, 1930], [3840, 1760], [3720, 1660], [3420, 1650], [3170, 1470], [3170, 1040], [3420, 860], [3720, 850], [3840, 740], [3800, 480], [3600, 310], [3300, 310], [3120, 480], [2900, 560], [2740, 470], [2620, 380], [2440, 420], [2300, 700], [2000, 1125], [1600, 1530], [1430, 1870], [1180, 1990], [1030, 1780], [1030, 1350], [860, 1120], [690, 1350], [720, 1800], [580, 1990], [360, 1880]],
    feats: [{
      t: "tunnel",
      a: 0.105,
      b: 0.128
    }, {
      t: "cave",
      a: 0.225,
      ca: 0.25,
      cb: 0.31,
      b: 0.335,
      d: 160
    }, {
      t: "hill",
      a: 0.36,
      b: 0.39,
      h: 90
    }, {
      t: "hill",
      a: 0.88,
      b: 0.905,
      h: 60
    }],
    shortcut: {
      a: 0.425,
      b: 0.555
    },
    pads: [{
      f: 0.022,
      side: 1
    }, {
      f: 0.35,
      side: -1
    }, {
      f: 0.768,
      side: 1
    }, {
      f: 0.865,
      side: -1
    }],
    gates: [0.045, 0.17, 0.4, 0.6, 0.68, 0.81, 0.93]
  }, {
    id: "xmas",
    name: "Weihnachtswald",
    level: "lang",
    text: "",
    textPos: null,
    ctrl: [[300, 1350], [300, 800], [420, 450], [750, 300], [1150, 300], [1300, 390], [1340, 640], [1600, 720], [1860, 640], [1900, 390], [2050, 300], [2600, 290], [3200, 300], [3600, 320], [3830, 560], [3720, 820], [3420, 830], [3170, 1040], [3170, 1470], [3420, 1650], [3720, 1660], [3840, 1780], [3720, 1990], [3300, 2010], [2850, 2010], [2450, 1990], [2280, 1800], [2220, 1500], [2156, 1344], [2000, 1280], [1844, 1344], [1780, 1500], [1844, 1656], [2000, 1720], [2156, 1656], [2220, 1500], [2156, 1344], [2000, 1280], [1844, 1344], [1780, 1500], [1690, 1650], [1560, 1830], [1430, 1990], [1180, 1900], [1120, 1450], [900, 1150], [650, 1350], [640, 1800], [470, 1990], [310, 1800]],
    feats: [{
      t: "tower",
      a: 0.6258,
      top: 0.7763,
      b: 0.8055,
      H: 330
    }],
    shortcuts: [{
      a: 0.1141,
      b: 0.211,
      type: "ice",
      w: 150
    }, {
      a: 0.3385,
      b: 0.4846,
      type: "jump"
    }],
    rails: [{
      f: 0.5604
    }, {
      f: 0.27
    }],
    pads: [{
      f: 0.02,
      side: 1
    }, {
      f: 0.255,
      side: -1
    }, {
      f: 0.542,
      side: 1
    }, {
      f: 0.866,
      side: -1
    }],
    gates: [0.045, 0.238, 0.3, 0.53, 0.585, 0.83, 0.93]
  }];
  if (globalThis.QuizKartDirtStadium) {
    _0x2e5f59.push(globalThis.QuizKartDirtStadium.course());
  }
  if (globalThis.QuizKartN64) {
    _0x2e5f59.push(...globalThis.QuizKartN64.courses());
  }
  for (const _0xae0417 of _0x2e5f59) {
    _0xae0417.ctrl = _0xae0417.ctrl.map(([_0xca409e, _0x3b31bd]) => [_0xca409e * _0x1af490, _0x3b31bd * _0x1af490]);
    if (_0xae0417.textPos) {
      _0xae0417.textPos = _0xae0417.textPos.map(_0x3cb46b => _0x3cb46b * _0x1af490);
    }
    if (_0xae0417.volcano) {
      _0xae0417.volcano = _0xae0417.volcano.map(_0x3f38e8 => _0x3f38e8 * _0x1af490);
    }
  }
  const _0x174e47 = 1;
  const _0x31aa97 = 2;
  const _0x1fbae9 = 4;
  const _0x39245e = 8;
  const _0x160415 = 16;
  const _0x4e619b = 32;
  const _0xb597f4 = 64;
  const _0x569641 = 128;
  const _0x258200 = 2;
  const _0x3b60b6 = 1.1;
  let _0x57d467 = 0.65;
  let _0x55ee64 = 3;
  let _0x4d4ed0 = 0.9;
  const _0x52a8db = 80;
  const _0x1a510c = 55;
  const _0x385d10 = 170;
  const _0x1b087f = 365;
  const _0x435cd9 = 36;
  const _0x76baab = 45;
  const _0x29478e = 2;
  const _0x4789a4 = 1.5;
  const _0x561aa6 = 3;
  const _0x1fd9fc = 4 / 3;
  const _0x10ebee = 85;
  const _0x41ac31 = 150;
  const _0x4032a7 = 55;
  const _0x658135 = 430;
  const _0x1ff049 = 1.05;
  const _0x5b6e2d = 75;
  const _0x14e7e8 = 170;
  const _0x54f9f9 = 70;
  const _0x3dec6d = 14;
  const _0x446fdc = 8;
  const _0x30f198 = 1.3;
  const _0x460b63 = 0.8;
  const _0x7dda97 = 1.9;
  function _0x4840ee(_0x1ae1f0, _0x2d7e84, _0x5b2364) {
    _0x1ae1f0.trickBlock &= _0x2d7e84;
    const _0x4845ef = _0x2d7e84 & ~_0x1ae1f0.trickBlock;
    const _0x5ac89b = _0x446fdc * _0x5b2364;
    const _0x22fcfb = _0x29e2a3 => {
      const _0x7dc87b = _0x29e2a3 - Math.round(_0x29e2a3 / (Math.PI * 2)) * 2 * Math.PI;
      if (Math.abs(_0x7dc87b) < _0x7dda97) {
        return _0x29e2a3 - Math.sign(_0x7dc87b) * Math.min(Math.abs(_0x7dc87b), _0x5b2364 * 8);
      } else {
        return _0x29e2a3;
      }
    };
    if (_0x4845ef & 1) {
      _0x1ae1f0.trickP += _0x5ac89b;
    } else if (_0x4845ef & 2) {
      _0x1ae1f0.trickP -= _0x5ac89b;
    } else {
      _0x1ae1f0.trickP = _0x22fcfb(_0x1ae1f0.trickP);
    }
    if (_0x4845ef & 8) {
      _0x1ae1f0.trickY += _0x5ac89b;
    } else if (_0x4845ef & 4) {
      _0x1ae1f0.trickY -= _0x5ac89b;
    } else {
      _0x1ae1f0.trickY = _0x22fcfb(_0x1ae1f0.trickY);
    }
  }
  function _0x3e0b82(_0x4a5756, _0x146bf1) {
    return _0x4a5756 + Math.random() * (_0x146bf1 - _0x4a5756);
  }
  function _0x1ab62e(_0x4ad3c3) {
    if (!Number.isFinite(_0x4ad3c3)) {
      return 0;
    }
    const _0x511122 = Math.PI * 2;
    _0x4ad3c3 = ((_0x4ad3c3 + Math.PI) % _0x511122 + _0x511122) % _0x511122 - Math.PI;
    return _0x4ad3c3;
  }
  function _0x1cef6d(_0x46a64d) {
    for (let _0x1cf4c3 = _0x46a64d.length - 1; _0x1cf4c3 > 0; _0x1cf4c3--) {
      const _0x5e5485 = Math.floor(Math.random() * (_0x1cf4c3 + 1));
      [_0x46a64d[_0x1cf4c3], _0x46a64d[_0x5e5485]] = [_0x46a64d[_0x5e5485], _0x46a64d[_0x1cf4c3]];
    }
    return _0x46a64d;
  }
  function _0xe04d94(_0xc02d62) {
    return String(_0xc02d62 || "").replace(/[<>"'`\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 14);
  }
  function _0x565521(_0x37371e) {
    const _0x4db322 = _0x37371e.ctrl || _0x37371e;
    const _0x32df3c = [];
    const _0x4258a7 = _0x4db322.length;
    const _0x5eb63d = 30;
    for (let _0x2b8052 = 0; _0x2b8052 < _0x4258a7; _0x2b8052++) {
      const _0x56e176 = _0x4db322[(_0x2b8052 - 1 + _0x4258a7) % _0x4258a7];
      const _0x44cb16 = _0x4db322[_0x2b8052];
      const _0x4d4d9e = _0x4db322[(_0x2b8052 + 1) % _0x4258a7];
      const _0x19e025 = _0x4db322[(_0x2b8052 + 2) % _0x4258a7];
      for (let _0x41b4ea = 0; _0x41b4ea < _0x5eb63d; _0x41b4ea++) {
        const _0x35315c = _0x41b4ea / _0x5eb63d;
        const _0x203fe7 = _0x35315c * _0x35315c;
        const _0x38787f = _0x203fe7 * _0x35315c;
        const _0x5832c8 = (_0x12c665, _0x1beb03, _0x5b3c6c, _0x4c740b) => (_0x1beb03 * 2 + (-_0x12c665 + _0x5b3c6c) * _0x35315c + (_0x12c665 * 2 - _0x1beb03 * 5 + _0x5b3c6c * 4 - _0x4c740b) * _0x203fe7 + (-_0x12c665 + _0x1beb03 * 3 - _0x5b3c6c * 3 + _0x4c740b) * _0x38787f) * 0.5;
        _0x32df3c.push([_0x5832c8(_0x56e176[0], _0x44cb16[0], _0x4d4d9e[0], _0x19e025[0]), _0x5832c8(_0x56e176[1], _0x44cb16[1], _0x4d4d9e[1], _0x19e025[1])]);
      }
    }
    const _0x5dd601 = [];
    let _0x2a4520 = 0;
    for (let _0x1f59b8 = 0; _0x1f59b8 < _0x32df3c.length; _0x1f59b8++) {
      const _0x432ab9 = _0x32df3c[_0x1f59b8];
      const _0x4f25ba = _0x32df3c[(_0x1f59b8 + 1) % _0x32df3c.length];
      const _0x57d895 = Math.hypot(_0x4f25ba[0] - _0x432ab9[0], _0x4f25ba[1] - _0x432ab9[1]);
      _0x5dd601.push(_0x57d895);
      _0x2a4520 += _0x57d895;
    }
    const _0x408a47 = Math.round(_0x2a4520 / 8);
    const _0xefde0f = _0x2a4520 / _0x408a47;
    const _0xd55b82 = [];
    let _0x218e9f = 0;
    let _0x411d50 = 0;
    for (let _0x33d314 = 0; _0x33d314 < _0x408a47; _0x33d314++) {
      const _0x193b37 = _0x33d314 * _0xefde0f;
      while (_0x218e9f < _0x5dd601.length - 1 && _0x411d50 + _0x5dd601[_0x218e9f] < _0x193b37) {
        _0x411d50 += _0x5dd601[_0x218e9f];
        _0x218e9f++;
      }
      const _0x1bb007 = _0x32df3c[_0x218e9f];
      const _0x413e7c = _0x32df3c[(_0x218e9f + 1) % _0x32df3c.length];
      const _0x4c436d = _0x5dd601[_0x218e9f] ? Math.min(1, (_0x193b37 - _0x411d50) / _0x5dd601[_0x218e9f]) : 0;
      _0xd55b82.push({
        x: _0x1bb007[0] + (_0x413e7c[0] - _0x1bb007[0]) * _0x4c436d,
        y: _0x1bb007[1] + (_0x413e7c[1] - _0x1bb007[1]) * _0x4c436d
      });
    }
    for (let _0x5ce2cd = 0; _0x5ce2cd < _0x408a47; _0x5ce2cd++) {
      const _0x509076 = _0xd55b82[(_0x5ce2cd - 1 + _0x408a47) % _0x408a47];
      const _0x134fd0 = _0xd55b82[(_0x5ce2cd + 1) % _0x408a47];
      const _0x16810f = _0x134fd0.x - _0x509076.x;
      const _0x44766b = _0x134fd0.y - _0x509076.y;
      const _0x2cafcd = Math.hypot(_0x16810f, _0x44766b) || 1;
      _0xd55b82[_0x5ce2cd].tx = _0x16810f / _0x2cafcd;
      _0xd55b82[_0x5ce2cd].ty = _0x44766b / _0x2cafcd;
      _0xd55b82[_0x5ce2cd].nx = -_0x44766b / _0x2cafcd;
      _0xd55b82[_0x5ce2cd].ny = _0x16810f / _0x2cafcd;
      _0xd55b82[_0x5ce2cd].ang = Math.atan2(_0x44766b, _0x16810f);
      _0xd55b82[_0x5ce2cd].h = 0;
      _0xd55b82[_0x5ce2cd].z = 0;
    } // Mini Nonen: optional, cyclic height profile for the reference circuits.
    const profile = _0x37371e.profile;
    if (Array.isArray(profile) && profile.length > 1) {
      for (let i = 0; i < _0xd55b82.length; i++) {
        const pos = i * profile.length / _0xd55b82.length;
        const j = Math.floor(pos);
        const blend = pos - j;
        _0xd55b82[i].h = profile[j] * (1 - blend) + profile[(j + 1) % profile.length] * blend;
      }
    }
    const _0x596190 = _0x1ba0e9 => _0x1ba0e9 <= 0 ? 0 : _0x1ba0e9 >= 1 ? 1 : _0x1ba0e9 * _0x1ba0e9 * (3 - _0x1ba0e9 * 2);
    const _0x19ccf0 = (_0x201dbd, _0x2fa3f2, _0x1efbe1) => {
      const _0x124b42 = Math.round(_0x201dbd * _0x408a47);
      const _0x222dcf = Math.round(_0x2fa3f2 * _0x408a47);
      for (let _0x3d42e1 = _0x124b42; _0x3d42e1 <= _0x222dcf; _0x3d42e1++) {
        _0x1efbe1((_0x3d42e1 % _0x408a47 + _0x408a47) % _0x408a47, (_0x3d42e1 - _0x124b42) / Math.max(1, _0x222dcf - _0x124b42));
      }
    };
    for (const _0x4e249e of _0x37371e.feats || []) {
      if (_0x4e249e.t === "hill") {
        _0x19ccf0(_0x4e249e.a, _0x4e249e.b, (_0x494b0, _0x42037f) => {
          _0xd55b82[_0x494b0].h = Math.max(_0xd55b82[_0x494b0].h, _0x4e249e.h * Math.sin(Math.PI * _0x42037f) ** 2);
          _0xd55b82[_0x494b0].z |= _0x160415;
        });
      } else if (_0x4e249e.t === "tunnel") {
        _0x19ccf0(_0x4e249e.a, _0x4e249e.b, _0x50df47 => {
          _0xd55b82[_0x50df47].z |= _0x174e47;
        });
      } else if (_0x4e249e.t === "cave") {
        _0x19ccf0(_0x4e249e.a, _0x4e249e.b, (_0x35578f, _0x1ab7bf) => {
          const _0xdc1037 = _0x4e249e.a + _0x1ab7bf * (_0x4e249e.b - _0x4e249e.a);
          const _0x46ab3a = _0xdc1037 < _0x4e249e.ca ? -_0x4e249e.d * _0x596190((_0xdc1037 - _0x4e249e.a) / (_0x4e249e.ca - _0x4e249e.a)) : _0xdc1037 > _0x4e249e.cb ? -_0x4e249e.d * _0x596190((_0x4e249e.b - _0xdc1037) / (_0x4e249e.b - _0x4e249e.cb)) : -_0x4e249e.d;
          _0xd55b82[_0x35578f].h = Math.min(_0xd55b82[_0x35578f].h, _0x46ab3a);
          _0xd55b82[_0x35578f].z |= _0x4e619b;
          if (_0xdc1037 >= _0x4e249e.ca && _0xdc1037 <= _0x4e249e.cb) {
            _0xd55b82[_0x35578f].z |= _0x174e47;
          }
        });
      } else if (_0x4e249e.t === "tower") {
        _0x19ccf0(_0x4e249e.a, _0x4e249e.top, (_0x5103d5, _0xad81d7) => {
          _0xd55b82[_0x5103d5].h = _0x4e249e.H * _0xad81d7;
          _0xd55b82[_0x5103d5].z |= _0xb597f4;
        });
        _0x19ccf0(_0x4e249e.top, _0x4e249e.b, (_0x47779f, _0x20ec4c) => {
          _0xd55b82[_0x47779f].h = _0x4e249e.H * (1 - _0x20ec4c) + _0x20ec4c * 140 * (1 - _0x20ec4c);
          if (_0x20ec4c > 0 && _0x20ec4c < 1) {
            _0xd55b82[_0x47779f].z |= _0x569641;
          }
        });
      } else if (_0x4e249e.t === "bridge") {
        _0x19ccf0(_0x4e249e.c - _0x4e249e.w, _0x4e249e.c + _0x4e249e.w, (_0x34a1a6, _0x484b44) => {
          _0xd55b82[_0x34a1a6].h = Math.max(_0xd55b82[_0x34a1a6].h, Math.sin(Math.PI * _0x484b44) * 22);
          _0xd55b82[_0x34a1a6].z |= _0x31aa97;
        });
      } else if (_0x4e249e.t === "over") {
        const _0x4bcb45 = Math.round(_0x4e249e.c * _0x408a47);
        const _0x45993e = 30;
        const _0x3cc82c = 78;
        for (let _0x3be255 = -(_0x45993e + _0x3cc82c); _0x3be255 <= _0x45993e + _0x3cc82c; _0x3be255++) {
          const _0x27d485 = ((_0x4bcb45 + _0x3be255) % _0x408a47 + _0x408a47) % _0x408a47;
          const _0x54901c = Math.abs(_0x3be255) <= _0x45993e ? 1 : _0x596190(1 - (Math.abs(_0x3be255) - _0x45993e) / _0x3cc82c);
          _0xd55b82[_0x27d485].h = Math.max(_0xd55b82[_0x27d485].h, _0x4e249e.h * _0x54901c);
          _0xd55b82[_0x27d485].z |= _0x1fbae9;
        }
      }
    }
    const qkMainGap = globalThis.QuizKartN64?.compileMainGap?.(_0x37371e.authoredGap, _0xd55b82, _0x569641);
    for (let _0x151f83 = 0; _0x151f83 < _0x408a47; _0x151f83++) {
      for (let _0x433ba3 = _0x151f83 + 45; _0x433ba3 < _0x408a47; _0x433ba3++) {
        if (_0x408a47 - (_0x433ba3 - _0x151f83) < 45) {
          continue;
        }
        if ((_0xd55b82[_0x151f83].x - _0xd55b82[_0x433ba3].x) ** 2 + (_0xd55b82[_0x151f83].y - _0xd55b82[_0x433ba3].y) ** 2 < (_0x13f1a1 * 1.05) ** 2) {
          _0xd55b82[_0x151f83].z |= _0x39245e;
          _0xd55b82[_0x433ba3].z |= _0x39245e;
        }
      }
    }
    const _0x3c89c9 = {
      pts: _0xd55b82,
      N: _0x408a47,
      len: _0x2a4520,
      mainGap: qkMainGap
    };
    if (_0x37371e.id === "n64-rainbow-road") {
      _0x3c89c9.openEdges = true;
    }
    if (_0x37371e.id === "n64-kalimari-desert") {
      _0x3c89c9.train = globalThis.QuizKartKalimariTrain?.build(_0x37371e.id, _0xd55b82, _0x13f1a1);
    }
    _0x3c89c9.width = _0x13f1a1;
    _0x3c89c9.qkInteractions = globalThis.QuizKartTrackInteractions?.build(_0x37371e.id, _0xd55b82, _0x13f1a1);
    _0x3c89c9.scs = (_0x37371e.shortcuts || (_0x37371e.shortcut ? [_0x37371e.shortcut] : [])).map((_0x5ef5c4, _0x305a2b) => _0x2b22a7(_0x5ef5c4, _0x3c89c9, _0x305a2b)).filter(Boolean);
    _0x3c89c9.sc = _0x3c89c9.scs[0] || null;
    _0x3c89c9.rails = (_0x37371e.rails || (_0x37371e.rail ? [_0x37371e.rail] : [])).map(_0x33b0fa => _0x497d5e(_0x33b0fa, _0x3c89c9));
    _0x3c89c9.rail = _0x3c89c9.rails[0] || null;
    _0x3c89c9.pads = _0x221c01(_0x37371e, _0x3c89c9);
    _0x3c89c9.kickers = _0x5716c3(_0x37371e, _0x3c89c9);
    return _0x3c89c9;
  } // Independent branch index is encoded in the existing NetLite flags value.
  function qkBranchIndex(f) {
    return (f & 1024 ? 1 : 0) | (f & 8192 ? 2 : 0);
  }
  function qkBranchFlags(k) {
    return (k & 1 ? 1024 : 0) | (k & 2 ? 8192 : 0);
  }
  function _0x2b22a7(_0x11e666, _0x59a4be, _0x10a5eb) {
    if (!_0x11e666) {
      return null;
    }
    if (_0x11e666.ctrl || _0x11e666.airOnly) {
      return globalThis.QuizKartBranchRoutes?.compile(_0x11e666, _0x59a4be, _0x10a5eb) || null;
    }
    const _0x3e03f6 = _0x11e666.type || "jump";
    const _0x5c6e6a = _0x11e666.w || _0x385d10;
    const {
      pts: _0x874a6c,
      N: _0x51900a
    } = _0x59a4be;
    const _0x35b1d6 = Math.round(_0x11e666.a * _0x51900a) % _0x51900a;
    const _0x186d81 = Math.round(_0x11e666.b * _0x51900a) % _0x51900a;
    const _0x4eb950 = _0x874a6c[_0x35b1d6];
    const _0x130a6f = _0x874a6c[_0x186d81];
    const _0x41741a = Math.hypot(_0x130a6f.x - _0x4eb950.x, _0x130a6f.y - _0x4eb950.y);
    const _0x9bc52a = _0x41741a * 0.33;
    const _0x13a96c = {
      x: _0x4eb950.x + _0x4eb950.tx * _0x9bc52a,
      y: _0x4eb950.y + _0x4eb950.ty * _0x9bc52a
    };
    const _0x2cb8b6 = {
      x: _0x130a6f.x - _0x130a6f.tx * _0x9bc52a,
      y: _0x130a6f.y - _0x130a6f.ty * _0x9bc52a
    };
    const _0x2338b6 = [];
    for (let _0x2b819d = 0; _0x2b819d <= 400; _0x2b819d++) {
      const _0x4b293a = _0x2b819d / 400;
      const _0x16cdfd = 1 - _0x4b293a;
      _0x2338b6.push({
        x: _0x16cdfd * _0x16cdfd * _0x16cdfd * _0x4eb950.x + _0x16cdfd * 3 * _0x16cdfd * _0x4b293a * _0x13a96c.x + _0x16cdfd * 3 * _0x4b293a * _0x4b293a * _0x2cb8b6.x + _0x4b293a * _0x4b293a * _0x4b293a * _0x130a6f.x,
        y: _0x16cdfd * _0x16cdfd * _0x16cdfd * _0x4eb950.y + _0x16cdfd * 3 * _0x16cdfd * _0x4b293a * _0x13a96c.y + _0x16cdfd * 3 * _0x4b293a * _0x4b293a * _0x2cb8b6.y + _0x4b293a * _0x4b293a * _0x4b293a * _0x130a6f.y
      });
    }
    let _0x25d46b = 0;
    const _0x3d88d0 = [];
    for (let _0x1128b2 = 0; _0x1128b2 < _0x2338b6.length - 1; _0x1128b2++) {
      const _0x111134 = Math.hypot(_0x2338b6[_0x1128b2 + 1].x - _0x2338b6[_0x1128b2].x, _0x2338b6[_0x1128b2 + 1].y - _0x2338b6[_0x1128b2].y);
      _0x3d88d0.push(_0x111134);
      _0x25d46b += _0x111134;
    }
    const _0x5abb3 = Math.max(8, Math.round(_0x25d46b / 8));
    const _0x4d6218 = _0x25d46b / _0x5abb3;
    const _0x2ea806 = [];
    let _0xd85d4a = 0;
    let _0x5b3ffd = 0;
    for (let _0x2639c5 = 0; _0x2639c5 <= _0x5abb3; _0x2639c5++) {
      const _0x2e9f45 = _0x2639c5 * _0x4d6218;
      while (_0xd85d4a < _0x3d88d0.length - 1 && _0x5b3ffd + _0x3d88d0[_0xd85d4a] < _0x2e9f45) {
        _0x5b3ffd += _0x3d88d0[_0xd85d4a];
        _0xd85d4a++;
      }
      const _0x477ce5 = _0x2338b6[_0xd85d4a];
      const _0x32b478 = _0x2338b6[_0xd85d4a + 1];
      const _0x53f23c = _0x3d88d0[_0xd85d4a] ? Math.min(1, (_0x2e9f45 - _0x5b3ffd) / _0x3d88d0[_0xd85d4a]) : 0;
      _0x2ea806.push({
        x: _0x477ce5.x + (_0x32b478.x - _0x477ce5.x) * _0x53f23c,
        y: _0x477ce5.y + (_0x32b478.y - _0x477ce5.y) * _0x53f23c,
        h: 0
      });
    }
    for (let _0x1464c8 = 0; _0x1464c8 < _0x2ea806.length; _0x1464c8++) {
      const _0x22903 = _0x2ea806[Math.max(0, _0x1464c8 - 1)];
      const _0x4bb505 = _0x2ea806[Math.min(_0x2ea806.length - 1, _0x1464c8 + 1)];
      const _0x23f6e3 = _0x4bb505.x - _0x22903.x;
      const _0x21cc17 = _0x4bb505.y - _0x22903.y;
      const _0x64852e = Math.hypot(_0x23f6e3, _0x21cc17) || 1;
      Object.assign(_0x2ea806[_0x1464c8], {
        tx: _0x23f6e3 / _0x64852e,
        ty: _0x21cc17 / _0x64852e,
        nx: -_0x21cc17 / _0x64852e,
        ny: _0x23f6e3 / _0x64852e,
        ang: Math.atan2(_0x21cc17, _0x23f6e3)
      });
    }
    const _0x5cab08 = _0x2ea806.map(_0x7f629a => {
      let _0x5c8407 = Infinity;
      let _0x2aa49c = _0x35b1d6;
      for (let _0x1f93a8 = 0; _0x1f93a8 < _0x51900a; _0x1f93a8++) {
        const _0x284d55 = (_0x874a6c[_0x1f93a8].x - _0x7f629a.x) ** 2 + (_0x874a6c[_0x1f93a8].y - _0x7f629a.y) ** 2;
        if (_0x284d55 < _0x5c8407) {
          _0x5c8407 = _0x284d55;
          _0x2aa49c = _0x1f93a8;
        }
      }
      return {
        d: Math.sqrt(_0x5c8407),
        i: _0x2aa49c
      };
    });
    const _0x154495 = _0x5cab08.map(_0x56b554 => _0x56b554.d);
    const _0x1bcb2d = _0x13f1a1 / 2 + _0x5c6e6a / 2 + 34;
    let _0x2e8d34 = _0x154495.findIndex(_0x1c2c12 => _0x1c2c12 > _0x1bcb2d);
    let _0x50e0de = _0x154495.length - 1 - _0x154495.slice().reverse().findIndex(_0x132136 => _0x132136 > _0x1bcb2d);
    const _0x14a330 = _0x50e0de - _0x2e8d34;
    let _0x3b1381 = -1;
    let _0x194028 = -1;
    let _0x554027 = -1;
    if (_0x3e03f6 === "jump") {
      _0x3b1381 = _0x2e8d34 + Math.round(_0x14a330 * 0.3);
      _0x194028 = _0x3b1381 + Math.round(85 / _0x4d6218);
      _0x554027 = _0x194028 + Math.round(150 / _0x4d6218);
      for (let _0x5b8eda = _0x3b1381; _0x5b8eda <= _0x194028; _0x5b8eda++) {
        _0x2ea806[_0x5b8eda].h = _0x435cd9 * (_0x5b8eda - _0x3b1381) / (_0x194028 - _0x3b1381);
      }
    }
    const _0x285e8e = ((_0x186d81 - _0x35b1d6) % _0x51900a + _0x51900a) % _0x51900a;
    const _0x5f59f0 = _0x5cab08.map(_0x43a81c => Math.max(0, Math.min(_0x285e8e, ((_0x43a81c.i - _0x35b1d6) % _0x51900a + _0x51900a) % _0x51900a)));
    for (let _0x23a16e = 1; _0x23a16e < _0x5f59f0.length; _0x23a16e++) {
      _0x5f59f0[_0x23a16e] = Math.max(_0x5f59f0[_0x23a16e], _0x5f59f0[_0x23a16e - 1]);
    }
    for (let _0x19f631 = _0x2e8d34 + 1; _0x19f631 < _0x50e0de; _0x19f631++) {
      _0x5f59f0[_0x19f631] = _0x5f59f0[_0x2e8d34] + (_0x5f59f0[_0x50e0de] - _0x5f59f0[_0x2e8d34]) * (_0x19f631 - _0x2e8d34) / (_0x50e0de - _0x2e8d34);
    }
    const _0x39ec90 = _0x5f59f0.map(_0x21a481 => (_0x35b1d6 + Math.round(_0x21a481)) % _0x51900a);
    const _0x3bb4fa = Math.sign((_0x2ea806[_0x2e8d34].x - _0x4eb950.x) * _0x4eb950.nx + (_0x2ea806[_0x2e8d34].y - _0x4eb950.y) * _0x4eb950.ny) || 1;
    return {
      pts: _0x2ea806,
      N: _0x2ea806.length,
      iA: _0x35b1d6,
      iB: _0x186d81,
      span: _0x285e8e,
      mouthA: _0x2e8d34,
      mouthB: _0x50e0de,
      rampI0: _0x3b1381,
      lipI: _0x194028,
      holeEnd: _0x554027,
      respawnI: _0x2e8d34 + 1,
      W: _0x5c6e6a,
      step: _0x4d6218,
      len: _0x25d46b,
      map: _0x39ec90,
      side: _0x3bb4fa,
      type: _0x3e03f6,
      k: _0x10a5eb
    };
  }
  function _0x497d5e(_0x1a9c36, _0x13511a) {
    const _0x2c9b85 = Math.round(_0x1a9c36.f * _0x13511a.N) % _0x13511a.N;
    const _0x56a574 = _0x13511a.pts[_0x2c9b85];
    return {
      i: _0x2c9b85,
      x: _0x56a574.x,
      y: _0x56a574.y,
      dx: _0x56a574.nx,
      dy: _0x56a574.ny,
      ang: Math.atan2(_0x56a574.ny, _0x56a574.nx),
      L: _0x1a9c36.L || 460
    };
  }
  function _0x5716c3(_0x43561f, _0x156bba) {
    if (Array.isArray(_0x43561f.authoredKickers)) {
      const {
        pts,
        N,
        len,
        scs
      } = _0x156bba;
      const step = len / N;
      const circularDistance = (a, b) => Math.min((a - b + N) % N, (b - a + N) % N) * step;
      // Do not put a launch on or just ahead of a shortcut entrance or exit.
      const nearMouth = i => (scs || []).some(sc => [sc.iA, sc.iB].some(mouth => (mouth - i + N) % N * step < 480 || circularDistance(i, mouth) < 85));
      const available = _0x43561f.authoredKickers.map(f => {
        const i = Math.round(f * N) % N;
        const {
          x,
          y,
          tx,
          ty,
          nx,
          ny,
          ang
        } = pts[i];
        return {
          i,
          x,
          y,
          tx,
          ty,
          nx,
          ny,
          ang
        };
      }).filter(k => !nearMouth(k.i));
      if (available.length) {
        return available;
      }
    }
    const {
      pts: _0x2d43f7,
      N: _0x6051
    } = _0x156bba;
    const _0x3b0656 = new Uint8Array(_0x6051);
    const _0x1fa28e = (_0x16d826, _0x56a42d) => {
      for (let _0x50fdb6 = -_0x56a42d; _0x50fdb6 <= _0x56a42d; _0x50fdb6++) {
        _0x3b0656[((_0x16d826 + _0x50fdb6) % _0x6051 + _0x6051) % _0x6051] = 1;
      }
    };
    for (let _0xe6ebd0 = 0; _0xe6ebd0 < _0x6051; _0xe6ebd0++) {
      if (_0x2d43f7[_0xe6ebd0].z) {
        _0x1fa28e(_0xe6ebd0, 45);
      }
    }
    for (const _0x5bfc08 of _0x43561f.gates || []) {
      _0x1fa28e(Math.round(_0x5bfc08 * _0x6051), 45);
    }
    for (const _0x38f3b7 of _0x156bba.scs || []) {
      for (let _0x1a9679 = -60; _0x1a9679 <= _0x38f3b7.span + 50; _0x1a9679++) {
        _0x3b0656[((_0x38f3b7.iA + _0x1a9679) % _0x6051 + _0x6051) % _0x6051] = 1;
      }
    }
    for (const _0x1330cf of _0x156bba.rails || []) {
      _0x1fa28e(_0x1330cf.i, 50);
    }
    for (const _0x29a6e4 of _0x156bba.pads || []) {
      _0x1fa28e(_0x29a6e4.i, 35);
    }
    _0x1fa28e(0, Math.round(_0x6051 * 0.08));
    const _0x41a90f = _0xad011e => {
      let _0x7ca3c3 = 0;
      for (let _0x9410a7 = -24; _0x9410a7 < 48; _0x9410a7 += 3) {
        _0x7ca3c3 += Math.abs(_0x1ab62e(_0x2d43f7[(_0xad011e + _0x9410a7 + 3 + _0x6051) % _0x6051].ang - _0x2d43f7[(_0xad011e + _0x9410a7 + _0x6051) % _0x6051].ang));
      }
      return _0x7ca3c3;
    };
    const _0x57841c = [];
    for (let _0x1ba6fc = 0; _0x1ba6fc < _0x6051; _0x1ba6fc += 2) {
      if (!_0x3b0656[_0x1ba6fc]) {
        _0x57841c.push([_0x41a90f(_0x1ba6fc), _0x1ba6fc]);
      }
    }
    _0x57841c.sort((_0x16c8a6, _0x1cc3ff) => _0x16c8a6[0] - _0x1cc3ff[0]);
    const _0x168fd5 = [];
    for (const [_0x11b6ea, _0x2ef74d] of _0x57841c) {
      if (_0x168fd5.length >= 2 || _0x11b6ea > 1.2) {
        break;
      }
      if (_0x168fd5.some(_0x345022 => Math.min(Math.abs(_0x345022.i - _0x2ef74d), _0x6051 - Math.abs(_0x345022.i - _0x2ef74d)) < _0x6051 * 0.22)) {
        continue;
      }
      const _0x941e4e = _0x2d43f7[_0x2ef74d];
      _0x168fd5.push({
        i: _0x2ef74d,
        x: _0x941e4e.x,
        y: _0x941e4e.y,
        tx: _0x941e4e.tx,
        ty: _0x941e4e.ty,
        nx: _0x941e4e.nx,
        ny: _0x941e4e.ny,
        ang: _0x941e4e.ang
      });
    }
    return _0x168fd5;
  }
  function _0x221c01(_0x12517c, _0x315d74) {
    return (_0x12517c.pads || []).map(_0x18403c => {
      if (_0x18403c.sc) {
        const _0x18809c = _0x315d74.scs[_0x18403c.scK || 0];
        if (!_0x18809c || _0x18809c.rampI0 < 0) {
          return null;
        }
        const _0x1fefae = Math.max(_0x18809c.mouthA + 2, _0x18809c.rampI0 - Math.round(70 / _0x18809c.step));
        const _0xdb5bf5 = _0x18809c.pts[_0x1fefae];
        const _0x409be1 = _0x18403c.side * _0x18809c.W / 4;
        return {
          x: _0xdb5bf5.x + _0xdb5bf5.nx * _0x409be1,
          y: _0xdb5bf5.y + _0xdb5bf5.ny * _0x409be1,
          tx: _0xdb5bf5.tx,
          ty: _0xdb5bf5.ty,
          nx: _0xdb5bf5.nx,
          ny: _0xdb5bf5.ny,
          ang: _0xdb5bf5.ang,
          hl: 42,
          hw: _0x18809c.W / 4 - 2,
          sc: 1,
          scK: _0x18809c.k,
          i: _0x18809c.map[_0x1fefae]
        };
      }
      const _0x44b54d = Math.round(_0x18403c.f * _0x315d74.N) % _0x315d74.N;
      const _0x4f4b55 = _0x315d74.pts[_0x44b54d];
      const _0x3e004a = _0x18403c.side * _0x13f1a1 / 4;
      return {
        x: _0x4f4b55.x + _0x4f4b55.nx * _0x3e004a,
        y: _0x4f4b55.y + _0x4f4b55.ny * _0x3e004a,
        tx: _0x4f4b55.tx,
        ty: _0x4f4b55.ty,
        nx: _0x4f4b55.nx,
        ny: _0x4f4b55.ny,
        ang: _0x4f4b55.ang,
        hl: 45,
        hw: _0x13f1a1 / 4 - 4,
        sc: 0,
        i: _0x44b54d
      };
    }).filter(Boolean);
  }
  _0x13f1a1 = globalThis.QuizKartN64?.roadWidth?.(_0x2e5f59[0].id) ?? 210;
  let _0x27f7f3 = 0;
  let _0x1fe3a6 = _0x565521(_0x2e5f59[0]);
  function _0x1e80ea(_0x59a58f) {
    const _0x5b0ccf = _0x1fe3a6.pts[((_0x59a58f | 0) % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N];
    if (_0x5b0ccf) {
      return _0x5b0ccf.h;
    } else {
      return 0;
    }
  }
  function _0x5b4ccc(_0x439869, _0x458c07) {
    return Math.abs(_0x1e80ea(_0x439869) - _0x1e80ea(_0x458c07)) < 45;
  }
  let _0x317400 = () => {};
  function _0xf6043d(_0x5d239d) {
    _0x5d239d = Math.max(0, Math.min(_0x2e5f59.length - 1, _0x5d239d | 0));
    if (_0x5d239d === _0x27f7f3) {
      return false;
    }
    _0x27f7f3 = _0x5d239d;
    _0x13f1a1 = globalThis.QuizKartN64?.roadWidth?.(_0x2e5f59[_0x5d239d].id) ?? 210;
    _0x1fe3a6 = _0x565521(_0x2e5f59[_0x5d239d]);
    _0x317400();
    return true;
  }
  function _0x11c7de(_0x41fe3f, _0x1c4192, _0x1b9f78) {
    const {
      pts: _0x4ea31e,
      N: _0x1abb4c
    } = _0x1fe3a6;
    let _0x50a50a = 0;
    let _0x365f22 = Infinity;
    const _0x17f15f = (_0x40143c, _0x29afe0) => {
      for (let _0x16bcd5 = _0x40143c; _0x16bcd5 <= _0x29afe0; _0x16bcd5++) {
        const _0x5d1815 = (_0x16bcd5 % _0x1abb4c + _0x1abb4c) % _0x1abb4c;
        const _0x3759c7 = _0x4ea31e[_0x5d1815];
        const _0x2bb25a = (_0x3759c7.x - _0x41fe3f) * (_0x3759c7.x - _0x41fe3f) + (_0x3759c7.y - _0x1c4192) * (_0x3759c7.y - _0x1c4192);
        if (_0x2bb25a < _0x365f22) {
          _0x365f22 = _0x2bb25a;
          _0x50a50a = _0x5d1815;
        }
      }
    };
    if (_0x1b9f78 != null) {
      _0x17f15f(_0x1b9f78 - 25, _0x1b9f78 + 25);
      if (_0x365f22 > 63504) {
        _0x365f22 = Infinity;
        _0x17f15f(0, _0x1abb4c - 1);
      }
    } else {
      _0x17f15f(0, _0x1abb4c - 1);
    }
    return {
      i: _0x50a50a,
      d: Math.sqrt(_0x365f22)
    };
  }
  function _0x5c830f(_0x2170f0) {
    const _0x509488 = _0x1fe3a6.N;
    const _0x589cb3 = _0x1fe3a6.pts;
    const _0x5ac20a = Math.floor(_0x2170f0 * _0x509488);
    const _0x3cec8f = Math.floor(_0x509488 * 0.03);
    let _0x47dc2c = _0x5ac20a;
    let _0x1f4189 = Infinity;
    for (let _0x19bf25 = _0x5ac20a - _0x3cec8f; _0x19bf25 <= _0x5ac20a + _0x3cec8f; _0x19bf25++) {
      const _0x823976 = (_0x19bf25 % _0x509488 + _0x509488) % _0x509488;
      let _0x40305a = 0;
      for (let _0x5bba64 = -9; _0x5bba64 < 9; _0x5bba64 += 3) {
        _0x40305a += Math.abs(_0x1ab62e(_0x589cb3[(_0x823976 + _0x5bba64 + 3 + _0x509488) % _0x509488].ang - _0x589cb3[(_0x823976 + _0x5bba64 + _0x509488) % _0x509488].ang));
      }
      _0x40305a += Math.abs(_0x19bf25 - _0x5ac20a) * 0.002;
      for (let _0x4d2e22 = -22; _0x4d2e22 <= 22; _0x4d2e22 += 2) {
        if (_0x589cb3[(_0x823976 + _0x4d2e22 + _0x509488) % _0x509488].z) {
          _0x40305a += 100;
          break;
        }
      }
      for (const _0x186b4b of _0x1fe3a6.scs || []) {
        const _0x3cec98 = ((_0x823976 - _0x186b4b.iA + 40) % _0x509488 + _0x509488) % _0x509488;
        if (_0x3cec98 <= _0x186b4b.span + 80) {
          _0x40305a += 100;
        }
      }
      if (_0x40305a < _0x1f4189) {
        _0x1f4189 = _0x40305a;
        _0x47dc2c = _0x823976;
      }
    }
    return _0x47dc2c;
  }
  function _0x1918c7(_0x4f2c7e, _0x1b1b0d, _0x21f5f0, _0x3ef5d7) {
    if (_0x4f2c7e.onSc && globalThis.QuizKartBranchRoutes?.stepAir?.(_0x4f2c7e, _0x400bd3(_0x4f2c7e), _0x21f5f0)) {
      return;
    }
    if (_0x4f2c7e.fell) {
      _0x4f2c7e.v = 0;
      return;
    }
    if (_0x4f2c7e.padT > 0) {
      _0x4f2c7e.padT -= _0x21f5f0;
    }
    const _0x516393 = _0x3ef5d7.turbo || _0x4f2c7e.padT > 0;
    const _0xccfa6f = !_0x4f2c7e.onSc && !!(_0x1fe3a6.pts[((_0x4f2c7e.lastIdx | 0) % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N].z & _0x569641);
    if (_0x1a0cfc(_0x4f2c7e) && (_0x4f2c7e.air || _0x4f2c7e.hopT > 0 || _0xccfa6f)) {
      _0x4f2c7e.flyH = 0;
    }
    const _0x36234f = !!(_0x1b1b0d & 32) && !!_0x3ef5d7.fly && !_0x3ef5d7.done && !_0x4f2c7e.air && !(_0x4f2c7e.hopT > 0) && !_0xccfa6f;
    _0x4f2c7e.flyRise = false;
    if (_0x36234f || _0x1a0cfc(_0x4f2c7e) || _0x4f2c7e.qkFreeFlight) {
      const _0x5e53e3 = _0x4e8ce6(_0x4f2c7e);
      if (_0x36234f) {
        _0x4f2c7e.flyH = Math.min(_0x5e53e3, (_0x4f2c7e.flyH || 0) + _0x41ac31 * _0x21f5f0);
        _0x4f2c7e.flyRise = true;
      } else {
        const _0x35d9b6 = _0x4f2c7e.onSc ? _0x400bd3(_0x4f2c7e) : null;
        const _0x503b70 = !!_0x35d9b6 && _0x35d9b6.lipI >= 0 && (_0x4f2c7e.scI | 0) > _0x35d9b6.lipI && (_0x4f2c7e.scI | 0) < _0x35d9b6.holeEnd;
        _0x4f2c7e.flyH = Math.max(0, _0x4f2c7e.flyH - _0x4032a7 * (_0x503b70 ? 6 : 1) * _0x21f5f0);
      }
      if (_0x4f2c7e.flyH > _0x5e53e3) {
        _0x4f2c7e.flyH = Math.max(_0x5e53e3, _0x4f2c7e.flyH - _0x41ac31 * 3 * _0x21f5f0);
      }
      if (_0x36234f) {
        _0x4f2c7e.v = Math.min(Math.max(_0x4f2c7e.v, _0x658135), _0x4f2c7e.v + _0x21f5f0 * 900);
      } else if (_0x1b1b0d & 2) {
        _0x4f2c7e.v = Math.max(0, _0x4f2c7e.v - _0x4e81dc * 0.6 * _0x21f5f0);
      } else {
        _0x4f2c7e.v = Math.max(0, _0x4f2c7e.v - _0x21f5f0 * 40);
      }
      const _0x46d3af = (_0x1b1b0d & 8 ? 1 : 0) - (_0x1b1b0d & 4 ? 1 : 0);
      _0x4f2c7e.a += _0x46d3af * _0x53d3ff * _0x21f5f0 * Math.min(1, Math.abs(_0x4f2c7e.v) / 110);
      _0x4f2c7e.mvA = _0x4f2c7e.a;
      _0x4f2c7e.spinV = 0;
      _0x4f2c7e.iceM = false;
      _0x4f2c7e.x += Math.cos(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      _0x4f2c7e.y += Math.sin(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      null;
      if (!globalThis.QuizKartFlightCut?.step(_0x1fe3a6, _0x4f2c7e, _0x13f1a1, _0x36234f, _0x569641)) {
        _0x4b7b9f(_0x4f2c7e, _0x3ef5d7.monster);
      }
      return;
    }
    if (_0x4f2c7e.air) {
      _0x4f2c7e.x += Math.cos(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      _0x4f2c7e.y += Math.sin(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      _0x4b7b9f(_0x4f2c7e, _0x3ef5d7.monster);
      return;
    }
    if (_0x4f2c7e.hopT > 0) {
      _0x4f2c7e.hopT -= _0x21f5f0;
      _0x4f2c7e.x += Math.cos(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      _0x4f2c7e.y += Math.sin(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      _0x4f2c7e.mvA = _0x4f2c7e.a;
      _0x4b7b9f(_0x4f2c7e, _0x3ef5d7.monster);
      return;
    }
    if (_0x1fe3a6.pts[(_0x4f2c7e.lastIdx | 0) % _0x1fe3a6.N].z & _0x569641 && !_0x4f2c7e.onSc) {
      if (globalThis.QuizKartN64?.stepMainGap?.(_0x1fe3a6, _0x4f2c7e, _0x21f5f0)) {
        return;
      }
      _0x4f2c7e.v = Math.max(_0x4f2c7e.v, 240);
      {
        const _0x3f19b6 = _0x1fe3a6.pts[(_0x4f2c7e.lastIdx | 0) % _0x1fe3a6.N];
        _0x4f2c7e.a += _0x1ab62e(_0x3f19b6.ang - _0x4f2c7e.a) * Math.min(1, _0x21f5f0 * 2.5);
        _0x4f2c7e.mvA = _0x4f2c7e.a;
      }
      _0x4f2c7e.x += Math.cos(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      _0x4f2c7e.y += Math.sin(_0x4f2c7e.a) * _0x4f2c7e.v * _0x21f5f0;
      _0x4b7b9f(_0x4f2c7e, _0x3ef5d7.monster);
      return;
    }
    const _0x19d765 = Math.abs(_0x4f2c7e.v) > (_0x4f2c7e.iceM ? _0x1a510c : _0x52a8db) ? _0x104be3(_0x4f2c7e) : null;
    let _0x44091f = _0x516393 ? _0x46b277 : _0x410798;
    if (_0x3ef5d7.skill) {
      _0x44091f *= _0x3ef5d7.skill;
    }
    if (_0x3ef5d7.monster) {
      _0x44091f = Math.max(_0x44091f, _0x410798 * 1.3);
    }
    if (_0x3ef5d7.slow && !_0x3ef5d7.monster) {
      _0x44091f *= 0.45;
    }
    if (_0x4f2c7e.railT > 0) {
      _0x4f2c7e.railT -= _0x21f5f0;
      if (!_0x3ef5d7.ultra) {
        _0x44091f *= 0.55;
      }
    }
    if (_0x3ef5d7.done) {
      _0x1b1b0d = 0;
      _0x44091f = Math.min(_0x44091f, 140);
    }
    const _0x2356d8 = _0x1b1b0d & 1;
    const _0x42c63b = _0x1b1b0d & 2;
    const _0x4014bb = _0x1b1b0d & 4;
    const _0x7e5f81 = _0x1b1b0d & 8;
    if (_0x516393 && !_0x3ef5d7.done) {
      _0x4f2c7e.v += _0x21f5f0 * 950;
    } else if (_0x2356d8) {
      _0x4f2c7e.v += _0x50b939 * _0x21f5f0 * (_0x19d765 ? Math.max(0, Math.cos(_0x1ab62e(_0x4f2c7e.a - (_0x4f2c7e.mvA == null ? _0x4f2c7e.a : _0x4f2c7e.mvA)))) * 0.35 : 1);
    } else if (_0x42c63b) {
      _0x4f2c7e.v -= (_0x19d765 ? 0.3 : 1) * _0x4e81dc * _0x21f5f0;
    } else {
      const _0x4e5cda = (_0x19d765 ? 25 : 260) * _0x21f5f0;
      _0x4f2c7e.v = Math.abs(_0x4f2c7e.v) <= _0x4e5cda ? 0 : _0x4f2c7e.v - Math.sign(_0x4f2c7e.v) * _0x4e5cda;
    }
    if (_0x4f2c7e.v > _0x44091f) {
      _0x4f2c7e.v = Math.max(_0x44091f, _0x4f2c7e.v - _0x21f5f0 * 800);
    }
    if (_0x4f2c7e.v < _0x73607e) {
      _0x4f2c7e.v = _0x73607e;
    }
    const _0x236720 = (_0x7e5f81 ? 1 : 0) - (_0x4014bb ? 1 : 0);
    if (_0x19d765) {
      const _0x545fe6 = _0x19d765.p;
      const _0x5bd6f8 = _0x1ab62e(_0x4f2c7e.a - _0x545fe6.ang);
      _0x4f2c7e.spinV = _0x4f2c7e.spinV || 0;
      if (!_0x4f2c7e.iceKick) {
        _0x4f2c7e.iceKick = true;
        _0x4f2c7e.spinV += (Math.abs(_0x5bd6f8) > 0.02 ? Math.sign(_0x5bd6f8) : _0x400bd3(_0x4f2c7e).side || 1) * _0x57d467;
      }
      _0x4f2c7e.spinV += _0x236720 * _0x55ee64 * _0x21f5f0 * (_0x4f2c7e.v < 0 ? -1 : 1);
      _0x4f2c7e.spinV = Math.max(-2.5, Math.min(2.5, _0x4f2c7e.spinV * Math.exp(-(Math.abs(_0x5bd6f8) < 1.2 ? 0.15 : 1.5) * _0x21f5f0)));
      _0x4f2c7e.a += _0x4f2c7e.spinV * _0x21f5f0;
      if (_0x4f2c7e.mvA == null) {
        _0x4f2c7e.mvA = _0x4f2c7e.a;
      }
      _0x4f2c7e.mvA += _0x1ab62e(_0x4f2c7e.a - _0x4f2c7e.mvA) * Math.min(1, _0x21f5f0 * _0x4d4ed0);
      _0x4f2c7e.iceM = true;
    } else {
      if (!_0x4f2c7e.onSc) {
        _0x4f2c7e.iceKick = false;
      }
      if (_0x4f2c7e.iceM) {
        _0x4f2c7e.iceM = false;
        if (_0x4f2c7e.mvA != null) {
          _0x4f2c7e.v *= Math.max(0, Math.cos(_0x1ab62e(_0x4f2c7e.a - _0x4f2c7e.mvA)));
        }
      }
      _0x4f2c7e.spinV = 0;
      _0x4f2c7e.a += _0x236720 * _0x53d3ff * _0x21f5f0 * Math.min(1, Math.abs(_0x4f2c7e.v) / 110) * (_0x4f2c7e.v < 0 ? -1 : 1);
      _0x4f2c7e.mvA = _0x4f2c7e.a;
    }
    if (_0x1fe3a6.train && _0x3ef5d7.qkTrainTime != null) {
      globalThis.QuizKartKalimariTrain.brake(_0x1fe3a6.train, _0x4f2c7e, _0x3ef5d7.qkTrainTime, _0x21f5f0);
    }
    if (_0x1fe3a6.qkInteractions && _0x3ef5d7.qkTrainTime != null && !_0x3ef5d7.done) {
      globalThis.QuizKartTrackInteractions.drive(_0x1fe3a6.qkInteractions, _0x4f2c7e, _0x3ef5d7.qkTrainTime, _0x21f5f0, _0x4f2c7e.mvA);
    }
    const _0x54b84f = _0x4f2c7e.x;
    const _0xd0d97b = _0x4f2c7e.y;
    _0x4f2c7e.x += Math.cos(_0x4f2c7e.mvA) * _0x4f2c7e.v * _0x21f5f0;
    _0x4f2c7e.y += Math.sin(_0x4f2c7e.mvA) * _0x4f2c7e.v * _0x21f5f0;
    if (!_0x3ef5d7.done) {
      const qkAir = _0x1fe3a6.scs?.[0];
      if (qkAir?.airOnly && globalThis.QuizKartBranchRoutes?.tryAirLaunch?.(_0x4f2c7e, _0x54b84f, _0xd0d97b, qkAir, _0x1b1b0d)) {
        return;
      }
      _0x308b11(_0x4f2c7e, _0x54b84f, _0xd0d97b);
    }
    _0x4b7b9f(_0x4f2c7e, _0x3ef5d7.monster);
    if (_0x1fe3a6.pads.length) {
      _0x2342b1(_0x4f2c7e);
    }
  }
  function _0x45b3e9(_0x4c255d) {
    for (const _0x1763aa of _0x1fe3a6.pads) {
      if (_0x1763aa.sc ? !_0x4c255d.onSc || (_0x4c255d.scK | 0) !== _0x1763aa.scK : _0x4c255d.onSc) {
        continue;
      }
      if (!_0x1763aa.sc && !_0x5b4ccc(_0x4c255d.lastIdx | 0, _0x1763aa.i)) {
        continue;
      }
      const _0x52f8a9 = _0x4c255d.x - _0x1763aa.x;
      const _0x28902b = _0x4c255d.y - _0x1763aa.y;
      if (Math.abs(_0x52f8a9 * _0x1763aa.tx + _0x28902b * _0x1763aa.ty) <= _0x1763aa.hl && Math.abs(_0x52f8a9 * _0x1763aa.nx + _0x28902b * _0x1763aa.ny) <= _0x1763aa.hw) {
        return true;
      }
    }
    return false;
  }
  function _0x2342b1(_0x49b3bf) {
    if (_0x45b3e9(_0x49b3bf)) {
      _0x49b3bf.padT = _0x4789a4;
    }
  }
  function _0x4daa5e(_0x3e0469, _0x3813ac, _0x4702c5 = _0x1fe3a6.sc, qkRouteHint) {
    let _0x5c280d = 0;
    let _0x3feac3 = Infinity;
    const qkLocalRoute = _0x4702c5.route && Number.isInteger(qkRouteHint);
    for (let _0xea5bac = qkLocalRoute ? Math.max(0, qkRouteHint - 16) : 0; _0xea5bac < (qkLocalRoute ? Math.min(_0x4702c5.N, qkRouteHint + 17) : _0x4702c5.N); _0xea5bac++) {
      const _0x403fca = _0x4702c5.pts[_0xea5bac];
      const _0x1935e8 = (_0x403fca.x - _0x3e0469) ** 2 + (_0x403fca.y - _0x3813ac) ** 2;
      if (_0x1935e8 < _0x3feac3) {
        _0x3feac3 = _0x1935e8;
        _0x5c280d = _0xea5bac;
      }
    }
    const _0x3458b9 = _0x4702c5.pts[_0x5c280d];
    return {
      i: _0x5c280d,
      d: Math.sqrt(_0x3feac3),
      lat: (_0x3e0469 - _0x3458b9.x) * _0x3458b9.nx + (_0x3813ac - _0x3458b9.y) * _0x3458b9.ny,
      p: _0x3458b9
    };
  }
  function _0xd00034(_0x44296d, _0x36f532 = _0x1fe3a6.sc) {
    return _0x36f532.map[Math.max(0, Math.min(_0x36f532.N - 1, _0x44296d | 0))];
  }
  function _0x104be3(_0x10a606) {
    if (!_0x10a606.onSc || !_0x1fe3a6.scs || !_0x1fe3a6.scs.length) {
      return null;
    }
    for (const _0x19ff78 of _0x1fe3a6.scs) {
      if (_0x19ff78.type !== "ice" || _0x10a606.onSc && _0x400bd3(_0x10a606) !== _0x19ff78) {
        continue;
      }
      const _0xce7c3c = _0x4daa5e(_0x10a606.x, _0x10a606.y, _0x19ff78);
      if (_0x10a606.onSc) {
        return _0xce7c3c;
      }
    }
    return null;
  }
  function _0x308b11(_0x2dfca9, _0x1a5d12, _0x15fec3) {
    if (!_0x1fe3a6.kickers || !_0x1fe3a6.kickers.length || _0x2dfca9.onSc || _0x2dfca9.hopT > 0 || _0x1a0cfc(_0x2dfca9) || _0x2dfca9.v <= _0x14e7e8) {
      return;
    }
    for (const _0x190f86 of _0x1fe3a6.kickers) {
      const _0x3d0d79 = (_0x1a5d12 - _0x190f86.x) * _0x190f86.tx + (_0x15fec3 - _0x190f86.y) * _0x190f86.ty;
      const _0x5c5e0e = (_0x2dfca9.x - _0x190f86.x) * _0x190f86.tx + (_0x2dfca9.y - _0x190f86.y) * _0x190f86.ty;
      const _0x3ec135 = (_0x2dfca9.x - _0x190f86.x) * _0x190f86.nx + (_0x2dfca9.y - _0x190f86.y) * _0x190f86.ny;
      if (_0x3d0d79 < 0 && _0x5c5e0e >= 0 && _0x3d0d79 > -400 && Math.abs(_0x3ec135) < _0x13f1a1 / 2 + 12 && _0x5b4ccc(_0x2dfca9.lastIdx | 0, _0x190f86.i)) {
        _0x2dfca9.hopT = _0x1ff049;
        return;
      }
    }
  }
  function _0x4e8ce6(_0x22eebb) {
    if (_0x22eebb.onSc) {
      return _0x10ebee;
    }
    const _0x3da6e4 = _0x1fe3a6.N;
    const _0x52019b = Math.ceil(_0x3da6e4 * 170 / _0x1fe3a6.len);
    const _0xc1bd48 = _0x22eebb.lastIdx | 0;
    for (let _0x4ab41f = 0; _0x4ab41f <= _0x52019b; _0x4ab41f += 2) {
      const _0x184cd6 = _0x1fe3a6.pts[((_0xc1bd48 + _0x4ab41f) % _0x3da6e4 + _0x3da6e4) % _0x3da6e4];
      if (_0x184cd6.z & (_0x174e47 | _0x4e619b) || _0x184cd6.z & _0x39245e && _0x184cd6.h < 30) {
        return 8;
      }
    }
    return _0x10ebee;
  }
  function _0x1a0cfc(_0x1ff346) {
    return (_0x1ff346.flyH || 0) > 0;
  }
  function _0x1fca5f(_0x513400) {
    return !!_0x513400.air || _0x513400.hopT > 0 || !_0x513400.onSc && !!(_0x1fe3a6.pts[((_0x513400.lastIdx | 0) % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N].z & _0x569641);
  }
  function _0x400bd3(_0x4aa04a) {
    return _0x1fe3a6.scs[_0x4aa04a.scK | 0] || _0x1fe3a6.sc;
  }
  function _0x1b3f91(_0x2063d2, _0x57b92a) {
    let _0x37cd6e = null;
    for (const _0xe9da25 of _0x1fe3a6.scs) {
      if (_0xe9da25.airOnly) {
        continue;
      }
      const _0x35e217 = _0x4daa5e(_0x2063d2, _0x57b92a, _0xe9da25);
      if (!_0x37cd6e || _0x35e217.d < _0x37cd6e.d) {
        _0x37cd6e = _0x35e217;
        _0x37cd6e.sc = _0xe9da25;
      }
    }
    return _0x37cd6e;
  } // Rainbow Road: deck support, not a side wall. Search locally on the current
  // deck so a fall or a flyover won't snap to a different part of the lap.
  function qkOpenDeck(k, near) {
    const road = _0x1fe3a6;
    const n = road.N;
    const start = ((k.lastIdx ?? near.i) % n + n) % n;
    const limit = _0x13f1a1 / 2 + 5;
    const nd = Math.abs(start - near.i);
    if (near.d < limit - 10 && Math.min(nd, n - nd) <= 34) {
      return {
        i: near.i,
        support: true
      };
    }
    let best = limit * limit;
    let index = start;
    let support = false;
    for (let f = -35; f <= 35; f++) {
      const i = (start + f + n) % n;
      const a = road.pts[i];
      const j = (i + 1) % n;
      const b = road.pts[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const t = Math.max(0, Math.min(1, ((k.x - a.x) * dx + (k.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
      const d = (k.x - (a.x + t * dx)) ** 2 + (k.y - (a.y + t * dy)) ** 2;
      if (d <= best) {
        best = d;
        index = t < 0.5 ? i : j;
        support = true;
      }
    }
    return {
      i: index,
      support
    };
  }
  function _0x4b7b9f(_0x5d46e3, _0x18f3f3) {
    if (_0x1fe3a6.sc && _0x1f0e8b(_0x5d46e3, _0x18f3f3)) {
      if (_0x1fe3a6.openEdges) {
        _0x5d46e3.qkVoid = false;
      }
      return;
    }
    const _0x1c7055 = _0x11c7de(_0x5d46e3.x, _0x5d46e3.y, _0x5d46e3.lastIdx);
    const _0x43fc06 = _0x1fe3a6.pts[_0x1c7055.i];
    if (_0x1fe3a6.openEdges) {
      const k = _0x5d46e3;
      const p = qkOpenDeck(k, _0x1c7055);
      const air = k.air || k.hopT > 0 || _0x1a0cfc(k);
      k.onRail = false;
      k.railT = 0;
      k.qkVoid = !p.support;
      if (!p.support && !air) {
        // A guest can predict the edge without inventing a fall event; the host
        // emits the existing fall state/epoch, which drives both animations.
        if (k.state) {
          k.qkEdgeFall = true;
          k.fell = 1;
        } else {
          k.v = 0;
        }
      } else if (p.support && !air) {
        k.qkSafeI = p.i;
      }
      return;
    }
    if (!(_0x43fc06.z & _0x569641) && !_0x1a0cfc(_0x5d46e3)) {
      const contact = globalThis.QuizKartWallContact?.resolve(_0x5d46e3, _0x18f3f3, _0x1fe3a6.pts, _0x1c7055.i, _0x13f1a1);
      if (contact != null) {
        if (contact) {
          _0x5d46e3.railT = _0x2efc98;
        }
        return;
      }
    }
    const _0x320370 = _0x18f3f3 ? _0x13f1a1 / 2 - 20 : _0x13f1a1 / 2 + 8;
    const _0x22643c = _0x5d46e3.x - _0x43fc06.x;
    const _0x4de355 = _0x5d46e3.y - _0x43fc06.y;
    const _0x1ad083 = _0x22643c * _0x43fc06.nx + _0x4de355 * _0x43fc06.ny;
    if (Math.abs(_0x1ad083) <= _0x320370) {
      if (Math.abs(_0x1ad083) < _0x320370 - 4) {
        _0x5d46e3.onRail = false;
      }
      return;
    }
    const _0x59a639 = Math.sign(_0x1ad083);
    _0x5d46e3.x -= _0x43fc06.nx * (_0x1ad083 - _0x59a639 * _0x320370);
    _0x5d46e3.y -= _0x43fc06.ny * (_0x1ad083 - _0x59a639 * _0x320370);
    if (_0x43fc06.z & _0x569641 || _0x1a0cfc(_0x5d46e3)) {
      return;
    }
    _0x5d46e3.railT = _0x2efc98;
    if (!_0x5d46e3.onRail) {
      _0x5d46e3.v *= 0.67;
      _0x5d46e3.onRail = true;
    } else {
      _0x5d46e3.v *= 0.992;
    }
    const _0x23f10a = Math.cos(_0x5d46e3.a) * _0x43fc06.tx + Math.sin(_0x5d46e3.a) * _0x43fc06.ty >= 0 ? _0x43fc06.ang : _0x43fc06.ang + Math.PI;
    _0x5d46e3.a += _0x1ab62e(_0x23f10a - _0x5d46e3.a) * 0.25;
  }
  function _0x1f0e8b(_0x18a518, _0x1c27ab) {
    if (_0x18a518.onSc && _0x400bd3(_0x18a518)?.airOnly) {
      return !!_0x18a518.air;
    }
    const _0xeb5a68 = _0x2f443f => {
      const _0x18748b = _0x11c7de(_0x18a518.x, _0x18a518.y, _0x18a518.lastIdx);
      const _0x541c1b = _0x1fe3a6.pts[_0x18748b.i];
      const _0x4cc80a = (_0x18a518.x - _0x541c1b.x) * _0x541c1b.nx + (_0x18a518.y - _0x541c1b.y) * _0x541c1b.ny;
      return _0x18748b.d < _0x13f1a1 && Math.abs(_0x4cc80a) <= (_0x1c27ab ? _0x13f1a1 / 2 - 20 : _0x13f1a1 / 2 + 8) - _0x2f443f;
    };
    let _0x8b9fc3;
    let _0xfd67f7;
    let _0x5f0216;
    let _0x24de76;
    if (!_0x18a518.onSc) {
      const qkRouteMain = _0x1fe3a6.scs.some(q => q.route) ? _0x11c7de(_0x18a518.x, _0x18a518.y, _0x18a518.lastIdx) : null;
      let qkRouteChoice = null;
      for (const _0x17c329 of _0x1fe3a6.scs) {
        if (_0x17c329.airOnly) {
          continue;
        }
        if (_0x17c329.route) {
          const q = globalThis.QuizKartBranchRoutes.candidate(_0x18a518, _0x17c329, _0x1fe3a6, qkRouteMain, _0x1c27ab);
          if (q && (!qkRouteChoice || q.d < qkRouteChoice.d)) {
            qkRouteChoice = q;
          }
          continue;
        }
        const _0x20d47e = _0x4daa5e(_0x18a518.x, _0x18a518.y, _0x17c329);
        const _0x373aac = _0x1c27ab ? _0x17c329.W / 2 - 14 : _0x17c329.W / 2 + 6;
        const _0x12a4ca = _0x20d47e.i <= _0x17c329.mouthA || _0x20d47e.i >= _0x17c329.mouthB;
        if (_0x20d47e.d > _0x17c329.W + 40) {
          continue;
        }
        if (_0x12a4ca) {
          if (_0xeb5a68(0) || Math.abs(_0x20d47e.lat) > _0x373aac) {
            continue;
          }
        } else if (Math.abs(_0x20d47e.lat) > _0x373aac + 30) {
          continue;
        }
        _0x8b9fc3 = _0x17c329;
        _0xfd67f7 = _0x20d47e;
        _0x5f0216 = _0x373aac;
        _0x24de76 = _0x12a4ca;
        break;
      }
      if (!_0x8b9fc3 && qkRouteChoice) {
        _0x8b9fc3 = qkRouteChoice.sc;
        _0xfd67f7 = qkRouteChoice;
        _0x5f0216 = _0x8b9fc3.W / 2 + (_0x1c27ab ? -14 : 6);
      }
      if (!_0x8b9fc3) {
        return false;
      }
      _0x18a518.onSc = true;
      _0x18a518.scK = _0x8b9fc3.k;
      _0x18a518.scI = _0xfd67f7.i;
      _0x18a518.air = 0;
    } else {
      _0x8b9fc3 = _0x400bd3(_0x18a518);
      _0xfd67f7 = _0x4daa5e(_0x18a518.x, _0x18a518.y, _0x8b9fc3, _0x18a518.scI);
      _0x5f0216 = _0x1c27ab ? _0x8b9fc3.W / 2 - 14 : _0x8b9fc3.W / 2 + 6;
      _0x24de76 = _0xfd67f7.i <= _0x8b9fc3.mouthA || _0xfd67f7.i >= _0x8b9fc3.mouthB;
      if (_0xfd67f7.d > _0x8b9fc3.W * 2) {
        _0x18a518.onSc = false;
        _0x18a518.air = 0;
        return false;
      }
      if ((_0x8b9fc3.route ? _0xfd67f7.i < 6 || _0xfd67f7.i >= _0x8b9fc3.N - 6 : _0x24de76) && !_0x18a518.air && _0xeb5a68(14)) {
        _0x18a518.onSc = false;
        return false;
      }
    }
    const _0x57a9b9 = _0x18a518.scI == null ? _0xfd67f7.i : _0x18a518.scI;
    if (_0x8b9fc3.lipI < 0 || _0x1a0cfc(_0x18a518)) {} else if (!_0x18a518.air && _0x57a9b9 >= _0x8b9fc3.holeEnd && _0xfd67f7.i < _0x8b9fc3.holeEnd) {
      const _0x4db08b = _0x8b9fc3.pts[_0x8b9fc3.holeEnd];
      const _0x51d337 = (_0x18a518.x - _0x4db08b.x) * _0x4db08b.tx + (_0x18a518.y - _0x4db08b.y) * _0x4db08b.ty;
      if (_0x51d337 < 0) {
        _0x18a518.x -= _0x4db08b.tx * _0x51d337;
        _0x18a518.y -= _0x4db08b.ty * _0x51d337;
      }
      _0x18a518.v = Math.max(0, _0x18a518.v);
      _0xfd67f7.i = _0x8b9fc3.holeEnd;
    } else if (!_0x18a518.air) {
      if (_0x57a9b9 < _0x8b9fc3.lipI && _0xfd67f7.i >= _0x8b9fc3.lipI) {
        if (_0x18a518.v >= _0x1b087f) {
          _0x18a518.air = 1;
        } else {
          _0x18a518.fell = 1;
        }
      } else if (_0xfd67f7.i > _0x8b9fc3.lipI && _0xfd67f7.i < _0x8b9fc3.holeEnd) {
        _0x18a518.fell = 1;
      }
    } else if (_0xfd67f7.i >= _0x8b9fc3.holeEnd || _0xfd67f7.i < _0x8b9fc3.lipI - 1) {
      _0x18a518.air = 0;
    }
    _0x18a518.scI = _0xfd67f7.i;
    if (_0x1fe3a6.openEdges) {
      if (Math.abs(_0xfd67f7.lat) <= _0x8b9fc3.W / 2 + 5 || _0x18a518.air || _0x18a518.hopT > 0 || _0x1a0cfc(_0x18a518)) {
        return true;
      }
      _0x18a518.onSc = false;
      return false;
    }
    if (Math.abs(_0xfd67f7.lat) <= _0x5f0216) {
      if (Math.abs(_0xfd67f7.lat) < _0x5f0216 - 4) {
        _0x18a518.onRail = false;
      }
      return true;
    }
    const _0x50b5ec = _0xfd67f7.p;
    const _0x1370bb = Math.sign(_0xfd67f7.lat);
    _0x18a518.x -= _0x50b5ec.nx * (_0xfd67f7.lat - _0x1370bb * _0x5f0216);
    _0x18a518.y -= _0x50b5ec.ny * (_0xfd67f7.lat - _0x1370bb * _0x5f0216);
    if (_0x18a518.air || _0x1a0cfc(_0x18a518)) {
      return true;
    }
    if (_0x8b9fc3.type === "ice") {
      _0x18a518.spinV = (_0x18a518.spinV || 0) * 0.5;
      _0x18a518.mvA = _0x50b5ec.ang + (Math.cos((_0x18a518.mvA == null ? _0x18a518.a : _0x18a518.mvA) - _0x50b5ec.ang) >= 0 ? 0 : Math.PI);
    }
    _0x18a518.railT = _0x2efc98;
    if (!_0x18a518.onRail) {
      _0x18a518.v *= 0.67;
      _0x18a518.onRail = true;
    } else {
      _0x18a518.v *= 0.992;
    }
    const _0x442dab = Math.cos(_0x18a518.a) * _0x50b5ec.tx + Math.sin(_0x18a518.a) * _0x50b5ec.ty >= 0 ? _0x50b5ec.ang : _0x50b5ec.ang + Math.PI;
    _0x18a518.a += _0x1ab62e(_0x442dab - _0x18a518.a) * 0.25;
    return true;
  }
  function _0x1404e9(_0x2a791e) {
    const _0x2acb6a = [1, 0, 2][_0x2a791e % 3];
    const _0x517c92 = 55 + _0x2a791e * 21;
    const _0x333bd0 = (_0x1fe3a6.N - Math.round(_0x517c92 * _0x1fe3a6.N / _0x1fe3a6.len) + _0x1fe3a6.N) % _0x1fe3a6.N;
    const _0x2f3b2c = _0x1fe3a6.pts[_0x333bd0];
    const _0x74db8 = (_0x2acb6a - 1) * 68;
    return {
      idx: _0x333bd0,
      p: _0x2f3b2c,
      lat: _0x74db8,
      x: _0x2f3b2c.x + _0x2f3b2c.nx * _0x74db8,
      y: _0x2f3b2c.y + _0x2f3b2c.ny * _0x74db8
    };
  }
  function _0x968e7a() {
    const _0x440cc4 = [];
    for (const _0x55fb44 of _0x2e5f59[_0x27f7f3].gates || [0.2, 0.47, 0.74]) {
      const _0x4e0fa4 = _0x5c830f(_0x55fb44);
      const _0x1ed0f0 = _0x1fe3a6.pts[_0x4e0fa4];
      for (const _0x307930 of [-96, -72, -48, -24, 0, 24, 48, 72, 96]) {
        _0x440cc4.push({
          x: _0x1ed0f0.x + _0x1ed0f0.nx * _0x307930,
          y: _0x1ed0f0.y + _0x1ed0f0.ny * _0x307930,
          active: true,
          t: 0,
          gi: _0x4e0fa4
        });
      }
    }
    return _0x440cc4;
  }
  const _0x24c991 = "Beispiel: Bewegungsapparat";
  const _0x385321 = ["# Beispiel-Set – erste Antwort ist immer die richtige", "Wie viele Knochen hat ein erwachsener Mensch ungefähr?; 206; 106; 306; 412", "Welcher ist der längste Knochen des Menschen?; Oberschenkelknochen; Schienbein; Oberarmknochen; Wadenbein", "Was verbindet einen Muskel mit einem Knochen?; Sehne; Band; Knorpel; Gelenkkapsel", "Was verbindet im Gelenk Knochen mit Knochen?; Bänder; Sehnen; Muskeln; Nerven", "Welches Gelenk ist ein Kugelgelenk?; Schultergelenk; Kniegelenk; Fingermittelgelenk; Ellbogengelenk", "Was macht der Bizeps, wenn du den Arm beugst?; Er zieht sich zusammen; Er wird länger; Er bleibt gleich; Er entspannt sich", "Wie nennt man zwei Muskeln, die gegeneinander arbeiten?; Gegenspieler; Zwillingsmuskeln; Sehnenpaar; Partnermuskeln", "Welche Aufgabe hat der Knorpel im Gelenk?; Er verringert die Reibung; Er bildet Blut; Er verbindet Muskel und Knochen; Er speichert Fett", "Wo werden rote Blutkörperchen gebildet?; Im roten Knochenmark; Im Knorpel; In den Sehnen; Im Magen", "Welche Form hat die gesunde Wirbelsäule von der Seite?; Doppel-S-Form; Gerade; C-Form; Z-Form", "Welcher Mineralstoff macht Knochen hart?; Kalzium; Eisen; Natrium; Jod", "Wie heisst der Fachbegriff für das Skelett und die Muskeln zusammen?; Bewegungsapparat; Nervensystem; Kreislauf; Verdauungssystem"].join("\n");
  const _0x444705 = {
    "Dossier 1: Knochen & Skelett": "Aus wie vielen Knochen besteht das menschliche Skelett ungefähr?; 206; 106; 306; 512\nWo befindet sich mehr als die Hälfte aller Knochen?; In Händen und Füssen; Im Schädel; In der Wirbelsäule; Im Brustkorb\nWelche Organe schützt der Brustkorb?; Herz und Lunge; Gehirn und Augen; Magen und Darm; Nieren und Blase\nWo werden die roten Blutkörperchen gebildet?; Im roten Knochenmark; Im gelben Knochenmark; In der Knochenhaut; Im Gelenkknorpel\nWas geschieht im Alter mit dem roten Knochenmark?; Es verfettet zu gelbem Knochenmark; Es wird zu Knorpel; Es wird zu Kalk; Es wird zu Knochenhaut\nWelcher Knochen ist ein Röhrenknochen?; Oberarmknochen; Schulterblatt; Unterkiefer; Brustbein\nZu welchem Knochentyp gehört das Schulterblatt?; Platter Knochen; Röhrenknochen; Unregelmässiger Knochen; Knorpel\nZu welchem Knochentyp gehört der Unterkiefer?; Unregelmässiger Knochen; Röhrenknochen; Platter Knochen; Knorpel\nWelche Schicht ernährt den Knochen und ermöglicht sein Wachstum?; Knochenhaut; Elfenbeinschicht; Schwammschicht; Markhöhle\nWarum tut ein Schlag gegen das Schienbein so weh?; Die Knochenhaut ist von Nerven durchzogen; Das Knochenmark ist sehr empfindlich; Die Elfenbeinschicht ist dort besonders dünn; Der Gelenkknorpel wird gequetscht\nWelche Schicht gibt dem Knochen Festigkeit und trägt das Körpergewicht?; Elfenbeinschicht; Knochenhaut; Markhöhle; Gelenkknorpel\nWas leiten die Knochenbälkchen an die Elfenbeinschicht weiter?; Belastungen; Blut; Fett; Nervensignale\nWas befindet sich in der Markhöhle eines Röhrenknochens?; Gelbes Knochenmark (Fettmark); Luft; Knorpel; Gelenkschmiere\nWoraus bestehen Knochen?; Aus Knochenleim und Kalk; Aus Keratin und Chitin; Aus Knorpel und Fett; Aus Muskeln und Sehnen\nWas macht den Knochen hart und robust?; Kalk (Calciumphosphat); Knochenleim (Kollagen); Gelbes Knochenmark; Knochenhaut\nWas gibt dem Knochen Elastizität und Biegsamkeit?; Knochenleim (Kollagen); Kalk (Calciumphosphat); Elfenbeinschicht; Gelbes Knochenmark\nWarum sind die Knochen bei jungen Menschen flexibler?; Sie enthalten mehr Knochenleim; Sie enthalten mehr Kalk; Sie sind innen ganz hohl; Sie haben keine Knochenhaut\nWie viel Prozent des Körpergewichts macht das Skelett etwa aus?; 15 %; 5 %; 40 %; 60 %\nWarum ist es ein Vorteil, dass Knochen innen nicht massiv sind?; Sie sind leichter und trotzdem stabil; Sie wachsen schneller; Sie bilden mehr Blut; Sie sind biegsamer\nWie heisst der kleinste Knochen des Menschen?; Steigbügel; Steissbein; Kniescheibe; Fingerknochen\nWie viele Knochen bzw. Knochenanlagen hat ein Neugeborenes ungefähr?; 300; 206; 150; 500\nWoraus bestehen Fingernägel?; Aus Keratin; Aus Knochen; Aus Knorpel; Aus Kalk\nWelcher Schädelknochen lässt sich als einziger bewegen?; Unterkiefer; Oberkiefer; Nasenbein; Stirnbein\nWie sind die Schädelknochen miteinander verbunden?; Durch gezackte Nähte; Durch gerade Nähte; Durch Gelenke; Durch Sehnen\nWie viele Rippenpaare hat der Mensch?; 12; 10; 7; 14\nWie heissen die untersten zwei Rippen, die vorne frei enden?; Fliegende Rippen; Echte Rippen; Kurze Rippen; Lendenrippen\nWas bilden Rippen, Brustbein und Brustwirbelsäule zusammen?; Den Brustkorb; Das Becken; Den Schultergürtel; Den Schädel\nWie viele Halswirbel hat die Wirbelsäule?; 7; 5; 12; 3\nWie viele Brustwirbel hat die Wirbelsäule?; 12; 7; 5; 10\nWie viele Lendenwirbel hat die Wirbelsäule?; 5; 7; 12; 3\nWie heisst der oberste Halswirbel?; Atlas; Dreher; Steissbein; Kreuzbein\nWie viele Kreuzwirbel sind zum Kreuzbein verwachsen?; 5; 3; 7; 12\nWelche Form hat die Wirbelsäule von der Seite gesehen?; Doppelte S-Form; Gerade; C-Form; Z-Form\nWelche Aufgabe haben die Bandscheiben?; Sie federn Stösse ab wie Stossdämpfer; Sie bilden Blutzellen; Sie verbinden Muskeln mit Knochen; Sie schützen das Herz\nWarum ist man am Abend etwas kleiner als am Morgen?; Die Bandscheiben verlieren tagsüber Flüssigkeit; Die Knochen schrumpfen; Die Muskeln werden kürzer; Die Wirbel verwachsen\nWas passiert bei einem Bandscheibenvorfall?; Der Kern tritt aus und drückt auf einen Nerv; Ein Wirbel bricht durch; Die Bandscheibe wird zu Knochen; Ein Muskel reisst\nWelcher ist der grösste Knochen des Körpers?; Oberschenkelknochen; Schienbein; Oberarmknochen; Brustbein\nWas ist die Kniescheibe?; Eine Verknöcherung in der Sehne des Beinstreckmuskels; Ein Teil des Schienbeins; Ein Wirbel; Ein Stück Gelenkkapsel\nWarum ist das weibliche Becken breiter und flacher als das männliche?; Wegen Schwangerschaft und Geburt; Damit Frauen schneller laufen; Wegen grösserer Muskeln; Damit die Wirbelsäule beweglicher ist\nWoraus besteht das Innengerüst von Ohren und Nasenspitze?; Knorpel; Knochen; Muskeln; Sehnen\nWas entsteht, wenn sich das Fussgewölbe abflacht?; Ein Platt- oder Spreizfuss; Ein Hohlkreuz; Arthrose; Osteoporose\nWelche Knochen bilden das federnde Doppelgewölbe des Fusses?; Mittelfussknochen; Fersenbein; Zehenknochen; Wadenbein\nWas dreht sich, wenn du die Hand ein- und ausdrehst?; Die Speiche um die Elle; Die Elle um die Speiche; Der Oberarmknochen; Das Schulterblatt\nWas überträgt das Körpergewicht von der Wirbelsäule auf die Beine?; Der Beckengürtel; Der Schultergürtel; Der Brustkorb; Die Kniescheibe\nWelches Skelett hat ein Regenwurm?; Hydroskelett; Exoskelett; Endoskelett; Zytoskelett\nWelches Skelett haben Insekten und Krebstiere?; Exoskelett; Endoskelett; Hydroskelett; Zytoskelett\nWelches Skelett hat der Mensch?; Endoskelett; Exoskelett; Hydroskelett; Gar keines\nWelches Skelett haben Schlangen?; Endoskelett; Hydroskelett; Exoskelett; Gar keines\nWarum müssen sich Krabben häuten?; Ihr Exoskelett wächst nur begrenzt mit; Sie haben kein Skelett; Ihr Panzer wird zu schwer; Um Wasser zu speichern\nWas gibt einer einzelnen Zelle Stabilität und Form?; Das Zytoskelett; Das Hydroskelett; Das Exoskelett; Das Endoskelett\nWas geht bei Osteoporose verloren?; Knochendichte und Knochenfestigkeit; Gelenkknorpel; Muskelkraft; Bandscheibenflüssigkeit\nBei welchem Knochenbruch bricht der Knochen nicht ganz durch?; Grünholzbruch; Trümmerbruch; Querbruch; Spiralbruch\nWas ist eine Folge eines Rundrückens?; Das Atemvolumen wird verringert; Die Beine werden länger; Die Wirbelsäule federt besser; Die Bandscheiben werden grösser\nWas ist ein Hohlkreuz?; Starke Krümmung nach innen im Lendenbereich; Starke Krümmung im Brustbereich; Eine zu gerade Wirbelsäule; Ein gebrochener Wirbel\nWarum federt ein Flachrücken Erschütterungen schlechter ab?; Die natürliche Krümmung ist verringert; Die Bandscheiben fehlen; Die Muskeln sind zu stark; Die Wirbel sind verwachsen\nWelche Massnahme ist NICHT empfehlenswert?; Calcium-Tabletten schlucken, ohne Ärztin oder Arzt zu fragen; Rucksack auf beiden Schultern tragen; Kisten mit geradem Rücken heben; Nach 45 Minuten Sitzen aufstehen\nWie hebt man eine schwere Kiste richtig?; Aus den Knien mit geradem Rücken; Mit rundem Rücken; Mit gestreckten Beinen; Ruckartig aus dem Rücken\nWas kann ein «Handynacken» auslösen?; Verspannungen und Kopfschmerzen; Plattfüsse; Arthrose im Knie; Einen Grünholzbruch",
    "Dossier 2: Gelenke & Muskeln": "Was verringert die Reibung im Gelenk?; Gelenkschmiere; Knochenhaut; Sehnen; Gelbes Knochenmark\nWas geben die Bänder dem Gelenk?; Halt; Gelenkschmiere; Blutzellen; Muskelkraft\nWas übertragen die Sehnen?; Den Muskelzug auf die Knochen; Blut in die Knochen; Gelenkschmiere ins Gelenk; Kalk in den Knorpel\nWelche Aufgabe hat der Gelenkknorpel?; Er federt Stösse ab und verteilt den Druck; Er bildet Blutzellen; Er verbindet Muskel und Knochen; Er gibt dem Gelenk Halt\nWelcher Teil des Gelenks sondert die Gelenkschmiere ab?; Die Innenschicht der Gelenkkapsel; Der Gelenkkopf; Die Sehne; Das Knochenmark\nWelches Gelenk erlaubt Bewegungen in alle Richtungen?; Kugelgelenk; Scharniergelenk; Drehgelenk; Sattelgelenk\nWelches Gelenk erlaubt nur eine Bewegungsrichtung?; Scharniergelenk; Kugelgelenk; Sattelgelenk; Drehgelenk\nWelches Gelenk erlaubt Bewegungen in genau zwei Richtungen?; Sattelgelenk; Scharniergelenk; Kugelgelenk; Drehgelenk\nWelches Gelenk erlaubt Drehungen eines Knochens um einen anderen?; Drehgelenk; Scharniergelenk; Kugelgelenk; Sattelgelenk\nWelche Gelenkart ist das Schultergelenk?; Kugelgelenk; Scharniergelenk; Sattelgelenk; Drehgelenk\nWelches Gelenk im Ellenbogen ermöglicht das Ein- und Ausdrehen der Hand?; Drehgelenk; Scharniergelenk; Kugelgelenk; Sattelgelenk\nWelches Gelenk im Ellenbogen dient dem Beugen und Strecken des Armes?; Scharniergelenk; Drehgelenk; Kugelgelenk; Sattelgelenk\nWelche Knochen verbindet das Kniegelenk?; Oberschenkelknochen, Schienbein und Kniescheibe; Oberarmknochen, Elle und Speiche; Schienbein, Wadenbein und Fersenbein; Becken und Oberschenkelknochen\nWie heissen die Knorpelstücke zwischen Oberschenkelknochen und Schienbein?; Menisken; Bandscheiben; Schleimbeutel; Kreuzbänder\nWelche Aufgabe hat der Schleimbeutel über der Kniescheibe?; Druck und Reibung verringern; Blut bilden; Das Knie strecken; Die Knochen verbinden\nWas passiert bei Arthrose?; Die Knorpelschicht im Gelenk wird abgenutzt; Die Knochen werden weich; Die Bandscheibe reisst; Die Muskeln verkürzen sich\nWarum kann auch zu wenig Bewegung zu Arthrose führen?; Der Knorpel wird schlecht mit Nährstoffen versorgt; Die Gelenkschmiere wird zu dick; Die Bänder werden zu lang; Die Knochen werden zu schwer\nWas ist der Agonist?; Der Muskel, der die Bewegung ausführt; Der Muskel, der die Gegenbewegung ermöglicht; Ein Gelenk; Eine Sehne\nWelcher Muskel ist der Gegenspieler des Bizeps?; Trizeps; Deltamuskel; Grosser Brustmuskel; Wadenmuskel\nDer Bizeps ist ein …; Beuger; Strecker; Organmuskel; Herzmuskel\nWenn sich der Armbeuger spannt, muss sich der Armstrecker …; entspannen; ebenfalls anspannen; verkürzen; verdrehen\nWelche Muskeln können wir mit dem Willen steuern?; Skelettmuskeln; Organmuskeln; Den Herzmuskel; Alle Muskeln\nWelche Muskelart bewegt Magen und Darm?; Organmuskeln; Skelettmuskeln; Herzmuskel; Beuger\nWie arbeitet der Herzmuskel?; Unwillkürlich; Willkürlich; Nur beim Sport; Nur im Schlaf\nWelche Muskelart verändert die Grösse der Pupille?; Organmuskeln (unwillkürlich); Skelettmuskeln (willkürlich); Herzmuskel; Beuger\nWie erhält der Muskel seine Nährstoffe?; Über das Blut; Über die Sehnen; Über die Knochen; Über die Haut\nWelche Reihenfolge stimmt von gross nach klein?; Muskel, Muskelfaserbündel, Muskelfaser, Fibrille; Muskelfaser, Muskel, Fibrille, Muskelfaserbündel; Fibrille, Muskelfaser, Muskelfaserbündel, Muskel; Muskelfaserbündel, Muskel, Muskelfaser, Fibrille\nAus wie vielen Muskeln besteht der Rüssel eines Elefanten?; 40'000; 400; 4'000; 400'000",
    "Dossier: alles gemischt": "Aus wie vielen Knochen besteht das menschliche Skelett ungefähr?; 206; 106; 306; 512\nWo befindet sich mehr als die Hälfte aller Knochen?; In Händen und Füssen; Im Schädel; In der Wirbelsäule; Im Brustkorb\nWelche Organe schützt der Brustkorb?; Herz und Lunge; Gehirn und Augen; Magen und Darm; Nieren und Blase\nWo werden die roten Blutkörperchen gebildet?; Im roten Knochenmark; Im gelben Knochenmark; In der Knochenhaut; Im Gelenkknorpel\nWas geschieht im Alter mit dem roten Knochenmark?; Es verfettet zu gelbem Knochenmark; Es wird zu Knorpel; Es wird zu Kalk; Es wird zu Knochenhaut\nWelcher Knochen ist ein Röhrenknochen?; Oberarmknochen; Schulterblatt; Unterkiefer; Brustbein\nZu welchem Knochentyp gehört das Schulterblatt?; Platter Knochen; Röhrenknochen; Unregelmässiger Knochen; Knorpel\nZu welchem Knochentyp gehört der Unterkiefer?; Unregelmässiger Knochen; Röhrenknochen; Platter Knochen; Knorpel\nWelche Schicht ernährt den Knochen und ermöglicht sein Wachstum?; Knochenhaut; Elfenbeinschicht; Schwammschicht; Markhöhle\nWarum tut ein Schlag gegen das Schienbein so weh?; Die Knochenhaut ist von Nerven durchzogen; Das Knochenmark ist sehr empfindlich; Die Elfenbeinschicht ist dort besonders dünn; Der Gelenkknorpel wird gequetscht\nWelche Schicht gibt dem Knochen Festigkeit und trägt das Körpergewicht?; Elfenbeinschicht; Knochenhaut; Markhöhle; Gelenkknorpel\nWas leiten die Knochenbälkchen an die Elfenbeinschicht weiter?; Belastungen; Blut; Fett; Nervensignale\nWas befindet sich in der Markhöhle eines Röhrenknochens?; Gelbes Knochenmark (Fettmark); Luft; Knorpel; Gelenkschmiere\nWoraus bestehen Knochen?; Aus Knochenleim und Kalk; Aus Keratin und Chitin; Aus Knorpel und Fett; Aus Muskeln und Sehnen\nWas macht den Knochen hart und robust?; Kalk (Calciumphosphat); Knochenleim (Kollagen); Gelbes Knochenmark; Knochenhaut\nWas gibt dem Knochen Elastizität und Biegsamkeit?; Knochenleim (Kollagen); Kalk (Calciumphosphat); Elfenbeinschicht; Gelbes Knochenmark\nWarum sind die Knochen bei jungen Menschen flexibler?; Sie enthalten mehr Knochenleim; Sie enthalten mehr Kalk; Sie sind innen ganz hohl; Sie haben keine Knochenhaut\nWie viel Prozent des Körpergewichts macht das Skelett etwa aus?; 15 %; 5 %; 40 %; 60 %\nWarum ist es ein Vorteil, dass Knochen innen nicht massiv sind?; Sie sind leichter und trotzdem stabil; Sie wachsen schneller; Sie bilden mehr Blut; Sie sind biegsamer\nWie heisst der kleinste Knochen des Menschen?; Steigbügel; Steissbein; Kniescheibe; Fingerknochen\nWie viele Knochen bzw. Knochenanlagen hat ein Neugeborenes ungefähr?; 300; 206; 150; 500\nWoraus bestehen Fingernägel?; Aus Keratin; Aus Knochen; Aus Knorpel; Aus Kalk\nWelcher Schädelknochen lässt sich als einziger bewegen?; Unterkiefer; Oberkiefer; Nasenbein; Stirnbein\nWie sind die Schädelknochen miteinander verbunden?; Durch gezackte Nähte; Durch gerade Nähte; Durch Gelenke; Durch Sehnen\nWie viele Rippenpaare hat der Mensch?; 12; 10; 7; 14\nWie heissen die untersten zwei Rippen, die vorne frei enden?; Fliegende Rippen; Echte Rippen; Kurze Rippen; Lendenrippen\nWas bilden Rippen, Brustbein und Brustwirbelsäule zusammen?; Den Brustkorb; Das Becken; Den Schultergürtel; Den Schädel\nWie viele Halswirbel hat die Wirbelsäule?; 7; 5; 12; 3\nWie viele Brustwirbel hat die Wirbelsäule?; 12; 7; 5; 10\nWie viele Lendenwirbel hat die Wirbelsäule?; 5; 7; 12; 3\nWie heisst der oberste Halswirbel?; Atlas; Dreher; Steissbein; Kreuzbein\nWie viele Kreuzwirbel sind zum Kreuzbein verwachsen?; 5; 3; 7; 12\nWelche Form hat die Wirbelsäule von der Seite gesehen?; Doppelte S-Form; Gerade; C-Form; Z-Form\nWelche Aufgabe haben die Bandscheiben?; Sie federn Stösse ab wie Stossdämpfer; Sie bilden Blutzellen; Sie verbinden Muskeln mit Knochen; Sie schützen das Herz\nWarum ist man am Abend etwas kleiner als am Morgen?; Die Bandscheiben verlieren tagsüber Flüssigkeit; Die Knochen schrumpfen; Die Muskeln werden kürzer; Die Wirbel verwachsen\nWas passiert bei einem Bandscheibenvorfall?; Der Kern tritt aus und drückt auf einen Nerv; Ein Wirbel bricht durch; Die Bandscheibe wird zu Knochen; Ein Muskel reisst\nWelcher ist der grösste Knochen des Körpers?; Oberschenkelknochen; Schienbein; Oberarmknochen; Brustbein\nWas ist die Kniescheibe?; Eine Verknöcherung in der Sehne des Beinstreckmuskels; Ein Teil des Schienbeins; Ein Wirbel; Ein Stück Gelenkkapsel\nWarum ist das weibliche Becken breiter und flacher als das männliche?; Wegen Schwangerschaft und Geburt; Damit Frauen schneller laufen; Wegen grösserer Muskeln; Damit die Wirbelsäule beweglicher ist\nWoraus besteht das Innengerüst von Ohren und Nasenspitze?; Knorpel; Knochen; Muskeln; Sehnen\nWas entsteht, wenn sich das Fussgewölbe abflacht?; Ein Platt- oder Spreizfuss; Ein Hohlkreuz; Arthrose; Osteoporose\nWelche Knochen bilden das federnde Doppelgewölbe des Fusses?; Mittelfussknochen; Fersenbein; Zehenknochen; Wadenbein\nWas dreht sich, wenn du die Hand ein- und ausdrehst?; Die Speiche um die Elle; Die Elle um die Speiche; Der Oberarmknochen; Das Schulterblatt\nWas überträgt das Körpergewicht von der Wirbelsäule auf die Beine?; Der Beckengürtel; Der Schultergürtel; Der Brustkorb; Die Kniescheibe\nWelches Skelett hat ein Regenwurm?; Hydroskelett; Exoskelett; Endoskelett; Zytoskelett\nWelches Skelett haben Insekten und Krebstiere?; Exoskelett; Endoskelett; Hydroskelett; Zytoskelett\nWelches Skelett hat der Mensch?; Endoskelett; Exoskelett; Hydroskelett; Gar keines\nWelches Skelett haben Schlangen?; Endoskelett; Hydroskelett; Exoskelett; Gar keines\nWarum müssen sich Krabben häuten?; Ihr Exoskelett wächst nur begrenzt mit; Sie haben kein Skelett; Ihr Panzer wird zu schwer; Um Wasser zu speichern\nWas gibt einer einzelnen Zelle Stabilität und Form?; Das Zytoskelett; Das Hydroskelett; Das Exoskelett; Das Endoskelett\nWas geht bei Osteoporose verloren?; Knochendichte und Knochenfestigkeit; Gelenkknorpel; Muskelkraft; Bandscheibenflüssigkeit\nBei welchem Knochenbruch bricht der Knochen nicht ganz durch?; Grünholzbruch; Trümmerbruch; Querbruch; Spiralbruch\nWas ist eine Folge eines Rundrückens?; Das Atemvolumen wird verringert; Die Beine werden länger; Die Wirbelsäule federt besser; Die Bandscheiben werden grösser\nWas ist ein Hohlkreuz?; Starke Krümmung nach innen im Lendenbereich; Starke Krümmung im Brustbereich; Eine zu gerade Wirbelsäule; Ein gebrochener Wirbel\nWarum federt ein Flachrücken Erschütterungen schlechter ab?; Die natürliche Krümmung ist verringert; Die Bandscheiben fehlen; Die Muskeln sind zu stark; Die Wirbel sind verwachsen\nWelche Massnahme ist NICHT empfehlenswert?; Calcium-Tabletten schlucken, ohne Ärztin oder Arzt zu fragen; Rucksack auf beiden Schultern tragen; Kisten mit geradem Rücken heben; Nach 45 Minuten Sitzen aufstehen\nWie hebt man eine schwere Kiste richtig?; Aus den Knien mit geradem Rücken; Mit rundem Rücken; Mit gestreckten Beinen; Ruckartig aus dem Rücken\nWas kann ein «Handynacken» auslösen?; Verspannungen und Kopfschmerzen; Plattfüsse; Arthrose im Knie; Einen Grünholzbruch\nWas verringert die Reibung im Gelenk?; Gelenkschmiere; Knochenhaut; Sehnen; Gelbes Knochenmark\nWas geben die Bänder dem Gelenk?; Halt; Gelenkschmiere; Blutzellen; Muskelkraft\nWas übertragen die Sehnen?; Den Muskelzug auf die Knochen; Blut in die Knochen; Gelenkschmiere ins Gelenk; Kalk in den Knorpel\nWelche Aufgabe hat der Gelenkknorpel?; Er federt Stösse ab und verteilt den Druck; Er bildet Blutzellen; Er verbindet Muskel und Knochen; Er gibt dem Gelenk Halt\nWelcher Teil des Gelenks sondert die Gelenkschmiere ab?; Die Innenschicht der Gelenkkapsel; Der Gelenkkopf; Die Sehne; Das Knochenmark\nWelches Gelenk erlaubt Bewegungen in alle Richtungen?; Kugelgelenk; Scharniergelenk; Drehgelenk; Sattelgelenk\nWelches Gelenk erlaubt nur eine Bewegungsrichtung?; Scharniergelenk; Kugelgelenk; Sattelgelenk; Drehgelenk\nWelches Gelenk erlaubt Bewegungen in genau zwei Richtungen?; Sattelgelenk; Scharniergelenk; Kugelgelenk; Drehgelenk\nWelches Gelenk erlaubt Drehungen eines Knochens um einen anderen?; Drehgelenk; Scharniergelenk; Kugelgelenk; Sattelgelenk\nWelche Gelenkart ist das Schultergelenk?; Kugelgelenk; Scharniergelenk; Sattelgelenk; Drehgelenk\nWelches Gelenk im Ellenbogen ermöglicht das Ein- und Ausdrehen der Hand?; Drehgelenk; Scharniergelenk; Kugelgelenk; Sattelgelenk\nWelches Gelenk im Ellenbogen dient dem Beugen und Strecken des Armes?; Scharniergelenk; Drehgelenk; Kugelgelenk; Sattelgelenk\nWelche Knochen verbindet das Kniegelenk?; Oberschenkelknochen, Schienbein und Kniescheibe; Oberarmknochen, Elle und Speiche; Schienbein, Wadenbein und Fersenbein; Becken und Oberschenkelknochen\nWie heissen die Knorpelstücke zwischen Oberschenkelknochen und Schienbein?; Menisken; Bandscheiben; Schleimbeutel; Kreuzbänder\nWelche Aufgabe hat der Schleimbeutel über der Kniescheibe?; Druck und Reibung verringern; Blut bilden; Das Knie strecken; Die Knochen verbinden\nWas passiert bei Arthrose?; Die Knorpelschicht im Gelenk wird abgenutzt; Die Knochen werden weich; Die Bandscheibe reisst; Die Muskeln verkürzen sich\nWarum kann auch zu wenig Bewegung zu Arthrose führen?; Der Knorpel wird schlecht mit Nährstoffen versorgt; Die Gelenkschmiere wird zu dick; Die Bänder werden zu lang; Die Knochen werden zu schwer\nWas ist der Agonist?; Der Muskel, der die Bewegung ausführt; Der Muskel, der die Gegenbewegung ermöglicht; Ein Gelenk; Eine Sehne\nWelcher Muskel ist der Gegenspieler des Bizeps?; Trizeps; Deltamuskel; Grosser Brustmuskel; Wadenmuskel\nDer Bizeps ist ein …; Beuger; Strecker; Organmuskel; Herzmuskel\nWenn sich der Armbeuger spannt, muss sich der Armstrecker …; entspannen; ebenfalls anspannen; verkürzen; verdrehen\nWelche Muskeln können wir mit dem Willen steuern?; Skelettmuskeln; Organmuskeln; Den Herzmuskel; Alle Muskeln\nWelche Muskelart bewegt Magen und Darm?; Organmuskeln; Skelettmuskeln; Herzmuskel; Beuger\nWie arbeitet der Herzmuskel?; Unwillkürlich; Willkürlich; Nur beim Sport; Nur im Schlaf\nWelche Muskelart verändert die Grösse der Pupille?; Organmuskeln (unwillkürlich); Skelettmuskeln (willkürlich); Herzmuskel; Beuger\nWie erhält der Muskel seine Nährstoffe?; Über das Blut; Über die Sehnen; Über die Knochen; Über die Haut\nWelche Reihenfolge stimmt von gross nach klein?; Muskel, Muskelfaserbündel, Muskelfaser, Fibrille; Muskelfaser, Muskel, Fibrille, Muskelfaserbündel; Fibrille, Muskelfaser, Muskelfaserbündel, Muskel; Muskelfaserbündel, Muskel, Muskelfaser, Fibrille\nAus wie vielen Muskeln besteht der Rüssel eines Elefanten?; 40'000; 400; 4'000; 400'000"
  };
  function _0x29ae42(_0x1754d4) {
    const _0x7f7e31 = [];
    const _0x12e466 = [];
    String(_0x1754d4 || "").split(/\r?\n/).forEach((_0xdf0e39, _0x5e27a4) => {
      const _0x1be61d = _0xdf0e39.trim();
      if (!_0x1be61d || _0x1be61d.startsWith("#")) {
        return;
      }
      const _0x23e588 = (_0x1be61d.includes("\t") ? _0x1be61d.split("\t") : _0x1be61d.split(";")).map(_0x19d80b => _0x19d80b.trim());
      if (!_0x23e588[0] || !_0x23e588[1]) {
        _0x12e466.push("Zeile " + (_0x5e27a4 + 1) + ": Frage oder richtige Antwort fehlt (2. Spalte ist immer die richtige).");
        return;
      }
      const _0x43d85d = _0x23e588.slice(2).filter(Boolean);
      if (!_0x43d85d.length) {
        _0x12e466.push("Zeile " + (_0x5e27a4 + 1) + ": braucht mindestens eine falsche Antwort.");
        return;
      }
      if (_0x43d85d.length > 3) {
        _0x12e466.push("Zeile " + (_0x5e27a4 + 1) + ": mehr als 4 Antworten – nur die ersten 4 werden verwendet.");
      }
      const _0x1aea20 = [_0x23e588[0], _0x23e588[1], ..._0x43d85d];
      const _0x4e0c4e = _0x1aea20.slice(1, 5);
      if (new Set(_0x4e0c4e.map(_0x1226da => _0x1226da.toLowerCase())).size !== _0x4e0c4e.length) {
        _0x12e466.push("Zeile " + (_0x5e27a4 + 1) + ": zwei Antworten sind gleich.");
        return;
      }
      _0x7f7e31.push({
        q: _0x1aea20[0],
        answers: _0x4e0c4e
      });
    });
    return {
      questions: _0x7f7e31,
      errors: _0x12e466
    };
  }
  class _0x257d87 {
    // Mini Nonen: Late entrants use the same grid and start with a clean kart.
    makeGridKart(_0xd587dd, _0xda3167) {
      const _0xb9ce41 = _0x1404e9(_0xda3167);
      const _0x2a24c8 = _0xb9ce41.idx;
      const _0x5555e1 = _0xb9ce41.p;
      const _0x15ee82 = _0xb9ce41.lat + _0x3e0b82(-5, 5);
      return {
        id: _0xd587dd.id,
        pid: _0xd587dd.pid,
        name: _0xd587dd.name,
        color: _0xd587dd.color,
        bot: _0xd587dd.pid ? null : {
          skill: _0x3e0b82(0.86, 0.97),
          off: _0x3e0b82(-50, 50),
          offT: _0x3e0b82(2, 5),
          useT: 0,
          ans: false
        },
        x: _0x5555e1.x + _0x5555e1.nx * _0x15ee82,
        y: _0x5555e1.y + _0x5555e1.ny * _0x15ee82,
        a: _0x5555e1.ang,
        v: 0,
        inp: 0,
        state: "race",
        stateT: 0,
        item: null,
        turboT: 0,
        slowT: 0,
        shieldT: 0,
        pickCd: 0,
        frozenUntil: 0,
        monsterT: 0,
        pendingSmoke: 0,
        gatesDone: new Set(),
        gateOwed: 0,
        lastQAt: -1000000000,
        onRail: false,
        lastIdx: _0x2a24c8,
        prog: (_0x2a24c8 - _0x1fe3a6.N) / _0x1fe3a6.N,
        place: _0xda3167 + 1,
        finishT: null,
        offline: false,
        pending: null,
        onSc: false,
        scK: 0,
        scI: 0,
        air: 0,
        fell: 0,
        padT: 0,
        streak: 0,
        boost: 0,
        flyH: 0,
        flyRise: false
      };
    }
    lateJoinKart(player) {
      if (this.kart(player.pid)) {
        return;
      }
      let i = -1;
      if (this.karts.length >= _0xa42843) {
        for (let j = this.karts.length - 1; j >= 0; j--) {
          if (!this.karts[j].pid) {
            i = j;
            break;
          }
        }
        if (i < 0) {
          return;
        }
      }
      let best = null;
      let space = -1;
      for (let grid = 0; grid < _0xa42843; grid++) {
        const candidate = this.makeGridKart({
          id: player.pid,
          pid: player.pid,
          name: player.name,
          color: player.color
        }, grid);
        const gap = this.karts.reduce((d, k, n) => n === i ? d : Math.min(d, (k.x - candidate.x) ** 2 + (k.y - candidate.y) ** 2), Infinity);
        if (gap > space) {
          best = candidate;
          space = gap;
        }
        if (gap >= 10000) {
          break;
        }
      }
      if (i >= 0) {
        this.karts.splice(i, 1, best);
      } else {
        this.karts.push(best);
      }
      this.rank();
    }
    constructor() {
      this.players = new Map();
      this.pidCounter = 0;
      this.kicked = new Set();
      this.colorIdx = 0;
      this.karts = [];
      this.phase = "lobby";
      this.paused = false;
      this.laps = 3;
      this.questions = [];
      this.objects = [];
      this.boxes = _0x968e7a();
      this.qstats = new Map();
      this.decks = new Map();
      this.lastQ = new Map();
      this.results = null;
      this.raceT = 0;
      this.cdT = 0;
      this.endT = null;
      this.allowed = _0x364e71.slice();
      this.events = [];
      this.onLog = () => {};
      this.onChange = () => {};
      this.onEvent = () => {};
    }
    findByName(_0x1b148e) {
      const _0x146f0d = _0x1b148e.toLowerCase();
      for (const _0x5e8970 of this.players.values()) {
        if (_0x5e8970.name.toLowerCase() === _0x146f0d) {
          return _0x5e8970;
        }
      }
      return null;
    }
    kart(_0x3a64f2) {
      return this.karts.find(_0x279e5f => _0x279e5f.pid === _0x3a64f2) || null;
    }
    addPlayer(_0x3f29ec, _0x4ee387, _0x5c4b35) {
      _0x3f29ec = _0xe04d94(_0x3f29ec);
      if (!_0x3f29ec) {
        return {
          error: "name"
        };
      }
      if (this.kicked.has(_0x3f29ec.toLowerCase())) {
        return {
          error: "kicked"
        };
      }
      let _0x5f3da0 = this.findByName(_0x3f29ec);
      const activeRace = this.phase === "race" || this.phase === "countdown";
      if (activeRace && !this.kart(_0x5f3da0?.pid) && this.karts.length >= _0xa42843 && !this.karts.some(k => !k.pid)) {
        return {
          error: "full"
        };
      }
      if (_0x5f3da0) {
        if (_0x5f3da0.online && _0x5f3da0.token !== _0x4ee387) {
          return {
            error: "taken"
          };
        }
        if (_0x5f3da0.online && _0x5f3da0.send && _0x5f3da0.send !== _0x5c4b35) {
          try {
            _0x5f3da0.send({
              t: "replaced"
            });
          } catch (_0x4bcc38) {}
        }
        _0x5f3da0.send = _0x5c4b35;
        _0x5f3da0.online = true;
        _0x5f3da0.token = _0x4ee387;
        _0x5f3da0.conn++;
        _0x5f3da0.seen = Date.now();
      } else {
        if ([...this.players.values()].filter(_0x2928a3 => _0x2928a3.online).length >= _0xa42843) {
          return {
            error: "full"
          };
        }
        const _0x5f4aa3 = new Set([...this.players.values()].map(_0xe8ef64 => _0xe8ef64.color));
        const _0x40f348 = _0x5712c1.find(_0x2f9ede => !_0x5f4aa3.has(_0x2f9ede)) || _0x5712c1[this.colorIdx++ % _0x5712c1.length];
        _0x5f3da0 = {
          pid: "p" + ++this.pidCounter,
          name: _0x3f29ec,
          token: _0x4ee387,
          send: _0x5c4b35,
          online: true,
          conn: 1,
          color: _0x40f348,
          right: 0,
          wrong: 0,
          seen: Date.now()
        };
        this.players.set(_0x5f3da0.pid, _0x5f3da0);
      }
      if (activeRace) {
        this.lateJoinKart(_0x5f3da0);
      }
      _0x5f3da0.send({
        t: "welcome",
        id: _0x5f3da0.pid,
        name: _0x5f3da0.name
      });
      const _0x38ba33 = this.kart(_0x5f3da0.pid);
      _0x5f3da0.sendFast = null;
      if (_0x5f3da0.fastDc) {
        try {
          _0x5f3da0.fastDc.close();
        } catch (_0x34c824) {}
        _0x5f3da0.fastDc = null;
      }
      if (_0x38ba33) {
        _0x38ba33.offline = false;
        _0x38ba33.repT = null;
        _0x38ba33.repS = null;
        if (_0x38ba33.state === "question" && _0x38ba33.pending) {
          _0x5f3da0.send({
            t: "q",
            text: _0x38ba33.pending.text,
            ans: _0x38ba33.pending.ans,
            n: (this.snapN || 0) + 1
          });
        }
      }
      if (this.phase === "results" && this.results) {
        _0x5f3da0.send({
          t: "res",
          list: this.results
        });
      } // Joining/rejoining must not depend on the next unordered fast snapshot.
      this.sendRoster();
      const qkJoinState = this.snapshot();
      qkJoinState.n = this.snapN = (this.snapN || 0) + 1;
      _0x5f3da0.send(qkJoinState);
      this.onChange();
      return {
        pid: _0x5f3da0.pid,
        tag: _0x5f3da0.conn
      };
    }
    disconnect(_0x39e27a, _0xb7105e) {
      const _0x167882 = this.players.get(_0x39e27a);
      if (!_0x167882 || _0x167882.conn !== _0xb7105e) {
        return;
      }
      _0x167882.online = false;
      _0x167882.send = null;
      _0x167882.sendFast = null;
      if (_0x167882.fastDc) {
        try {
          _0x167882.fastDc.close();
        } catch (_0x296f28) {}
        _0x167882.fastDc = null;
      }
      const _0x504093 = this.kart(_0x39e27a);
      if (_0x504093) {
        _0x504093.offline = true;
        _0x504093.inp = 0;
      } else {
        this.players.delete(_0x39e27a);
      }
      this.sendRoster();
      this.onChange();
    }
    staleConnections(_0x16a3ab) {
      const _0x5c9890 = Date.now();
      const _0x1df785 = [];
      for (const _0x45365a of this.players.values()) {
        if (_0x45365a.online && _0x45365a.token !== "solo" && _0x5c9890 - (_0x45365a.seen || _0x5c9890) > _0x16a3ab) {
          _0x1df785.push(_0x45365a);
        }
      }
      return _0x1df785;
    }
    kick(_0x2f247e) {
      const _0x290872 = this.players.get(_0x2f247e);
      if (!_0x290872) {
        return;
      }
      if (_0x290872.online && _0x290872.send) {
        _0x290872.send({
          t: "kick"
        });
      }
      if (_0x290872.fastDc) {
        try {
          _0x290872.fastDc.close();
        } catch (_0x2cdef3) {}
        _0x290872.fastDc = null;
        _0x290872.sendFast = null;
      }
      this.kicked.add(_0x290872.name.toLowerCase());
      this.players.delete(_0x2f247e);
      this.karts = this.karts.filter(_0x56bb50 => _0x56bb50.pid !== _0x2f247e);
      this.rank();
      this.sendRoster();
      this.onChange();
    }
    startRace(_0x4b3792, _0x125593, _0x580708, _0x77c8a9, _0x1f62a8, _0x1ab78e, _0xeec6f8) {
      this.timeLimit = _0xeec6f8 > 0 ? _0xeec6f8 : 0;
      if (this.timeLimit) {
        _0x125593 = 999;
      }
      this.qCooldown = _0x1ab78e == null ? 10 : _0x1ab78e;
      if (_0x77c8a9 != null) {
        _0xf6043d(_0x77c8a9);
      }
      this.allowed = (_0x1f62a8 && _0x1f62a8.length ? _0x1f62a8 : _0x364e71).filter(_0x4d3939 => _0x364e71.includes(_0x4d3939));
      if (!this.allowed.length) {
        this.allowed = _0x364e71.slice();
      }
      this.events = [];
      this.questions = _0x4b3792 || [];
      this.laps = _0x125593;
      this.qstats = new Map();
      this.decks = new Map();
      this.lastQ = new Map();
      this.results = null;
      this.objects = [];
      this.boxes = _0x968e7a();
      this.sleighT = null;
      this.gates = [...new Set(this.boxes.map(_0x1e5769 => _0x1e5769.gi))];
      for (const [_0x306124, _0x346697] of this.players) {
        if (!_0x346697.online) {
          this.players.delete(_0x306124);
        } else {
          _0x346697.right = 0;
          _0x346697.wrong = 0;
        }
      }
      const _0x21d6ef = [...this.players.values()].slice(0, _0xa42843);
      const _0x36519c = Math.max(0, Math.min(_0x580708, _0xa42843 - _0x21d6ef.length));
      const _0x119db5 = new Set(_0x21d6ef.map(_0x3c34d6 => _0x3c34d6.color));
      const _0x5c6a23 = _0x5712c1.filter(_0x14e8b2 => !_0x119db5.has(_0x14e8b2));
      const _0x43ffc6 = _0x1cef6d(_0x4b9a46.slice());
      const _0x45d5b2 = _0x21d6ef.map(_0x29ef85 => ({
        pid: _0x29ef85.pid,
        id: _0x29ef85.pid,
        name: _0x29ef85.name,
        color: _0x29ef85.color
      }));
      for (let _0x40385c = 0; _0x40385c < _0x36519c; _0x40385c++) {
        _0x45d5b2.push({
          pid: null,
          id: "b" + _0x40385c,
          name: "Bot " + _0x43ffc6[_0x40385c % _0x43ffc6.length],
          color: _0x5c6a23[_0x40385c % Math.max(1, _0x5c6a23.length)] || _0x5712c1[_0x40385c % _0x5712c1.length]
        });
      }
      _0x1cef6d(_0x45d5b2);
      this.karts = _0x45d5b2.map((player, index) => this.makeGridKart(player, index));
      this.phase = "countdown";
      this.cdT = 3.5;
      this.raceT = 0;
      this.endT = null;
      this.paused = false;
      this.rank();
      this.sendRoster();
      this.onChange();
    }
    toLobby() {
      this.phase = "lobby";
      this.karts = [];
      this.objects = [];
      this.results = null;
      this.paused = false;
      this.endT = null;
      for (const [_0x5b9159, _0x4f22f4] of this.players) {
        if (!_0x4f22f4.online) {
          this.players.delete(_0x5b9159);
        }
      }
      this.sendRoster();
      this.onChange();
    }
    tick(_0x3fdfd8) {
      if (this.paused) {
        return;
      }
      if (this.phase === "countdown") {
        this.cdT -= _0x3fdfd8;
        if (this.cdT <= 0) {
          this.phase = "race";
          this.onChange();
        }
        return;
      }
      if (this.phase !== "race") {
        return;
      }
      this.raceT += _0x3fdfd8;
      this.tickN = (this.tickN || 0) + 1;
      for (const _0x2fec26 of this.karts) {
        this.updateKart(_0x2fec26, _0x3fdfd8);
      }
      this.collide();
      for (const _0x273ca8 of this.karts) {
        this.rail(_0x273ca8);
      }
      this.updateSleigh(_0x3fdfd8);
      this.updateObjects(_0x3fdfd8);
      this.rank();
      const _0x45712 = this.karts.filter(_0xbd4fda => _0xbd4fda.pid && !_0xbd4fda.offline);
      const _0x41031e = _0x45712.length ? _0x45712 : this.karts;
      if (_0x41031e.length && _0x41031e.every(_0x39bd7b => _0x39bd7b.state === "done")) {
        if (this.endT === null || this.endT > 3) {
          this.endT = 3;
        }
      } else if (this.endT === null && this.karts.some(_0x36f445 => _0x36f445.state === "done")) {
        this.endT = 60;
      }
      if (!this.karts.length) {
        this.endT = 0;
      }
      if (this.timeLimit && this.raceT >= this.timeLimit) {
        this.finish();
        return;
      }
      if (this.endT !== null) {
        this.endT -= _0x3fdfd8;
        if (this.endT <= 0) {
          this.finish();
        }
      }
    }
    updateSleigh(_0x16d56) {
      if (!_0x1fe3a6.rails.length) {
        return;
      }
      if (!this.sleighT || this.sleighT.length !== _0x1fe3a6.rails.length) {
        this.sleighT = _0x1fe3a6.rails.map((_0x3f01d9, _0x185e20) => _0x3e0b82(4, 7) + _0x185e20 * 4);
      }
      _0x1fe3a6.rails.forEach((_0x466d21, _0x31f52a) => {
        this.sleighT[_0x31f52a] -= _0x16d56;
        if (this.sleighT[_0x31f52a] > 0 || this.objects.some(_0x563342 => _0x563342.type === "sleigh" && _0x563342.ri === _0x31f52a)) {
          return;
        }
        const _0x15c2a4 = Math.random() < 0.5 ? 1 : -1;
        this.objects.push({
          type: "sleigh",
          ri: _0x31f52a,
          x: _0x466d21.x - _0x466d21.dx * _0x466d21.L * _0x15c2a4,
          y: _0x466d21.y - _0x466d21.dy * _0x466d21.L * _0x15c2a4,
          a: Math.atan2(_0x466d21.dy * _0x15c2a4, _0x466d21.dx * _0x15c2a4),
          dir: _0x15c2a4,
          age: 0,
          life: _0x258200 + _0x3b60b6,
          idx: _0x466d21.i,
          hits: []
        });
        this.sleighT[_0x31f52a] = _0x3e0b82(8, 12);
      });
    }
    finish() {
      this.rank();
      this.phase = "results";
      this.endT = null;
      this.results = this.karts.slice().sort((_0x45e1a3, _0x38b481) => _0x45e1a3.place - _0x38b481.place).map(_0x3d0b50 => {
        const _0x8b6ee6 = _0x3d0b50.pid ? this.players.get(_0x3d0b50.pid) : null;
        return {
          id: _0x3d0b50.id,
          place: _0x3d0b50.place,
          name: _0x3d0b50.name,
          time: _0x3d0b50.finishT,
          laps: Math.max(0, Math.round(_0x3d0b50.prog * 10) / 10),
          bot: !_0x3d0b50.pid,
          right: _0x8b6ee6 ? _0x8b6ee6.right : 0,
          wrong: _0x8b6ee6 ? _0x8b6ee6.wrong : 0
        };
      });
      this.broadcast({
        t: "res",
        list: this.results
      });
      this.onChange();
    }
    updateKart(_0x149ca3, _0x4b81ce) {
      const _0x384cbe = _0x149ca3.state === "question" || _0x149ca3.state === "flat";
      const _0x13773e = _0x384cbe ? 0 : _0x4b81ce;
      if (_0x149ca3.turboT > 0) {
        _0x149ca3.turboT -= _0x13773e;
      }
      if (_0x149ca3.slimeT > 0) {
        _0x149ca3.slimeT -= _0x4b81ce;
      }
      if (_0x149ca3.cannonT > 0) {
        _0x149ca3.cannonT -= _0x13773e;
        if (_0x149ca3.cannonT <= 0 && _0x149ca3.pid && _0x149ca3.item) {
          this.sendTo(_0x149ca3.pid, {
            t: "fx",
            text: "🔥 Kanone leer – jetzt ist " + _0x33ae05[_0x149ca3.item] + " bereit!"
          });
        }
      }
      if (_0x149ca3.ultraT > 0) {
        _0x149ca3.ultraT -= _0x13773e;
        if (_0x149ca3.ultraT <= 0 && _0x149ca3.pid) {
          this.sendTo(_0x149ca3.pid, {
            t: "fx",
            text: "🌟 ULTRACAR vorbei" + (_0x149ca3.item ? " – jetzt ist " + _0x33ae05[_0x149ca3.item] + " bereit!" : "")
          });
        }
      }
      if (_0x149ca3.slowT > 0) {
        _0x149ca3.slowT -= _0x4b81ce;
      }
      if (_0x149ca3.pickCd > 0) {
        _0x149ca3.pickCd -= _0x4b81ce;
      }
      if (_0x149ca3.monsterT > 0) {
        _0x149ca3.monsterT -= _0x13773e;
      }
      if (_0x149ca3.item && (_0x384cbe || _0x149ca3.cannonT > 0 || _0x149ca3.ultraT > 0)) {
        if (_0x149ca3.itemT == null) {
          _0x149ca3.itemT = _0x44bedd;
        }
      } else if (_0x149ca3.item) {
        _0x149ca3.itemT = (_0x149ca3.itemT == null ? _0x44bedd : _0x149ca3.itemT) - _0x4b81ce;
        if (_0x149ca3.itemT <= 0) {
          this.log("⌛ " + _0x149ca3.name + " hat " + _0x33ae05[_0x149ca3.item] + " zu lange aufgespart – verfallen");
          if (_0x149ca3.pid) {
            this.sendTo(_0x149ca3.pid, {
              t: "fx",
              text: "⌛ Zu lange gewartet – dein Power-up ist verfallen!"
            });
          }
          _0x149ca3.item = null;
          _0x149ca3.itemT = 0;
        }
      }
      if (_0x149ca3.state === "race" && !_0x1fca5f(_0x149ca3) && !_0x1a0cfc(_0x149ca3) && _0x149ca3.pendingSmoke > 0 && !(_0x149ca3.monsterT > 0) && !(_0x149ca3.ultraT > 0)) {
        _0x149ca3.state = "smoke";
        _0x149ca3.stateT = _0x149ca3.pendingSmoke;
        _0x149ca3.pendingSmoke = 0;
        _0x149ca3.v = 0;
      }
      if (_0x149ca3.state === "race" && !_0x1fca5f(_0x149ca3) && !_0x1a0cfc(_0x149ca3) && _0x149ca3.frozenUntil > this.raceT && !(_0x149ca3.monsterT > 0) && !(_0x149ca3.ultraT > 0)) {
        _0x149ca3.state = "frozen";
        _0x149ca3.stateT = _0x149ca3.frozenUntil - this.raceT;
        _0x149ca3.v = 0;
      }
      const _0x12fc78 = _0x11c7de(_0x149ca3.x, _0x149ca3.y, _0x149ca3.lastIdx);
      let _0x2cb146 = _0x149ca3.inp;
      if (_0x149ca3.bot) {
        _0x2cb146 = this.botThink(_0x149ca3, _0x12fc78, _0x4b81ce);
      }
      if (_0x149ca3.state === "race" || _0x149ca3.state === "done") {
        _0x1918c7(_0x149ca3, _0x2cb146, _0x4b81ce, {
          qkTrainTime: _0x1fe3a6.train || _0x1fe3a6.qkInteractions ? this.raceT : null,
          turbo: _0x149ca3.turboT > 0 || _0x149ca3.ultraT > 0,
          slow: _0x149ca3.slowT > 0 && !(_0x149ca3.ultraT > 0),
          monster: _0x149ca3.monsterT > 0,
          ultra: _0x149ca3.ultraT > 0,
          skill: _0x149ca3.bot ? _0x149ca3.onSc ? 1 : _0x149ca3.bot.skill : 1,
          done: _0x149ca3.state === "done",
          fly: (_0x149ca3.boost || 0) > 0
        });
        if (_0x149ca3.flyRise) {
          _0x149ca3.boost = Math.max(0, (_0x149ca3.boost || 0) - _0x4b81ce);
        } // Remember only turbo earned in the authoritative physics, never in a report.
        if (_0x149ca3.turboT > 0 || _0x149ca3.ultraT > 0 || _0x149ca3.padT > 0) {
          _0x149ca3.qkTurboCoast = true;
        } else if (_0x149ca3.v <= _0x410798 + 1) {
          _0x149ca3.qkTurboCoast = false;
        }
        if (_0x149ca3.fell && _0x149ca3.state === "race") {
          this.fallKart(_0x149ca3);
        }
        this.trickStep(_0x149ca3, _0x4b81ce);
      } else {
        if (_0x149ca3.wasAir) {
          _0x149ca3.wasAir = false;
          _0x149ca3.trickP = 0;
          _0x149ca3.trickY = 0;
        }
        if (_0x1a0cfc(_0x149ca3)) {
          _0x149ca3.flyH = Math.max(0, _0x149ca3.flyH - _0x4032a7 * 3 * _0x4b81ce);
        }
        _0x149ca3.flyRise = false;
        _0x149ca3.v = 0;
        _0x149ca3.stateT -= _0x4b81ce;
        if (_0x149ca3.state === "question") {
          if (_0x149ca3.bot && _0x149ca3.stateT <= 0) {
            this.resolveAnswer(_0x149ca3, _0x149ca3.bot.ans);
          }
        } else if (_0x149ca3.state === "fall") {
          if (!_0x149ca3.respawned && _0x149ca3.stateT <= _0x29478e / 2) {
            this.respawn(_0x149ca3);
          }
          if (_0x149ca3.stateT <= 0) {
            _0x149ca3.state = "race";
            _0x149ca3.stateT = 0;
          }
        } else if (_0x149ca3.stateT <= 0) {
          _0x149ca3.state = "race";
          _0x149ca3.stateT = 0;
          _0x149ca3.pickCd = 2;
        }
        if (_0x149ca3.state !== "fall") {
          _0x4b7b9f(_0x149ca3, _0x149ca3.monsterT > 0);
          _0x149ca3.railT = 0;
        }
      }
      const qkFlightLand = _0x149ca3.qkFlightLanding;
      _0x149ca3.qkFlightLanding = null;
      const _0x368281 = _0x149ca3.prog;
      const _0x1b7565 = qkFlightLand || _0x149ca3.qkFreeFlight || _0x149ca3.qkVoid && _0x149ca3.qkEdgeFall ? qkFlightLand || {
        i: _0x149ca3.lastIdx,
        d: 0
      } : _0x149ca3.justRespawned || _0x1fe3a6.openEdges && _0x149ca3.qkVoid ? {
        i: _0x149ca3.lastIdx,
        d: 0
      } : _0x149ca3.onSc && _0x1fe3a6.sc ? {
        i: _0xd00034(_0x149ca3.scI, _0x400bd3(_0x149ca3)),
        d: 0
      } : _0x11c7de(_0x149ca3.x, _0x149ca3.y, _0x12fc78.i);
      _0x149ca3.justRespawned = false;
      let _0xd34913 = _0x1b7565.i - _0x149ca3.lastIdx;
      if (_0xd34913 > _0x1fe3a6.N / 2) {
        _0xd34913 -= _0x1fe3a6.N;
      }
      if (_0xd34913 < -_0x1fe3a6.N / 2) {
        _0xd34913 += _0x1fe3a6.N;
      }
      if ((qkFlightLand || Math.abs(_0xd34913) < _0x1fe3a6.N * 0.08) && _0x1b7565.d < _0x13f1a1 / 2 + 60) {
        _0x149ca3.prog += _0xd34913 / _0x1fe3a6.N;
      }
      if (_0x149ca3.state !== "done" && this.gates && _0x149ca3.prog > _0x368281) {
        for (const _0x5b159a of this.gates) {
          const _0x317859 = _0x5b159a / _0x1fe3a6.N;
          const _0x16b119 = Math.floor(_0x368281 - _0x317859) + 1;
          const _0x1add97 = _0x16b119 + _0x317859;
          if (_0x1add97 > 0 && _0x1add97 <= _0x149ca3.prog) {
            const _0x25cd9c = _0x5b159a + ":" + _0x16b119;
            if (_0x149ca3.gatesDone.has(_0x25cd9c)) {
              continue;
            }
            _0x149ca3.gatesDone.add(_0x25cd9c);
            if (this.raceT - Math.max(_0x149ca3.lastQAt, _0x149ca3.owedAt == null ? -1000000000 : _0x149ca3.owedAt) >= (this.qCooldown || 0)) {
              _0x149ca3.gateOwed = (_0x149ca3.gateOwed | 0) + 1;
              _0x149ca3.owedAt = this.raceT;
            }
          }
        }
      }
      if (_0x149ca3.gateOwed > 0 && _0x149ca3.state === "race" && !_0x1fca5f(_0x149ca3) && !_0x1a0cfc(_0x149ca3)) {
        _0x149ca3.gateOwed--;
        this.pickup(_0x149ca3);
      }
      _0x149ca3.lastIdx = _0x1b7565.i;
      if (_0x149ca3.state !== "done" && _0x149ca3.state !== "question" && _0x149ca3.prog >= this.laps) {
        _0x149ca3.state = "done";
        _0x149ca3.finishT = this.raceT;
        _0x149ca3.item = null;
        _0x149ca3.turboT = 0;
        _0x149ca3.monsterT = 0;
        _0x149ca3.cannonT = 0;
        _0x149ca3.slimeT = 0;
        _0x149ca3.ultraT = 0;
        this.onEvent("finish", _0x149ca3);
      }
    }
    trickStep(_0x317a06, _0x457d3d) {
      const _0x4b3121 = _0x1fca5f(_0x317a06) && _0x317a06.state === "race";
      if (_0x4b3121) {
        if (!_0x317a06.wasAir) {
          _0x317a06.trickP = 0;
          _0x317a06.trickY = 0;
          _0x317a06.trickBlock = _0x317a06.inp & 15;
        }
        if (!_0x317a06.bot) {
          _0x4840ee(_0x317a06, _0x317a06.inp, _0x457d3d);
        }
      } else if (_0x317a06.wasAir) {
        this.trickLand(_0x317a06);
      }
      _0x317a06.wasAir = _0x4b3121;
    }
    trickLand(_0xfdd93f) {
      const _0x317866 = _0xfdd93f.trickP || 0;
      const _0x4206d6 = _0xfdd93f.trickY || 0;
      _0xfdd93f.trickP = 0;
      _0xfdd93f.trickY = 0;
      if (_0xfdd93f.state !== "race" || Math.abs(_0x317866) < _0x460b63 && Math.abs(_0x4206d6) < _0x460b63) {
        return;
      }
      const _0x197ddd = Math.abs(_0x1ab62e(_0x317866)) < _0x30f198 && Math.abs(_0x1ab62e(_0x4206d6)) < _0x30f198;
      if (!_0x197ddd && (_0xfdd93f.monsterT > 0 || _0xfdd93f.ultraT > 0)) {
        return;
      }
      if (!_0x197ddd) {
        _0xfdd93f.state = "spin";
        _0xfdd93f.stateT = 2.5;
        _0xfdd93f.v = 0;
        _0xfdd93f.turboT = 0;
        this.forced(_0xfdd93f);
        this.log("💥 " + _0xfdd93f.name + " landet schief: Bruchlandung");
        if (_0xfdd93f.pid) {
          this.sendTo(_0xfdd93f.pid, {
            t: "fx",
            text: "💥 Bruchlandung! Lande gerade, dann gibt es Turbo."
          });
        }
        this.onEvent("crash", _0xfdd93f);
        return;
      }
      const _0x4db3b6 = Math.round(Math.abs(_0x317866) / (Math.PI * 2));
      const _0x4e433e = Math.round(Math.abs(_0x4206d6) / (Math.PI * 2));
      if (_0x4db3b6 + _0x4e433e === 0) {
        return;
      }
      const _0x499790 = _0x404d8b => _0x404d8b === 1 ? "" : _0x404d8b === 2 ? "Doppel-" : _0x404d8b + "-fach-";
      const _0xe038de = [];
      if (_0x4db3b6) {
        _0xe038de.push(_0x499790(_0x4db3b6) + (_0x317866 < 0 ? "Backflip" : "Frontflip"));
      }
      if (_0x4e433e) {
        _0xe038de.push(_0x4e433e * 360 + "er");
      }
      _0xfdd93f.turboT = Math.max(_0xfdd93f.turboT, Math.min(3, (_0x4db3b6 + _0x4e433e) * 0.9));
      _0xfdd93f.trickFx = this.raceT;
      this.log("🤸 " + _0xfdd93f.name + ": " + _0xe038de.join(" + ") + ", perfekt gelandet");
      if (_0xfdd93f.pid) {
        this.sendTo(_0xfdd93f.pid, {
          t: "fx",
          text: "🤸 " + _0xe038de.join(" + ") + "! Perfekt gelandet: Turbo!"
        });
      }
    }
    rail(_0x470fbe) {
      if (_0x470fbe.state !== "fall") {
        _0x4b7b9f(_0x470fbe, _0x470fbe.monsterT > 0);
      }
    }
    fallKart(_0x3daf94) {
      _0x3daf94.state = "fall";
      _0x3daf94.stateT = _0x29478e;
      _0x3daf94.v = 0;
      _0x3daf94.air = 0;
      _0x3daf94.respawned = false;
      this.forced(_0x3daf94);
      this.log(_0x3daf94.qkEdgeFall ? "🌌 " + _0x3daf94.name + " ist von der Strecke gefallen" : "🕳️ " + _0x3daf94.name + " war zu langsam für die Schanze und fällt ins Loch");
      if (_0x3daf94.pid) {
        this.sendTo(_0x3daf94.pid, {
          t: "fx",
          text: _0x3daf94.qkEdgeFall ? "🌌 Von der Strecke gefallen. Du wirst zurückgesetzt." : "🕳️ Ohne Turbo zu langsam für die Schanze – ab ins Loch!"
        });
      }
      this.onEvent("fall", _0x3daf94);
    }
    respawn(_0x545cfc) {
      const _0x290645 = _0x400bd3(_0x545cfc);
      const _0x4566e6 = _0x1fe3a6.N;
      const _0x2c916c = ((_0x545cfc.qkEdgeFall ? (_0x545cfc.qkSafeI ?? _0x545cfc.lastIdx) - 6 : (_0x290645?.iA ?? _0x545cfc.lastIdx) - 25) + _0x4566e6) % _0x4566e6;
      const _0x39722a = _0x1fe3a6.pts[_0x2c916c];
      const _0x3f53f6 = ((_0x545cfc.lastIdx - _0x2c916c) % _0x4566e6 + _0x4566e6) % _0x4566e6;
      if (_0x3f53f6 < _0x4566e6 / 2) {
        _0x545cfc.prog -= _0x3f53f6 / _0x4566e6;
      }
      _0x545cfc.lastIdx = _0x2c916c;
      _0x545cfc.justRespawned = true;
      _0x545cfc.x = _0x39722a.x;
      _0x545cfc.y = _0x39722a.y;
      _0x545cfc.a = _0x39722a.ang;
      _0x545cfc.v = 0;
      _0x545cfc.onSc = false;
      _0x545cfc.scI = 0;
      _0x545cfc.air = 0;
      _0x545cfc.fell = 0;
      _0x545cfc.hopT = 0;
      _0x545cfc.flyH = 0;
      _0x545cfc.railT = 0;
      _0x545cfc.onRail = false;
      _0x545cfc.respawned = true;
      _0x545cfc.qkFreeFlight = null;
      _0x545cfc.qkFlightLanding = null;
      _0x545cfc.qkEdgeFall = false;
      _0x545cfc.qkVoid = false;
      _0x545cfc.qkSafeI = _0x2c916c;
      if (_0x290645 && _0x545cfc.bot && _0x545cfc.bot.sc && _0x545cfc.bot.sc[_0x290645.k]) {
        _0x545cfc.bot.sc[_0x290645.k].use = false;
      }
      this.forced(_0x545cfc);
    }
    botThink(_0x27fe8d, _0x3ba5c5, _0x3809ea) {
      const _0x383af4 = _0x27fe8d.bot;
      for (const _0x2ed678 of _0x1fe3a6.scs || []) {
        if (_0x2ed678.airOnly) {
          continue;
        }
        if (_0x27fe8d.onSc && _0x400bd3(_0x27fe8d) !== _0x2ed678) {
          continue;
        }
        _0x383af4.sc = _0x383af4.sc || {};
        const _0x1a69f7 = _0x383af4.sc[_0x2ed678.k] = _0x383af4.sc[_0x2ed678.k] || {};
        const _0x272ade = ((_0x2ed678.iA - _0x3ba5c5.i) % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N;
        const _0x4b7aac = Math.floor(_0x27fe8d.prog);
        const _0x1ef12a = _0x272ade < 70 || ((_0x3ba5c5.i - _0x2ed678.iA) % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N < 60;
        if (!_0x27fe8d.onSc && _0x272ade < 70 && _0x1a69f7.lap !== _0x4b7aac) {
          _0x1a69f7.lap = _0x4b7aac;
          if (_0x2ed678.type === "ice") {
            _0x1a69f7.use = Math.random() < 0.35;
          } else {
            const _0x2945e2 = _0x27fe8d.item === "turbo" && !(_0x27fe8d.cannonT > 0) || _0x27fe8d.ultraT > 0;
            _0x1a69f7.use = Math.random() < (_0x2945e2 ? 0.7 : 0.12);
          }
        }
        if (!_0x27fe8d.onSc && !_0x1ef12a) {
          _0x1a69f7.use = false;
        }
        if (!_0x27fe8d.onSc && _0x1a69f7.use && _0x1ef12a && _0x4daa5e(_0x27fe8d.x, _0x27fe8d.y, _0x2ed678).d > 150) {
          _0x383af4.off = _0x2ed678.side * 65;
          break;
        }
        if (_0x27fe8d.onSc || _0x1a69f7.use && _0x1ef12a) {
          if (_0x27fe8d.air) {
            return 0;
          }
          if (_0x27fe8d.onSc && _0x2ed678.rampI0 >= 0 && _0x27fe8d.item === "turbo" && !(_0x27fe8d.turboT > 0) && _0x27fe8d.state === "race" && _0x27fe8d.scI >= _0x2ed678.rampI0 - Math.round(130 / _0x2ed678.step)) {
            this.useItem(_0x27fe8d);
          }
          if (_0x2ed678.type === "ice" && Math.abs(_0x27fe8d.v) > _0x1a510c && _0x104be3(_0x27fe8d)) {
            const _0x2e7562 = _0x1ab62e(_0x27fe8d.a - _0x104be3(_0x27fe8d).p.ang);
            const _0x48b4b0 = -(_0x2e7562 * 1.3 + (_0x27fe8d.spinV || 0) * 0.9);
            if (Math.abs(_0x2e7562) > 1.2) {
              return 2;
            }
            let _0x153590 = 1;
            if (_0x48b4b0 > 0.06) {
              _0x153590 |= 8;
            } else if (_0x48b4b0 < -0.06) {
              _0x153590 |= 4;
            }
            return _0x153590;
          }
          const _0x2f924c = Math.round(8 + Math.abs(_0x27fe8d.v) / 40);
          const _0x1b37f3 = _0x27fe8d.onSc ? Math.min(_0x2ed678.N - 1, _0x27fe8d.scI + _0x2f924c) : Math.min(_0x2ed678.N - 1, _0x4daa5e(_0x27fe8d.x, _0x27fe8d.y, _0x2ed678).i + _0x2f924c);
          const _0x4c9879 = _0x2ed678.pts[_0x1b37f3];
          const _0x2b680d = _0x1ab62e(Math.atan2(_0x4c9879.y - _0x27fe8d.y, _0x4c9879.x - _0x27fe8d.x) - (_0x27fe8d.mvA != null && _0x27fe8d.onSc ? _0x27fe8d.mvA : _0x27fe8d.a));
          let _0x553161 = 1;
          if (_0x2b680d > 0.05) {
            _0x553161 |= 8;
          } else if (_0x2b680d < -0.05) {
            _0x553161 |= 4;
          }
          return _0x553161;
        }
      }
      _0x383af4.offT -= _0x3809ea;
      if (_0x383af4.offT <= 0) {
        _0x383af4.off = _0x3e0b82(-55, 55);
        _0x383af4.offT = _0x3e0b82(2, 5);
      }
      if ((_0x27fe8d.cannonT > 0 || _0x27fe8d.ultraT > 0) && _0x27fe8d.state === "race") {
        _0x383af4.fireT = (_0x383af4.fireT || 0) - _0x3809ea;
        if (_0x383af4.fireT <= 0) {
          _0x383af4.fireT = _0x3e0b82(0.6, 1.4);
          this.useItem(_0x27fe8d);
        }
      } else if (_0x27fe8d.item && _0x27fe8d.state === "race") {
        _0x383af4.useT -= _0x3809ea;
        if (_0x383af4.useT <= 0) {
          this.useItem(_0x27fe8d);
        }
      }
      if (_0x27fe8d.slimeT > 0 && Math.random() < _0x3809ea * 3) {
        _0x383af4.off = _0x3e0b82(-90, 90);
      }
      const _0x564c6f = Math.round(10 + Math.abs(_0x27fe8d.v) / 30);
      const _0x35209c = _0x1fe3a6.pts[(_0x3ba5c5.i + _0x564c6f) % _0x1fe3a6.N];
      const _0x220b18 = _0x35209c.x + _0x35209c.nx * _0x383af4.off;
      const _0x52dff9 = _0x35209c.y + _0x35209c.ny * _0x383af4.off;
      const _0x479372 = _0x1ab62e(Math.atan2(_0x52dff9 - _0x27fe8d.y, _0x220b18 - _0x27fe8d.x) - _0x27fe8d.a);
      let _0x36ec52 = 1;
      if (_0x479372 > 0.06) {
        _0x36ec52 |= 8;
      } else if (_0x479372 < -0.06) {
        _0x36ec52 |= 4;
      }
      if (Math.abs(_0x479372) > 0.9 && _0x27fe8d.v > 180) {
        _0x36ec52 &= ~1;
        _0x36ec52 |= 2;
      }
      return _0x36ec52;
    }
    collide() {
      const _0xe5ca49 = this.karts;
      for (let _0x40f535 = 0; _0x40f535 < _0xe5ca49.length; _0x40f535++) {
        for (let _0x96f2d0 = _0x40f535 + 1; _0x96f2d0 < _0xe5ca49.length; _0x96f2d0++) {
          const _0x11cc20 = _0xe5ca49[_0x40f535];
          const _0x70b680 = _0xe5ca49[_0x96f2d0];
          if (!_0x5b4ccc(_0x11cc20.lastIdx, _0x70b680.lastIdx)) {
            continue;
          }
          if (_0x1fca5f(_0x11cc20) || _0x1fca5f(_0x70b680) || _0x1a0cfc(_0x11cc20) || _0x1a0cfc(_0x70b680) || _0x11cc20.state === "fall" || _0x70b680.state === "fall") {
            continue;
          }
          const _0x228771 = _0x11cc20.ultraT > 0;
          const _0x13537d = _0x70b680.ultraT > 0;
          if (_0x228771 !== _0x13537d) {
            const _0x3b4a87 = _0x228771 ? _0x11cc20 : _0x70b680;
            const _0x17c380 = _0x228771 ? _0x70b680 : _0x11cc20;
            if (_0x17c380.state === "question" || _0x17c380.state === "flat" || _0x17c380.state === "done") {
              continue;
            }
            const _0x17bf33 = _0x17c380.x - _0x3b4a87.x;
            const _0x4a1b13 = _0x17c380.y - _0x3b4a87.y;
            const _0xa590ab = _0x17bf33 * _0x17bf33 + _0x4a1b13 * _0x4a1b13;
            if (_0xa590ab < 900 && _0xa590ab > 0.0001) {
              const _0x529dc7 = Math.sqrt(_0xa590ab);
              const _0x38f4c4 = 30 - _0x529dc7;
              _0x17c380.x += _0x17bf33 / _0x529dc7 * _0x38f4c4;
              _0x17c380.y += _0x4a1b13 / _0x529dc7 * _0x38f4c4;
              _0x17c380.v *= 0.9;
              if (_0x38f4c4 > 6) {
                this.forced(_0x17c380);
              }
            }
            continue;
          }
          const _0x435d46 = _0x11cc20.monsterT > 0;
          const _0x1c50af = _0x70b680.monsterT > 0;
          if (_0x435d46 !== _0x1c50af) {
            const _0x41cb09 = _0x435d46 ? _0x11cc20 : _0x70b680;
            const _0x4ccaf3 = _0x435d46 ? _0x70b680 : _0x11cc20;
            if (_0x41cb09.state !== "race" || _0x4ccaf3.state === "question" || _0x4ccaf3.state === "flat" || _0x4ccaf3.state === "done") {
              continue;
            }
            const _0x4fd9ec = _0x4ccaf3.x - _0x41cb09.x;
            const _0xd43c4f = _0x4ccaf3.y - _0x41cb09.y;
            const _0x5e9c89 = _0x4fd9ec * _0x4fd9ec + _0xd43c4f * _0xd43c4f;
            if (_0x5e9c89 < 3364) {
              if (_0x4ccaf3.state === "race" || _0x4ccaf3.state === "frozen" || _0x4ccaf3.state === "spin" || _0x4ccaf3.state === "smoke") {
                _0x4ccaf3.state = "squash";
                _0x4ccaf3.stateT = 2;
                _0x4ccaf3.v = 0;
                this.log("🛻 " + _0x41cb09.name + " walzt " + _0x4ccaf3.name + " platt");
              }
              if (_0x5e9c89 > 0.0001) {
                const _0x1b5b2b = Math.sqrt(_0x5e9c89);
                const _0x345f57 = 58 - _0x1b5b2b;
                _0x4ccaf3.x += _0x4fd9ec / _0x1b5b2b * _0x345f57;
                _0x4ccaf3.y += _0xd43c4f / _0x1b5b2b * _0x345f57;
                if (_0x345f57 > 12) {
                  this.forced(_0x4ccaf3);
                }
              }
            }
            continue;
          }
          if (_0x11cc20.state === "question" || _0x11cc20.state === "flat" || _0x70b680.state === "question" || _0x70b680.state === "flat") {
            continue;
          }
          const _0x3502a4 = _0x70b680.x - _0x11cc20.x;
          const _0x54a0bc = _0x70b680.y - _0x11cc20.y;
          const _0x5e7aa2 = _0x3502a4 * _0x3502a4 + _0x54a0bc * _0x54a0bc;
          if (_0x5e7aa2 < 900 && _0x5e7aa2 > 0.0001) {
            const _0x3821c2 = Math.sqrt(_0x5e7aa2);
            const _0x3b8e1d = (30 - _0x3821c2) / 2;
            const _0x23a857 = _0x3502a4 / _0x3821c2;
            const _0x103306 = _0x54a0bc / _0x3821c2;
            _0x11cc20.x -= _0x23a857 * _0x3b8e1d;
            _0x11cc20.y -= _0x103306 * _0x3b8e1d;
            _0x70b680.x += _0x23a857 * _0x3b8e1d;
            _0x70b680.y += _0x103306 * _0x3b8e1d;
            _0x11cc20.v *= 0.985;
            _0x70b680.v *= 0.985;
          }
        }
      }
    }
    pickup(_0x437d16) {
      if (!this.questions.length) {
        this.giveItem(_0x437d16);
        return;
      }
      _0x437d16.state = "question";
      _0x437d16.v = 0;
      _0x437d16.stateT = 0;
      if (_0x437d16.bot) {
        _0x437d16.stateT = _0x3e0b82(1, 2.2);
        _0x437d16.bot.ans = Math.random() < 0.8;
        return;
      }
      const _0x11d1fd = this.nextQ(_0x437d16.pid);
      const _0x5f466c = this.questions[_0x11d1fd];
      const _0x375b45 = _0x1cef6d(_0x5f466c.answers.map((_0x1bca42, _0x26a3a3) => _0x26a3a3));
      const _0x4d7464 = _0x375b45.map(_0x5bd5ce => _0x5f466c.answers[_0x5bd5ce]);
      _0x437d16.pending = {
        qi: _0x11d1fd,
        correct: _0x375b45.indexOf(0),
        text: _0x5f466c.q,
        ans: _0x4d7464
      };
      this.sendTo(_0x437d16.pid, {
        t: "q",
        text: _0x5f466c.q,
        ans: _0x4d7464,
        n: (this.snapN || 0) + 1
      });
    }
    nextQ(_0x3e0194) {
      let _0x485b6f = this.decks.get(_0x3e0194);
      if (!_0x485b6f || !_0x485b6f.length) {
        _0x485b6f = _0x1cef6d(this.questions.map((_0x56f906, _0x975c9f) => _0x975c9f));
        const _0x9084f7 = this.lastQ.get(_0x3e0194);
        if (_0x485b6f.length > 1 && _0x485b6f[_0x485b6f.length - 1] === _0x9084f7) {
          [_0x485b6f[0], _0x485b6f[_0x485b6f.length - 1]] = [_0x485b6f[_0x485b6f.length - 1], _0x485b6f[0]];
        }
        this.decks.set(_0x3e0194, _0x485b6f);
      }
      const _0x529bcc = _0x485b6f.pop();
      this.lastQ.set(_0x3e0194, _0x529bcc);
      return _0x529bcc;
    }
    answer(_0x27036c, _0x1eee26) {
      const _0x156c72 = this.kart(_0x27036c);
      if (!_0x156c72 || _0x156c72.state !== "question" || !_0x156c72.pending || this.phase !== "race") {
        return;
      }
      const _0x4d8c23 = _0x1eee26 === _0x156c72.pending.correct;
      const _0x556110 = this.questions[_0x156c72.pending.qi];
      const _0x39fec4 = this.qstats.get(_0x556110.q) || {
        r: 0,
        w: 0
      };
      if (_0x4d8c23) {
        _0x39fec4.r++;
      } else {
        _0x39fec4.w++;
      }
      this.qstats.set(_0x556110.q, _0x39fec4);
      const _0x456076 = this.players.get(_0x27036c);
      if (_0x456076) {
        if (_0x4d8c23) {
          _0x456076.right++;
        } else {
          _0x456076.wrong++;
        }
      }
      _0x156c72.pending = null;
      if (_0x4d8c23) {
        _0x156c72.streak = (_0x156c72.streak | 0) + 1;
        if (_0x156c72.streak >= _0x561aa6) {
          const _0x1b117b = (_0x156c72.boost || 0) > 0;
          _0x156c72.boost = _0x1fd9fc;
          this.log("🚀 " + _0x156c72.name + ": " + _0x156c72.streak + " richtig in Folge – Flug-Boost");
          this.sendTo(_0x27036c, {
            t: "fx",
            text: _0x1b117b ? "🚀 Serie " + _0x156c72.streak + ": Boost wieder voll!" : "🚀 " + _0x156c72.streak + " richtig in Folge: Flug-Boost!"
          });
        }
      } else {
        _0x156c72.streak = 0;
      }
      const _0x46923b = !!_0x156c72.item;
      this.resolveAnswer(_0x156c72, _0x4d8c23);
      this.sendTo(_0x27036c, {
        t: "qr",
        ok: _0x4d8c23,
        right: _0x556110.answers[0],
        item: _0x4d8c23 ? _0x156c72.item : null,
        kept: _0x4d8c23 && _0x46923b
      });
    }
    resolveAnswer(_0x149f58, _0x3004a4) {
      _0x149f58.lastQAt = this.raceT;
      if (_0x3004a4) {
        this.giveItem(_0x149f58);
        _0x149f58.state = "race";
        _0x149f58.stateT = 0;
        _0x149f58.pickCd = 2;
      } else {
        _0x149f58.state = "flat";
        _0x149f58.stateT = 5;
      }
    }
    giveItem(_0x1aa05d) {
      if (!_0x1aa05d.item) {
        _0x1aa05d.item = this.rollItem(_0x1aa05d);
        _0x1aa05d.itemT = _0x44bedd;
      }
      if (_0x1aa05d.bot) {
        _0x1aa05d.bot.useT = _0x3e0b82(0.6, 3);
      }
    }
    rollItem(_0x2aede6) {
      const _0x359c6b = this.allowed && this.allowed.length ? this.allowed : _0x364e71;
      const _0x3c116f = this.karts.length;
      const _0x47531d = _0x2aede6.place;
      const _0x52807b = _0x3c116f > 1 ? (_0x47531d - 1) / (_0x3c116f - 1) : 0;
      const _0x2f9a66 = 0.03 + _0x52807b * 0.97 * _0x52807b;
      const _0x5e33aa = (1 - _0x52807b) * (1 - _0x52807b);
      const _0xfbf628 = {
        turbo: 25 + _0x52807b * 15,
        rocket: 10 + _0x52807b * 15,
        oil: 45 - _0x52807b * 35,
        fire: 4 + _0x52807b * 10,
        slime: _0x47531d === 1 ? 0 : 2 + _0x52807b * 6,
        timebomb: 2.5 + _0x5e33aa * 27,
        freeze: _0x2f9a66 * 13,
        teleport: _0x47531d === 1 ? 0 : _0x2f9a66 * 6,
        monster: _0x2f9a66 * 22,
        bomb: _0x47531d === 1 ? 0 : 10 + _0x52807b * 15,
        ultra: _0x2f9a66 * 7.5
      };
      const _0xe92f08 = _0x3c116f - _0x47531d;
      if (_0x3c116f >= 2 && _0x47531d > 1 && _0xe92f08 >= 0 && _0xe92f08 <= 2) {
        const _0x1798a7 = [3.5, 3, 2.5][_0xe92f08];
        for (const _0xcdf8ed of ["freeze", "teleport", "monster", "ultra"]) {
          _0xfbf628[_0xcdf8ed] *= _0x1798a7;
        }
      }
      const _0x1a7bf1 = _0x359c6b.filter(_0x21c2b5 => _0xfbf628[_0x21c2b5] > 0);
      if (!_0x1a7bf1.length) {
        const _0x815b24 = _0x359c6b.filter(_0x2b1f90 => _0x47531d !== 1 || _0x2b1f90 !== "teleport" && _0x2b1f90 !== "bomb" && _0x2b1f90 !== "slime");
        if (_0x815b24.length) {
          return _0x815b24[Math.floor(Math.random() * _0x815b24.length)];
        } else {
          return "turbo";
        }
      }
      let _0x4f98b9 = Math.random() * _0x1a7bf1.reduce((_0x42146f, _0x37915b) => _0x42146f + _0xfbf628[_0x37915b], 0);
      for (const _0x32962c of _0x1a7bf1) {
        _0x4f98b9 -= _0xfbf628[_0x32962c];
        if (_0x4f98b9 < 0) {
          return _0x32962c;
        }
      }
      return _0x1a7bf1[0];
    }
    log(_0x32428a) {
      this.events.unshift({
        t: Math.round(this.raceT),
        text: _0x32428a
      });
      if (this.events.length > 60) {
        this.events.pop();
      }
      this.onLog(_0x32428a);
    }
    nameOf(_0x569bb2) {
      const _0x1394de = this.karts.find(_0x4c058d => _0x4c058d.id === _0x569bb2);
      if (_0x1394de) {
        return _0x1394de.name;
      } else {
        return "?";
      }
    }
    gmGive(_0x460208, _0x111af1) {
      const _0x1bddfc = this.karts.find(_0x3a6dac => _0x3a6dac.id === _0x460208);
      if (!_0x1bddfc || _0x1bddfc.state === "done" || !_0x364e71.includes(_0x111af1)) {
        return false;
      }
      const _0x7752be = _0x1bddfc.item;
      _0x1bddfc.item = _0x111af1;
      _0x1bddfc.itemT = _0x44bedd;
      if (_0x1bddfc.bot) {
        _0x1bddfc.bot.useT = _0x3e0b82(0.6, 3);
      }
      this.log("🎮 Gamemaster gibt " + _0x1bddfc.name + ": " + _0x494d96[_0x111af1] + " " + _0x33ae05[_0x111af1] + (_0x7752be && _0x7752be !== _0x111af1 ? " (statt " + _0x33ae05[_0x7752be] + ")" : ""));
      if (_0x1bddfc.pid) {
        this.sendTo(_0x1bddfc.pid, {
          t: "fx",
          text: "🎁 Geschenk vom Gamemaster: " + _0x494d96[_0x111af1] + " " + _0x33ae05[_0x111af1] + "!"
        });
      }
      return true;
    }
    useItem(_0x17c860) {
      if (this.phase !== "race" || _0x1fca5f(_0x17c860)) {
        return;
      }
      if (_0x17c860.ultraT > 0 && _0x17c860.state === "race") {
        if (this.raceT - (_0x17c860.lastShot == null ? -9 : _0x17c860.lastShot) >= 0.45) {
          _0x17c860.lastShot = this.raceT;
          this.fireRocket(_0x17c860, true);
        }
        return;
      }
      if (_0x17c860.cannonT > 0 && _0x17c860.state === "race" && !(_0x17c860.frozenUntil > this.raceT)) {
        if (this.raceT - (_0x17c860.lastShot == null ? -9 : _0x17c860.lastShot) >= 0.45) {
          _0x17c860.lastShot = this.raceT;
          this.objects.push({
            type: "fire",
            x: _0x17c860.x + Math.cos(_0x17c860.a) * 30,
            y: _0x17c860.y + Math.sin(_0x17c860.a) * 30,
            a: _0x17c860.a,
            sp: 620 + Math.max(0, _0x17c860.v),
            owner: _0x17c860.id,
            life: 1.4,
            age: 0,
            idx: _0x17c860.lastIdx
          });
        }
        return;
      }
      if (!_0x17c860.item) {
        return;
      }
      if (_0x17c860.state !== "race" || _0x17c860.frozenUntil > this.raceT) {
        return;
      }
      const _0x2955e1 = _0x17c860.item;
      _0x17c860.item = null;
      if (_0x2955e1 === "turbo") {
        const _0x4e577a = this.karts.length;
        _0x17c860.turboT = 2 + (_0x4e577a > 1 ? (_0x17c860.place - 1) / (_0x4e577a - 1) : 0) * 1.2;
        this.log("⚡ " + _0x17c860.name + " zündet den Turbo");
      } else if (_0x2955e1 === "rocket") {
        this.fireRocket(_0x17c860, false);
      } else if (_0x2955e1 === "timebomb") {
        this.log("💣 " + _0x17c860.name + " wirft eine Bombe ab");
        const _0x16eea9 = (_0x17c860.lastIdx - 5 + _0x1fe3a6.N) % _0x1fe3a6.N;
        const _0x366f5f = _0x1fe3a6.pts[_0x16eea9];
        if (_0x17c860.onSc && _0x1fe3a6.sc) {
          const _0x2492d4 = _0x400bd3(_0x17c860);
          let _0x3471c3 = Math.max(0, _0x17c860.scI - 5);
          if (_0x2492d4.lipI >= 0 && _0x3471c3 > _0x2492d4.lipI - 2 && _0x3471c3 < _0x2492d4.holeEnd + 1) {
            _0x3471c3 = _0x2492d4.holeEnd + 1;
          }
          const _0x4e6446 = _0x2492d4.pts[_0x3471c3];
          this.objects.push({
            type: "tbomb",
            x: _0x4e6446.x,
            y: _0x4e6446.y,
            a: 0,
            owner: _0x17c860.id,
            life: _0x426615 + 0.05,
            age: 0,
            idx: _0x17c860.lastIdx
          });
        } else {
          this.objects.push({
            type: "tbomb",
            x: _0x366f5f.x,
            y: _0x366f5f.y,
            a: 0,
            owner: _0x17c860.id,
            life: _0x426615 + 0.05,
            age: 0,
            idx: _0x16eea9
          });
        }
      } else if (_0x2955e1 === "ultra") {
        _0x17c860.ultraT = _0x4fafae;
        _0x17c860.lastShot = null;
        _0x17c860.frozenUntil = 0;
        _0x17c860.pendingSmoke = 0;
        _0x17c860.slimeT = 0;
        _0x17c860.slowT = 0;
        this.broadcast({
          t: "fx",
          text: "🌟 " + _0x17c860.name + " verwandelt sich in den ULTRACAR!"
        });
        this.log("🌟 " + _0x17c860.name + " wird zum ULTRACAR");
        if (_0x17c860.pid) {
          this.sendTo(_0x17c860.pid, {
            t: "fx",
            text: "🌟 ULTRACAR! 10 s immun, Turbo-Tempo – Leertaste: Raketen!"
          });
        }
      } else if (_0x2955e1 === "oil") {
        this.log("🛢️ " + _0x17c860.name + " legt einen Ölfleck");
        this.objects.push({
          type: "oil",
          x: _0x17c860.x - Math.cos(_0x17c860.a) * 34,
          y: _0x17c860.y - Math.sin(_0x17c860.a) * 34,
          a: 0,
          owner: _0x17c860.id,
          life: 30,
          age: 0,
          idx: _0x17c860.lastIdx
        });
      } else if (_0x2955e1 === "freeze") {
        const _0x33e42a = this.raceT + 4;
        for (const _0x578460 of this.karts) {
          if (_0x578460 === _0x17c860 || _0x578460.state === "done" || _0x578460.monsterT > 0 || _0x578460.ultraT > 0) {
            continue;
          }
          _0x578460.frozenUntil = _0x33e42a;
          if (_0x578460.state === "race" && !_0x1fca5f(_0x578460) && !_0x1a0cfc(_0x578460) || _0x578460.state === "spin" || _0x578460.state === "frozen") {
            _0x578460.state = "frozen";
            _0x578460.stateT = _0x33e42a - this.raceT;
            _0x578460.v = 0;
          }
        }
        this.broadcast({
          t: "fx",
          text: "❄️ " + _0x17c860.name + " hat alle eingefroren!"
        });
        this.log("❄️ " + _0x17c860.name + " friert alle ein");
      } else if (_0x2955e1 === "bomb") {
        const _0x2b8768 = this.karts.filter(_0x384cd9 => _0x384cd9 !== _0x17c860 && _0x384cd9.state !== "done").sort((_0x4ee341, _0x5376ff) => _0x4ee341.place - _0x5376ff.place)[0];
        if (!_0x2b8768 || _0x2b8768.place > _0x17c860.place) {
          _0x17c860.turboT = 2.5;
          this.log("🧨 " + _0x17c860.name + ": niemand vorne – die Motorbombe wird zum Turbo");
        } else if (_0x2b8768.monsterT > 0 || _0x2b8768.ultraT > 0) {
          const _0x4276a5 = _0x2b8768.ultraT > 0 ? "ULTRACAR" : "Monster Truck";
          this.broadcast({
            t: "fx",
            text: "🧨 Die Motorbombe prallt am " + _0x4276a5 + " von " + _0x2b8768.name + " ab!"
          });
          this.log("🧨 Motorbombe von " + _0x17c860.name + " prallt am " + _0x4276a5 + " von " + _0x2b8768.name + " ab");
        } else {
          if (_0x2b8768.state === "race" && !_0x1fca5f(_0x2b8768) && !_0x1a0cfc(_0x2b8768) || _0x2b8768.state === "spin" || _0x2b8768.state === "frozen" || _0x2b8768.state === "squash") {
            _0x2b8768.state = "smoke";
            _0x2b8768.stateT = 3;
            _0x2b8768.v = 0;
          } else {
            _0x2b8768.pendingSmoke = 3;
          }
          this.objects.push({
            type: "boom",
            x: _0x2b8768.x,
            y: _0x2b8768.y,
            a: 0,
            life: 0.9,
            age: 0
          });
          this.broadcast({
            t: "fx",
            text: "🧨 " + _0x17c860.name + " hat den Motor von " + _0x2b8768.name + " gesprengt!"
          });
          this.log("🧨 " + _0x17c860.name + " sprengt den Motor von " + _0x2b8768.name);
        }
      } else if (_0x2955e1 === "slime") {
        const _0x2c7f15 = this.karts.filter(_0x5e530c => _0x5e530c !== _0x17c860 && _0x5e530c.state !== "done" && _0x5e530c.place < _0x17c860.place);
        for (const _0x187d64 of _0x2c7f15) {
          if (!(_0x187d64.ultraT > 0)) {
            _0x187d64.slimeT = _0xbd1a6b;
          }
        }
        if (!_0x2c7f15.length) {
          this.log("🟢 " + _0x17c860.name + ": niemand vorne – der Schleim verpufft");
        } else {
          this.broadcast({
            t: "fx",
            text: "🟢 " + _0x17c860.name + " schleimt alle vor sich ein!"
          });
          this.log("🟢 " + _0x17c860.name + " schleimt " + _0x2c7f15.length + " Fahrer vor sich ein");
        }
      } else if (_0x2955e1 === "fire") {
        _0x17c860.cannonT = _0x437a4b;
        _0x17c860.lastShot = null;
        this.log("🔥 " + _0x17c860.name + " montiert die Feuerballkanone");
        if (_0x17c860.pid) {
          this.sendTo(_0x17c860.pid, {
            t: "fx",
            text: "🔥 Feuerballkanone! 10 s lang mit der Leertaste schiessen!"
          });
        }
      } else if (_0x2955e1 === "monster") {
        _0x17c860.monsterT = 8;
        _0x17c860.frozenUntil = 0;
        _0x17c860.pendingSmoke = 0;
        this.broadcast({
          t: "fx",
          text: "🛻 " + _0x17c860.name + " wird zum Monster Truck!"
        });
        this.log("🛻 " + _0x17c860.name + " wird zum Monster Truck");
      } else if (_0x2955e1 === "teleport") {
        const _0x43e7f9 = this.karts.filter(_0x11d130 => _0x11d130 !== _0x17c860 && _0x11d130.state !== "done").sort((_0x24bacd, _0x2497ca) => _0x24bacd.place - _0x2497ca.place)[0];
        if (!_0x43e7f9 || _0x43e7f9.place > _0x17c860.place) {
          _0x17c860.turboT = 2.5;
          this.log("🌀 " + _0x17c860.name + ": niemand vorne – Teleport wird zum Turbo");
        } else {
          const _0xa74e3e = _0x1fe3a6.N;
          const _0x23aa0d = Math.min(_0x43e7f9.prog + 64 / _0x1fe3a6.len, this.laps - 0.002);
          const _0x31eb74 = (Math.round(_0x23aa0d * _0xa74e3e) % _0xa74e3e + _0xa74e3e) % _0xa74e3e;
          const _0x426c75 = _0x1fe3a6.pts[_0x31eb74];
          this.objects.push({
            type: "tp",
            x: _0x17c860.x,
            y: _0x17c860.y,
            a: 0,
            life: 0.8,
            age: 0,
            idx: _0x17c860.lastIdx
          });
          _0x17c860.x = _0x426c75.x;
          _0x17c860.y = _0x426c75.y;
          _0x17c860.a = _0x426c75.ang;
          _0x17c860.lastIdx = _0x31eb74;
          _0x17c860.prog = _0x23aa0d;
          _0x17c860.v = Math.max(0, _0x17c860.v) * 0.6;
          _0x17c860.onSc = false;
          _0x17c860.air = 0;
          _0x17c860.fell = 0;
          _0x17c860.hopT = 0;
          _0x17c860.wasAir = false;
          _0x17c860.trickP = 0;
          _0x17c860.trickY = 0;
          this.forced(_0x17c860);
          this.objects.push({
            type: "tp",
            x: _0x17c860.x,
            y: _0x17c860.y,
            a: 0,
            life: 0.8,
            age: 0,
            idx: _0x31eb74
          });
          this.rank();
          this.broadcast({
            t: "fx",
            text: "🌀 " + _0x17c860.name + " teleportiert sich an die Spitze – vor " + _0x43e7f9.name + "!"
          });
          this.log("🌀 " + _0x17c860.name + " teleportiert sich vor " + _0x43e7f9.name);
        }
      }
      this.onEvent("use", {
        k: _0x17c860,
        it: _0x2955e1
      });
    }
    fireRocket(_0x381a4e, _0x34860d) {
      let _0x5d0608 = null;
      let _0x380d19 = 0.5;
      for (const _0x7868e6 of this.karts) {
        if (_0x7868e6 === _0x381a4e || _0x7868e6.state === "done") {
          continue;
        }
        const _0x52142d = ((_0x7868e6.prog - _0x381a4e.prog) % 1 + 1) % 1;
        if (_0x52142d > 0.002 && _0x52142d < _0x380d19) {
          _0x380d19 = _0x52142d;
          _0x5d0608 = _0x7868e6;
        }
      }
      if (!_0x34860d) {
        this.log("🚀 " + _0x381a4e.name + " schiesst" + (_0x5d0608 ? " auf " + _0x5d0608.name : " geradeaus"));
      }
      this.objects.push({
        type: "rocket",
        x: _0x381a4e.x + Math.cos(_0x381a4e.a) * 26,
        y: _0x381a4e.y + Math.sin(_0x381a4e.a) * 26,
        a: _0x381a4e.a,
        owner: _0x381a4e.id,
        target: _0x5d0608 ? _0x5d0608.id : null,
        idx: _0x381a4e.lastIdx,
        life: 7,
        age: 0
      });
    }
    hit(_0x477d8f, _0x2779cf) {
      if (_0x477d8f.state !== "race" || _0x477d8f.monsterT > 0 || _0x477d8f.ultraT > 0 || _0x1fca5f(_0x477d8f) || _0x1a0cfc(_0x477d8f)) {
        return false;
      }
      if (_0x2779cf === "spin") {
        _0x477d8f.state = "spin";
        _0x477d8f.stateT = 2.2;
        _0x477d8f.v = 0;
      } else if (_0x2779cf === "slow") {
        _0x477d8f.slowT = 2.5;
        _0x477d8f.v *= 0.5;
      }
      return true;
    }
    updateObjects(_0x4d2c33) {
      for (const _0x446baa of this.objects) {
        _0x446baa.age += _0x4d2c33;
        _0x446baa.life -= _0x4d2c33;
        if (_0x446baa.type === "rocket") {
          const _0x2e50be = _0x446baa.target ? this.karts.find(_0x474a1c => _0x474a1c.id === _0x446baa.target) : null;
          const _0x45f3b9 = _0x1fe3a6.sc ? _0x1b3f91(_0x446baa.x, _0x446baa.y) : null;
          const _0x59a29a = !!_0x45f3b9 && _0x45f3b9.d < _0x45f3b9.sc.W / 2 + 20 && _0x45f3b9.i > _0x45f3b9.sc.mouthA && _0x45f3b9.i < _0x45f3b9.sc.mouthB;
          const _0x30f38d = _0x59a29a ? {
            i: _0xd00034(_0x45f3b9.i, _0x45f3b9.sc),
            d: 0
          } : _0x11c7de(_0x446baa.x, _0x446baa.y, _0x446baa.idx);
          {
            const _0x167430 = Math.min(Math.abs(_0x30f38d.i - _0x446baa.idx), _0x1fe3a6.N - Math.abs(_0x30f38d.i - _0x446baa.idx));
            if (_0x167430 > 40) {
              _0x446baa.life = 0;
              continue;
            }
          }
          _0x446baa.idx = _0x30f38d.i;
          let _0x56b0e2;
          let _0x2c5999;
          if (_0x2e50be && _0x2e50be.state !== "done" && (_0x5b4ccc(_0x2e50be.lastIdx, _0x446baa.idx) || Math.min(Math.abs(_0x2e50be.lastIdx - _0x446baa.idx), _0x1fe3a6.N - Math.abs(_0x2e50be.lastIdx - _0x446baa.idx)) < 45) && (_0x2e50be.x - _0x446baa.x) ** 2 + (_0x2e50be.y - _0x446baa.y) ** 2 < 67600) {
            _0x56b0e2 = _0x2e50be.x;
            _0x2c5999 = _0x2e50be.y;
          } else if (_0x59a29a) {
            const _0x578349 = _0x45f3b9.sc.pts[Math.min(_0x45f3b9.sc.N - 1, _0x45f3b9.i + 9)];
            _0x56b0e2 = _0x578349.x;
            _0x2c5999 = _0x578349.y;
          } else {
            const _0x36d731 = _0x1fe3a6.pts[(_0x30f38d.i + 9) % _0x1fe3a6.N];
            _0x56b0e2 = _0x36d731.x;
            _0x2c5999 = _0x36d731.y;
          }
          const _0x2c1f15 = _0x1ab62e(Math.atan2(_0x2c5999 - _0x446baa.y, _0x56b0e2 - _0x446baa.x) - _0x446baa.a);
          _0x446baa.a += Math.max(_0x4d2c33 * -8, Math.min(_0x4d2c33 * 8, _0x2c1f15));
          _0x446baa.x += Math.cos(_0x446baa.a) * 760 * _0x4d2c33;
          _0x446baa.y += Math.sin(_0x446baa.a) * 760 * _0x4d2c33;
          if (_0x446baa.x < 0 || _0x446baa.y < 0 || _0x446baa.x > _0x3838bb || _0x446baa.y > _0x4a856e) {
            _0x446baa.life = 0;
          }
          for (const _0x58a00d of this.karts) {
            if (_0x58a00d.id === _0x446baa.owner || _0x58a00d.state === "done" || _0x58a00d.state !== "race" || !_0x5b4ccc(_0x58a00d.lastIdx, _0x446baa.idx)) {
              continue;
            }
            if ((_0x58a00d.x - _0x446baa.x) ** 2 + (_0x58a00d.y - _0x446baa.y) ** 2 < 484) {
              if (this.hit(_0x58a00d, "spin")) {
                this.log("💥 Geschoss von " + this.nameOf(_0x446baa.owner) + " trifft " + _0x58a00d.name);
              }
              _0x446baa.life = 0;
              break;
            }
          }
        } else if (_0x446baa.type === "fire") {
          _0x446baa.x += Math.cos(_0x446baa.a) * _0x446baa.sp * _0x4d2c33;
          _0x446baa.y += Math.sin(_0x446baa.a) * _0x446baa.sp * _0x4d2c33;
          if (_0x446baa.x < 0 || _0x446baa.y < 0 || _0x446baa.x > _0x3838bb || _0x446baa.y > _0x4a856e) {
            _0x446baa.life = 0;
          }
          {
            const _0x31c13b = _0x11c7de(_0x446baa.x, _0x446baa.y, _0x446baa.idx);
            _0x446baa.idx = _0x31c13b.i;
            if (_0x31c13b.d > _0x13f1a1 / 2 + 30 && (!_0x1fe3a6.sc || !(_0x5d470a => !!_0x5d470a && _0x5d470a.d < _0x5d470a.sc.W / 2 + 20)(_0x1b3f91(_0x446baa.x, _0x446baa.y)))) {
              _0x446baa.life = 0;
            }
          }
          for (const _0x1ed7c5 of this.karts) {
            if (_0x1ed7c5.id === _0x446baa.owner || _0x1ed7c5.state === "done" || !_0x5b4ccc(_0x1ed7c5.lastIdx, _0x446baa.idx)) {
              continue;
            }
            if ((_0x1ed7c5.x - _0x446baa.x) ** 2 + (_0x1ed7c5.y - _0x446baa.y) ** 2 < 676) {
              if (this.hit(_0x1ed7c5, "spin")) {
                this.log("🔥 Feuerball von " + this.nameOf(_0x446baa.owner) + " trifft " + _0x1ed7c5.name);
              }
              _0x446baa.life = 0;
              break;
            }
          }
        } else if (_0x446baa.type === "sleigh") {
          const _0x490602 = _0x1fe3a6.rails[_0x446baa.ri || 0];
          if (_0x490602 && _0x446baa.age > _0x258200) {
            const _0x336dc9 = Math.min(1, (_0x446baa.age - _0x258200) / _0x3b60b6);
            const _0x526976 = -_0x490602.L + _0x490602.L * 2 * _0x336dc9;
            _0x446baa.x = _0x490602.x + _0x490602.dx * _0x526976 * _0x446baa.dir;
            _0x446baa.y = _0x490602.y + _0x490602.dy * _0x526976 * _0x446baa.dir;
            for (const _0x616acc of this.karts) {
              if (_0x616acc.state !== "race" || _0x446baa.hits.includes(_0x616acc.id) || !_0x5b4ccc(_0x616acc.lastIdx, _0x446baa.idx)) {
                continue;
              }
              const _0x5e5c1e = _0x616acc.x - _0x446baa.x;
              const _0x5e2e27 = _0x616acc.y - _0x446baa.y;
              const _0x43b98e = _0x5e5c1e * _0x490602.dx + _0x5e2e27 * _0x490602.dy;
              const _0x58c1f6 = -_0x5e5c1e * _0x490602.dy + _0x5e2e27 * _0x490602.dx;
              const _0x2da12e = _0x43b98e * _0x446baa.dir;
              if (_0x2da12e > -45 && _0x2da12e < 125 && Math.abs(_0x58c1f6) < 34) {
                _0x446baa.hits.push(_0x616acc.id);
                if (this.hit(_0x616acc, "spin")) {
                  this.log("🎅 Der Weihnachtsmann erwischt " + _0x616acc.name);
                  if (_0x616acc.pid) {
                    this.sendTo(_0x616acc.pid, {
                      t: "fx",
                      text: "🎅 Vom Weihnachtsmann-Schlitten erwischt!"
                    });
                  }
                }
              }
            }
          }
        } else if (_0x446baa.type === "oil") {
          for (const _0x1573d8 of this.karts) {
            if (_0x1573d8.id === _0x446baa.owner && _0x446baa.age < 0.8 || _0x1573d8.state !== "race" || !_0x5b4ccc(_0x1573d8.lastIdx, _0x446baa.idx)) {
              continue;
            }
            if ((_0x1573d8.x - _0x446baa.x) ** 2 + (_0x1573d8.y - _0x446baa.y) ** 2 < 484) {
              if (this.hit(_0x1573d8, "spin")) {
                this.log("🛢️ " + _0x1573d8.name + " schleudert auf dem Öl von " + this.nameOf(_0x446baa.owner));
              }
              _0x446baa.life = 0;
              break;
            }
          }
        } else if (_0x446baa.type === "tbomb" && _0x446baa.age >= _0x426615) {
          const _0x491ea5 = [];
          for (const _0x51a9b5 of this.karts) {
            if (_0x51a9b5.state === "done" || !_0x5b4ccc(_0x51a9b5.lastIdx, _0x446baa.idx)) {
              continue;
            }
            if ((_0x51a9b5.x - _0x446baa.x) ** 2 + (_0x51a9b5.y - _0x446baa.y) ** 2 < _0x6193d5 * _0x6193d5 && this.hit(_0x51a9b5, "spin")) {
              _0x491ea5.push(_0x51a9b5.name);
            }
          }
          this.objects.push({
            type: "blast",
            x: _0x446baa.x,
            y: _0x446baa.y,
            a: 0,
            life: 0.9,
            age: 0,
            idx: _0x446baa.idx
          });
          this.log("💥 Bombe von " + this.nameOf(_0x446baa.owner) + " explodiert" + (_0x491ea5.length ? ": " + _0x491ea5.join(", ") + " schleudern" : ""));
          _0x446baa.life = 0;
        }
      }
      this.objects = this.objects.filter(_0x55122d => _0x55122d.life > 0);
    }
    rank() {
      const _0x903c87 = this.karts.slice().sort((_0x11b6a6, _0x12ec93) => {
        if (_0x11b6a6.finishT !== null || _0x12ec93.finishT !== null) {
          if (_0x11b6a6.finishT === null) {
            return 1;
          }
          if (_0x12ec93.finishT === null) {
            return -1;
          }
          return _0x11b6a6.finishT - _0x12ec93.finishT;
        }
        return _0x12ec93.prog - _0x11b6a6.prog;
      });
      _0x903c87.forEach((_0x1415d0, _0x58eedd) => {
        _0x1415d0.place = _0x58eedd + 1;
      });
    }
    sendTo(_0x592991, _0x169827) {
      const _0x494829 = this.players.get(_0x592991);
      if (_0x494829 && _0x494829.online && _0x494829.send) {
        _0x494829.send(_0x169827);
      }
    }
    broadcast(_0x474a85) {
      for (const _0x314c3c of this.players.values()) {
        if (_0x314c3c.online && _0x314c3c.send) {
          _0x314c3c.send(_0x474a85);
        }
      }
    }
    rosterMsg() {
      return {
        t: "roster",
        karts: this.karts.map(_0x131bd4 => [_0x131bd4.id, _0x131bd4.name, _0x131bd4.color, _0x131bd4.pid ? 0 : 1]),
        lobby: [...this.players.values()].filter(_0x5b3f48 => _0x5b3f48.online).map(_0x381c10 => _0x381c10.name),
        laps: this.laps,
        tr: _0x27f7f3
      };
    }
    sendRoster() {
      this.broadcast(this.rosterMsg());
    }
    onMsg(_0xb0c55f, _0x3d82cb) {
      if (!_0x3d82cb || typeof _0x3d82cb !== "object") {
        return;
      }
      const _0x2ac9d6 = this.players.get(_0xb0c55f);
      if (_0x2ac9d6) {
        _0x2ac9d6.seen = Date.now();
      }
      const _0x69e662 = this.kart(_0xb0c55f);
      if (_0x3d82cb.t === "in") {
        if (_0x69e662) {
          _0x69e662.inp = (_0x3d82cb.k | 0) & 47;
        }
      } else if (_0x3d82cb.t === "use") {
        if (_0x69e662 && !this.paused) {
          this.useItem(_0x69e662);
        }
      } else if (_0x3d82cb.t === "a") {
        this.answer(_0xb0c55f, _0x3d82cb.i | 0);
      } else if (_0x3d82cb.t === "pos") {
        this.acceptPos(_0x69e662, _0x3d82cb);
      } else if (_0x3d82cb.t === "qreq") {
        if (_0x69e662 && _0x69e662.state === "question" && _0x69e662.pending && this.phase === "race") {
          this.sendTo(_0xb0c55f, {
            t: "q",
            text: _0x69e662.pending.text,
            ans: _0x69e662.pending.ans,
            n: (this.snapN || 0) + 1
          });
        }
      }
    }
    acceptPos(_0x4a2aad, _0x5c060a) {
      if (!_0x4a2aad || this.phase !== "race" || this.paused || _0x4a2aad.state !== "race" || _0x4a2aad.fell || _0x1fca5f(_0x4a2aad)) {
        if (_0x4a2aad) {
          _0x4a2aad.repT = null;
        }
        return;
      }
      const _0x501846 = +_0x5c060a.x;
      const _0x75f916 = +_0x5c060a.y;
      const _0x4d64cc = +_0x5c060a.a;
      const _0x5b0a53 = +_0x5c060a.v;
      if (![_0x501846, _0x75f916, _0x4d64cc, _0x5b0a53].every(Number.isFinite) || Math.abs(_0x4d64cc) > 50 || Math.abs(_0x5b0a53) > 2000) {
        return;
      }
      if (_0x1fe3a6.train && globalThis.QuizKartKalimariTrain.blocksReport(_0x1fe3a6.train, _0x4a2aad, _0x501846, _0x75f916, this.raceT)) {
        return;
      }
      if (_0x1fe3a6.qkInteractions && globalThis.QuizKartTrackInteractions.blocksReport(_0x1fe3a6.qkInteractions, _0x4a2aad, _0x501846, _0x75f916, _0x5b0a53, this.raceT)) {
        return;
      }
      if ((_0x5c060a.e | 0) !== (_0x4a2aad.epoch | 0)) {
        return;
      }
      if (_0x4a2aad.repTick === this.tickN) {
        return;
      }
      const _0x4c6197 = +_0x5c060a.s;
      if (Number.isFinite(_0x4c6197) && _0x4a2aad.repS != null && _0x4c6197 <= _0x4a2aad.repS && _0x4c6197 > _0x4a2aad.repS - 1000000) {
        return;
      }
      if (Math.hypot(_0x501846 - _0x4a2aad.x, _0x75f916 - _0x4a2aad.y) > 70 + Math.abs(_0x4a2aad.v) * 0.5) {
        return;
      }
      if (!_0x4a2aad.onSc) {
        const _0x377f58 = _0x11c7de(_0x501846, _0x75f916, _0x4a2aad.lastIdx);
        const _0x244c06 = _0x1fe3a6.sc ? _0x1b3f91(_0x501846, _0x75f916) : null;
        if (_0x377f58.d > _0x13f1a1 / 2 + 40 && (!_0x244c06 || !(_0x244c06.d < _0x244c06.sc.W / 2 + 40))) {
          return;
        }
      }
      if (_0x1fe3a6.pads.length && _0x4a2aad.padT <= 0 && _0x45b3e9({
        x: _0x501846,
        y: _0x75f916,
        onSc: _0x4a2aad.onSc,
        scK: _0x4a2aad.scK,
        lastIdx: _0x4a2aad.lastIdx
      })) {
        _0x4a2aad.padT = _0x4789a4;
      }
      let _0x5c4893 = (_0x4a2aad.turboT > 0 || _0x4a2aad.ultraT > 0 || _0x4a2aad.padT > 0 ? _0x46b277 : _0x410798) * (_0x4a2aad.monsterT > 0 ? 1.3 : 1);
      if (_0x4a2aad.slowT > 0 && !(_0x4a2aad.monsterT > 0)) {
        _0x5c4893 *= 0.45;
      }
      if (_0x1a0cfc(_0x4a2aad) || (_0x4a2aad.boost || 0) > 0) {
        _0x5c4893 = Math.max(_0x5c4893, _0x658135);
      }
      const _0x5b55b3 = 30 + _0x5c4893 * 0.15;
      if (_0x4a2aad.budget == null) {
        _0x4a2aad.budget = 30;
        _0x4a2aad.budT = this.raceT;
      }
      _0x4a2aad.budget = Math.min(_0x5b55b3, _0x4a2aad.budget + Math.max(0, this.raceT - (_0x4a2aad.budT || 0)) * 10);
      _0x4a2aad.budT = this.raceT;
      let _0x324cca;
      let _0x25fc60;
      if (_0x4a2aad.onSc && _0x1fe3a6.sc) {
        const _0x1c1b42 = _0x400bd3(_0x4a2aad);
        const _0x2811a6 = Math.min(_0x1c1b42.N - 2, _0x4daa5e(_0x4a2aad.x, _0x4a2aad.y, _0x1c1b42).i);
        _0x324cca = _0x1c1b42.pts[_0x2811a6];
        _0x25fc60 = _0x1c1b42.pts[_0x2811a6 + 1];
      } else {
        const _0x51d9d8 = _0x11c7de(_0x4a2aad.x, _0x4a2aad.y, _0x4a2aad.lastIdx).i;
        _0x324cca = _0x1fe3a6.pts[_0x51d9d8];
        _0x25fc60 = _0x1fe3a6.pts[(_0x51d9d8 + 1) % _0x1fe3a6.N];
      }
      const _0x29fda5 = Math.hypot(_0x25fc60.x - _0x324cca.x, _0x25fc60.y - _0x324cca.y) || 1;
      const _0x193ae6 = ((_0x501846 - _0x4a2aad.x) * (_0x25fc60.x - _0x324cca.x) + (_0x75f916 - _0x4a2aad.y) * (_0x25fc60.y - _0x324cca.y)) / _0x29fda5;
      if (_0x193ae6 > _0x4a2aad.budget) {
        return;
      }
      _0x4a2aad.budget = Math.min(_0x5b55b3, _0x4a2aad.budget - _0x193ae6);
      const _0x497037 = _0x4a2aad.x;
      const _0x26a089 = _0x4a2aad.y; // Ordinary physics bleeds off earned turbo speed over several ticks. A position
      // report must not cut that momentum at expiry or add to it. Obstacles, rails,
      // slowdown, epoch, time, position and forward-trust budget remain authoritative.
      const qkCoastCap = _0x4a2aad.qkTurboCoast && !(_0x4a2aad.turboT > 0) && !(_0x4a2aad.ultraT > 0) && !(_0x4a2aad.padT > 0) && !(_0x4a2aad.slowT > 0) && !(_0x4a2aad.railT > 0) && !(_0x4a2aad.monsterT > 0) ? Math.max(_0x5c4893 * 1.05, _0x4a2aad.v) : _0x5c4893 * 1.05;
      _0x4a2aad.x = _0x501846;
      _0x4a2aad.y = _0x75f916;
      _0x4a2aad.a = _0x1ab62e(_0x4d64cc);
      _0x4a2aad.v = Math.max(_0x73607e, Math.min(qkCoastCap, _0x5b0a53));
      null;
      const qkAirReport = _0x1fe3a6.scs?.[0];
      if (qkAirReport?.airOnly && globalThis.QuizKartBranchRoutes?.tryAirLaunch?.(_0x4a2aad, _0x497037, _0x26a089, qkAirReport, _0x4a2aad.inp)) {
        return;
      }
      _0x4b7b9f(_0x4a2aad, _0x4a2aad.monsterT > 0);
      _0x308b11(_0x4a2aad, _0x497037, _0x26a089);
      if (_0x4a2aad.fell) {
        this.fallKart(_0x4a2aad);
      }
      _0x4a2aad.repT = this.raceT;
      _0x4a2aad.repX = _0x4a2aad.x;
      _0x4a2aad.repY = _0x4a2aad.y;
      _0x4a2aad.repTick = this.tickN;
      if (Number.isFinite(_0x4c6197)) {
        _0x4a2aad.repS = _0x4c6197;
      }
    }
    forced(_0x11da0b) {
      _0x11da0b.epoch = (_0x11da0b.epoch | 0) + 1;
      _0x11da0b.qkTurboCoast = false;
      _0x11da0b.repT = null;
      _0x11da0b.repS = null;
    }
    broadcastSnap(_0x3aafa7) {
      _0x3aafa7.n = this.snapN = (this.snapN || 0) + 1;
      for (const _0x16b2da of _0x3aafa7.k) {
        let _0xc554b0 = _0x16b2da.length;
        while (_0xc554b0 > 15 && _0x16b2da[_0xc554b0 - 1] === 0) {
          _0xc554b0--;
        }
        _0x16b2da.length = _0xc554b0;
      } // A one-off ordered state handover keeps a lost fast packet from leaving the previous leaderboard visible.
      const qkPhaseChanged = this.qkSentPhase !== _0x3aafa7.ph || globalThis.QuizKartLanPacing?.enabled && this.qkSentPause !== !!_0x3aafa7.pause;
      this.qkSentPause = !!_0x3aafa7.pause;
      this.qkSentPhase = _0x3aafa7.ph;
      let _0x404c6f = null;
      let qkPacked;
      for (const _0x3ef9b9 of this.players.values()) {
        if (!_0x3ef9b9.online) {
          continue;
        }
        if (qkPhaseChanged && _0x3ef9b9.send) {
          _0x3ef9b9.send(_0x3aafa7);
          continue;
        }
        if (_0x3ef9b9.sendFast) {
          if (_0x3ef9b9.qkSnapV1 && (_0x3aafa7.k.length <= 20 || _0x3ef9b9.qkSnap24)) {
            if (qkPacked === undefined) {
              qkPacked = globalThis.QuizKartNetLite.pack(_0x3aafa7);
            }
            if (qkPacked) {
              _0x3ef9b9.sendFast(qkPacked);
              continue;
            }
          }
          if (_0x404c6f === null) {
            _0x404c6f = JSON.stringify(_0x3aafa7);
          }
          _0x3ef9b9.sendFast(_0x404c6f);
        } else if (_0x3ef9b9.send && (!_0x3ef9b9.busy || !_0x3ef9b9.busy())) {
          _0x3ef9b9.send(_0x3aafa7);
        }
      }
    }
    snapshot() {
      return {
        t: "s",
        ph: this.phase,
        cd: this.phase === "countdown" ? Math.ceil(this.cdT - 0.5) : 0,
        rt: Math.round(this.raceT * 10) / 10,
        end: this.endT !== null ? Math.ceil(this.endT) : -1,
        pause: this.paused ? 1 : 0,
        laps: this.laps,
        tr: _0x27f7f3,
        gq: this.gfx | 0,
        tl: this.timeLimit ? Math.max(0, Math.ceil(this.timeLimit - this.raceT)) : null,
        k: this.karts.map(_0x2f4878 => [_0x2f4878.id, Math.round(_0x2f4878.x), Math.round(_0x2f4878.y), Math.round(_0x2f4878.a * 100) / 100, _0x440631[_0x2f4878.state], (_0x2f4878.turboT > 0 || _0x2f4878.ultraT > 0 || _0x2f4878.padT > 0 ? 1 : 0) | (_0x2f4878.slowT > 0 && !(_0x2f4878.ultraT > 0) ? 2 : 0) | (_0x2f4878.cannonT > 0 ? 4 : 0) | (_0x2f4878.offline ? 8 : 0) | (_0x2f4878.pid ? 0 : 16) | (_0x2f4878.monsterT > 0 ? 32 : 0) | (_0x2f4878.slimeT > 0 ? 64 : 0) | (_0x2f4878.ultraT > 0 ? 128 : 0) | (_0x2f4878.onSc ? 256 : 0) | (_0x2f4878.air ? 512 : 0) | (_0x2f4878.onSc ? qkBranchFlags(_0x2f4878.scK) : 0) | (_0x2f4878.trickFx != null && this.raceT - _0x2f4878.trickFx < 0.4 ? 2048 : 0) | (_0x2f4878.flyRise ? 4096 : 0), _0x2f4878.place, Math.max(1, Math.min(this.laps, Math.floor(_0x2f4878.prog) + 1)), _0x2f4878.item ? _0x364e71.indexOf(_0x2f4878.item) : -1, Math.round(Math.max(0, _0x2f4878.stateT) * 10) / 10, Math.max(0, Math.ceil((this.qCooldown || 0) - (this.raceT - _0x2f4878.lastQAt))), _0x2f4878.item ? Math.max(0, Math.ceil(_0x2f4878.itemT)) : 0, _0x2f4878.epoch | 0, Math.round(_0x2f4878.v), _0x2f4878.lastIdx | 0, Math.round((_0x2f4878.trickP || 0) * 100) / 100, Math.round((_0x2f4878.trickY || 0) * 100) / 100, _0x2f4878.hopT > 0 ? Math.round(_0x2f4878.hopT * 100) / 100 : 0, Math.round((_0x2f4878.boost || 0) * 10) / 10, Math.round(_0x2f4878.flyH || 0), _0x2f4878.streak | 0]),
        o: this.objects.map(_0x5bab0c => [{
          rocket: 0,
          oil: 1,
          tp: 2,
          boom: 3,
          fire: 4,
          tbomb: 5,
          blast: 6,
          sleigh: 7
        }[_0x5bab0c.type], Math.round(_0x5bab0c.x), Math.round(_0x5bab0c.y), _0x5bab0c.type === "sleigh" ? Math.round((_0x5bab0c.age + 0.01) * 100) / 100 * _0x5bab0c.dir : _0x5bab0c.type === "tp" || _0x5bab0c.type === "boom" || _0x5bab0c.type === "tbomb" || _0x5bab0c.type === "blast" ? Math.round(_0x5bab0c.age * 100) / 100 : Math.round(_0x5bab0c.a * 100) / 100, _0x5bab0c.idx == null ? -1 : _0x5bab0c.idx]),
        b: this.boxes.map(_0x36b089 => _0x36b089.active ? 1 : 0).join("")
      };
    }
  }
  const _0x1c5d68 = _0x2dffae => document.getElementById(_0x2dffae);
  function _0x3debb9(_0x35f088) {
    return String(_0x35f088).replace(/[&<>"']/g, _0x3a0f69 => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[_0x3a0f69]);
  }
  function _0x20646e(_0x24a310) {
    if (_0x24a310 == null) {
      return "–";
    }
    const _0x2df6bb = Math.floor(_0x24a310 / 60);
    const _0x5e2da6 = _0x24a310 - _0x2df6bb * 60;
    return _0x2df6bb + ":" + (_0x5e2da6 < 10 ? "0" : "") + _0x5e2da6.toFixed(1);
  }
  function _0x5bfa48(_0x40dcd0, _0x355e0e) {
    try {
      const _0x184d4c = localStorage.getItem(_0x40dcd0);
      if (_0x184d4c === null) {
        return _0x355e0e;
      } else {
        return _0x184d4c;
      }
    } catch (_0xf1bab5) {
      return _0x355e0e;
    }
  }
  function _0x24ba7e(_0x22fe29, _0x7218b6) {
    try {
      localStorage.setItem(_0x22fe29, _0x7218b6);
      return true;
    } catch (_0x85fdde) {
      return false;
    }
  }
  const _0x4ca48d = {
    on: true,
    ac: null,
    beep(_0x25cbff, _0x175a95 = 0.12, _0x3506cb = "square", _0x2f3f6c = 0.05, _0x30672b = 0) {
      if (!this.on) {
        return;
      }
      try {
        this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
        const _0x34f5bb = this.ac.currentTime + _0x30672b;
        const _0x3c5e7d = this.ac.createOscillator();
        const _0x2b6957 = this.ac.createGain();
        _0x3c5e7d.type = _0x3506cb;
        _0x3c5e7d.frequency.setValueAtTime(_0x25cbff, _0x34f5bb);
        _0x2b6957.gain.setValueAtTime(_0x2f3f6c, _0x34f5bb);
        _0x2b6957.gain.exponentialRampToValueAtTime(0.0001, _0x34f5bb + _0x175a95);
        _0x3c5e7d.connect(_0x2b6957);
        _0x2b6957.connect(this.ac.destination);
        _0x3c5e7d.start(_0x34f5bb);
        _0x3c5e7d.stop(_0x34f5bb + _0x175a95 + 0.02);
      } catch (_0x939fb9) {}
    },
    right() {
      this.beep(880, 0.1);
      this.beep(1320, 0.18, "square", 0.05, 0.1);
    },
    wrong() {
      this.beep(220, 0.35, "sawtooth", 0.06);
    },
    pick() {
      this.beep(660, 0.1, "triangle", 0.08);
    },
    use() {
      this.beep(520, 0.1);
      this.beep(780, 0.12, "square", 0.04, 0.08);
    }
  };
  const _0x218035 = {
    on: true,
    key: "quizkart-music",
    playing: false,
    timer: null,
    step: 0,
    next: 0,
    master: null,
    noise: null,
    BPM: 150,
    LEAD: [[76, 0, 79, 0, 84, 0, 79, 0, 76, 0, 79, 0, 81, 0, 79, 0], [74, 0, 79, 0, 83, 0, 79, 0, 74, 0, 79, 0, 83, 0, 86, 0], [72, 0, 76, 0, 81, 0, 76, 0, 84, 0, 83, 0, 81, 0, 76, 0], [77, 0, 81, 0, 84, 0, 81, 0, 79, 0, 77, 0, 76, 0, 74, 0], [84, 0, 0, 84, 83, 0, 84, 0, 86, 0, 84, 0, 79, 0, 76, 0], [86, 0, 0, 86, 84, 0, 83, 0, 79, 0, 81, 0, 83, 0, 0, 0], [84, 0, 0, 84, 83, 0, 81, 0, 76, 0, 81, 0, 83, 0, 84, 0], [81, 0, 79, 0, 77, 0, 81, 0, 79, 0, 0, 0, 74, 0, 76, 0]],
    ROOT: [36, 31, 33, 29, 36, 31, 33, 29],
    freq(_0x4f6f51) {
      return Math.pow(2, (_0x4f6f51 - 69) / 12) * 440;
    },
    ctx() {
      if (!_0x4ca48d.ac) {
        _0x4ca48d.ac = new (window.AudioContext || window.webkitAudioContext)();
      }
      const _0x564358 = _0x4ca48d.ac;
      if (!this.master) {
        this.master = _0x564358.createGain();
        this.master.gain.value = 0.028;
        this.master.connect(_0x564358.destination);
        const _0x278bb9 = Math.floor(_0x564358.sampleRate * 0.25);
        const _0x671231 = _0x564358.createBuffer(1, _0x278bb9, _0x564358.sampleRate);
        const _0x19cf59 = _0x671231.getChannelData(0);
        for (let _0x3ec048 = 0; _0x3ec048 < _0x278bb9; _0x3ec048++) {
          _0x19cf59[_0x3ec048] = Math.random() * 2 - 1;
        }
        this.noise = _0x671231;
      }
      return _0x564358;
    },
    tone(_0x110fca, _0x13c434, _0x27b02f, _0xe27542, _0x2ab037, _0x37cc90) {
      const _0x429158 = _0x110fca.createOscillator();
      const _0x49df01 = _0x110fca.createGain();
      _0x429158.type = _0x13c434;
      _0x429158.frequency.setValueAtTime(_0x27b02f, _0xe27542);
      _0x49df01.gain.setValueAtTime(_0x37cc90, _0xe27542);
      _0x49df01.gain.exponentialRampToValueAtTime(0.0001, _0xe27542 + _0x2ab037);
      _0x429158.connect(_0x49df01);
      _0x49df01.connect(this.master);
      _0x429158.start(_0xe27542);
      _0x429158.stop(_0xe27542 + _0x2ab037 + 0.02);
    },
    kick(_0x4256ae, _0x46a5a3) {
      const _0x278a08 = _0x4256ae.createOscillator();
      const _0x3051ec = _0x4256ae.createGain();
      _0x278a08.frequency.setValueAtTime(140, _0x46a5a3);
      _0x278a08.frequency.exponentialRampToValueAtTime(40, _0x46a5a3 + 0.12);
      _0x3051ec.gain.setValueAtTime(1.2, _0x46a5a3);
      _0x3051ec.gain.exponentialRampToValueAtTime(0.0001, _0x46a5a3 + 0.15);
      _0x278a08.connect(_0x3051ec);
      _0x3051ec.connect(this.master);
      _0x278a08.start(_0x46a5a3);
      _0x278a08.stop(_0x46a5a3 + 0.17);
    },
    hit(_0x153244, _0xa0be50, _0x4392b5, _0x533cbd, _0x1fd412) {
      const _0x382d14 = _0x153244.createBufferSource();
      const _0xeb7242 = _0x153244.createBiquadFilter();
      const _0x4f6a83 = _0x153244.createGain();
      _0x382d14.buffer = this.noise;
      _0xeb7242.type = "highpass";
      _0xeb7242.frequency.value = _0x1fd412;
      _0x4f6a83.gain.setValueAtTime(_0x533cbd, _0xa0be50);
      _0x4f6a83.gain.exponentialRampToValueAtTime(0.0001, _0xa0be50 + _0x4392b5);
      _0x382d14.connect(_0xeb7242);
      _0xeb7242.connect(_0x4f6a83);
      _0x4f6a83.connect(this.master);
      _0x382d14.start(_0xa0be50);
      _0x382d14.stop(_0xa0be50 + _0x4392b5 + 0.02);
    },
    schedule() {
      const _0x2244b2 = this.ctx();
      const _0x481c89 = 60 / this.BPM / 4;
      if (this.next < _0x2244b2.currentTime - 0.1) {
        this.next = _0x2244b2.currentTime + 0.05;
      }
      while (this.next < _0x2244b2.currentTime + 0.12) {
        const _0x1b7c71 = Math.floor(this.step / 16) % 8;
        const _0x41a2b0 = this.step % 16;
        const _0x1661da = this.next;
        const _0x4f73b5 = this.LEAD[_0x1b7c71][_0x41a2b0];
        if (_0x4f73b5) {
          this.tone(_0x2244b2, "square", this.freq(_0x4f73b5), _0x1661da, _0x481c89 * 1.8, 0.32);
          this.tone(_0x2244b2, "square", this.freq(_0x4f73b5) * 1.004, _0x1661da, _0x481c89 * 1.8, 0.12);
        }
        if (_0x41a2b0 % 2 === 0) {
          const _0x56d269 = this.ROOT[_0x1b7c71] + (_0x41a2b0 % 4 === 2 ? 12 : 0);
          this.tone(_0x2244b2, "triangle", this.freq(_0x56d269), _0x1661da, _0x481c89 * 1.7, 0.9);
        }
        if (_0x41a2b0 === 0 || _0x41a2b0 === 8 || _0x41a2b0 === 10) {
          this.kick(_0x2244b2, _0x1661da);
        }
        if (_0x41a2b0 === 4 || _0x41a2b0 === 12) {
          this.hit(_0x2244b2, _0x1661da, 0.12, 0.5, 1800);
        }
        if (_0x41a2b0 % 2 === 0) {
          this.hit(_0x2244b2, _0x1661da, 0.03, 0.18, 7000);
        }
        this.step++;
        this.next += _0x481c89;
      }
    },
    start() {
      if (this.playing || !this.on || !_0x4ca48d.on || this.failed) {
        return;
      }
      try {
        const _0x14263d = this.ctx();
        if (_0x14263d.state === "suspended") {
          _0x14263d.resume().catch(() => {});
        }
        this.playing = true;
        this.step = 0;
        this.next = _0x14263d.currentTime + 0.05;
        this.master.gain.cancelScheduledValues(_0x14263d.currentTime);
        this.master.gain.setValueAtTime(0.0001, _0x14263d.currentTime);
        this.master.gain.linearRampToValueAtTime((this.qkMusicVolume ?? 1) * 0.028, _0x14263d.currentTime + 0.08);
        this.timer = setInterval(() => {
          try {
            this.schedule();
          } catch (_0x81754d) {}
        }, 40);
      } catch (_0x56853b) {
        this.playing = false;
        this.failed = true;
      }
    },
    stop() {
      if (!this.playing) {
        return;
      }
      this.playing = false;
      clearInterval(this.timer);
      this.timer = null;
      try {
        const _0x11f7df = _0x4ca48d.ac;
        this.master.gain.setTargetAtTime(0.0001, _0x11f7df.currentTime, 0.15);
      } catch (_0x28596b) {}
    },
    update(_0x40e923, _0x46755c) {
      if ((_0x40e923 === "race" || _0x40e923 === "countdown") && !_0x46755c && this.on && _0x4ca48d.on) {
        this.start();
      } else {
        this.stop();
      }
    },
    init(_0x4d88a6, _0x3aa723) {
      this.key = _0x4d88a6;
      this.on = _0x5bfa48(_0x4d88a6, _0x3aa723) === "1";
    },
    setOn(_0x3d3d7a) {
      this.on = _0x3d3d7a;
      _0x24ba7e(this.key, _0x3d3d7a ? "1" : "0");
      if (!_0x3d3d7a) {
        this.stop();
      }
    }
  };
  globalThis.QuizKartRaceMusic?.attach(_0x218035, _0x4ca48d);
  ["pointerdown", "keydown"].forEach(_0x2166cf => window.addEventListener(_0x2166cf, () => {
    try {
      if (_0x4ca48d.ac && _0x4ca48d.ac.state === "suspended") {
        _0x4ca48d.ac.resume().catch(() => {});
      }
    } catch (_0x4adcbf) {}
  }));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      _0x218035.stop();
    }
  });
  function _0x173b80(_0x4be7c, _0x3ca469, _0x28b4e3, _0xe75006, _0x4db7b2, _0x5ee805) {
    _0x4be7c.beginPath();
    _0x4be7c.moveTo(_0x3ca469 + _0x5ee805, _0x28b4e3);
    _0x4be7c.arcTo(_0x3ca469 + _0xe75006, _0x28b4e3, _0x3ca469 + _0xe75006, _0x28b4e3 + _0x4db7b2, _0x5ee805);
    _0x4be7c.arcTo(_0x3ca469 + _0xe75006, _0x28b4e3 + _0x4db7b2, _0x3ca469, _0x28b4e3 + _0x4db7b2, _0x5ee805);
    _0x4be7c.arcTo(_0x3ca469, _0x28b4e3 + _0x4db7b2, _0x3ca469, _0x28b4e3, _0x5ee805);
    _0x4be7c.arcTo(_0x3ca469, _0x28b4e3, _0x3ca469 + _0xe75006, _0x28b4e3, _0x5ee805);
    _0x4be7c.closePath();
  }
  let _0x3ca9ac = "";
  function _0x1bee61(_0x5b7c5c) {
    const _0x57a781 = _0x5b7c5c && _0x5b7c5c.o ? _0x5b7c5c.o.filter(_0x38a7fd => _0x38a7fd[0] === 7).map(_0x4b196e => _0x4b196e[4]).sort().join(",") : "";
    _0x3ca9ac = _0x57a781;
  }
  function _0x788aa6() {
    const _0x5b1984 = _0x1fe3a6.pts;
    const _0x5999f8 = _0x1fe3a6.N;
    if (_0x1fe3a6._tow !== undefined) {
      return _0x1fe3a6._tow;
    }
    const _0x2cdcb4 = [];
    for (let _0x2a5396 = 0; _0x2a5396 < _0x5999f8; _0x2a5396++) {
      if (_0x5b1984[_0x2a5396].z & _0xb597f4) {
        _0x2cdcb4.push(_0x2a5396);
      }
    }
    if (!_0x2cdcb4.length) {
      return _0x1fe3a6._tow = null;
    }
    const _0x2675d9 = _0x2cdcb4[0];
    let _0x5caf66 = 0;
    let _0x5a9e4b = _0x2675d9;
    let _0x2690c1 = 0;
    let _0x43f588 = 0;
    let _0x4da4b7 = 0;
    while (_0x5caf66 < Math.PI * 2 * 240 && _0x5a9e4b < _0x5999f8 - 1 && _0x5b1984[_0x5a9e4b].z & _0xb597f4) {
      _0x2690c1 += _0x5b1984[_0x5a9e4b].x;
      _0x43f588 += _0x5b1984[_0x5a9e4b].y;
      _0x4da4b7++;
      _0x5caf66 += 8;
      _0x5a9e4b++;
    }
    const _0x9ac661 = _0x2690c1 / _0x4da4b7;
    const _0x284779 = _0x43f588 / _0x4da4b7;
    let _0x515b58 = 0;
    for (let _0x40e739 = _0x2675d9; _0x40e739 < _0x2675d9 + _0x4da4b7; _0x40e739++) {
      _0x515b58 += Math.hypot(_0x5b1984[_0x40e739].x - _0x9ac661, _0x5b1984[_0x40e739].y - _0x284779);
    }
    const _0x5898a8 = _0x515b58 / _0x4da4b7;
    const _0x4b40b6 = _0x2cdcb4[_0x2cdcb4.length - 1];
    let _0x25f1f5 = _0x4b40b6;
    while (_0x25f1f5 < _0x5999f8 - 1 && _0x5b1984[_0x25f1f5 + 1].z & _0x569641) {
      _0x25f1f5++;
    }
    return _0x1fe3a6._tow = {
      cx: _0x9ac661,
      cy: _0x284779,
      R: _0x5898a8,
      r: Math.max(60, _0x5898a8 - _0x13f1a1 / 2 - 14),
      top: _0x4b40b6,
      land: _0x25f1f5 + 1,
      loopN: _0x4da4b7,
      H: _0x5b1984[_0x4b40b6].h
    };
  }
  function _0x1abd1e(_0x40f3a2, _0x23e4a9, _0x5b634b) {
    const _0x32ab5c = _0x1fe3a6.pts;
    const _0xe89d24 = _0x1fe3a6.N;
    _0x40f3a2.beginPath();
    for (let _0x331ba2 = _0x23e4a9; _0x331ba2 <= _0x5b634b; _0x331ba2++) {
      const _0xe18dc2 = _0x32ab5c[(_0x331ba2 % _0xe89d24 + _0xe89d24) % _0xe89d24];
      if (_0x331ba2 === _0x23e4a9) {
        _0x40f3a2.moveTo(_0xe18dc2.x, _0xe18dc2.y);
      } else {
        _0x40f3a2.lineTo(_0xe18dc2.x, _0xe18dc2.y);
      }
    }
  }
  function _0x56f267(_0x4ae7c1) {
    const _0x381c49 = _0x1fe3a6.pts;
    _0x4ae7c1.beginPath();
    _0x4ae7c1.moveTo(_0x381c49[0].x, _0x381c49[0].y);
    let _0x25c275 = false;
    let _0x6f2914 = false;
    for (let _0x513740 = 1; _0x513740 < _0x381c49.length; _0x513740++) {
      if (_0x381c49[_0x513740].z & _0x569641) {
        _0x25c275 = true;
        continue;
      }
      if (_0x25c275) {
        _0x4ae7c1.moveTo(_0x381c49[_0x513740].x, _0x381c49[_0x513740].y);
        _0x25c275 = false;
        _0x6f2914 = true;
      } else {
        _0x4ae7c1.lineTo(_0x381c49[_0x513740].x, _0x381c49[_0x513740].y);
      }
    }
    if (_0x6f2914) {
      _0x4ae7c1.lineTo(_0x381c49[0].x, _0x381c49[0].y);
    } else {
      _0x4ae7c1.closePath();
    }
  }
  const _0x49bf6f = {
    wiese: {
      bank: "#5d9a34",
      railA: "#E24B4A",
      railB: "#ffffff",
      sky: 9425919,
      ground: "#7BC043",
      road: "#6B6F76",
      curbA: "#E24B4A",
      curbB: "#ffffff",
      line: "#ffffff",
      deco: "#5FA02E",
      decoEdge: "#3B6D11"
    },
    candy: {
      bank: "#f2a7c9",
      railA: "#e8364a",
      railB: "#ffffff",
      sky: 16769264,
      ground: "#ffc6de",
      road: "#7a4a2e",
      curbA: "#e8364a",
      curbB: "#ffffff",
      line: "#ffe6f0",
      deco: "#ff8fc4",
      decoEdge: "#b8326e"
    },
    xmas: {
      bank: "#e6eef5",
      railA: "#d93a3a",
      railB: "#ffffff",
      sky: 13625077,
      ground: "#f4f8fb",
      road: "#7c8794",
      curbA: "#d93a3a",
      curbB: "#ffffff",
      line: "#ffffff",
      deco: "#2f7a4a",
      decoEdge: "#1c4f2f",
      snow: 1
    },
    grusel: {
      bank: "#3b4a3d",
      railA: "#5a625d",
      railB: "#b9c4bd",
      sky: 2239273,
      fog: 7767167,
      ground: "#2f3b30",
      road: "#55585a",
      curbA: "#8a948e",
      curbB: "#2c3330",
      line: "#cfd8d3",
      deco: "#3e4b40",
      decoEdge: "#1d2420",
      night: 1
    },
    vulkan: {
      bank: "#8a6a48",
      railA: "#3d3a3a",
      railB: "#ff7a1a",
      sky: 16760458,
      ground: "#b08a5a",
      water: "#2f8fd8",
      sand: "#e9d29a",
      road: "#3d3a3a",
      curbA: "#ff7a1a",
      curbB: "#222222",
      line: "#ffd27a",
      deco: "#2f7d32",
      decoEdge: "#1b4d1e"
    }
  };
  function _0x636ae5() {
    if (_0x2e5f59[_0x27f7f3].id === "dirt-stadium") {
      return globalThis.QuizKartDirtStadium.palette;
    }
    return globalThis.QuizKartN64?.palette(_0x2e5f59[_0x27f7f3].id) || _0x49bf6f[_0x2e5f59[_0x27f7f3].id];
  }
  function _0x598e88(_0x788772, _0x404949, _0x567682) {
    const _0x94e1a8 = (_0x788772 - _0x3838bb / 2) / (_0x3838bb * 0.66);
    const _0x1c1e4d = (_0x404949 - _0x4a856e / 2) / (_0x4a856e * 0.78);
    return _0x94e1a8 * _0x94e1a8 + _0x1c1e4d * _0x1c1e4d < (_0x567682 || 1);
  }
  function _0x6009e() {
    const _0x382a79 = _0x2e5f59[_0x27f7f3];
    const _0x17e5f6 = [];
    if (_0x382a79.cup) {
      return _0x17e5f6;
    }
    let _0x50991a = 7 + _0x27f7f3 * 13;
    const _0x489fc3 = () => {
      _0x50991a = (_0x50991a * 9301 + 49297) % 233280;
      return _0x50991a / 233280;
    };
    for (let _0x2e68a0 = 0; _0x2e68a0 < 2400 && _0x17e5f6.length < 120; _0x2e68a0++) {
      const _0x348f52 = 30 + _0x489fc3() * (_0x3838bb - 60);
      const _0x5cd04a = 30 + _0x489fc3() * (_0x4a856e - 60);
      const _0x79ed3b = 10 + _0x489fc3() * 14;
      const _0xcaabb4 = _0x489fc3();
      const _0x69baa6 = _0x11c7de(_0x348f52, _0x5cd04a, null);
      if (_0x69baa6.d < _0x13f1a1 / 2 + 45) {
        continue;
      }
      if (_0x1fe3a6.sc && (_0x1b3f91(_0x348f52, _0x5cd04a)?.d ?? Infinity) < _0x385d10 / 2 + 60) {
        continue;
      }
      if (_0x1fe3a6.rails.some(_0x49796a => Math.abs((_0x348f52 - _0x49796a.x) * _0x49796a.dy - (_0x5cd04a - _0x49796a.y) * _0x49796a.dx) < 60 && Math.abs((_0x348f52 - _0x49796a.x) * _0x49796a.dx + (_0x5cd04a - _0x49796a.y) * _0x49796a.dy) < _0x49796a.L + 40)) {
        continue;
      }
      if (_0x393524(_0x348f52, _0x5cd04a, 40)) {
        continue;
      }
      {
        const _0x526351 = _0x1fe3a6.pts[_0x69baa6.i];
        if (_0x526351.z & _0x174e47 && _0x69baa6.d < 380 || _0x526351.h > 8 && _0x69baa6.d < _0x13f1a1 / 2 + 30 + _0x526351.h * 2.4) {
          continue;
        }
      }
      if (_0x382a79.textPos && Math.abs(_0x348f52 - _0x382a79.textPos[0]) < 290 && Math.abs(_0x5cd04a - _0x382a79.textPos[1]) < 80) {
        continue;
      }
      if (_0x382a79.volcano && Math.hypot(_0x348f52 - _0x382a79.volcano[0], _0x5cd04a - _0x382a79.volcano[1]) < 210) {
        continue;
      }
      if (_0x636ae5().water && !_0x598e88(_0x348f52, _0x5cd04a, 0.85)) {
        continue;
      }
      _0x17e5f6.push({
        x: _0x348f52,
        y: _0x5cd04a,
        s: _0x79ed3b,
        k: _0xcaabb4
      });
    }
    return _0x17e5f6;
  }
  let _0x3da479 = null;
  let _0x907f24 = 0;
  let _0x3c5c70 = [];
  let _0x5a14bd = [];
  let _0x300f05 = [];
  let _0x34771e = [];
  function _0x5d189e(_0x5d2acd) {
    const _0x5b70f1 = _0x1fe3a6.pts;
    const _0x3a15dc = _0x1fe3a6.N;
    const _0x5b3663 = [];
    let _0x3bf1f5 = -1;
    for (let _0x7b6aa = 0; _0x7b6aa <= _0x3a15dc; _0x7b6aa++) {
      const _0x1cabe1 = _0x7b6aa < _0x3a15dc && _0x5b70f1[_0x7b6aa].z & _0x5d2acd;
      if (_0x1cabe1 && _0x3bf1f5 < 0) {
        _0x3bf1f5 = _0x7b6aa;
      }
      if (!_0x1cabe1 && _0x3bf1f5 >= 0) {
        _0x5b3663.push([_0x3bf1f5, _0x7b6aa - 1]);
        _0x3bf1f5 = -1;
      }
    }
    return _0x5b3663;
  }
  function _0x4ef6ae() {
    const _0x59ecd9 = _0x2e5f59[_0x27f7f3];
    const _0x46ebed = [];
    for (const _0x2c1c5f of _0x59ecd9.feats || []) {
      if (_0x2c1c5f.t !== "bridge") {
        continue;
      }
      const _0x1b388b = Math.round(_0x2c1c5f.c * _0x1fe3a6.N) % _0x1fe3a6.N;
      const _0x10a04b = _0x1fe3a6.pts[_0x1b388b];
      const _0x1f84ee = [];
      for (const _0x2ed3c6 of [-1, 1]) {
        let _0x59f131 = _0x13f1a1 / 2 + 60;
        for (let _0x298e8f = _0x13f1a1 / 2 + 60; _0x298e8f <= 1300; _0x298e8f += 20) {
          const _0x5ef3ba = _0x10a04b.x + _0x10a04b.nx * _0x2ed3c6 * _0x298e8f;
          const _0x4833e7 = _0x10a04b.y + _0x10a04b.ny * _0x2ed3c6 * _0x298e8f;
          if (_0x5ef3ba < 60 || _0x4833e7 < 60 || _0x5ef3ba > _0x3838bb - 60 || _0x4833e7 > _0x4a856e - 60) {
            break;
          }
          if (_0x440c18(_0x5ef3ba, _0x4833e7, _0x1b388b) < _0x13f1a1 / 2 + 170) {
            break;
          }
          _0x59f131 = _0x298e8f;
        }
        _0x1f84ee.push({
          x: _0x10a04b.x + _0x10a04b.nx * _0x2ed3c6 * _0x59f131,
          y: _0x10a04b.y + _0x10a04b.ny * _0x2ed3c6 * _0x59f131,
          L: _0x59f131
        });
      }
      const _0x2689d8 = 150;
      const _0x2ac6f3 = _0x1f84ee[0].L >= _0x1f84ee[1].L ? _0x1f84ee[0] : _0x1f84ee[1];
      let _0x29dd2a = null;
      if (_0x2c1c5f.lake) {
        const _0x234ce7 = Math.max(90, Math.min(320, _0x11c7de(_0x2ac6f3.x, _0x2ac6f3.y, null).d - _0x13f1a1 / 2 - 45));
        _0x29dd2a = {
          x: _0x2ac6f3.x,
          y: _0x2ac6f3.y,
          r: _0x234ce7
        };
      }
      _0x46ebed.push({
        a: _0x1f84ee[0],
        b: _0x1f84ee[1],
        w: _0x2689d8,
        lake: _0x29dd2a,
        color: _0x2c1c5f.water,
        lava: !!_0x2c1c5f.lava
      });
    }
    return _0x46ebed;
  }
  function _0x440c18(_0x2db5d1, _0x370c29, _0x51a55c) {
    const _0x42f8b6 = _0x1fe3a6.pts;
    const _0x490e1b = _0x1fe3a6.N;
    let _0x1d878f = Infinity;
    for (let _0x405880 = 0; _0x405880 < _0x490e1b; _0x405880 += 2) {
      const _0x60ebb = Math.min(Math.abs(_0x405880 - _0x51a55c), _0x490e1b - Math.abs(_0x405880 - _0x51a55c));
      if (_0x60ebb < 40) {
        continue;
      }
      const _0x250998 = (_0x42f8b6[_0x405880].x - _0x2db5d1) ** 2 + (_0x42f8b6[_0x405880].y - _0x370c29) ** 2;
      if (_0x250998 < _0x1d878f) {
        _0x1d878f = _0x250998;
      }
    }
    return Math.sqrt(_0x1d878f);
  }
  function _0x393524(_0x18d7ea, _0x15e0f9, _0x4fa3e2) {
    for (const _0x52db5f of _0x300f05) {
      const _0x31ab94 = _0x52db5f.b.x - _0x52db5f.a.x;
      const _0x23e7a4 = _0x52db5f.b.y - _0x52db5f.a.y;
      const _0x218e6f = _0x31ab94 * _0x31ab94 + _0x23e7a4 * _0x23e7a4 || 1;
      const _0x493ee1 = Math.max(0, Math.min(1, ((_0x18d7ea - _0x52db5f.a.x) * _0x31ab94 + (_0x15e0f9 - _0x52db5f.a.y) * _0x23e7a4) / _0x218e6f));
      if (Math.hypot(_0x18d7ea - (_0x52db5f.a.x + _0x31ab94 * _0x493ee1), _0x15e0f9 - (_0x52db5f.a.y + _0x23e7a4 * _0x493ee1)) < _0x52db5f.w / 2 + _0x4fa3e2) {
        return true;
      }
      if (_0x52db5f.lake && Math.hypot(_0x18d7ea - _0x52db5f.lake.x, _0x15e0f9 - _0x52db5f.lake.y) < _0x52db5f.lake.r + _0x4fa3e2) {
        return true;
      }
    }
    return false;
  }
  function _0x3b0dae() {
    _0x300f05 = _0x4ef6ae();
    _0x34771e = _0x5d189e(_0x174e47);
    _0x3c5c70 = _0x6009e();
    _0x5a14bd = _0x968e7a();
    _0x3da479 = null;
  }
  _0x3b0dae();
  _0x317400 = () => {
    _0x3b0dae();
  };
  function _0x5ca6d1(_0x420d9f) {
    _0x907f24 = _0x420d9f;
    _0x3da479 = document.createElement("canvas");
    _0x3da479.width = Math.ceil(_0x3838bb * _0x420d9f);
    _0x3da479.height = Math.ceil(_0x4a856e * _0x420d9f);
    const _0x1cf0b1 = _0x3da479.getContext("2d");
    _0x1cf0b1.scale(_0x420d9f, _0x420d9f);
    const _0x590cd2 = _0x636ae5();
    const _0x41df03 = _0x2e5f59[_0x27f7f3];
    if (_0x590cd2.water) {
      _0x1cf0b1.fillStyle = _0x590cd2.water;
      _0x1cf0b1.fillRect(0, 0, _0x3838bb, _0x4a856e);
      _0x1cf0b1.beginPath();
      _0x1cf0b1.ellipse(_0x3838bb / 2, _0x4a856e / 2, _0x3838bb * 0.66 + 40, _0x4a856e * 0.78 + 40, 0, 0, Math.PI * 2);
      _0x1cf0b1.fillStyle = _0x590cd2.sand;
      _0x1cf0b1.fill();
      _0x1cf0b1.beginPath();
      _0x1cf0b1.ellipse(_0x3838bb / 2, _0x4a856e / 2, _0x3838bb * 0.66, _0x4a856e * 0.78, 0, 0, Math.PI * 2);
      _0x1cf0b1.fillStyle = _0x590cd2.ground;
      _0x1cf0b1.fill();
    } else {
      _0x1cf0b1.fillStyle = _0x590cd2.ground;
      _0x1cf0b1.fillRect(0, 0, _0x3838bb, _0x4a856e);
    }
    globalThis.QuizKartN64?.mainGap2D?.(_0x1cf0b1, _0x1fe3a6, _0x13f1a1, true);
    globalThis.QuizKartN64?.decorate2D(_0x1cf0b1, _0x41df03.id, _0x1fe3a6.scs);
    for (const _0x55264e of _0x3c5c70) {
      if (_0x590cd2.snow) {
        if (_0x55264e.k < 0.3) {
          _0x1cf0b1.save();
          _0x1cf0b1.translate(_0x55264e.x, _0x55264e.y);
          _0x1cf0b1.rotate((_0x55264e.k - 0.15) * 2);
          _0x1cf0b1.beginPath();
          _0x1cf0b1.moveTo(-6, _0x55264e.s);
          _0x1cf0b1.lineTo(-6, -_0x55264e.s * 0.5);
          _0x1cf0b1.arc(4, -_0x55264e.s * 0.5, 10, Math.PI, 0);
          _0x1cf0b1.lineWidth = 9;
          _0x1cf0b1.strokeStyle = "#fff";
          _0x1cf0b1.lineCap = "round";
          _0x1cf0b1.stroke();
          _0x1cf0b1.setLineDash([7, 7]);
          _0x1cf0b1.strokeStyle = "#d93a3a";
          _0x1cf0b1.stroke();
          _0x1cf0b1.setLineDash([]);
          _0x1cf0b1.restore();
          continue;
        }
        _0x1cf0b1.beginPath();
        for (let _0x497f65 = 0; _0x497f65 < 8; _0x497f65++) {
          const _0x1f2c7e = _0x497f65 / 8 * Math.PI * 2;
          const _0x100de8 = _0x497f65 % 2 ? _0x55264e.s * 0.55 : _0x55264e.s;
          _0x1cf0b1.lineTo(_0x55264e.x + Math.cos(_0x1f2c7e) * _0x100de8, _0x55264e.y + Math.sin(_0x1f2c7e) * _0x100de8);
        }
        _0x1cf0b1.closePath();
        _0x1cf0b1.fillStyle = _0x590cd2.deco;
        _0x1cf0b1.fill();
        _0x1cf0b1.lineWidth = 3;
        _0x1cf0b1.strokeStyle = _0x590cd2.decoEdge;
        _0x1cf0b1.stroke();
        for (let _0x4c6148 = 0; _0x4c6148 < 3; _0x4c6148++) {
          _0x1cf0b1.beginPath();
          _0x1cf0b1.arc(_0x55264e.x + Math.cos(_0x4c6148 * 2.1 + _0x55264e.k * 9) * _0x55264e.s * 0.45, _0x55264e.y + Math.sin(_0x4c6148 * 2.1 + _0x55264e.k * 9) * _0x55264e.s * 0.45, 4, 0, Math.PI * 2);
          _0x1cf0b1.fillStyle = ["#d93a3a", "#ffd23f", "#378ADD"][_0x4c6148];
          _0x1cf0b1.fill();
        }
        continue;
      }
      if (_0x590cd2.night && _0x55264e.k < 0.5) {
        _0x1cf0b1.save();
        _0x1cf0b1.translate(_0x55264e.x, _0x55264e.y);
        _0x1cf0b1.rotate((_0x55264e.k - 0.25) * 0.6);
        _0x1cf0b1.beginPath();
        _0x1cf0b1.moveTo(-_0x55264e.s * 0.7, _0x55264e.s);
        _0x1cf0b1.lineTo(-_0x55264e.s * 0.7, -_0x55264e.s * 0.3);
        _0x1cf0b1.arc(0, -_0x55264e.s * 0.3, _0x55264e.s * 0.7, Math.PI, 0);
        _0x1cf0b1.lineTo(_0x55264e.s * 0.7, _0x55264e.s);
        _0x1cf0b1.closePath();
        _0x1cf0b1.fillStyle = "#8a948e";
        _0x1cf0b1.fill();
        _0x1cf0b1.lineWidth = 3;
        _0x1cf0b1.strokeStyle = "#1d2420";
        _0x1cf0b1.stroke();
        _0x1cf0b1.beginPath();
        _0x1cf0b1.moveTo(0, -_0x55264e.s * 0.55);
        _0x1cf0b1.lineTo(0, _0x55264e.s * 0.25);
        _0x1cf0b1.moveTo(-_0x55264e.s * 0.3, -_0x55264e.s * 0.2);
        _0x1cf0b1.lineTo(_0x55264e.s * 0.3, -_0x55264e.s * 0.2);
        _0x1cf0b1.lineWidth = 2.5;
        _0x1cf0b1.strokeStyle = "#5a625d";
        _0x1cf0b1.stroke();
        _0x1cf0b1.restore();
        continue;
      }
      _0x1cf0b1.beginPath();
      _0x1cf0b1.arc(_0x55264e.x, _0x55264e.y, _0x55264e.s, 0, Math.PI * 2);
      _0x1cf0b1.fillStyle = _0x590cd2.deco;
      _0x1cf0b1.fill();
      _0x1cf0b1.lineWidth = 3;
      _0x1cf0b1.strokeStyle = _0x590cd2.decoEdge;
      _0x1cf0b1.stroke();
    }
    if (_0x41df03.volcano) {
      _0x1cf0b1.beginPath();
      _0x1cf0b1.arc(_0x41df03.volcano[0], _0x41df03.volcano[1], 150, 0, Math.PI * 2);
      _0x1cf0b1.fillStyle = "#6b4a3a";
      _0x1cf0b1.fill();
      _0x1cf0b1.lineWidth = 6;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x1cf0b1.beginPath();
      _0x1cf0b1.arc(_0x41df03.volcano[0], _0x41df03.volcano[1], 55, 0, Math.PI * 2);
      _0x1cf0b1.fillStyle = "#ff6a1a";
      _0x1cf0b1.fill();
      _0x1cf0b1.lineWidth = 4;
      _0x1cf0b1.stroke();
    }
    _0x1cf0b1.lineJoin = "round";
    _0x1cf0b1.lineCap = "round";
    for (const _0x312f10 of _0x300f05) {
      _0x1cf0b1.beginPath();
      _0x1cf0b1.moveTo(_0x312f10.a.x, _0x312f10.a.y);
      _0x1cf0b1.lineTo(_0x312f10.b.x, _0x312f10.b.y);
      _0x1cf0b1.lineWidth = _0x312f10.w + 12;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      if (_0x312f10.lake) {
        _0x1cf0b1.beginPath();
        _0x1cf0b1.arc(_0x312f10.lake.x, _0x312f10.lake.y, _0x312f10.lake.r + 6, 0, Math.PI * 2);
        _0x1cf0b1.fillStyle = "#222";
        _0x1cf0b1.fill();
      }
      _0x1cf0b1.beginPath();
      _0x1cf0b1.moveTo(_0x312f10.a.x, _0x312f10.a.y);
      _0x1cf0b1.lineTo(_0x312f10.b.x, _0x312f10.b.y);
      _0x1cf0b1.lineWidth = _0x312f10.w;
      _0x1cf0b1.strokeStyle = _0x312f10.color;
      _0x1cf0b1.stroke();
      if (_0x312f10.lake) {
        _0x1cf0b1.beginPath();
        _0x1cf0b1.arc(_0x312f10.lake.x, _0x312f10.lake.y, _0x312f10.lake.r, 0, Math.PI * 2);
        _0x1cf0b1.fillStyle = _0x312f10.color;
        _0x1cf0b1.fill();
      }
    }
    const _0x2e3201 = _0x229943 => {
      _0x229943();
      _0x1cf0b1.lineWidth = _0x13f1a1 + 58;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x229943();
      _0x1cf0b1.lineWidth = _0x13f1a1 + 48;
      _0x1cf0b1.strokeStyle = _0x590cd2.railB || "#ffffff";
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([26, 26]);
      _0x229943();
      _0x1cf0b1.strokeStyle = _0x590cd2.railA || "#E24B4A";
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
      _0x229943();
      _0x1cf0b1.lineWidth = _0x13f1a1 + 24;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x229943();
      _0x1cf0b1.lineWidth = _0x13f1a1 + 16;
      _0x1cf0b1.strokeStyle = _0x590cd2.curbB;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([22, 22]);
      _0x229943();
      _0x1cf0b1.strokeStyle = _0x590cd2.curbA;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
      _0x229943();
      _0x1cf0b1.lineWidth = _0x13f1a1;
      _0x1cf0b1.strokeStyle = _0x590cd2.road;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([18, 16]);
      _0x229943();
      _0x1cf0b1.lineWidth = 3;
      _0x1cf0b1.strokeStyle = _0x590cd2.line;
      _0x1cf0b1.globalAlpha = 0.75;
      _0x1cf0b1.stroke();
      _0x1cf0b1.globalAlpha = 1;
      _0x1cf0b1.setLineDash([]);
    };
    let _0x5b4a1c = null;
    const _0x37cea9 = (_0x28f1a4, _0x54def4) => {
      _0x1cf0b1.beginPath();
      for (let _0x1b5691 = _0x28f1a4; _0x1b5691 <= _0x54def4; _0x1b5691++) {
        const _0x25177e = _0x5b4a1c.pts[_0x1b5691];
        if (_0x1b5691 === _0x28f1a4) {
          _0x1cf0b1.moveTo(_0x25177e.x, _0x25177e.y);
        } else {
          _0x1cf0b1.lineTo(_0x25177e.x, _0x25177e.y);
        }
      }
    };
    for (_0x5b4a1c of _0x1fe3a6.scs || []) {
      if (_0x5b4a1c.airOnly) {
        continue;
      }
      const _0x37bc63 = _0x5b4a1c.W;
      const _0x4f794b = () => _0x37cea9(0, _0x5b4a1c.N - 1);
      _0x4f794b();
      _0x1cf0b1.lineWidth = _0x37bc63 + 58;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x4f794b();
      _0x1cf0b1.lineWidth = _0x37bc63 + 48;
      _0x1cf0b1.strokeStyle = _0x590cd2.railB;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([26, 26]);
      _0x4f794b();
      _0x1cf0b1.strokeStyle = _0x590cd2.railA;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
      _0x4f794b();
      _0x1cf0b1.lineWidth = _0x37bc63 + 24;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x4f794b();
      _0x1cf0b1.lineWidth = _0x37bc63 + 16;
      _0x1cf0b1.strokeStyle = _0x590cd2.curbB;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([22, 22]);
      _0x4f794b();
      _0x1cf0b1.strokeStyle = _0x590cd2.curbA;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
      _0x4f794b();
      _0x1cf0b1.lineWidth = _0x37bc63;
      _0x1cf0b1.strokeStyle = _0x5b4a1c.type === "ice" ? "#bfe6f5" : _0x590cd2.road;
      _0x1cf0b1.stroke();
      if (_0x5b4a1c.type === "ice") {
        _0x1cf0b1.setLineDash([60, 90]);
        _0x4f794b();
        _0x1cf0b1.lineWidth = _0x37bc63 * 0.35;
        _0x1cf0b1.strokeStyle = "rgba(255,255,255,.7)";
        _0x1cf0b1.stroke();
        _0x1cf0b1.setLineDash([]);
      }
    }
    if (_0x1fe3a6.openEdges) {
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = _0x13f1a1;
      _0x1cf0b1.strokeStyle = "#f2b9ff";
      _0x1cf0b1.stroke();
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = _0x13f1a1 - 8;
      _0x1cf0b1.strokeStyle = _0x590cd2.road;
      _0x1cf0b1.stroke();
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = 3;
      _0x1cf0b1.strokeStyle = _0x590cd2.line;
      _0x1cf0b1.setLineDash([18, 16]);
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
    } else {
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = _0x13f1a1 + 58;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = _0x13f1a1 + 48;
      _0x1cf0b1.strokeStyle = _0x590cd2.railB || "#ffffff";
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([26, 26]);
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.strokeStyle = _0x590cd2.railA || "#E24B4A";
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = _0x13f1a1 + 24;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = _0x13f1a1 + 16;
      _0x1cf0b1.strokeStyle = _0x590cd2.curbB;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([22, 22]);
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.strokeStyle = _0x590cd2.curbA;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = _0x13f1a1;
      _0x1cf0b1.strokeStyle = _0x590cd2.road;
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([18, 16]);
      _0x56f267(_0x1cf0b1);
      _0x1cf0b1.lineWidth = 3;
      _0x1cf0b1.strokeStyle = _0x590cd2.line;
      _0x1cf0b1.globalAlpha = 0.75;
      _0x1cf0b1.stroke();
      _0x1cf0b1.globalAlpha = 1;
      _0x1cf0b1.setLineDash([]);
    }
    for (_0x5b4a1c of _0x1fe3a6.scs || []) {
      if (_0x5b4a1c.airOnly) {
        continue;
      }
      _0x37cea9(0, _0x5b4a1c.joinA ?? _0x5b4a1c.mouthA + 3);
      _0x1cf0b1.lineWidth = _0x5b4a1c.W;
      _0x1cf0b1.strokeStyle = _0x5b4a1c.type === "ice" ? "#bfe6f5" : _0x590cd2.road;
      _0x1cf0b1.lineCap = "butt";
      _0x1cf0b1.stroke();
      _0x37cea9(_0x5b4a1c.joinB ?? _0x5b4a1c.mouthB - 3, _0x5b4a1c.N - 1);
      _0x1cf0b1.stroke();
      _0x1cf0b1.lineCap = "round";
      const _0x1f448a = (_0x3626e0, _0x2ffc4d, _0x8db68a, _0x22a71f) => {
        const _0x2d0d7c = _0x5b4a1c.pts[_0x3626e0];
        const _0x276bef = _0x5b4a1c.pts[_0x2ffc4d];
        _0x1cf0b1.beginPath();
        _0x1cf0b1.moveTo(_0x2d0d7c.x + _0x2d0d7c.nx * _0x8db68a, _0x2d0d7c.y + _0x2d0d7c.ny * _0x8db68a);
        _0x1cf0b1.lineTo(_0x276bef.x + _0x276bef.nx * _0x22a71f, _0x276bef.y + _0x276bef.ny * _0x22a71f);
        _0x1cf0b1.lineTo(_0x276bef.x - _0x276bef.nx * _0x22a71f, _0x276bef.y - _0x276bef.ny * _0x22a71f);
        _0x1cf0b1.lineTo(_0x2d0d7c.x - _0x2d0d7c.nx * _0x8db68a, _0x2d0d7c.y - _0x2d0d7c.ny * _0x8db68a);
        _0x1cf0b1.closePath();
      };
      const _0x22392b = _0x5b4a1c.W / 2;
      if (_0x5b4a1c.rampI0 < 0) {
        continue;
      }
      _0x1f448a(_0x5b4a1c.rampI0, _0x5b4a1c.lipI, _0x22392b, _0x22392b);
      _0x1cf0b1.fillStyle = "#7a5634";
      _0x1cf0b1.fill();
      _0x1cf0b1.lineWidth = 4;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      for (let _0x219755 = _0x5b4a1c.rampI0 + 2; _0x219755 < _0x5b4a1c.lipI; _0x219755 += 2) {
        const _0x5d8afe = _0x5b4a1c.pts[_0x219755];
        _0x1cf0b1.beginPath();
        _0x1cf0b1.moveTo(_0x5d8afe.x + _0x5d8afe.nx * _0x22392b, _0x5d8afe.y + _0x5d8afe.ny * _0x22392b);
        _0x1cf0b1.lineTo(_0x5d8afe.x - _0x5d8afe.nx * _0x22392b, _0x5d8afe.y - _0x5d8afe.ny * _0x22392b);
        _0x1cf0b1.lineWidth = 2;
        _0x1cf0b1.strokeStyle = "#5a3d22";
        _0x1cf0b1.stroke();
      }
      _0x1f448a(_0x5b4a1c.lipI - 1, _0x5b4a1c.lipI, _0x22392b, _0x22392b);
      _0x1cf0b1.fillStyle = "#FAC775";
      _0x1cf0b1.fill();
      _0x1f448a(_0x5b4a1c.lipI, _0x5b4a1c.holeEnd, _0x22392b + 14, _0x22392b + 14);
      _0x1cf0b1.fillStyle = "#0c0f0e";
      _0x1cf0b1.fill();
      _0x1cf0b1.lineWidth = 5;
      _0x1cf0b1.strokeStyle = "#3a2a1a";
      _0x1cf0b1.stroke();
      _0x1f448a(_0x5b4a1c.lipI + 2, _0x5b4a1c.holeEnd - 2, _0x22392b - 12, _0x22392b - 12);
      _0x1cf0b1.fillStyle = "#000";
      _0x1cf0b1.fill();
    }
    for (const [_0x3e9710, _0x3fcbb8] of _0x5d189e(_0x1fbae9)) {
      const _0x19c924 = _0x1fe3a6.pts;
      let _0x1a72d0 = _0x3e9710;
      let _0x1d3614 = _0x3fcbb8;
      while (_0x1a72d0 < _0x1d3614 && _0x19c924[_0x1a72d0].h < 60) {
        _0x1a72d0++;
      }
      while (_0x1d3614 > _0x1a72d0 && _0x19c924[_0x1d3614].h < 60) {
        _0x1d3614--;
      }
      if (_0x1d3614 <= _0x1a72d0) {
        continue;
      }
      _0x1cf0b1.save();
      _0x1cf0b1.translate(16, 22);
      _0x1abd1e(_0x1cf0b1, _0x1a72d0, _0x1d3614);
      _0x1cf0b1.lineWidth = _0x13f1a1 + 60;
      _0x1cf0b1.strokeStyle = "rgba(0,0,0,.28)";
      _0x1cf0b1.stroke();
      _0x1cf0b1.restore();
      _0x2e3201(() => _0x1abd1e(_0x1cf0b1, _0x1a72d0, _0x1d3614));
    }
    for (const [_0x5bf033, _0x24daa3] of _0x34771e) {
      _0x1abd1e(_0x1cf0b1, _0x5bf033, _0x24daa3);
      _0x1cf0b1.lineWidth = _0x13f1a1 + 150;
      _0x1cf0b1.strokeStyle = _0x41df03.id === "candy" ? "rgba(214,120,170,.55)" : _0x41df03.id === "vulkan" ? "rgba(90,60,45,.6)" : _0x41df03.id === "grusel" ? _0x1fe3a6.pts[_0x5bf033].h < -20 ? "rgba(12,16,14,.7)" : "rgba(70,90,72,.6)" : "rgba(60,120,40,.55)";
      _0x1cf0b1.stroke();
      _0x1abd1e(_0x1cf0b1, _0x5bf033, _0x24daa3);
      _0x1cf0b1.lineWidth = _0x13f1a1 - 6;
      _0x1cf0b1.strokeStyle = "rgba(40,30,25,.3)";
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([22, 16]);
      _0x1cf0b1.lineWidth = 6;
      _0x1cf0b1.strokeStyle = "rgba(255,255,255,.95)";
      _0x1cf0b1.lineCap = "butt";
      for (const _0x45ec4d of [-1, 1]) {
        _0x1cf0b1.beginPath();
        for (let _0x2ad84c = _0x5bf033; _0x2ad84c <= _0x24daa3; _0x2ad84c++) {
          const _0x3241a2 = _0x1fe3a6.pts[_0x2ad84c];
          const _0x1917a6 = _0x3241a2.x + _0x3241a2.nx * _0x45ec4d * (_0x13f1a1 / 2 + 4);
          const _0x3bce90 = _0x3241a2.y + _0x3241a2.ny * _0x45ec4d * (_0x13f1a1 / 2 + 4);
          if (_0x2ad84c === _0x5bf033) {
            _0x1cf0b1.moveTo(_0x1917a6, _0x3bce90);
          } else {
            _0x1cf0b1.lineTo(_0x1917a6, _0x3bce90);
          }
        }
        _0x1cf0b1.stroke();
      }
      _0x1cf0b1.setLineDash([]);
      _0x1cf0b1.lineCap = "round";
    }
    const _0x454f39 = _0x788aa6();
    if (_0x454f39) {
      const _0x273c84 = _0x1fe3a6.pts;
      _0x1cf0b1.save();
      _0x1cf0b1.beginPath();
      _0x1cf0b1.arc(_0x454f39.cx, _0x454f39.cy, _0x454f39.r, 0, Math.PI * 2);
      _0x1cf0b1.fillStyle = "#ffffff";
      _0x1cf0b1.fill();
      _0x1cf0b1.clip();
      for (let _0x7c2ee1 = -8; _0x7c2ee1 <= 8; _0x7c2ee1++) {
        _0x1cf0b1.beginPath();
        _0x1cf0b1.moveTo(_0x454f39.cx - _0x454f39.r + _0x7c2ee1 * 40, _0x454f39.cy - _0x454f39.r);
        _0x1cf0b1.lineTo(_0x454f39.cx - _0x454f39.r + _0x7c2ee1 * 40 + _0x454f39.r * 2, _0x454f39.cy + _0x454f39.r);
        _0x1cf0b1.lineWidth = 18;
        _0x1cf0b1.strokeStyle = "#d93a3a";
        _0x1cf0b1.stroke();
      }
      _0x1cf0b1.restore();
      _0x1cf0b1.beginPath();
      _0x1cf0b1.arc(_0x454f39.cx, _0x454f39.cy, _0x454f39.r, 0, Math.PI * 2);
      _0x1cf0b1.lineWidth = 6;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x1cf0b1.font = "60px sans-serif";
      _0x1cf0b1.textAlign = "center";
      _0x1cf0b1.textBaseline = "middle";
      _0x1cf0b1.fillText("⭐", _0x454f39.cx, _0x454f39.cy);
      const _0x4d1c30 = _0x454f39.top;
      const _0x46094b = Math.max(0, _0x4d1c30 - Math.round(_0x454f39.loopN * 0.55));
      _0x1cf0b1.lineCap = "butt";
      _0x2e3201(() => _0x1abd1e(_0x1cf0b1, _0x46094b, _0x4d1c30));
      _0x1cf0b1.lineCap = "round";
      _0x1cf0b1.setLineDash([14, 14]);
      _0x1cf0b1.beginPath();
      for (let _0x1dacce = _0x4d1c30; _0x1dacce <= _0x454f39.land; _0x1dacce++) {
        const _0x5951b8 = _0x273c84[_0x1dacce];
        if (_0x1dacce === _0x4d1c30) {
          _0x1cf0b1.moveTo(_0x5951b8.x, _0x5951b8.y);
        } else {
          _0x1cf0b1.lineTo(_0x5951b8.x, _0x5951b8.y);
        }
      }
      _0x1cf0b1.lineWidth = 6;
      _0x1cf0b1.strokeStyle = "#1c4f2f";
      _0x1cf0b1.stroke();
      _0x1cf0b1.setLineDash([]);
    }
    for (const _0x27c13f of _0x1fe3a6.rails) {
      const _0x1393a2 = {
        x: _0x27c13f.x - _0x27c13f.dx * _0x27c13f.L,
        y: _0x27c13f.y - _0x27c13f.dy * _0x27c13f.L
      };
      const _0x40be9a = {
        x: _0x27c13f.x + _0x27c13f.dx * _0x27c13f.L,
        y: _0x27c13f.y + _0x27c13f.dy * _0x27c13f.L
      };
      for (let _0x2484f1 = -_0x27c13f.L; _0x2484f1 <= _0x27c13f.L; _0x2484f1 += 22) {
        const _0x1a2e45 = _0x27c13f.x + _0x27c13f.dx * _0x2484f1;
        const _0x263398 = _0x27c13f.y + _0x27c13f.dy * _0x2484f1;
        _0x1cf0b1.beginPath();
        _0x1cf0b1.moveTo(_0x1a2e45 - _0x27c13f.dy * 30, _0x263398 + _0x27c13f.dx * 30);
        _0x1cf0b1.lineTo(_0x1a2e45 + _0x27c13f.dy * 30, _0x263398 - _0x27c13f.dx * 30);
        _0x1cf0b1.lineWidth = 8;
        _0x1cf0b1.strokeStyle = "#7a5634";
        _0x1cf0b1.stroke();
      }
      for (const _0xcdb4c9 of [-18, 18]) {
        _0x1cf0b1.beginPath();
        _0x1cf0b1.moveTo(_0x1393a2.x - _0x27c13f.dy * _0xcdb4c9, _0x1393a2.y + _0x27c13f.dx * _0xcdb4c9);
        _0x1cf0b1.lineTo(_0x40be9a.x - _0x27c13f.dy * _0xcdb4c9, _0x40be9a.y + _0x27c13f.dx * _0xcdb4c9);
        _0x1cf0b1.lineWidth = 5;
        _0x1cf0b1.strokeStyle = "#555";
        _0x1cf0b1.stroke();
      }
      for (const _0x2e119e of [-1, 1]) {
        const _0x59cf4b = _0x27c13f.x + _0x27c13f.dx * _0x2e119e * (_0x13f1a1 / 2 + 50) + _0x1fe3a6.pts[_0x27c13f.i].tx * -60 * _0x2e119e;
        const _0x3e41bf = _0x27c13f.y + _0x27c13f.dy * _0x2e119e * (_0x13f1a1 / 2 + 50) + _0x1fe3a6.pts[_0x27c13f.i].ty * -60 * _0x2e119e;
        _0x1cf0b1.save();
        _0x1cf0b1.translate(_0x59cf4b, _0x3e41bf);
        for (const _0x15f604 of [0.8, -0.8]) {
          _0x1cf0b1.save();
          _0x1cf0b1.rotate(_0x15f604);
          _0x173b80(_0x1cf0b1, -26, -5, 52, 10, 3);
          _0x1cf0b1.fillStyle = "#fff";
          _0x1cf0b1.fill();
          _0x1cf0b1.lineWidth = 2;
          _0x1cf0b1.strokeStyle = "#d93a3a";
          _0x1cf0b1.stroke();
          _0x1cf0b1.restore();
        }
        _0x1cf0b1.restore();
      }
    }
    for (const [_0x1eaac3, _0x4b5182] of _0x5d189e(_0x4e619b)) {
      for (const _0x5b9a3c of [-1, 1]) {
        _0x1cf0b1.lineWidth = 24;
        _0x1cf0b1.strokeStyle = "#151a17";
        _0x1cf0b1.beginPath();
        let _0x233049 = false;
        for (let _0x6edb2a = _0x1eaac3; _0x6edb2a <= _0x4b5182; _0x6edb2a++) {
          const _0x48a734 = _0x1fe3a6.pts[_0x6edb2a];
          if (_0x48a734.z & _0x174e47) {
            if (_0x233049) {
              _0x1cf0b1.stroke();
              _0x1cf0b1.beginPath();
              _0x233049 = false;
            }
            continue;
          }
          const _0x43825d = _0x48a734.x + _0x48a734.nx * _0x5b9a3c * (_0x13f1a1 / 2 + 28);
          const _0xacd405 = _0x48a734.y + _0x48a734.ny * _0x5b9a3c * (_0x13f1a1 / 2 + 28);
          if (!_0x233049) {
            _0x1cf0b1.moveTo(_0x43825d, _0xacd405);
            _0x233049 = true;
          } else {
            _0x1cf0b1.lineTo(_0x43825d, _0xacd405);
          }
        }
        _0x1cf0b1.lineWidth = 24;
        _0x1cf0b1.strokeStyle = "#151a17";
        _0x1cf0b1.stroke();
      }
    }
    if (_0x5d189e(_0x4e619b).length) {
      const _0x23d95b = _0x1fe3a6.pts;
      const _0x271308 = _0x1fe3a6.N;
      for (const [_0xf7d6c1, _0x1c7ebe] of _0x5d189e(_0x39245e)) {
        if (_0x23d95b[_0xf7d6c1].h < -20) {
          continue;
        }
        const _0x4783f6 = Math.max(0, _0xf7d6c1 - 30);
        const _0xcc34f3 = Math.min(_0x271308 - 1, _0x1c7ebe + 30);
        _0x1cf0b1.lineCap = "butt";
        _0x2e3201(() => _0x1abd1e(_0x1cf0b1, _0x4783f6, _0xcc34f3));
        _0x1cf0b1.lineCap = "round";
      }
    }
    globalThis.QuizKartN64?.mainGap2D?.(_0x1cf0b1, _0x1fe3a6, _0x13f1a1, false);
    for (const _0x3ec54c of _0x1fe3a6.kickers || []) {
      _0x1cf0b1.save();
      _0x1cf0b1.translate(_0x3ec54c.x - _0x3ec54c.tx * _0x54f9f9 / 2, _0x3ec54c.y - _0x3ec54c.ty * _0x54f9f9 / 2);
      _0x1cf0b1.rotate(_0x3ec54c.ang);
      _0x173b80(_0x1cf0b1, -_0x54f9f9 / 2, -_0x13f1a1 / 2, _0x54f9f9, _0x13f1a1, 6);
      _0x1cf0b1.fillStyle = "#EF9F27";
      _0x1cf0b1.fill();
      _0x1cf0b1.lineWidth = 4;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.stroke();
      _0x1cf0b1.fillStyle = "#222";
      _0x1cf0b1.fillRect(_0x54f9f9 / 2 - 8, -_0x13f1a1 / 2, 8, _0x13f1a1);
      _0x1cf0b1.beginPath();
      for (const _0x226c45 of [-60, -20, 20, 60]) {
        _0x1cf0b1.moveTo(-15, _0x226c45 - 16);
        _0x1cf0b1.lineTo(12, _0x226c45);
        _0x1cf0b1.lineTo(-15, _0x226c45 + 16);
      }
      _0x1cf0b1.lineWidth = 6;
      _0x1cf0b1.lineJoin = "round";
      _0x1cf0b1.stroke();
      _0x1cf0b1.restore();
    }
    for (const _0x188eec of _0x1fe3a6.pads) {
      _0x1cf0b1.save();
      _0x1cf0b1.translate(_0x188eec.x, _0x188eec.y);
      _0x1cf0b1.rotate(_0x188eec.ang);
      _0x173b80(_0x1cf0b1, -_0x188eec.hl, -_0x188eec.hw, _0x188eec.hl * 2, _0x188eec.hw * 2, 8);
      _0x1cf0b1.fillStyle = "#7ff0ff";
      _0x1cf0b1.fill();
      _0x1cf0b1.lineWidth = 4;
      _0x1cf0b1.strokeStyle = "#1d6f7a";
      _0x1cf0b1.stroke();
      _0x1cf0b1.beginPath();
      for (const _0x4090e1 of [-24, 0, 24]) {
        _0x1cf0b1.moveTo(_0x4090e1 - 10, -_0x188eec.hw * 0.6);
        _0x1cf0b1.lineTo(_0x4090e1 + 10, 0);
        _0x1cf0b1.lineTo(_0x4090e1 - 10, _0x188eec.hw * 0.6);
      }
      _0x1cf0b1.lineWidth = 7;
      _0x1cf0b1.lineJoin = "round";
      _0x1cf0b1.strokeStyle = "#1d6f7a";
      _0x1cf0b1.stroke();
      _0x1cf0b1.restore();
    }
    _0x1cf0b1.save();
    _0x1cf0b1.strokeStyle = "rgba(255,255,255,.85)";
    _0x1cf0b1.lineWidth = 4;
    for (let _0x1be3f3 = 0; _0x1be3f3 < _0xa42843; _0x1be3f3++) {
      const _0x202d80 = _0x1404e9(_0x1be3f3);
      _0x1cf0b1.save();
      _0x1cf0b1.translate(_0x202d80.x, _0x202d80.y);
      _0x1cf0b1.rotate(_0x202d80.p.ang);
      _0x1cf0b1.strokeRect(-20, -18, 40, 36);
      _0x1cf0b1.restore();
    }
    _0x1cf0b1.restore();
    if (_0x1fe3a6.train) {
      globalThis.QuizKartKalimariTrain.rails2D(_0x1cf0b1);
    }
    const _0x8167e2 = _0x1fe3a6.pts[0];
    _0x1cf0b1.save();
    _0x1cf0b1.translate(_0x8167e2.x, _0x8167e2.y);
    _0x1cf0b1.rotate(_0x8167e2.ang);
    const _0x2d5672 = 8;
    const _0x48e660 = _0x13f1a1 / _0x2d5672;
    for (let _0x1101ef = 0; _0x1101ef < _0x2d5672; _0x1101ef++) {
      for (let _0x53cbc8 = 0; _0x53cbc8 < 2; _0x53cbc8++) {
        _0x1cf0b1.fillStyle = (_0x1101ef + _0x53cbc8) % 2 ? "#fff" : "#222";
        _0x1cf0b1.fillRect(-_0x48e660 + _0x53cbc8 * _0x48e660, -_0x13f1a1 / 2 + _0x1101ef * _0x48e660, _0x48e660, _0x48e660);
      }
    }
    _0x1cf0b1.restore();
    if (_0x41df03.text) {
      _0x1cf0b1.font = "900 64px Trebuchet MS, Arial";
      _0x1cf0b1.textAlign = "center";
      _0x1cf0b1.textBaseline = "middle";
      _0x1cf0b1.lineWidth = 10;
      _0x1cf0b1.strokeStyle = "#222";
      _0x1cf0b1.strokeText(_0x41df03.text, _0x41df03.textPos[0], _0x41df03.textPos[1]);
      _0x1cf0b1.fillStyle = "#fff";
      _0x1cf0b1.fillText(_0x41df03.text, _0x41df03.textPos[0], _0x41df03.textPos[1]);
    }
  }
  function _0x1cbe41(_0x210db3, _0x5ade6f, _0x19b051, _0x17f94a, _0x3593c6, _0x1b8911) {
    const [, _0x5e26af, _0x362a8a, _0x64be1e, _0x501490, _0x113d60] = _0x5ade6f;
    _0x210db3.save();
    _0x210db3.translate(_0x5e26af, _0x362a8a);
    if (_0x1b8911 && _0x1b8911 !== 1) {
      _0x210db3.scale(_0x1b8911, _0x1b8911);
    }
    if (_0x501490 === 8) {
      const _0x3e2a0e = _0x5ade6f[9] || 0;
      if (_0x3e2a0e > _0x29478e / 2) {
        const _0x288ed3 = Math.max(0.05, (_0x3e2a0e - _0x29478e / 2) / (_0x29478e / 2));
        _0x210db3.rotate((1 - _0x288ed3) * 6);
        _0x210db3.scale(_0x288ed3, _0x288ed3);
      } else if (Math.floor(_0x3593c6 * 8) % 2) {
        _0x210db3.globalAlpha = 0.35;
      }
    }
    if (_0x113d60 & 512 || _0x5ade6f[17] > 0 || (_0x5ade6f[19] || 0) > 3 || !(_0x113d60 & 256) && _0x5ade6f[14] != null && _0x1fe3a6.pts[_0x5ade6f[14] | 0] && _0x1fe3a6.pts[_0x5ade6f[14] | 0].z & _0x569641) {
      _0x210db3.beginPath();
      _0x210db3.ellipse(10, 14, 22, 14, 0, 0, Math.PI * 2);
      _0x210db3.fillStyle = "rgba(0,0,0,.35)";
      _0x210db3.fill();
      _0x210db3.scale(1.3, 1.3);
    }
    if (_0x17f94a) {
      _0x210db3.beginPath();
      _0x210db3.arc(0, 0, 30 + Math.sin(_0x3593c6 * 6) * 3, 0, Math.PI * 2);
      _0x210db3.fillStyle = "rgba(250,199,117,.6)";
      _0x210db3.fill();
      _0x210db3.lineWidth = 3;
      _0x210db3.strokeStyle = "#222";
      _0x210db3.stroke();
    }
    _0x210db3.save();
    _0x210db3.rotate(_0x501490 === 3 ? _0x64be1e + _0x3593c6 * 14 : _0x64be1e);
    if (_0x5ade6f[16]) {
      _0x210db3.rotate(_0x5ade6f[16]);
    }
    if (_0x5ade6f[15]) {
      const _0x3514e2 = Math.cos(_0x5ade6f[15]);
      _0x210db3.scale((_0x3514e2 < 0 ? -1 : 1) * Math.max(0.15, Math.abs(_0x3514e2)), 1);
    }
    if (_0x113d60 & 32) {
      _0x210db3.scale(2, 2);
    }
    if (_0x113d60 & 128) {
      _0x210db3.beginPath();
      _0x210db3.arc(0, 0, 34 + Math.sin(_0x3593c6 * 10) * 4, 0, Math.PI * 2);
      _0x210db3.fillStyle = "rgba(255,210,63,.45)";
      _0x210db3.fill();
      _0x210db3.beginPath();
      _0x210db3.moveTo(-6, -30);
      _0x210db3.lineTo(8, -12);
      _0x210db3.lineTo(8, 12);
      _0x210db3.lineTo(-6, 30);
      _0x210db3.lineTo(-14, 10);
      _0x210db3.lineTo(-14, -10);
      _0x210db3.closePath();
      _0x210db3.fillStyle = "#FFD23F";
      _0x210db3.fill();
      _0x210db3.lineWidth = 2.5;
      _0x210db3.strokeStyle = "#222";
      _0x210db3.stroke();
    }
    if (_0x113d60 & 4) {
      _0x173b80(_0x210db3, 0, -6, 34, 12, 4);
      _0x210db3.fillStyle = "#444";
      _0x210db3.fill();
      _0x210db3.lineWidth = 2.5;
      _0x210db3.strokeStyle = "#222";
      _0x210db3.stroke();
      _0x210db3.fillStyle = "#EF9F27";
      _0x210db3.fillRect(28, -6, 5, 12);
    }
    if (_0x501490 === 6) {
      _0x210db3.scale(1.35, 1.35);
      _0x210db3.globalAlpha = 0.55;
    }
    if (_0x113d60 & 1) {
      _0x210db3.beginPath();
      _0x210db3.moveTo(-18, -8);
      _0x210db3.lineTo(-36 - Math.random() * 10, 0);
      _0x210db3.lineTo(-18, 8);
      _0x210db3.closePath();
      _0x210db3.fillStyle = Math.floor(_0x3593c6 * 20) % 2 ? "#FAC775" : "#EF9F27";
      _0x210db3.fill();
      _0x210db3.lineWidth = 2;
      _0x210db3.strokeStyle = "#222";
      _0x210db3.stroke();
    }
    if (!_0x17f94a || !!(_0x113d60 & 128) || !globalThis.QuizKartGarage?.draw2D(_0x210db3)) {
      _0x210db3.beginPath();
      _0x210db3.ellipse(2, 3, 21, 14, 0, 0, Math.PI * 2);
      _0x210db3.fillStyle = "rgba(0,0,0,.2)";
      _0x210db3.fill();
      _0x210db3.fillStyle = "#222";
      _0x210db3.fillRect(-15, -15, 10, 6);
      _0x210db3.fillRect(6, -15, 10, 6);
      _0x210db3.fillRect(-15, 9, 10, 6);
      _0x210db3.fillRect(6, 9, 10, 6);
      _0x173b80(_0x210db3, -18, -11, 36, 22, 7);
      _0x210db3.fillStyle = _0x19b051 ? _0x19b051.color : "#ccc";
      _0x210db3.fill();
      _0x210db3.lineWidth = 3;
      _0x210db3.strokeStyle = "#222";
      _0x210db3.stroke();
      _0x173b80(_0x210db3, 9, -6, 7, 12, 3);
      _0x210db3.fillStyle = "#fff";
      _0x210db3.fill();
      _0x210db3.lineWidth = 2;
      _0x210db3.stroke();
      _0x210db3.beginPath();
      _0x210db3.arc(-3, 0, 6.5, 0, Math.PI * 2);
      _0x210db3.fillStyle = "#fff";
      _0x210db3.fill();
      _0x210db3.lineWidth = 2.5;
      _0x210db3.stroke();
      _0x210db3.beginPath();
      _0x210db3.arc(-1, 0, 3, -1.2, 1.2);
      _0x210db3.lineWidth = 3;
      _0x210db3.strokeStyle = "#378ADD";
      _0x210db3.stroke();
    }
    if (_0x501490 === 4) {
      _0x173b80(_0x210db3, -25, -18, 50, 36, 8);
      _0x210db3.fillStyle = "rgba(181,228,255,.82)";
      _0x210db3.fill();
      _0x210db3.lineWidth = 3;
      _0x210db3.strokeStyle = "#fff";
      _0x210db3.stroke();
      _0x210db3.beginPath();
      _0x210db3.moveTo(-15, -10);
      _0x210db3.lineTo(-5, -2);
      _0x210db3.moveTo(8, -12);
      _0x210db3.lineTo(14, -4);
      _0x210db3.lineWidth = 2;
      _0x210db3.stroke();
    }
    if (_0x113d60 & 2) {
      _0x210db3.fillStyle = "#4a3320";
      for (let _0x788e84 = 0; _0x788e84 < 3; _0x788e84++) {
        _0x210db3.beginPath();
        _0x210db3.arc(-22 - _0x788e84 * 6, (_0x788e84 - 1) * 8, 3, 0, Math.PI * 2);
        _0x210db3.fill();
      }
    }
    _0x210db3.globalAlpha = 1;
    _0x210db3.restore();
    _0x210db3.textAlign = "center";
    _0x210db3.textBaseline = "middle";
    if (_0x501490 >= 1 && _0x501490 !== 3 && _0x501490 !== 4) {
      _0x210db3.font = "26px sans-serif";
      _0x210db3.fillText({
        1: "❓",
        2: "🔧",
        5: "🏁",
        6: "💫",
        7: "💥",
        8: "🕳️"
      }[_0x501490] || "", 0, _0x113d60 & 32 ? -80 : -60);
    }
    _0x210db3.font = "bold 15px Trebuchet MS, Arial";
    const _0x30b35c = _0x19b051 ? _0x19b051.name : "?";
    const _0x2b4cd8 = _0x210db3.measureText(_0x30b35c).width + 14;
    _0x210db3.globalAlpha = _0x113d60 & 8 ? 0.5 : 1;
    _0x173b80(_0x210db3, -_0x2b4cd8 / 2, -42, _0x2b4cd8, 22, 11);
    _0x210db3.fillStyle = _0x17f94a ? "#FAC775" : "#fff";
    _0x210db3.fill();
    _0x210db3.lineWidth = 2;
    _0x210db3.strokeStyle = "#222";
    _0x210db3.stroke();
    _0x210db3.fillStyle = "#222";
    _0x210db3.fillText(_0x30b35c, 0, -30.5);
    _0x210db3.globalAlpha = 1;
    _0x210db3.restore();
  }
  function _0x59fa81(_0x161f96, _0x49d62d, _0x5c3ebd, _0x699b64, _0x4744a5) {
    const _0x47efc9 = window.devicePixelRatio || 1;
    const _0x5ecad4 = Math.max(1, Math.round(_0x161f96.clientWidth * _0x47efc9));
    const _0xc44617 = Math.max(1, Math.round(_0x161f96.clientHeight * _0x47efc9));
    if (_0x161f96.width !== _0x5ecad4 || _0x161f96.height !== _0xc44617) {
      _0x161f96.width = _0x5ecad4;
      _0x161f96.height = _0xc44617;
    }
    const _0x5a051b = _0x161f96.getContext("2d");
    _0x5a051b.setTransform(1, 0, 0, 1, 0, 0);
    const _0x34ffb8 = !!_0x4744a5 && !!_0x4744a5.overlayOnly;
    const _0x539e71 = Math.min(_0x5ecad4 / _0x3838bb, _0xc44617 / _0x4a856e);
    const _0x2fae96 = (_0x5ecad4 - _0x3838bb * _0x539e71) / 2;
    const _0x1dd740 = (_0xc44617 - _0x4a856e * _0x539e71) / 2;
    if (_0x34ffb8) {
      _0x5a051b.clearRect(0, 0, _0x5ecad4, _0xc44617);
    } else {
      _0x5a051b.fillStyle = _0x636ae5().water || _0x636ae5().ground;
      _0x5a051b.fillRect(0, 0, _0x5ecad4, _0xc44617);
      if (!_0x3da479 || Math.abs(_0x907f24 - _0x539e71) > 0.0005) {
        _0x5ca6d1(_0x539e71);
      }
      _0x5a051b.drawImage(_0x3da479, _0x2fae96, _0x1dd740);
    }
    _0x5a051b.setTransform(_0x539e71, 0, 0, _0x539e71, _0x2fae96, _0x1dd740);
    if (!_0x34ffb8 && _0x1fe3a6.train) {
      globalThis.QuizKartKalimariTrain.draw2D(_0x5a051b, _0x1fe3a6.train, qkTrainFrame);
    }
    if (!_0x34ffb8 && _0x1fe3a6.qkInteractions) {
      globalThis.QuizKartTrackInteractions.draw2D(_0x5a051b, _0x1fe3a6.qkInteractions, qkTrainFrame);
    }
    const _0xe60ca = performance.now() / 1000;
    const _0x5eaee1 = _0x49d62d && _0x49d62d.k && _0x699b64 ? _0x49d62d.k.find(_0x177559 => _0x177559[0] === _0x699b64) : null;
    const _0x23daf6 = !!_0x5eaee1 && !!(_0x5eaee1[10] > 0);
    if (_0x49d62d && !_0x34ffb8) {
      for (let _0x3b93ff = 0; _0x3b93ff < _0x5a14bd.length; _0x3b93ff++) {
        if (_0x49d62d.b && _0x49d62d.b[_0x3b93ff] === "0") {
          continue;
        }
        const _0x57f0f6 = _0x5a14bd[_0x3b93ff];
        _0x5a051b.save();
        _0x5a051b.translate(_0x57f0f6.x, _0x57f0f6.y);
        _0x5a051b.rotate(Math.sin(_0xe60ca * 2 + _0x3b93ff) * 0.25);
        const _0x1b62e4 = 1 + Math.sin(_0xe60ca * 4 + _0x3b93ff) * 0.06;
        _0x5a051b.scale(_0x1b62e4, _0x1b62e4);
        _0x173b80(_0x5a051b, -13, -13, 26, 26, 5);
        _0x5a051b.fillStyle = _0x23daf6 ? "#b4b2a9" : "#EF9F27";
        _0x5a051b.fill();
        _0x5a051b.lineWidth = 3;
        _0x5a051b.strokeStyle = "#222";
        _0x5a051b.stroke();
        _0x5a051b.font = "900 19px Arial";
        _0x5a051b.textAlign = "center";
        _0x5a051b.textBaseline = "middle";
        _0x5a051b.lineWidth = 3;
        _0x5a051b.strokeText("?", 0, 1);
        _0x5a051b.fillStyle = "#fff";
        _0x5a051b.fillText("?", 0, 1);
        _0x5a051b.restore();
      }
      if (_0x1fe3a6.rail) {
        _0x1bee61(_0x49d62d);
      }
      for (const _0xe0635c of _0x49d62d.o || []) {
        _0x5a051b.save();
        _0x5a051b.translate(_0xe0635c[1], _0xe0635c[2]);
        if (_0xe0635c[0] === 7) {
          const _0x1f0a15 = Math.abs(_0xe0635c[3]);
          const _0x3d42fb = Math.sign(_0xe0635c[3]) || 1;
          const _0x33abb2 = _0x1fe3a6.rails.find(_0x325b50 => _0x325b50.i === _0xe0635c[4]) || _0x1fe3a6.rail;
          _0x5a051b.restore();
          _0x5a051b.save();
          if (_0x33abb2) {
            for (const _0x53b22f of [-1, 1]) {
              const _0x4a37a3 = _0x33abb2.x + _0x33abb2.dx * _0x53b22f * (_0x13f1a1 / 2 + 50) + _0x1fe3a6.pts[_0x33abb2.i].tx * -60 * _0x53b22f;
              const _0x57d65d = _0x33abb2.y + _0x33abb2.dy * _0x53b22f * (_0x13f1a1 / 2 + 50) + _0x1fe3a6.pts[_0x33abb2.i].ty * -60 * _0x53b22f;
              const _0x3cb411 = !_0x49d62d.pause && Math.floor(_0xe60ca * 4) % 2 === (_0x53b22f > 0 ? 0 : 1);
              _0x5a051b.beginPath();
              _0x5a051b.arc(_0x4a37a3, _0x57d65d, 16, 0, Math.PI * 2);
              _0x5a051b.fillStyle = _0x3cb411 ? "#ff3b3b" : "#5a1a1a";
              _0x5a051b.fill();
              _0x5a051b.lineWidth = 3;
              _0x5a051b.strokeStyle = "#222";
              _0x5a051b.stroke();
              if (_0x3cb411) {
                _0x5a051b.beginPath();
                _0x5a051b.arc(_0x4a37a3, _0x57d65d, 30, 0, Math.PI * 2);
                _0x5a051b.fillStyle = "rgba(255,60,60,.25)";
                _0x5a051b.fill();
              }
            }
          }
          if (_0x33abb2 && _0x1f0a15 > _0x258200) {
            _0x5a051b.translate(_0xe0635c[1], _0xe0635c[2]);
            _0x5a051b.rotate(Math.atan2(_0x33abb2.dy * _0x3d42fb, _0x33abb2.dx * _0x3d42fb));
            for (const _0x3f1243 of [70, 105]) {
              _0x5a051b.beginPath();
              _0x5a051b.ellipse(_0x3f1243, 0, 16, 8, 0, 0, Math.PI * 2);
              _0x5a051b.fillStyle = "#8a5a3a";
              _0x5a051b.fill();
              _0x5a051b.lineWidth = 2;
              _0x5a051b.strokeStyle = "#222";
              _0x5a051b.stroke();
            }
            _0x5a051b.beginPath();
            _0x5a051b.moveTo(20, 0);
            _0x5a051b.lineTo(62, 0);
            _0x5a051b.lineWidth = 2;
            _0x5a051b.strokeStyle = "#FAC775";
            _0x5a051b.stroke();
            _0x173b80(_0x5a051b, -40, -24, 64, 48, 12);
            _0x5a051b.fillStyle = "#c0392b";
            _0x5a051b.fill();
            _0x5a051b.lineWidth = 4;
            _0x5a051b.strokeStyle = "#222";
            _0x5a051b.stroke();
            _0x5a051b.beginPath();
            _0x5a051b.arc(-8, 0, 15, 0, Math.PI * 2);
            _0x5a051b.fillStyle = "#e74c3c";
            _0x5a051b.fill();
            _0x5a051b.lineWidth = 3;
            _0x5a051b.stroke();
            _0x5a051b.beginPath();
            _0x5a051b.arc(-8, 0, 7, 0, Math.PI * 2);
            _0x5a051b.fillStyle = "#fff";
            _0x5a051b.fill();
          }
        } else if (_0xe0635c[0] === 5) {
          const _0x1841ad = _0x426615 - _0xe0635c[3];
          const _0x1952ff = Math.sin(_0xe0635c[3] * (6 + (_0x426615 - _0x1841ad) * 5)) > 0;
          _0x5a051b.beginPath();
          _0x5a051b.arc(0, 0, 16, 0, Math.PI * 2);
          _0x5a051b.fillStyle = _0x1952ff && _0x1841ad < 3 ? "#E24B4A" : "#222";
          _0x5a051b.fill();
          _0x5a051b.lineWidth = 3;
          _0x5a051b.strokeStyle = "#111";
          _0x5a051b.stroke();
          _0x5a051b.beginPath();
          _0x5a051b.moveTo(8, -10);
          _0x5a051b.quadraticCurveTo(16, -22, 22, -18);
          _0x5a051b.lineWidth = 3;
          _0x5a051b.strokeStyle = "#8a6d4a";
          _0x5a051b.stroke();
          _0x5a051b.beginPath();
          _0x5a051b.arc(22, -18, 4 + Math.random() * 3, 0, Math.PI * 2);
          _0x5a051b.fillStyle = "#FAC775";
          _0x5a051b.fill();
        } else if (_0xe0635c[0] === 6) {
          const _0x28ff34 = 30 + _0xe0635c[3] * 110;
          _0x5a051b.globalAlpha = Math.max(0, 1 - _0xe0635c[3] / 0.9);
          _0x5a051b.beginPath();
          _0x5a051b.arc(0, 0, _0x28ff34, 0, Math.PI * 2);
          _0x5a051b.fillStyle = "rgba(255,150,40,.45)";
          _0x5a051b.fill();
          _0x5a051b.lineWidth = 10;
          _0x5a051b.strokeStyle = "#ff6a1a";
          _0x5a051b.stroke();
          _0x5a051b.beginPath();
          _0x5a051b.arc(0, 0, _0x28ff34 * 0.55, 0, Math.PI * 2);
          _0x5a051b.fillStyle = "rgba(255,230,140,.8)";
          _0x5a051b.fill();
        } else if (_0xe0635c[0] === 2 || _0xe0635c[0] === 3) {
          const _0x43bfa8 = 20 + _0xe0635c[3] * 90;
          _0x5a051b.globalAlpha = Math.max(0, 1 - _0xe0635c[3] / 0.8);
          _0x5a051b.beginPath();
          _0x5a051b.arc(0, 0, _0x43bfa8, 0, Math.PI * 2);
          _0x5a051b.lineWidth = 8;
          _0x5a051b.strokeStyle = _0xe0635c[0] === 3 ? "#ff6a1a" : "#7F77DD";
          _0x5a051b.stroke();
          _0x5a051b.beginPath();
          _0x5a051b.arc(0, 0, _0x43bfa8 * 0.6, 0, Math.PI * 2);
          _0x5a051b.lineWidth = 4;
          _0x5a051b.strokeStyle = "#fff";
          _0x5a051b.stroke();
        } else if (_0xe0635c[0] === 4) {
          _0x5a051b.beginPath();
          _0x5a051b.arc(0, 0, 13, 0, Math.PI * 2);
          _0x5a051b.fillStyle = "#E24B4A";
          _0x5a051b.fill();
          _0x5a051b.lineWidth = 2.5;
          _0x5a051b.strokeStyle = "#222";
          _0x5a051b.stroke();
          _0x5a051b.beginPath();
          _0x5a051b.arc(-2, -2, 7, 0, Math.PI * 2);
          _0x5a051b.fillStyle = "#FAC775";
          _0x5a051b.fill();
        } else if (_0xe0635c[0] === 1) {
          _0x5a051b.beginPath();
          _0x5a051b.ellipse(0, 0, 21, 14, 0.3, 0, Math.PI * 2);
          _0x5a051b.fillStyle = "#3a2a18";
          _0x5a051b.fill();
          _0x5a051b.lineWidth = 2;
          _0x5a051b.strokeStyle = "#222";
          _0x5a051b.stroke();
          _0x5a051b.beginPath();
          _0x5a051b.ellipse(-6, -4, 6, 3, 0.3, 0, Math.PI * 2);
          _0x5a051b.fillStyle = "rgba(255,255,255,.35)";
          _0x5a051b.fill();
        } else {
          _0x5a051b.rotate(_0xe0635c[3]);
          _0x5a051b.beginPath();
          _0x5a051b.moveTo(-12, -5);
          _0x5a051b.lineTo(-26 - Math.random() * 8, 0);
          _0x5a051b.lineTo(-12, 5);
          _0x5a051b.closePath();
          _0x5a051b.fillStyle = "#FAC775";
          _0x5a051b.fill();
          _0x173b80(_0x5a051b, -13, -6, 22, 12, 5);
          _0x5a051b.fillStyle = "#E24B4A";
          _0x5a051b.fill();
          _0x5a051b.lineWidth = 2.5;
          _0x5a051b.strokeStyle = "#222";
          _0x5a051b.stroke();
          _0x5a051b.beginPath();
          _0x5a051b.moveTo(9, -6);
          _0x5a051b.lineTo(18, 0);
          _0x5a051b.lineTo(9, 6);
          _0x5a051b.closePath();
          _0x5a051b.fillStyle = "#fff";
          _0x5a051b.fill();
          _0x5a051b.stroke();
        }
        _0x5a051b.restore();
      }
      const _0x2e6803 = (_0x49d62d.k || []).slice().sort((_0x22fe8a, _0x358361) => _0x22fe8a[2] - _0x358361[2]);
      const _0xa8b070 = Math.max(1, Math.min(2.2, 0.65 / _0x539e71));
      for (const _0x5861a7 of _0x2e6803) {
        _0x1cbe41(_0x5a051b, _0x5861a7, _0x5c3ebd.karts.get(_0x5861a7[0]), _0x5861a7[0] === _0x699b64, _0xe60ca, _0xa8b070);
      }
    }
    _0x5a051b.setTransform(1, 0, 0, 1, 0, 0);
    const _0x17111c = _0x5ecad4 / 2;
    const _0x203878 = _0xc44617 / 2;
    const _0x335c68 = _0x539e71;
    const _0x5858fb = (_0x2c8af9, _0x562a4d, _0x4c59b9, _0x39ffbd) => {
      _0x5a051b.font = "900 " + Math.round(_0x4c59b9 * _0x335c68) + "px Trebuchet MS, Arial";
      _0x5a051b.textAlign = "center";
      _0x5a051b.textBaseline = "middle";
      _0x5a051b.lineJoin = "round";
      _0x5a051b.lineWidth = Math.max(4, _0x4c59b9 * _0x335c68 / 10);
      _0x5a051b.strokeStyle = "#222";
      _0x5a051b.strokeText(_0x2c8af9, _0x17111c, _0x562a4d);
      _0x5a051b.fillStyle = _0x39ffbd || "#fff";
      _0x5a051b.fillText(_0x2c8af9, _0x17111c, _0x562a4d);
    };
    if (_0x49d62d && _0x49d62d.ph === "countdown") {
      _0x5858fb(_0x49d62d.cd > 0 ? String(_0x49d62d.cd) : "LOS!", _0x203878, 220, _0x49d62d.cd > 0 ? "#fff" : "#FAC775");
    }
    if (_0x49d62d && _0x49d62d.ph === "race" && _0x49d62d.rt < 0.9) {
      _0x5858fb("LOS!", _0x203878, 220, "#FAC775");
    }
    if (_0x49d62d && _0x49d62d.pause) {
      _0x5858fb("PAUSE", _0x203878, 160, "#fff");
    }
    if (_0x49d62d && _0x49d62d.ph === "race" && _0x49d62d.end > 3) {
      _0x5858fb("🏁 Noch " + _0x49d62d.end + " s", _0x1dd740 + _0x335c68 * 120, Math.max(50, 34 / _0x335c68), "#FAC775");
    }
    if (_0x4744a5 && _0x4744a5.mode === "host" && (!_0x49d62d || _0x49d62d.ph === "lobby")) {
      const _0x53a07b = _0x335c68 * 620;
      const _0xb1f883 = _0x335c68 * 250;
      _0x5a051b.save();
      _0x173b80(_0x5a051b, _0x17111c - _0x53a07b / 2 + _0x335c68 * 8, _0x203878 - _0xb1f883 / 2 + _0x335c68 * 8, _0x53a07b, _0xb1f883, _0x335c68 * 26);
      _0x5a051b.fillStyle = "#222";
      _0x5a051b.fill();
      _0x173b80(_0x5a051b, _0x17111c - _0x53a07b / 2, _0x203878 - _0xb1f883 / 2, _0x53a07b, _0xb1f883, _0x335c68 * 26);
      _0x5a051b.fillStyle = "#fff";
      _0x5a051b.fill();
      _0x5a051b.lineWidth = _0x335c68 * 5;
      _0x5a051b.strokeStyle = "#222";
      _0x5a051b.stroke();
      _0x5a051b.restore();
      _0x5a051b.fillStyle = "#222";
      _0x5a051b.textAlign = "center";
      _0x5a051b.textBaseline = "middle";
      _0x5a051b.font = "800 " + Math.round(_0x335c68 * 34) + "px Trebuchet MS, Arial";
      _0x5a051b.fillText("Mitfahren mit dem Raumcode:", _0x17111c, _0x203878 - _0x335c68 * 72);
      _0x5a051b.font = "900 " + Math.round(_0x335c68 * 110) + "px Trebuchet MS, Arial";
      _0x5a051b.fillText(_0x4744a5.code || "····", _0x17111c, _0x203878 + _0x335c68 * 12);
      _0x5a051b.font = "700 " + Math.round(_0x335c68 * 28) + "px Trebuchet MS, Arial";
      _0x5a051b.fillText(_0x4744a5.count + " Spieler/innen bereit", _0x17111c, _0x203878 + _0x335c68 * 92);
    }
    if (_0x4744a5 && _0x4744a5.mode === "solo" && (!_0x49d62d || _0x49d62d.ph === "lobby")) {
      _0x5858fb("Rechts auf «Rennen starten» klicken", _0x203878 + _0x335c68 * 120, 40, "#fff");
    }
    if (_0x4744a5 && _0x4744a5.minimap && _0x49d62d && _0x49d62d.k && _0x49d62d.k.length && (_0x49d62d.ph === "race" || _0x49d62d.ph === "countdown")) {
      const _0x3d7047 = Math.min(220, _0x5ecad4 / _0x47efc9 * 0.22) * _0x47efc9;
      const _0x43f964 = _0x3d7047 / _0x3838bb;
      const _0x27d440 = _0x4a856e * _0x43f964;
      const _0x51aa2e = _0x5ecad4 - _0x3d7047 - _0x47efc9 * 14;
      const _0x19277f = _0x47efc9 * 66;
      const _0x4189ee = _0x47efc9 * 6;
      _0x173b80(_0x5a051b, _0x51aa2e - _0x4189ee, _0x19277f - _0x4189ee, _0x3d7047 + _0x4189ee * 2, _0x27d440 + _0x4189ee * 2, _0x47efc9 * 12);
      _0x5a051b.fillStyle = "rgba(255,255,255,.85)";
      _0x5a051b.fill();
      _0x5a051b.lineWidth = _0x47efc9 * 3;
      _0x5a051b.strokeStyle = "#222";
      _0x5a051b.stroke();
      _0x5a051b.save();
      _0x5a051b.translate(_0x51aa2e, _0x19277f);
      _0x5a051b.scale(_0x43f964, _0x43f964);
      _0x5a051b.lineJoin = "round";
      _0x56f267(_0x5a051b);
      _0x5a051b.lineWidth = _0x13f1a1 * 0.7;
      _0x5a051b.strokeStyle = "#6B6F76";
      _0x5a051b.stroke();
      for (const _0x569a06 of _0x1fe3a6.scs || []) {
        if (_0x569a06.airOnly) {
          continue;
        }
        _0x5a051b.beginPath();
        _0x569a06.pts.forEach((_0x55235c, _0x4cf6ea) => _0x4cf6ea ? _0x5a051b.lineTo(_0x55235c.x, _0x55235c.y) : _0x5a051b.moveTo(_0x55235c.x, _0x55235c.y));
        _0x5a051b.lineWidth = _0x569a06.W * 0.7;
        _0x5a051b.strokeStyle = _0x569a06.type === "ice" ? "#9fd3ea" : "#8a6a48";
        _0x5a051b.stroke();
      }
      const _0x5f055a = _0x1fe3a6.pts[0];
      _0x5a051b.fillStyle = "#fff";
      _0x5a051b.fillRect(_0x5f055a.x - 30, _0x5f055a.y - 6, 60, 12);
      const _0x900ea7 = _0x49d62d.k.slice().sort((_0xe51816, _0x51a49e) => (_0xe51816[0] === _0x699b64) - (_0x51a49e[0] === _0x699b64));
      for (const _0x536ed2 of _0x900ea7) {
        const _0xa64a37 = _0x5c3ebd.karts.get(_0x536ed2[0]);
        const _0x5f4234 = _0x536ed2[0] === _0x699b64;
        _0x5a051b.beginPath();
        _0x5a051b.arc(_0x536ed2[1], _0x536ed2[2], _0x5f4234 ? 70 : 42, 0, Math.PI * 2);
        _0x5a051b.fillStyle = _0xa64a37 ? _0xa64a37.color : "#ccc";
        _0x5a051b.fill();
        _0x5a051b.lineWidth = _0x5f4234 ? 22 : 12;
        _0x5a051b.strokeStyle = "#222";
        _0x5a051b.stroke();
      }
      _0x5a051b.restore();
    }
  }
  const _0x109eb6 = (() => {
    const _0x2071c5 = 1 / 20;
    let _0x54ffe7 = null;
    let _0x2666bf = null;
    let _0x3a6f2c = null;
    let _0x1e84e0 = null;
    let _0x4f23d6 = false;
    let _0x54c510;
    let _0x1cc323;
    let _0x55c345;
    let _0x3053b5;
    let _0x5b2a5c;
    let _0xf8430d;
    let _0x26f954;
    let _0x1f78fd = false;
    let _0x1b0206 = new Set();
    let _0x35dcac = {};
    let _0x1098e5 = {};
    let _0x4b0690 = {};
    let _0x433ba9 = [];
    let _0x5d5156 = [];
    let _0x19e89d = -1;
    let _0x27aea3 = false;
    const _0x19c6eb = new Map();
    let _0x1f2339 = "";
    let _0x33d72d = null;
    let _0x126f6a = null;
    let _0x53ea40 = [];
    let _0x40e1de = null;
    let _0x12b848 = null;
    let _0x2e4c4d = 14207400;
    let _0xaf90d1 = 60;
    let _0x4c2558 = 0;
    let _0x3c2bed = null;
    const _0x2909f3 = new Map();
    const _0x1113ee = (() => {
      try {
        return matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch (_0x6fbd10) {
        return false;
      }
    })();
    const _0x503e74 = [];
    const _0x422d1b = [];
    const _0x25c3e4 = [];
    const _0x1c5216 = [];
    const _0x3630aa = [];
    const _0x24677e = [];
    let _0x340fc2 = null;
    let _0x3db4f8 = null;
    let _0x1fdf5e = null;
    let _0x2e36f0 = null;
    let _0x191da1 = performance.now();
    let _0x3ae72b = 2;
    let _0x12bc72 = 0;
    let _0x1b961a = performance.now();
    let _0x49b89a = 0;
    let _0x552dbe = 0;
    let _0x60a2dc = 0;
    let _0x338844 = 0;
    let _0x1a042a = false;
    let _0x2ca9ee = 0;
    let _0x238ba9 = 0;
    let _0x3c5af4 = 0;
    let _0x209778 = 0;
    let _0x5e20a0 = 0;
    let _0x2c65fd = null;
    let _0x4fc5e4 = null;
    let _0xcb0c94 = [];
    let _0x41ab2e = null;
    function _0x20c646(_0x261712, _0x38b616) {
      return new THREE.MeshToonMaterial(Object.assign({
        color: _0x261712,
        gradientMap: _0x54c510
      }, _0x38b616 || {}));
    }
    function _0x3edb73(_0x3e6e12, _0x49a520) {
      const _0x570abf = new THREE.Mesh(_0x3e6e12.geometry, _0x1cc323);
      _0x570abf.scale.setScalar(_0x49a520 || 1.08);
      _0x3e6e12.add(_0x570abf);
      return _0x570abf;
    }
    function _0x91b3a7(_0x29453d) {
      const _0x5f483e = new THREE.CanvasTexture(_0x29453d);
      _0x5f483e.minFilter = THREE.LinearFilter;
      _0x5f483e.generateMipmaps = false;
      return _0x5f483e;
    }
    function _0x5f59c7(_0x15cf68, _0x1875c6) {
      const plate = globalThis.QuizKartApex?.plate(THREE, _0x15cf68, _0x1875c6);
      if (plate) {
        return plate;
      }
      const _0x2f4982 = document.createElement("canvas");
      const _0xc68eab = _0x2f4982.getContext("2d");
      _0xc68eab.font = "bold 40px Trebuchet MS, Arial";
      const _0x1b077d = Math.ceil(_0xc68eab.measureText(_0x15cf68).width + 44);
      const _0x1aa071 = 64;
      _0x2f4982.width = _0x1b077d;
      _0x2f4982.height = _0x1aa071;
      _0xc68eab.font = "bold 40px Trebuchet MS, Arial";
      _0xc68eab.textAlign = "center";
      _0xc68eab.textBaseline = "middle";
      _0x173b80(_0xc68eab, 3, 3, _0x1b077d - 6, _0x1aa071 - 6, 28);
      _0xc68eab.fillStyle = _0x1875c6;
      _0xc68eab.fill();
      _0xc68eab.lineWidth = 5;
      _0xc68eab.strokeStyle = "#222";
      _0xc68eab.stroke();
      _0xc68eab.fillStyle = "#222";
      _0xc68eab.fillText(_0x15cf68, _0x1b077d / 2, _0x1aa071 / 2 + 2);
      return {
        tex: _0x91b3a7(_0x2f4982),
        aspect: _0x1b077d / _0x1aa071
      };
    }
    function _0x10dfc8(_0x311468) {
      const _0xf596f3 = document.createElement("canvas");
      _0xf596f3.width = _0xf596f3.height = 64;
      const _0x24f86c = _0xf596f3.getContext("2d");
      _0x24f86c.font = "48px sans-serif";
      _0x24f86c.textAlign = "center";
      _0x24f86c.textBaseline = "middle";
      _0x24f86c.fillText(_0x311468, 32, 36);
      return _0x91b3a7(_0xf596f3);
    }
    function _0x289116(_0x96f950) {
      const box = globalThis.QuizKartApex?.box(THREE, _0x96f950);
      if (box) {
        return box;
      }
      const _0x3103a5 = document.createElement("canvas");
      _0x3103a5.width = _0x3103a5.height = 64;
      const _0x1e8a08 = _0x3103a5.getContext("2d");
      _0x1e8a08.fillStyle = _0x96f950 || "#EF9F27";
      _0x1e8a08.fillRect(0, 0, 64, 64);
      _0x1e8a08.strokeStyle = "#222";
      _0x1e8a08.lineWidth = 6;
      _0x1e8a08.strokeRect(3, 3, 58, 58);
      _0x1e8a08.font = "bold 46px Arial";
      _0x1e8a08.textAlign = "center";
      _0x1e8a08.textBaseline = "middle";
      _0x1e8a08.lineWidth = 5;
      _0x1e8a08.strokeText("?", 32, 35);
      _0x1e8a08.fillStyle = "#fff";
      _0x1e8a08.fillText("?", 32, 35);
      return _0x91b3a7(_0x3103a5);
    }
    function _0x51237a(_0xd3bc8f, _0x45fdc5, _0x26ccb4, _0x4c0c43, _0x3aa231) {
      const _0x275c46 = _0x1fe3a6.pts;
      const _0x46306f = _0x1fe3a6.N;
      const _0x2854d5 = [];
      const _0x3382af = [];
      const _0x314e5b = (_0x1f1ae6, _0x12153e) => [(_0x1f1ae6.x + _0x1f1ae6.nx * _0x12153e) * _0x2071c5, _0x26ccb4 + _0x1f1ae6.h * _0x2071c5, (_0x1f1ae6.y + _0x1f1ae6.ny * _0x12153e) * _0x2071c5];
      for (let _0x5413fe = 0; _0x5413fe < _0x46306f; _0x5413fe++) {
        if (_0x4c0c43 && !_0x4c0c43(_0x5413fe)) {
          continue;
        }
        const _0x2715b2 = _0x275c46[_0x5413fe];
        const _0x35524c = _0x275c46[(_0x5413fe + 1) % _0x46306f];
        if ((_0x2715b2.z | _0x35524c.z) & _0x569641) {
          continue;
        }
        const _0x3d77f7 = _0x314e5b(_0x2715b2, _0xd3bc8f);
        const _0x20eb6c = _0x314e5b(_0x2715b2, _0x45fdc5);
        const _0x576cf6 = _0x314e5b(_0x35524c, _0xd3bc8f);
        const _0x2a970a = _0x314e5b(_0x35524c, _0x45fdc5);
        _0x2854d5.push(..._0x3d77f7, ..._0x576cf6, ..._0x20eb6c, ..._0x20eb6c, ..._0x576cf6, ..._0x2a970a);
        if (_0x3aa231) {
          const _0x3f901b = _0x3aa231(_0x5413fe);
          for (let _0x128516 = 0; _0x128516 < 6; _0x128516++) {
            _0x3382af.push(_0x3f901b[0], _0x3f901b[1], _0x3f901b[2]);
          }
        }
      }
      const _0x171089 = new THREE.BufferGeometry();
      _0x171089.setAttribute("position", new THREE.Float32BufferAttribute(_0x2854d5, 3));
      if (_0x3aa231) {
        _0x171089.setAttribute("color", new THREE.Float32BufferAttribute(_0x3382af, 3));
      }
      return _0x171089;
    }
    function _0x27ced1(_0x33347f, _0x1b4a2c, _0x2072d5) {
      return new THREE.Mesh(_0x33347f, new THREE.MeshBasicMaterial({
        color: _0x2072d5 ? 16777215 : _0x1b4a2c,
        vertexColors: !!_0x2072d5,
        side: THREE.DoubleSide
      }));
    }
    function _0x3a2df7(_0x300639) {
      if (_0x54ffe7) {
        return true;
      }
      if (_0x4f23d6 || typeof THREE === "undefined") {
        _0x4f23d6 = true;
        return false;
      }
      try {
        _0xc37eb8(_0x300639);
      } catch (_0xa54184) {
        console.error(_0xa54184);
        _0x4f23d6 = true;
        _0x54ffe7 = null;
        return false;
      }
      _0x191da1 = performance.now();
      _0x1b961a = _0x191da1 + 1500;
      _0x12bc72 = 0;
      if (_0x27aea3) {
        _0x1a41a4(0);
      }
      return true;
    }
    function _0x193bf4() {
      _0x4f23d6 = true;
      _0x54ffe7 = null;
    }
    function _0xc37eb8(_0xe3d5f0) {
      _0x54ffe7 = new THREE.WebGLRenderer({
        canvas: _0xe3d5f0,
        antialias: (window.devicePixelRatio || 1) < 1.5
      });
      _0x54ffe7.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
      _0x1e84e0 = _0xe3d5f0;
      _0x54c510 = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.LuminanceFormat);
      _0x54c510.minFilter = _0x54c510.magFilter = THREE.NearestFilter;
      _0x54c510.generateMipmaps = false;
      _0x54c510.needsUpdate = true;
      _0x1cc323 = new THREE.MeshBasicMaterial({
        color: 1118481,
        side: THREE.BackSide
      });
      _0x55c345 = new THREE.MeshBasicMaterial({
        color: 1118481,
        side: THREE.BackSide
      });
      _0x3a6f2c = new THREE.PerspectiveCamera(60, 16 / 9, 0.5, 260);
      _0x1fbde0();
      _0x35dcac.flame = new THREE.ConeGeometry(0.45, 1.6, 6);
      _0x35dcac.ice = new THREE.BoxGeometry(2.6, 1.9, 3.4);
      _0x35dcac.shield = new THREE.TorusGeometry(2, 0.08, 6, 28);
      _0x35dcac.blob = new THREE.CircleGeometry(1.5, 16);
      _0x35dcac.puff = new THREE.SphereGeometry(0.5, 7, 5);
      _0x35dcac.ring = new THREE.TorusGeometry(1, 0.12, 6, 32);
      _0x1098e5.white = _0x20c646(16777215);
      _0x1098e5.black = _0x20c646(2236962);
      _0x1098e5.visor = _0x20c646(2236996);
      _0x1098e5.flame = new THREE.MeshBasicMaterial({
        color: 16435061
      });
      _0x1098e5.ice = new THREE.MeshToonMaterial({
        color: 11920639,
        gradientMap: _0x54c510,
        transparent: true,
        opacity: 0.72
      });
      _0x1098e5.shield = new THREE.MeshBasicMaterial({
        color: 16777215,
        transparent: true,
        opacity: 0.8
      });
      _0x1098e5.blob = new THREE.MeshBasicMaterial({
        color: 0,
        transparent: true,
        opacity: 0.22
      });
      _0x1098e5.smoke = new THREE.MeshToonMaterial({
        color: 5592405,
        gradientMap: _0x54c510,
        transparent: true,
        opacity: 0.85
      });
      _0x4b0690[1] = _0x10dfc8("❓");
      _0x4b0690[2] = _0x10dfc8("🔧");
      _0x4b0690[5] = _0x10dfc8("🏁");
      _0x4b0690[6] = _0x10dfc8("💫");
      _0x4b0690[7] = _0x10dfc8("💥");
      _0x4b0690[8] = _0x10dfc8("🕳️");
      _0x3053b5 = _0x289116();
      _0x5b2a5c = _0x289116("#b4b2a9");
      _0x1868d4 = new THREE.Quaternion();
      _0x7e2a5c = new THREE.Euler();
      _0x3c2732 = new THREE.Vector3();
      _0x11f482 = new THREE.Vector3();
      _0x1caff7();
      _0x1b0206 = new Set(Object.values(_0x35dcac));
      _0x21ec1f();
    }
    function _0x44281f(_0x31f909, _0x37f9bc) {
      const _0x54d0d3 = [];
      const _0x4fa439 = [];
      for (const _0x82f071 of _0x31f909) {
        let _0x4e62fc = _0x82f071.g.clone();
        if (_0x4e62fc.index) {
          _0x4e62fc = _0x4e62fc.toNonIndexed();
        }
        if (_0x37f9bc) {
          _0x4e62fc.computeBoundingBox();
          const _0x2892ba = _0x4e62fc.boundingBox;
          const _0xa901d7 = new THREE.Vector3();
          _0x2892ba.getSize(_0xa901d7);
          _0x4e62fc.scale((_0xa901d7.x + _0x37f9bc) / Math.max(0.01, _0xa901d7.x), (_0xa901d7.y + _0x37f9bc) / Math.max(0.01, _0xa901d7.y), (_0xa901d7.z + _0x37f9bc) / Math.max(0.01, _0xa901d7.z));
        }
        if (_0x82f071.r) {
          if (_0x82f071.r[1]) {
            _0x4e62fc.rotateY(_0x82f071.r[1]);
          }
          if (_0x82f071.r[0]) {
            _0x4e62fc.rotateX(_0x82f071.r[0]);
          }
          if (_0x82f071.r[2]) {
            _0x4e62fc.rotateZ(_0x82f071.r[2]);
          }
        }
        _0x4e62fc.translate(_0x82f071.p[0], _0x82f071.p[1], _0x82f071.p[2]);
        _0x54d0d3.push(..._0x4e62fc.attributes.position.array);
        _0x4fa439.push(..._0x4e62fc.attributes.normal.array);
        _0x4e62fc.dispose();
      }
      const _0x1e73f3 = new THREE.BufferGeometry();
      _0x1e73f3.setAttribute("position", new THREE.Float32BufferAttribute(_0x54d0d3, 3));
      _0x1e73f3.setAttribute("normal", new THREE.Float32BufferAttribute(_0x4fa439, 3));
      return _0x1e73f3;
    }
    function _0x1fbde0() {
      const _0x5e579e = (_0x5a3abd, _0x1dbdb9, _0x55c79c) => new THREE.BoxGeometry(_0x5a3abd, _0x1dbdb9, _0x55c79c);
      const _0x1e661b = (_0x3a0bc6, _0x21f645, _0x5c3b52, _0x53a4bf) => new THREE.CylinderGeometry(_0x3a0bc6, _0x21f645, _0x5c3b52, _0x53a4bf || 12);
      const _0x2b2530 = new THREE.ConeGeometry(0.55, 1.2, 4);
      _0x2b2530.rotateY(Math.PI / 4);
      _0x2b2530.scale(1.55, 1, 0.62);
      const _0xd2babc = [{
        g: _0x5e579e(1, 0.42, 2.1),
        p: [0, 0.56, -0.05]
      }, {
        g: _0x2b2530,
        p: [0, 0.5, 1.55],
        r: [Math.PI / 2, 0, 0]
      }, {
        g: _0x5e579e(0.42, 0.36, 1.2),
        p: [-0.74, 0.5, -0.15]
      }, {
        g: _0x5e579e(0.42, 0.36, 1.2),
        p: [0.74, 0.5, -0.15]
      }, {
        g: new THREE.SphereGeometry(0.4, 12, 9),
        p: [0, 1.22, -0.3]
      }];
      const _0x4b9f89 = [{
        g: _0x5e579e(1.95, 0.09, 0.42),
        p: [0, 0.27, 2]
      }, {
        g: _0x5e579e(1.85, 0.1, 0.5),
        p: [0, 1.32, -1.38]
      }, {
        g: _0x1e661b(0.3, 0.36, 0.5, 10),
        p: [0, 0.88, -0.3]
      }, {
        g: _0x5e579e(0.12, 0.1, 0.62),
        p: [0, 1.6, -0.32]
      }, {
        g: _0x1e661b(0.19, 0.19, 0.4, 10),
        p: [-1, 0.38, 1],
        r: [0, 0, Math.PI / 2]
      }, {
        g: _0x1e661b(0.19, 0.19, 0.4, 10),
        p: [1, 0.38, 1],
        r: [0, 0, Math.PI / 2]
      }, {
        g: _0x1e661b(0.22, 0.22, 0.5, 10),
        p: [-1.02, 0.45, -0.95],
        r: [0, 0, Math.PI / 2]
      }, {
        g: _0x1e661b(0.22, 0.22, 0.5, 10),
        p: [1.02, 0.45, -0.95],
        r: [0, 0, Math.PI / 2]
      }];
      const _0x22b4d7 = [{
        g: _0x5e579e(1.5, 0.14, 2.7),
        p: [0, 0.3, 0]
      }, {
        g: _0x1e661b(0.38, 0.38, 0.36),
        p: [-0.98, 0.38, 1],
        r: [0, 0, Math.PI / 2]
      }, {
        g: _0x1e661b(0.38, 0.38, 0.36),
        p: [0.98, 0.38, 1],
        r: [0, 0, Math.PI / 2]
      }, {
        g: _0x1e661b(0.45, 0.45, 0.46),
        p: [-1, 0.45, -0.95],
        r: [0, 0, Math.PI / 2]
      }, {
        g: _0x1e661b(0.45, 0.45, 0.46),
        p: [1, 0.45, -0.95],
        r: [0, 0, Math.PI / 2]
      }, {
        g: _0x5e579e(0.08, 0.62, 0.14),
        p: [-0.55, 1, -1.32]
      }, {
        g: _0x5e579e(0.08, 0.62, 0.14),
        p: [0.55, 1, -1.32]
      }, {
        g: _0x5e579e(0.54, 0.2, 0.16),
        p: [0, 1.25, 0.06]
      }];
      globalThis.QuizKartApex?.kart(THREE, _0x4b9f89, _0x22b4d7);
      _0x35dcac.kBody = _0x44281f(_0xd2babc);
      _0x35dcac.kWhite = _0x44281f(_0x4b9f89);
      _0x35dcac.kDark = _0x44281f(_0x22b4d7);
      _0x35dcac.kOut = _0x44281f(_0xd2babc.concat(_0x4b9f89, _0x22b4d7), 0.13);
    }
    function _0x1caff7() {
      if (!_0x35dcac.uShell) {
        _0x35dcac.uShell = _0x35dcac.kBody.clone();
        _0x35dcac.uShell.scale(1.12, 1.12, 1.1);
        const _0x82cdaa = (_0xeb19da, _0x40ca3e, _0x4c69e2) => new THREE.BoxGeometry(_0xeb19da, _0x40ca3e, _0x4c69e2);
        _0x35dcac.uGold = _0x44281f([{
          g: _0x82cdaa(4.2, 0.12, 0.95),
          p: [0, 0.95, -0.55]
        }, {
          g: _0x82cdaa(0.12, 1.1, 0.9),
          p: [-0.7, 1.55, -1.3]
        }, {
          g: _0x82cdaa(0.12, 1.1, 0.9),
          p: [0.7, 1.55, -1.3]
        }, {
          g: new THREE.ConeGeometry(0.28, 1, 6),
          p: [0, 0.62, 2.45],
          r: [Math.PI / 2, 0, 0]
        }]);
        _0x35dcac.uDark = _0x44281f([{
          g: new THREE.CylinderGeometry(0.24, 0.24, 1.4, 10),
          p: [-1.85, 1, -0.4],
          r: [Math.PI / 2, 0, 0]
        }, {
          g: new THREE.CylinderGeometry(0.24, 0.24, 1.4, 10),
          p: [1.85, 1, -0.4],
          r: [Math.PI / 2, 0, 0]
        }]);
        _0x35dcac.uTips = _0x44281f([{
          g: new THREE.ConeGeometry(0.24, 0.45, 10),
          p: [-1.85, 1, 0.52],
          r: [Math.PI / 2, 0, 0]
        }, {
          g: new THREE.ConeGeometry(0.24, 0.45, 10),
          p: [1.85, 1, 0.52],
          r: [Math.PI / 2, 0, 0]
        }]);
        _0x35dcac.uOut = _0x44281f([{
          g: _0x35dcac.uShell,
          p: [0, 0, 0]
        }], 0.12);
        _0x35dcac.uRing = new THREE.TorusGeometry(1.75, 0.13, 6, 28);
        _0x1098e5.gold = new THREE.MeshToonMaterial({
          color: 16765503,
          emissive: 7031296,
          gradientMap: _0x54c510
        });
        _0x1098e5.neon = new THREE.MeshBasicMaterial({
          color: 4060671
        });
        _0x1098e5.tipRed = _0x20c646(14830410);
      }
      const _0x213739 = new THREE.Group();
      _0x213739.add(new THREE.Mesh(_0x35dcac.uShell, _0x1098e5.gold), new THREE.Mesh(_0x35dcac.uGold, _0x1098e5.gold), new THREE.Mesh(_0x35dcac.uDark, _0x1098e5.black), new THREE.Mesh(_0x35dcac.uTips, _0x1098e5.tipRed), new THREE.Mesh(_0x35dcac.uOut, _0x1cc323));
      const _0x48d3ee = new THREE.Mesh(_0x35dcac.uRing, _0x1098e5.neon);
      _0x48d3ee.rotation.x = Math.PI / 2;
      _0x48d3ee.scale.set(1, 1.55, 1);
      _0x48d3ee.position.y = 0.15;
      _0x213739.add(_0x48d3ee);
      _0x213739.userData.ring = _0x48d3ee;
      return _0x213739;
    }
    let _0x1868d4;
    let _0x7e2a5c;
    let _0x3c2732;
    let _0x11f482;
    function _0x34d93e(_0x49adff, _0x235526, _0x5328f3, _0x54a3aa, _0x3d0d31, _0x35dd3c, _0x2bbbc1, _0x5c4ed4, _0x24939f) {
      _0x7e2a5c.set(_0x5c4ed4 || 0, _0x2bbbc1 || 0, _0x24939f || 0);
      _0x1868d4.setFromEuler(_0x7e2a5c);
      _0x3c2732.set(_0x49adff, _0x235526, _0x5328f3);
      _0x11f482.set(_0x54a3aa, _0x3d0d31, _0x35dd3c);
      return new THREE.Matrix4().compose(_0x3c2732, _0x1868d4, _0x11f482);
    }
    function _0x23c97e(_0x372fcf, _0x214057, _0x190bc9, _0x45a3ae) {
      if (!_0x190bc9.length) {
        return null;
      }
      const _0x46165d = new THREE.InstancedMesh(_0x372fcf, _0x214057, _0x190bc9.length);
      _0x190bc9.forEach((_0x259868, _0x53dc18) => {
        _0x46165d.setMatrixAt(_0x53dc18, _0x259868.m);
        if (_0x259868.c != null) {
          _0x46165d.setColorAt(_0x53dc18, new THREE.Color(_0x259868.c));
        }
      });
      _0x46165d.frustumCulled = false;
      _0x2666bf.add(_0x46165d);
      if (_0x45a3ae) {
        const _0x38a09d = _0x372fcf.clone();
        _0x38a09d.scale(_0x45a3ae, _0x45a3ae, _0x45a3ae);
        const _0xa722c9 = new THREE.InstancedMesh(_0x38a09d, _0x55c345, _0x190bc9.length);
        _0x190bc9.forEach((_0x272f46, _0x8ac227) => _0xa722c9.setMatrixAt(_0x8ac227, _0x272f46.m));
        _0xa722c9.frustumCulled = false;
        _0x2666bf.add(_0xa722c9);
        _0x433ba9.push(_0xa722c9);
      }
      return _0x46165d;
    }
    function _0x3d27f0(_0x479576, _0x1f8d51) {
      const _0x20d9b8 = document.createElement("canvas");
      _0x20d9b8.width = _0x20d9b8.height = 64;
      const _0x43f024 = _0x20d9b8.getContext("2d");
      _0x43f024.fillStyle = _0x1f8d51;
      _0x43f024.fillRect(0, 0, 64, 64);
      _0x43f024.strokeStyle = _0x479576;
      _0x43f024.lineWidth = 12;
      for (let _0x7a85ea = -64; _0x7a85ea < 128; _0x7a85ea += 32) {
        _0x43f024.beginPath();
        _0x43f024.moveTo(_0x7a85ea, 64);
        _0x43f024.lineTo(_0x7a85ea + 64, 0);
        _0x43f024.stroke();
      }
      const _0xbfafda = new THREE.CanvasTexture(_0x20d9b8);
      _0xbfafda.wrapS = _0xbfafda.wrapT = THREE.RepeatWrapping;
      _0xbfafda.repeat.set(1, 3);
      return _0xbfafda;
    }
    function _0x1568a8() {
      const _0x265dfb = document.createElement("canvas");
      _0x265dfb.width = _0x265dfb.height = 64;
      const _0x41992c = _0x265dfb.getContext("2d");
      _0x41992c.fillStyle = "#ffffff";
      _0x41992c.fillRect(0, 0, 64, 64);
      _0x41992c.strokeStyle = "#bbbbbb";
      _0x41992c.lineWidth = 6;
      _0x41992c.beginPath();
      for (let _0x35ee0b = 0; _0x35ee0b < 18; _0x35ee0b += 0.2) {
        const _0x288986 = _0x35ee0b * 1.7;
        _0x41992c.lineTo(32 + Math.cos(_0x35ee0b) * _0x288986, 32 + Math.sin(_0x35ee0b) * _0x288986);
      }
      _0x41992c.stroke();
      return _0x91b3a7(_0x265dfb);
    }
    function _0x3e9c1e(_0x18a70f) {
      return () => {
        _0x18a70f = (_0x18a70f * 9301 + 49297) % 233280;
        return _0x18a70f / 233280;
      };
    }
    function _0x4bbb2b(_0xe5ef9b, _0x502d7c) {
      const _0x2f9110 = _0x3e9c1e(_0x502d7c);
      const _0x5d1ccf = [];
      for (let _0x5db4cf = 0; _0x5db4cf < _0xe5ef9b; _0x5db4cf++) {
        const _0xa35529 = _0x2f9110() * Math.PI * 2;
        _0x5d1ccf.push({
          x: _0x3838bb / 2 + Math.cos(_0xa35529) * (_0x3838bb * 0.56 + _0x2f9110() * 500),
          y: _0x4a856e / 2 + Math.sin(_0xa35529) * (_0x4a856e * 0.62 + _0x2f9110() * 400),
          s: 0.9 + _0x2f9110() * 0.7,
          k: _0x2f9110()
        });
      }
      return _0x5d1ccf;
    }
    function _0x287ad6(_0x46b1f2) {
      const _0x1c61c3 = new THREE.Color(_0x46b1f2);
      return [_0x1c61c3.r, _0x1c61c3.g, _0x1c61c3.b];
    }
    function _0xc90fe4() {
      if (!_0x2666bf) {
        return;
      }
      _0x2666bf.traverse(_0x4c8c49 => {
        if (_0x4c8c49.geometry && !_0x1b0206.has(_0x4c8c49.geometry)) {
          _0x4c8c49.geometry.dispose();
        }
        if (_0x4c8c49.material && !Object.values(_0x1098e5).includes(_0x4c8c49.material) && _0x4c8c49.material !== _0x1cc323 && _0x4c8c49.material !== _0x55c345) {
          if (_0x4c8c49.material.map && _0x4c8c49.material.map !== _0x3053b5 && _0x4c8c49.material.map !== _0x5b2a5c && !Object.values(_0x4b0690).includes(_0x4c8c49.material.map)) {
            _0x4c8c49.material.map.dispose();
          }
          _0x4c8c49.material.dispose();
        }
      });
    }
    function _0x21ec1f() {
      const _0x3f726b = _0x2e5f59[_0x27f7f3];
      const _0x1ed971 = globalThis.QuizKartApex?.palette(_0x636ae5(), _0x3f726b.id) || _0x636ae5();
      _0x19e89d = _0x27f7f3;
      _0x12bc72 = 0;
      _0x1b961a = performance.now() + 1500;
      _0x238ba9 = 0;
      _0x19c6eb.clear();
      _0x1f2339 = "";
      _0x503e74.length = 0;
      _0x422d1b.length = 0;
      _0x25c3e4.length = 0;
      _0x1c5216.length = 0;
      _0x3630aa.length = 0;
      _0x24677e.length = 0;
      _0x433ba9 = [];
      _0x5d5156 = [];
      _0x3db4f8 = null;
      _0x2666bf = new THREE.Scene();
      _0x5c960a = {};
      _0x1ebca4 = {};
      _0x3c1ecc = [];
      _0x2666bf.background = new THREE.Color(_0x1ed971.sky);
      _0x2666bf.fog = new THREE.Fog(_0x1ed971.fog || _0x1ed971.sky, 70, 190);
      _0x2666bf.add(new THREE.HemisphereLight(_0x1ed971.night ? 11847382 : 16777215, new THREE.Color(_0x1ed971.ground), _0x1ed971.night ? 0.6 : 0.45));
      const _0x2ef499 = new THREE.DirectionalLight(_0x1ed971.night ? 13820671 : 16777215, _0x1ed971.night ? 0.5 : 0.6);
      _0x2ef499.position.set(30, 60, 20);
      _0x2666bf.add(_0x2ef499);
      globalThis.QuizKartApex?.sky(THREE, _0x2666bf, _0x3f726b.id);
      const _0x4ac80a = _0x3838bb * _0x2071c5 / 2;
      const _0x433268 = _0x4a856e * _0x2071c5 / 2;
      if (_0x1ed971.water) {
        const _0x4d9c91 = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshBasicMaterial({
          color: new THREE.Color(_0x1ed971.water)
        }));
        _0x4d9c91.rotation.x = -Math.PI / 2;
        _0x4d9c91.position.set(_0x4ac80a, -0.06, _0x433268);
        _0x2666bf.add(_0x4d9c91);
        const _0x1d1043 = (_0x3018d1, _0x5439d7, _0x376620) => {
          const _0x3e13f5 = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({
            color: new THREE.Color(_0x3018d1)
          }));
          _0x3e13f5.rotation.x = -Math.PI / 2;
          _0x3e13f5.scale.set(_0x3838bb * _0x2071c5 * 0.66 * _0x5439d7, _0x4a856e * _0x2071c5 * 0.78 * _0x5439d7, 1);
          _0x3e13f5.position.set(_0x4ac80a, _0x376620, _0x433268);
          _0x2666bf.add(_0x3e13f5);
        };
        _0x1d1043(_0x1ed971.sand, 1.06, -0.03);
        _0x1d1043(_0x1ed971.ground, 1, -0.015);
      } else {
        const _0x1e70bf = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({
          color: new THREE.Color(_0x1ed971.ground)
        }));
        _0x1e70bf.rotation.x = -Math.PI / 2;
        _0x1e70bf.position.set(_0x4ac80a, 0, _0x433268);
        globalThis.QuizKartApex?.ground(THREE, _0x1e70bf, _0x3f726b.id);
        _0x2666bf.add(_0x1e70bf);
        if (_0x5d189e(_0x4e619b).length || _0x1fe3a6.sc) {
          _0x1e70bf.material.depthWrite = false;
          _0x1e70bf.renderOrder = -10;
        }
      }
      const _0xec84a = _0x287ad6(_0x1ed971.curbA);
      const _0x46835e = _0x287ad6(_0x1ed971.curbB);
      if (!_0x1fe3a6.openEdges) {
        _0x2666bf.add(_0x27ced1(_0x51237a(-_0x13f1a1 / 2 - 18, _0x13f1a1 / 2 + 18, 0.01), 2236962));
      }
      const _0x41370c = (x, y, i) => !!_0x1fe3a6.sc && _0x1fe3a6.scs.some(sc => {
        if (sc.airOnly) {
          return false;
        }
        const p = _0x4daa5e(x, y, sc);
        return p.d < sc.W / 2 + 6 && (!sc.route || Math.abs(p.p.h - _0x1fe3a6.pts[i].h) < 38 && (p.i <= sc.joinA || p.i >= sc.joinB));
      });
      const _0x22aebd = _0x439f55 => _0x1254e9 => {
        const _0x3b8cc2 = _0x1fe3a6.pts[_0x1254e9];
        const _0x4b03c0 = _0x3b8cc2.x + _0x3b8cc2.nx * _0x439f55 * (_0x13f1a1 / 2 + 6);
        const _0xeb1e02 = _0x3b8cc2.y + _0x3b8cc2.ny * _0x439f55 * (_0x13f1a1 / 2 + 6);
        return _0x11c7de(_0x4b03c0, _0xeb1e02, _0x1254e9).d > _0x13f1a1 / 2 - 2 && !_0x41370c(_0x4b03c0, _0xeb1e02, _0x1254e9);
      };
      if (!_0x1fe3a6.openEdges) {
        _0x2666bf.add(_0x27ced1(_0x51237a(_0x13f1a1 / 2, _0x13f1a1 / 2 + 12, 0.03, _0x22aebd(1), _0x3da013 => Math.floor(_0x3da013 / 3) % 2 ? _0x46835e : _0xec84a), 0, true));
        _0x2666bf.add(_0x27ced1(_0x51237a(-_0x13f1a1 / 2 - 12, -_0x13f1a1 / 2, 0.03, _0x22aebd(-1), _0x54ec94 => Math.floor(_0x54ec94 / 3) % 2 ? _0x46835e : _0xec84a), 0, true));
      }
      _0x2666bf.add((road => globalThis.QuizKartApex?.road(THREE, road, _0x3f726b.id) || road)(_0x27ced1(_0x51237a(-_0x13f1a1 / 2, _0x13f1a1 / 2, 0.02), new THREE.Color(_0x1ed971.road))));
      if (_0x1fe3a6.openEdges) {
        for (const [a, b] of [[-_0x13f1a1 / 2, -_0x13f1a1 / 2 + 4], [_0x13f1a1 / 2 - 4, _0x13f1a1 / 2]]) {
          const g = _0x51237a(a, b, 0.045);
          g.name = "QK Rainbow painted edge";
          _0x2666bf.add(_0x27ced1(g, 15907327));
        }
      }
      if (!_0x1fe3a6.openEdges) {
        const _0x5d2dc7 = _0x1fe3a6.pts;
        const _0x5a4c2e = _0x1fe3a6.N;
        const _0x4d3eef = [];
        const _0x17e78c = [];
        const _0x192a2c = 0.7;
        const _0x27ed47 = _0x13f1a1 / 2 + (globalThis.QuizKartWallContact?.WALL_OFFSET ?? 20);
        const _0x59521f = _0x287ad6(_0x1ed971.railA || _0x1ed971.curbA);
        const _0x3e2509 = _0x287ad6(_0x1ed971.railB || _0x1ed971.curbB);
        for (const _0x37b382 of [-1, 1]) {
          for (let _0xa8a362 = 0; _0xa8a362 < _0x5a4c2e; _0xa8a362++) {
            const _0x305018 = _0x5d2dc7[_0xa8a362];
            const _0x4ac192 = _0x5d2dc7[(_0xa8a362 + 1) % _0x5a4c2e];
            if ((_0x305018.z | _0x4ac192.z) & _0x569641) {
              continue;
            }
            const _0x325e58 = (_0x305018.x + _0x305018.nx * _0x37b382 * _0x27ed47) * _0x2071c5;
            const _0x1446fc = (_0x305018.y + _0x305018.ny * _0x37b382 * _0x27ed47) * _0x2071c5;
            const _0x33db75 = (_0x4ac192.x + _0x4ac192.nx * _0x37b382 * _0x27ed47) * _0x2071c5;
            const _0x7a4b09 = (_0x4ac192.y + _0x4ac192.ny * _0x37b382 * _0x27ed47) * _0x2071c5;
            if ((_0x33db75 - _0x325e58) * _0x305018.tx + (_0x7a4b09 - _0x1446fc) * _0x305018.ty <= 0) {
              continue;
            }
            {
              const _0x28070f = (_0x325e58 + _0x33db75) / 2 / _0x2071c5;
              const _0x431ddd = (_0x1446fc + _0x7a4b09) / 2 / _0x2071c5;
              if (_0x11c7de(_0x28070f, _0x431ddd, _0xa8a362).d < _0x27ed47 - 6 || _0x41370c(_0x28070f, _0x431ddd, _0xa8a362)) {
                continue;
              }
            }
            const _0x571c6a = _0x305018.h * _0x2071c5;
            const _0x722ba2 = _0x4ac192.h * _0x2071c5;
            _0x4d3eef.push(_0x325e58, _0x571c6a, _0x1446fc, _0x33db75, _0x722ba2, _0x7a4b09, _0x325e58, _0x571c6a + _0x192a2c, _0x1446fc, _0x325e58, _0x571c6a + _0x192a2c, _0x1446fc, _0x33db75, _0x722ba2, _0x7a4b09, _0x33db75, _0x722ba2 + _0x192a2c, _0x7a4b09);
            const _0x275e1e = Math.floor(_0xa8a362 / 4) % 2 ? _0x59521f : _0x3e2509;
            for (let _0x9148fa = 0; _0x9148fa < 6; _0x9148fa++) {
              _0x17e78c.push(_0x275e1e[0], _0x275e1e[1], _0x275e1e[2]);
            }
          }
        }
        const _0x366cc5 = new THREE.BufferGeometry();
        _0x366cc5.name = "QK road guardrails";
        _0x366cc5.setAttribute("position", new THREE.Float32BufferAttribute(_0x4d3eef, 3));
        _0x366cc5.setAttribute("color", new THREE.Float32BufferAttribute(_0x17e78c, 3));
        _0x2666bf.add(_0x27ced1(_0x366cc5, 0, true));
        const _0x32dd5d = [];
        const _0x441af6 = [];
        for (const _0x592364 of [-1, 1]) {
          for (let _0x3de679 = 0; _0x3de679 < _0x5a4c2e; _0x3de679++) {
            const _0x33c580 = _0x5d2dc7[_0x3de679];
            const _0x3b5095 = _0x5d2dc7[(_0x3de679 + 1) % _0x5a4c2e];
            const _0x49d83b = _0x27ed47 - 0.12 / _0x2071c5;
            const _0xd6fe9b = _0x27ed47 + 0.12 / _0x2071c5;
            if ((_0x33c580.z | _0x3b5095.z) & _0x569641) {
              continue;
            }
            if ((_0x3b5095.x + _0x3b5095.nx * _0x592364 * _0x27ed47 - (_0x33c580.x + _0x33c580.nx * _0x592364 * _0x27ed47)) * _0x33c580.tx + (_0x3b5095.y + _0x3b5095.ny * _0x592364 * _0x27ed47 - (_0x33c580.y + _0x33c580.ny * _0x592364 * _0x27ed47)) * _0x33c580.ty <= 0) {
              continue;
            }
            if (_0x11c7de((_0x33c580.x + _0x3b5095.x) / 2 + _0x33c580.nx * _0x592364 * _0x27ed47, (_0x33c580.y + _0x3b5095.y) / 2 + _0x33c580.ny * _0x592364 * _0x27ed47, _0x3de679).d < _0x27ed47 - 6 || _0x41370c((_0x33c580.x + _0x3b5095.x) / 2 + _0x33c580.nx * _0x592364 * _0x27ed47, (_0x33c580.y + _0x3b5095.y) / 2 + _0x33c580.ny * _0x592364 * _0x27ed47, _0x3de679)) {
              continue;
            }
            const _0x1adc08 = (_0x55be06, _0x1447ee, _0x384f7c) => [(_0x55be06.x + _0x55be06.nx * _0x592364 * _0x1447ee) * _0x2071c5, _0x384f7c + _0x55be06.h * _0x2071c5, (_0x55be06.y + _0x55be06.ny * _0x592364 * _0x1447ee) * _0x2071c5];
            _0x32dd5d.push(..._0x1adc08(_0x33c580, _0x49d83b, _0x192a2c), ..._0x1adc08(_0x3b5095, _0x49d83b, _0x192a2c), ..._0x1adc08(_0x33c580, _0xd6fe9b, _0x192a2c), ..._0x1adc08(_0x33c580, _0xd6fe9b, _0x192a2c), ..._0x1adc08(_0x3b5095, _0x49d83b, _0x192a2c), ..._0x1adc08(_0x3b5095, _0xd6fe9b, _0x192a2c));
          }
        }
        const _0x1237e6 = new THREE.BufferGeometry();
        _0x1237e6.name = "QK road guardrail caps";
        _0x1237e6.setAttribute("position", new THREE.Float32BufferAttribute(_0x32dd5d, 3));
        _0x2666bf.add(_0x27ced1(_0x1237e6, 2236962));
      }
      _0x2666bf.add(_0x27ced1(_0x51237a(-1.6, 1.6, 0.035, _0x39628e => _0x39628e % 4 < 2), new THREE.Color(_0x1ed971.line)));
      if (!_0x1fe3a6.openEdges) {
        _0x24cb1d(_0x1ed971, _0x3f726b);
      }
      {
        const _0x192a11 = [];
        const _0x40731b = 2;
        const _0x341983 = 20;
        const _0x432ad3 = 18;
        const _0x546378 = (_0x33cf57, _0x28a5b6, _0x46385b, _0x42e69b, _0x4a4dcf, _0x133231, _0x436762, _0x28037e, gridY) => _0x192a11.push(_0x33cf57, gridY, _0x28a5b6, _0x46385b, gridY, _0x42e69b, _0x4a4dcf, gridY, _0x133231, _0x4a4dcf, gridY, _0x133231, _0x46385b, gridY, _0x42e69b, _0x436762, gridY, _0x28037e);
        for (let _0x453004 = 0; _0x453004 < _0xa42843; _0x453004++) {
          const _0xb26b85 = _0x1404e9(_0x453004);
          const _0x586ffc = Math.cos(_0xb26b85.p.ang);
          const _0x1c8ce7 = Math.sin(_0xb26b85.p.ang);
          const _0x15397f = -_0x1c8ce7;
          const _0x512866 = _0x586ffc;
          const _0x31ce82 = (_0x574202, _0x1676fa) => [(_0xb26b85.x + _0x586ffc * _0x574202 + _0x15397f * _0x1676fa) * _0x2071c5, (_0xb26b85.y + _0x1c8ce7 * _0x574202 + _0x512866 * _0x1676fa) * _0x2071c5];
          const _0x24d3f3 = (_0x337bf8, _0x188a54, _0x5ab47c, _0x2d50c8) => {
            const _0x216f12 = _0x31ce82(_0x337bf8, _0x188a54);
            const _0x1cd23c = _0x31ce82(_0x5ab47c, _0x188a54);
            const _0x598698 = _0x31ce82(_0x337bf8, _0x2d50c8);
            const _0xacc5aa = _0x31ce82(_0x5ab47c, _0x2d50c8);
            _0x546378(_0x216f12[0], _0x216f12[1], _0x1cd23c[0], _0x1cd23c[1], _0x598698[0], _0x598698[1], _0xacc5aa[0], _0xacc5aa[1], 0.045 + (_0x3f726b.cup ? _0xb26b85.p.h * _0x2071c5 : 0));
          };
          _0x24d3f3(-_0x341983, -_0x432ad3, _0x341983, -_0x432ad3 + _0x40731b);
          _0x24d3f3(-_0x341983, _0x432ad3 - _0x40731b, _0x341983, _0x432ad3);
          _0x24d3f3(_0x341983 - _0x40731b, -_0x432ad3, _0x341983, _0x432ad3);
        }
        const _0x46b8fd = new THREE.BufferGeometry();
        _0x46b8fd.setAttribute("position", new THREE.Float32BufferAttribute(_0x192a11, 3));
        _0x2666bf.add(_0x27ced1(_0x46b8fd, 16777215));
      }
      {
        const _0x5143f1 = _0x1fe3a6.pts;
        const _0x1ba58d = [];
        const _0x3dd4bd = [];
        const _0x57cc67 = 10;
        const _0x88c3b4 = _0x13f1a1 / _0x57cc67;
        for (let _0x40cdb6 = 0; _0x40cdb6 < 2; _0x40cdb6++) {
          const _0x37f73f = _0x5143f1[_0x40cdb6];
          const _0x1533ea = _0x5143f1[_0x40cdb6 + 1];
          for (let _0x77fb1e = 0; _0x77fb1e < _0x57cc67; _0x77fb1e++) {
            const _0x5d39b5 = -_0x13f1a1 / 2 + _0x77fb1e * _0x88c3b4;
            const _0x250c6f = _0x5d39b5 + _0x88c3b4;
            const _0x1752db = (_0x1220a2, _0x20aed5) => [(_0x1220a2.x + _0x1220a2.nx * _0x20aed5) * _0x2071c5, 0.04 + (_0x3f726b.cup ? _0x1220a2.h * _0x2071c5 : 0), (_0x1220a2.y + _0x1220a2.ny * _0x20aed5) * _0x2071c5];
            _0x1ba58d.push(..._0x1752db(_0x37f73f, _0x5d39b5), ..._0x1752db(_0x1533ea, _0x5d39b5), ..._0x1752db(_0x37f73f, _0x250c6f), ..._0x1752db(_0x37f73f, _0x250c6f), ..._0x1752db(_0x1533ea, _0x5d39b5), ..._0x1752db(_0x1533ea, _0x250c6f));
            const _0x530738 = (_0x40cdb6 + _0x77fb1e) % 2 ? [1, 1, 1] : [0.13, 0.13, 0.13];
            for (let _0x58d215 = 0; _0x58d215 < 6; _0x58d215++) {
              _0x3dd4bd.push(..._0x530738);
            }
          }
        }
        const _0x2bdb76 = new THREE.BufferGeometry();
        _0x2bdb76.setAttribute("position", new THREE.Float32BufferAttribute(_0x1ba58d, 3));
        _0x2bdb76.setAttribute("color", new THREE.Float32BufferAttribute(_0x3dd4bd, 3));
        _0x2666bf.add(_0x27ced1(_0x2bdb76, 0, true));
        const _0x267937 = _0x5f59c7("      START  /  ZIEL      ", "#fff");
        const _0x39250d = _0x1fe3a6.pts[0];
        for (const _0x1048b7 of [-1, 1]) {
          const _0x5e68e6 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 5.4, 6), _0x20c646(16777215));
          _0x5e68e6.position.set((_0x39250d.x + _0x39250d.nx * _0x1048b7 * (_0x13f1a1 / 2 + 30)) * _0x2071c5, 2.7 + (_0x3f726b.cup ? _0x39250d.h * _0x2071c5 : 0), (_0x39250d.y + _0x39250d.ny * _0x1048b7 * (_0x13f1a1 / 2 + 30)) * _0x2071c5);
          _0x3edb73(_0x5e68e6, 1.3).scale.set(1.3, 1.02, 1.3);
          _0x2666bf.add(_0x5e68e6);
        }
        const _0x551d2f = (_0x13f1a1 + 60) * _0x2071c5;
        const _0x3a4d2a = new THREE.Mesh(new THREE.PlaneGeometry(_0x551d2f, _0x551d2f / _0x267937.aspect), new THREE.MeshBasicMaterial({
          map: _0x267937.tex,
          side: THREE.DoubleSide
        }));
        _0x3a4d2a.position.set(_0x39250d.x * _0x2071c5, 4.9 + (_0x3f726b.cup ? _0x39250d.h * _0x2071c5 : 0), _0x39250d.y * _0x2071c5);
        _0x3a4d2a.rotation.y = -_0x39250d.ang - Math.PI / 2;
        _0x2666bf.add(_0x3a4d2a);
      }
      if (_0x3f726b.text) {
        const _0x2fc198 = document.createElement("canvas");
        _0x2fc198.width = 1024;
        _0x2fc198.height = 256;
        const _0xf6a9b3 = _0x2fc198.getContext("2d");
        _0xf6a9b3.font = "900 150px Trebuchet MS, Arial";
        _0xf6a9b3.textAlign = "center";
        _0xf6a9b3.textBaseline = "middle";
        _0xf6a9b3.lineJoin = "round";
        _0xf6a9b3.lineWidth = 24;
        _0xf6a9b3.strokeStyle = "#222";
        _0xf6a9b3.strokeText(_0x3f726b.text, 512, 135);
        _0xf6a9b3.fillStyle = "#fff";
        _0xf6a9b3.fillText(_0x3f726b.text, 512, 135);
        const _0x2a2569 = new THREE.Mesh(new THREE.PlaneGeometry(24, 6), new THREE.MeshBasicMaterial({
          map: _0x91b3a7(_0x2fc198),
          transparent: true
        }));
        _0x2a2569.rotation.x = -Math.PI / 2;
        _0x2a2569.position.set(_0x3f726b.textPos[0] * _0x2071c5, 0.05, _0x3f726b.textPos[1] * _0x2071c5);
        _0x2666bf.add(_0x2a2569);
      }
      for (const _0x461351 of _0x1fe3a6.scs || []) {
        if (!_0x461351.airOnly) {
          _0x46f803(_0x1ed971, _0x461351);
        }
      }
      if (_0x788aa6()) {
        _0x320f5e();
      }
      _0x3c1ecc = [];
      for (const _0x5cdaed of _0x1fe3a6.rails) {
        _0x3e7427(_0x5cdaed);
      }
      if (_0x1fe3a6.pads.length) {
        _0x4a0c57();
      }
      if (_0x1fe3a6.kickers && _0x1fe3a6.kickers.length) {
        _0x7955d();
      }
      if (_0x3f726b.cup) {
        globalThis.QuizKartN64?.scenery(THREE, _0x2666bf, _0x3f726b.id, _0x2071c5, _0x1fe3a6.scs);
        globalThis.QuizKartN64?.mainGap3D?.(THREE, _0x2666bf, _0x1fe3a6, _0x13f1a1, _0x2071c5);
        globalThis.QuizKartN64Landmarks?.draw(THREE, _0x2666bf, _0x3f726b.id, _0x2071c5, _0x1fe3a6);
        if (_0x1fe3a6.train) {
          globalThis.QuizKartKalimariTrain.draw3D(THREE, _0x2666bf, _0x2071c5, _0x1fe3a6.train);
        }
        if (_0x1fe3a6.qkInteractions) {
          globalThis.QuizKartTrackInteractions.draw3D(THREE, _0x2666bf, _0x2071c5, _0x1fe3a6.qkInteractions);
        }
        try {
          // Reine Optik: ein Fehler hier darf das Rennen nie anhalten.
          globalThis.QuizKartTrackside?.draw(THREE, _0x2666bf, _0x3f726b.id, _0x2071c5, _0x1fe3a6, _0x13f1a1, {
            sites: _0x2666bf.getObjectByName("QK N64 scenery")?.userData.sites,
            waters: _0x300f05,
            railway: _0x1fe3a6.train && globalThis.QuizKartKalimariTrain.rails,
            quality: _0x3ae72b
          });
        } catch (err) {
          console.warn("Quiz Kart: Pistenrand-Details nicht verfügbar.", err);
        }
      } else if (_0x3f726b.id === "dirt-stadium") {
        globalThis.QuizKartDirtStadium.scenery(THREE, _0x2666bf, _0x2071c5);
      } else if (_0x3f726b.id === "candy") {
        _0xe07ab6();
      } else if (_0x3f726b.id === "vulkan") {
        _0x1e3804();
      } else if (_0x3f726b.id === "grusel") {
        _0x32c52b();
      } else if (_0x3f726b.id === "xmas") {
        _0x2a1ef1();
      } else {
        _0x1016c2();
      }
      _0x357a69();
      const _0x3eba0e = new THREE.BoxGeometry(1.4, 1.4, 1.4);
      _0x26f954 = new THREE.MeshBasicMaterial({
        map: _0x3053b5
      });
      _0xf8430d = new THREE.MeshBasicMaterial({
        map: _0x5b2a5c
      });
      _0x1f78fd = false;
      _0x2c65fd = new THREE.InstancedMesh(_0x3eba0e, _0x26f954, Math.max(1, _0x5a14bd.length));
      _0x2c65fd.frustumCulled = false;
      _0x2666bf.add(_0x2c65fd);
      qkTintBoxes(false);
      const _0x32b5e8 = _0x3eba0e.clone();
      _0x32b5e8.scale(1.1, 1.1, 1.1);
      _0x4fc5e4 = new THREE.InstancedMesh(_0x32b5e8, _0x55c345, Math.max(1, _0x5a14bd.length));
      _0x4fc5e4.frustumCulled = false;
      _0x2666bf.add(_0x4fc5e4);
      _0x433ba9.push(_0x4fc5e4);
      for (const _0xd7c8c9 of _0x5a14bd) {
        _0x503e74.push({
          x: _0xd7c8c9.x * _0x2071c5,
          y: 1.1 + _0x1e80ea(_0xd7c8c9.gi) * _0x2071c5,
          z: _0xd7c8c9.y * _0x2071c5
        });
      }
      if (_0x2666bf.background?.isTexture) {
        _0x40e1de = null;
      } else {
        _0x1808a2(_0x1ed971);
      }
      _0x1252ac();
      _0x2909f3.clear();
      _0x2e4c4d = _0x1ed971.snow ? 16777215 : _0x1ed971.night ? 8028797 : _0x3f726b.id === "candy" ? 16765158 : _0x3f726b.id === "vulkan" ? 11901562 : 14207400;
      try {
        // Abendlicht nur für Koopa Troopa Beach, reine Optik.
        globalThis.QuizKartSunset?.dress(THREE, _0x2666bf, _0x3f726b.id, {
          renderer: _0x54ffe7,
          keep: [...Object.values(_0x1098e5), _0x1cc323, _0x55c345, _0x26f954, _0xf8430d],
          skip: [_0x41ab2e],
          rebuild() {
            if (_0x54ffe7) {
              _0xc90fe4();
              _0x21ec1f();
            }
          }
        });
      } catch (err) {
        console.warn("Quiz Kart: Abendlicht nicht verfügbar.", err);
      }
      _0x4dd8cd();
    }
    function _0x24cb1d(_0x1a96b0, _0x16cc0f) {
      const _0x3ba112 = _0x1fe3a6.pts;
      const _0x1284d8 = _0x1fe3a6.N;
      const _0x45e0df = _0x13f1a1 / 2 + 20;
      const _0x33efa5 = _0x287ad6(_0x1a96b0.bank || "#5d8f35");
      const _0x236a8a = [];
      const _0x413f2d = [];
      const _0x124c3c = (_0x577ee5, _0x24f82b, _0x1edae4, _0x5200dc, _0x1f6737) => {
        _0x236a8a.push(..._0x577ee5, ..._0x24f82b, ..._0x1edae4, ..._0x1edae4, ..._0x24f82b, ..._0x5200dc);
        for (let _0xfe3c56 = 0; _0xfe3c56 < 6; _0xfe3c56++) {
          _0x413f2d.push(_0x1f6737[0], _0x1f6737[1], _0x1f6737[2]);
        }
      };
      const _0x5e3b6c = (_0x641227, _0x9fe33b, _0x1c1e29) => {
        for (let _0xc621ee = 0; _0xc621ee < _0x1284d8; _0xc621ee += 2) {
          const _0x26cbfb = Math.min(Math.abs(_0xc621ee - _0x1c1e29), _0x1284d8 - Math.abs(_0xc621ee - _0x1c1e29));
          if (_0x26cbfb < 13) {
            continue;
          }
          if ((_0x3ba112[_0xc621ee].x - _0x641227) ** 2 + (_0x3ba112[_0xc621ee].y - _0x9fe33b) ** 2 < (_0x13f1a1 / 2 + 40) ** 2) {
            return true;
          }
        }
        return false;
      };
      const _0x506c39 = [new Float32Array(_0x1284d8), new Float32Array(_0x1284d8)];
      for (let _0x337623 = 0; _0x337623 < _0x1284d8; _0x337623++) {
        const _0x4d5474 = _0x3ba112[_0x337623];
        if (_0x4d5474.h < 0.5 && _0x3ba112[(_0x337623 + 1) % _0x1284d8].h < 0.5) {
          continue;
        }
        for (const _0x620a1 of [0, 1]) {
          const _0x5505f6 = _0x620a1 ? 1 : -1;
          const _0xe3c2e7 = Math.max(_0x4d5474.h, _0x3ba112[(_0x337623 + 1) % _0x1284d8].h) * 2.4;
          let _0x2eb89f = 0;
          for (let _0x544e4f = 16; _0x544e4f <= _0xe3c2e7 + 16; _0x544e4f += 16) {
            const _0x481a37 = Math.min(_0x544e4f, _0xe3c2e7);
            if (_0x5e3b6c(_0x4d5474.x + _0x4d5474.nx * _0x5505f6 * (_0x45e0df + _0x481a37), _0x4d5474.y + _0x4d5474.ny * _0x5505f6 * (_0x45e0df + _0x481a37), _0x337623)) {
              break;
            }
            _0x2eb89f = _0x481a37;
            if (_0x481a37 >= _0xe3c2e7) {
              break;
            }
          }
          _0x506c39[_0x620a1][_0x337623] = _0x2eb89f;
        }
      }
      for (const _0xb2fe88 of [-1, 1]) {
        for (let _0x279dc8 = 0; _0x279dc8 < _0x1284d8; _0x279dc8++) {
          const _0xe9515 = _0x3ba112[_0x279dc8];
          const _0xe93b8d = _0x3ba112[(_0x279dc8 + 1) % _0x1284d8];
          if (_0xe9515.h < 0.5 && _0xe93b8d.h < 0.5) {
            continue;
          }
          const _0x1d776b = (_0x13fcc1, _0x3458c9, _0x4265d4) => [(_0x13fcc1.x + _0x13fcc1.nx * _0xb2fe88 * _0x3458c9) * _0x2071c5, _0x4265d4, (_0x13fcc1.y + _0x13fcc1.ny * _0xb2fe88 * _0x3458c9) * _0x2071c5];
          if ((_0xe9515.z | _0xe93b8d.z) & _0x569641) {
            continue;
          }
          if ((_0xe9515.z | _0xe93b8d.z) & (_0x31aa97 | _0x39245e | _0xb597f4)) {
            _0x124c3c(_0x1d776b(_0xe9515, _0x45e0df, _0xe9515.h * _0x2071c5), _0x1d776b(_0xe93b8d, _0x45e0df, _0xe93b8d.h * _0x2071c5), _0x1d776b(_0xe9515, _0x45e0df, _0xe9515.h * _0x2071c5 - 0.6), _0x1d776b(_0xe93b8d, _0x45e0df, _0xe93b8d.h * _0x2071c5 - 0.6), [0.42, 0.4, 0.38]);
          } else {
            const _0x5a0c5f = _0x506c39[_0xb2fe88 > 0 ? 1 : 0][_0x279dc8];
            const _0x279de0 = Math.min(_0xe9515.h * 2.4, _0x5a0c5f);
            const _0x848eba = Math.min(_0xe93b8d.h * 2.4, _0x5a0c5f);
            _0x124c3c(_0x1d776b(_0xe9515, _0x45e0df, _0xe9515.h * _0x2071c5), _0x1d776b(_0xe93b8d, _0x45e0df, _0xe93b8d.h * _0x2071c5), _0x1d776b(_0xe9515, _0x45e0df + _0x279de0, 0), _0x1d776b(_0xe93b8d, _0x45e0df + _0x848eba, 0), _0xb2fe88 < 0 ? _0x33efa5 : _0x33efa5.map(_0x434857 => _0x434857 * 0.85));
          }
        }
      }
      if (_0x236a8a.length) {
        const _0x1e382c = new THREE.BufferGeometry();
        _0x1e382c.setAttribute("position", new THREE.Float32BufferAttribute(_0x236a8a, 3));
        _0x1e382c.setAttribute("color", new THREE.Float32BufferAttribute(_0x413f2d, 3));
        _0x2666bf.add(_0x27ced1(_0x1e382c, 0, true));
      }
      _0x2666bf.add(_0x27ced1(_0x51237a(-_0x45e0df, _0x45e0df, -0.6, _0x80e231 => _0x3ba112[_0x80e231].z & (_0x31aa97 | _0x39245e | _0xb597f4) && _0x3ba112[_0x80e231].h > 3), _0x1a96b0.snow ? 13227746 : 4867136));
      const _0x1200c7 = [];
      for (let _0x31872c = 0; _0x31872c < _0x1284d8; _0x31872c += 9) {
        const _0x4cf907 = _0x3ba112[_0x31872c];
        if ((!(_0x4cf907.z & _0x1fbae9) || !(_0x4cf907.z & _0x39245e)) && !(_0x4cf907.z & _0xb597f4) || _0x4cf907.h < 50) {
          continue;
        }
        let _0x4c3e5d = Infinity;
        for (let _0x4bf354 = 0; _0x4bf354 < _0x1284d8; _0x4bf354++) {
          const _0xa1f2ec = Math.min(Math.abs(_0x4bf354 - _0x31872c), _0x1284d8 - Math.abs(_0x4bf354 - _0x31872c));
          if (_0xa1f2ec < 45) {
            continue;
          }
          _0x4c3e5d = Math.min(_0x4c3e5d, Math.hypot(_0x3ba112[_0x4bf354].x - _0x4cf907.x, _0x3ba112[_0x4bf354].y - _0x4cf907.y));
        }
        if (_0x4c3e5d < _0x13f1a1 / 2 + 70) {
          continue;
        }
        _0x1200c7.push({
          m: _0x34d93e(_0x4cf907.x * _0x2071c5, _0x4cf907.h * _0x2071c5 / 2 - 0.3, _0x4cf907.y * _0x2071c5, 1, _0x4cf907.h * _0x2071c5 - 0.6, 1)
        });
      }
      _0x23c97e(new THREE.CylinderGeometry(1.1, 1.3, 1, 10), _0x20c646(10130572), _0x1200c7, 1.08);
      for (const _0x415911 of _0x300f05) {
        const _0x4c35cd = new THREE.MeshBasicMaterial({
          color: new THREE.Color(_0x415911.color)
        });
        const _0x576a8a = _0x415911.b.x - _0x415911.a.x;
        const _0x44064b = _0x415911.b.y - _0x415911.a.y;
        const _0x23e579 = Math.hypot(_0x576a8a, _0x44064b);
        const _0x2ecce6 = new THREE.Mesh(new THREE.PlaneGeometry(_0x23e579 * _0x2071c5, _0x415911.w * _0x2071c5), _0x4c35cd);
        _0x2ecce6.rotation.x = -Math.PI / 2;
        _0x2ecce6.rotation.z = -Math.atan2(_0x44064b, _0x576a8a);
        _0x2ecce6.position.set((_0x415911.a.x + _0x415911.b.x) / 2 * _0x2071c5, 0.03, (_0x415911.a.y + _0x415911.b.y) / 2 * _0x2071c5);
        _0x2666bf.add(_0x2ecce6);
        if (_0x415911.lake) {
          const _0x117dc2 = new THREE.Mesh(new THREE.CircleGeometry(_0x415911.lake.r * _0x2071c5, 28), _0x4c35cd);
          _0x117dc2.rotation.x = -Math.PI / 2;
          _0x117dc2.position.set(_0x415911.lake.x * _0x2071c5, 0.032, _0x415911.lake.y * _0x2071c5);
          _0x2666bf.add(_0x117dc2);
        }
        const _0x2b27c8 = new THREE.Mesh(new THREE.PlaneGeometry(_0x23e579 * _0x2071c5, (_0x415911.w + 14) * _0x2071c5), new THREE.MeshBasicMaterial({
          color: 2236962
        }));
        _0x2b27c8.rotation.copy(_0x2ecce6.rotation);
        _0x2b27c8.position.set(_0x2ecce6.position.x, 0.02, _0x2ecce6.position.z);
        _0x2666bf.add(_0x2b27c8);
        if (_0x415911.lake) {
          const _0x19bc03 = new THREE.Mesh(new THREE.CircleGeometry((_0x415911.lake.r + 7) * _0x2071c5, 28), new THREE.MeshBasicMaterial({
            color: 2236962
          }));
          _0x19bc03.rotation.x = -Math.PI / 2;
          _0x19bc03.position.set(_0x415911.lake.x * _0x2071c5, 0.022, _0x415911.lake.y * _0x2071c5);
          _0x2666bf.add(_0x19bc03);
        }
        if (_0x415911.lava && _0x415911.lake) {
          const _0x2d557c = [];
          for (let _0x253afd = 0; _0x253afd < 6; _0x253afd++) {
            const _0x291a11 = new THREE.Mesh(_0x35dcac.puff, new THREE.MeshBasicMaterial({
              color: 16757575
            }));
            _0x2666bf.add(_0x291a11);
            _0x2d557c.push(_0x291a11);
          }
          _0x5d5156.push(_0x299e03 => _0x2d557c.forEach((_0x949fbd, _0x112686) => {
            const _0x406f61 = (_0x299e03 * 0.6 + _0x112686 / 6) % 1;
            const _0x1f448b = _0x112686 * 2.1;
            _0x949fbd.position.set((_0x415911.lake.x + Math.cos(_0x1f448b) * _0x415911.lake.r * 0.5) * _0x2071c5, 0.1 + _0x406f61 * 0.6, (_0x415911.lake.y + Math.sin(_0x1f448b) * _0x415911.lake.r * 0.5) * _0x2071c5);
            _0x949fbd.scale.setScalar(0.4 + _0x406f61 * 0.9);
          }));
        }
      }
      _0xcb0c94 = [];
      const _0x20eb56 = (_0x13f1a1 / 2 + 32) * _0x2071c5;
      const _0x38b658 = 10;
      for (const [_0x1a47ea, _0x195470] of _0x34771e) {
        const _0x4d58fa = [];
        const _0x5b830a = [];
        const _0x37d70e = [];
        for (let _0x482b99 = _0x1a47ea; _0x482b99 <= _0x195470; _0x482b99++) {
          const _0x72e4ba = _0x3ba112[_0x482b99];
          const _0x169db1 = _0x72e4ba.h * _0x2071c5;
          for (let _0x1f2d57 = 0; _0x1f2d57 <= _0x38b658; _0x1f2d57++) {
            const _0x1bbf35 = Math.PI * _0x1f2d57 / _0x38b658;
            _0x4d58fa.push(_0x72e4ba.x * _0x2071c5 + _0x72e4ba.nx * Math.cos(_0x1bbf35) * _0x20eb56, _0x169db1 + Math.sin(_0x1bbf35) * _0x20eb56, _0x72e4ba.y * _0x2071c5 + _0x72e4ba.ny * Math.cos(_0x1bbf35) * _0x20eb56);
          }
          if ((_0x482b99 - _0x1a47ea) % 7 === 3) {
            _0x37d70e.push({
              m: _0x34d93e(_0x72e4ba.x * _0x2071c5, _0x169db1 + _0x20eb56 - 0.35, _0x72e4ba.y * _0x2071c5, 1, 1, 1, Math.PI / 2 - _0x72e4ba.ang)
            });
          }
        }
        for (let _0x160d04 = 0; _0x160d04 < _0x195470 - _0x1a47ea; _0x160d04++) {
          for (let _0x586cd5 = 0; _0x586cd5 < _0x38b658; _0x586cd5++) {
            const _0x4336bb = _0x160d04 * (_0x38b658 + 1) + _0x586cd5;
            const _0x261614 = _0x4336bb + _0x38b658 + 1;
            _0x5b830a.push(_0x4336bb, _0x261614, _0x4336bb + 1, _0x4336bb + 1, _0x261614, _0x261614 + 1);
          }
        }
        const _0x4d5493 = new THREE.BufferGeometry();
        _0x4d5493.setAttribute("position", new THREE.Float32BufferAttribute(_0x4d58fa, 3));
        _0x4d5493.setIndex(_0x5b830a);
        _0x4d5493.computeVertexNormals();
        const _0x534772 = _0x3ba112[_0x1a47ea].h < -20;
        const _0x13a0ea = new THREE.Mesh(_0x4d5493, _0x20c646(_0x534772 ? 4869960 : _0x16cc0f.id === "candy" ? 16177072 : _0x16cc0f.id === "vulkan" ? 5913904 : _0x16cc0f.id === "grusel" ? 5922648 : 9403234, {
          side: THREE.DoubleSide
        }));
        _0x2666bf.add(_0x13a0ea);
        _0xcb0c94.push(_0x13a0ea);
        if (_0x16cc0f.id === "grusel") {
          const _0xea504a = new THREE.SphereGeometry(0.55, 10, 8);
          _0xea504a.scale(1.25, 0.85, 1.25);
          const _0x48eebc = _0x23c97e(_0xea504a, new THREE.MeshBasicMaterial({
            color: 16747039
          }), _0x37d70e.map(_0xfabf14 => ({
            m: _0xfabf14.m.clone().multiply(new THREE.Matrix4().makeTranslation(0, -0.35, 0))
          })), 1.12);
          if (_0x48eebc) {
            _0xcb0c94.push(_0x48eebc);
          }
          const _0x3c452e = [];
          for (let _0x24c3c9 = _0x1a47ea + 4; _0x24c3c9 < _0x195470; _0x24c3c9 += 6) {
            const _0xe88a6d = _0x3ba112[_0x24c3c9];
            const _0x3b88e7 = _0xe88a6d.h * _0x2071c5;
            for (const _0x4ec14e of [-1, 1]) {
              const _0x156fe1 = 0.35 + _0x24c3c9 * 7 % 5 * 0.06;
              _0x3c452e.push({
                m: _0x34d93e(_0xe88a6d.x * _0x2071c5 + _0xe88a6d.nx * _0x4ec14e * Math.cos(_0x156fe1) * (_0x20eb56 - 0.5), _0x3b88e7 + Math.sin(_0x156fe1) * (_0x20eb56 - 0.5), _0xe88a6d.y * _0x2071c5 + _0xe88a6d.ny * _0x4ec14e * Math.cos(_0x156fe1) * (_0x20eb56 - 0.5), 0.6, 1.3, 0.6, _0x24c3c9, _0x4ec14e * 0.5),
                c: (_0x24c3c9 + _0x4ec14e) % 3 ? 8384767 : 11832575
              });
            }
          }
          const _0x4a524c = _0x23c97e(new THREE.OctahedronGeometry(0.7, 0), new THREE.MeshBasicMaterial({
            color: 16777215
          }), _0x3c452e);
          if (_0x4a524c) {
            _0xcb0c94.push(_0x4a524c);
          }
        } else {
          const _0x4c8f6e = _0x23c97e(new THREE.BoxGeometry(0.5, 0.25, 1.6), new THREE.MeshBasicMaterial({
            color: _0x16cc0f.id === "vulkan" ? 16747039 : 16769162
          }), _0x37d70e);
          if (_0x4c8f6e) {
            _0xcb0c94.push(_0x4c8f6e);
          }
        }
        if (_0x534772) {
          _0x4249c5(_0x1a47ea, _0x195470, _0x20eb56, _0x38b658);
          continue;
        }
        for (const _0x504fb3 of [_0x1a47ea, _0x195470]) {
          const _0x4a97bd = _0x3ba112[_0x504fb3];
          const _0x5683db = new THREE.Mesh(new THREE.TorusGeometry(_0x20eb56 + 0.15, 0.75, 6, 18, Math.PI), _0x20c646(_0x16cc0f.id === "candy" ? 16748484 : 10130572));
          _0x5683db.position.set(_0x4a97bd.x * _0x2071c5, _0x4a97bd.h * _0x2071c5, _0x4a97bd.y * _0x2071c5);
          _0x5683db.rotation.y = Math.atan2(_0x4a97bd.tx, _0x4a97bd.ty);
          _0x3edb73(_0x5683db, 1.06);
          _0x2666bf.add(_0x5683db);
        }
        const _0x2dc98b = _0x20eb56 + 8.5;
        const _0x13c9c3 = _0x20eb56 + 4.2;
        const _0x4aec7a = _0x16cc0f.id === "candy";
        const _0x23f038 = _0x9754ec => {
          const _0x368341 = Math.PI * _0x9754ec / _0x38b658;
          if (!_0x4aec7a) {
            return [Math.cos(_0x368341) * _0x2dc98b, Math.sin(_0x368341) * _0x13c9c3];
          }
          const _0x352db1 = Math.cos(_0x368341);
          const _0x33d19a = Math.sin(_0x368341);
          const _0x3c2af0 = Math.max(Math.abs(_0x352db1) / _0x2dc98b, _0x33d19a / _0x13c9c3);
          return [_0x352db1 / _0x3c2af0, _0x33d19a / _0x3c2af0];
        };
        const _0x55f0ce = [];
        const _0x3c8e10 = [];
        const _0x7d51e = [];
        const _0x3efafe = [];
        for (let _0x1a15b1 = _0x1a47ea; _0x1a15b1 <= _0x195470; _0x1a15b1++) {
          const _0x24902d = _0x3ba112[_0x1a15b1];
          const _0x341e9b = _0x24902d.h * _0x2071c5;
          for (let _0x1f93e8 = 0; _0x1f93e8 <= _0x38b658; _0x1f93e8++) {
            const [_0x3bc3b7, _0x1cca2a] = _0x23f038(_0x1f93e8);
            _0x55f0ce.push(_0x24902d.x * _0x2071c5 + _0x24902d.nx * _0x3bc3b7, _0x341e9b + _0x1cca2a, _0x24902d.y * _0x2071c5 + _0x24902d.ny * _0x3bc3b7);
          }
        }
        for (let _0x5002a3 = 0; _0x5002a3 < _0x195470 - _0x1a47ea; _0x5002a3++) {
          for (let _0x44c157 = 0; _0x44c157 < _0x38b658; _0x44c157++) {
            const _0x1d771f = _0x5002a3 * (_0x38b658 + 1) + _0x44c157;
            const _0x36332a = _0x1d771f + _0x38b658 + 1;
            _0x3c8e10.push(_0x1d771f, _0x36332a, _0x1d771f + 1, _0x1d771f + 1, _0x36332a, _0x36332a + 1);
          }
        }
        for (const _0xc31293 of [_0x1a47ea, _0x195470]) {
          const _0x5e252c = _0x3ba112[_0xc31293];
          const _0x432e12 = _0x5e252c.h * _0x2071c5;
          const _0x8840b6 = _0x7d51e.length / 3;
          for (let _0x3169c6 = 0; _0x3169c6 <= _0x38b658; _0x3169c6++) {
            const _0x49e47d = Math.PI * _0x3169c6 / _0x38b658;
            const [_0x288937, _0x24444c] = _0x23f038(_0x3169c6);
            _0x7d51e.push(_0x5e252c.x * _0x2071c5 + _0x5e252c.nx * Math.cos(_0x49e47d) * _0x20eb56, _0x432e12 + Math.sin(_0x49e47d) * _0x20eb56, _0x5e252c.y * _0x2071c5 + _0x5e252c.ny * Math.cos(_0x49e47d) * _0x20eb56, _0x5e252c.x * _0x2071c5 + _0x5e252c.nx * _0x288937, _0x432e12 + _0x24444c, _0x5e252c.y * _0x2071c5 + _0x5e252c.ny * _0x288937);
          }
          for (let _0x38b097 = 0; _0x38b097 < _0x38b658; _0x38b097++) {
            const _0x1bd132 = _0x8840b6 + _0x38b097 * 2;
            _0x3efafe.push(_0x1bd132, _0x1bd132 + 1, _0x1bd132 + 2, _0x1bd132 + 2, _0x1bd132 + 1, _0x1bd132 + 3);
          }
        }
        const _0x5585d3 = new THREE.BufferGeometry();
        _0x5585d3.setAttribute("position", new THREE.Float32BufferAttribute(_0x55f0ce, 3));
        _0x5585d3.setIndex(_0x3c8e10);
        _0x5585d3.computeVertexNormals();
        const _0x2d9c30 = new THREE.Mesh(_0x5585d3, _0x20c646(_0x4aec7a ? 16773600 : _0x16cc0f.id === "vulkan" ? 7031354 : _0x16cc0f.id === "grusel" ? 4082496 : 6266926, {
          side: THREE.DoubleSide
        }));
        const _0x58f93a = new THREE.BufferGeometry();
        _0x58f93a.setAttribute("position", new THREE.Float32BufferAttribute(_0x7d51e, 3));
        _0x58f93a.setIndex(_0x3efafe);
        _0x58f93a.computeVertexNormals();
        const _0x4e832b = new THREE.Mesh(_0x58f93a, _0x20c646(_0x4aec7a ? 16173210 : _0x16cc0f.id === "vulkan" ? 4862760 : _0x16cc0f.id === "grusel" ? 3095344 : 5212712, {
          side: THREE.DoubleSide
        }));
        _0x2666bf.add(_0x4e832b);
        _0xcb0c94.push(_0x4e832b);
        if (_0x4aec7a) {
          const _0x31409a = [];
          const _0x566bb9 = [];
          const _0x579045 = [];
          for (let _0xd27e3b = _0x1a47ea; _0xd27e3b <= _0x195470; _0xd27e3b++) {
            const _0x24c717 = _0x3ba112[_0xd27e3b];
            const _0x1db87e = _0x24c717.h * _0x2071c5 + _0x13c9c3 + 0.05;
            _0x31409a.push(_0x24c717.x * _0x2071c5 - _0x24c717.nx * (_0x2dc98b + 0.2), _0x1db87e, _0x24c717.y * _0x2071c5 - _0x24c717.ny * (_0x2dc98b + 0.2), _0x24c717.x * _0x2071c5 + _0x24c717.nx * (_0x2dc98b + 0.2), _0x1db87e, _0x24c717.y * _0x2071c5 + _0x24c717.ny * (_0x2dc98b + 0.2));
            if ((_0xd27e3b - _0x1a47ea) % 9 === 4) {
              _0x579045.push({
                m: _0x34d93e(_0x24c717.x * _0x2071c5, _0x1db87e + 0.9, _0x24c717.y * _0x2071c5, 1, 1, 1)
              });
            }
          }
          for (let _0x5a149c = 0; _0x5a149c < _0x195470 - _0x1a47ea; _0x5a149c++) {
            const _0x78a195 = _0x5a149c * 2;
            _0x566bb9.push(_0x78a195, _0x78a195 + 2, _0x78a195 + 1, _0x78a195 + 1, _0x78a195 + 2, _0x78a195 + 3);
          }
          const _0x3d58fa = new THREE.BufferGeometry();
          _0x3d58fa.setAttribute("position", new THREE.Float32BufferAttribute(_0x31409a, 3));
          _0x3d58fa.setIndex(_0x566bb9);
          const _0xecf03e = new THREE.Mesh(_0x3d58fa, new THREE.MeshBasicMaterial({
            color: 16748484,
            side: THREE.DoubleSide
          }));
          _0x2666bf.add(_0xecf03e);
          _0xcb0c94.push(_0xecf03e);
          const _0x1c5751 = _0x23c97e(new THREE.SphereGeometry(1, 10, 8), _0x20c646(15218250), _0x579045);
          if (_0x1c5751) {
            _0xcb0c94.push(_0x1c5751);
          }
        }
        _0x2666bf.add(_0x2d9c30);
        _0xcb0c94.push(_0x2d9c30);
      }
    }
    function _0x4249c5(_0x597379, _0x143183, _0x5ba85e, _0x5daeff) {
      const _0x346422 = _0x1fe3a6.pts;
      const _0x3597ee = _0x1fe3a6.N;
      const _0x32aa86 = _0x636ae5();
      const _0x15b6df = (_0x13f1a1 / 2 + 40) * _0x2071c5;
      const _0x4f142e = _0x5d7816 => {
        const _0x1ac92b = Math.PI * _0x5d7816 / _0x5daeff;
        const _0x328750 = Math.cos(_0x1ac92b);
        const _0x1fecba = Math.sin(_0x1ac92b);
        return [_0x328750, _0x1fecba];
      };
      const _0x305e46 = [];
      const _0x295cea = [];
      for (const _0x32f19e of [_0x597379, _0x143183]) {
        const _0x42ec2b = _0x346422[_0x32f19e];
        const _0x22c02e = _0x42ec2b.h * _0x2071c5;
        const _0x57c49f = -_0x22c02e + 0.02;
        const _0x4357cc = _0x305e46.length / 3;
        for (let _0x382419 = 0; _0x382419 <= _0x5daeff; _0x382419++) {
          const [_0x5e45f0, _0x146540] = _0x4f142e(_0x382419);
          const _0x522142 = Math.max(Math.abs(_0x5e45f0) / _0x15b6df, _0x146540 / _0x57c49f);
          _0x305e46.push(_0x42ec2b.x * _0x2071c5 + _0x42ec2b.nx * _0x5e45f0 * _0x5ba85e, _0x22c02e + _0x146540 * _0x5ba85e, _0x42ec2b.y * _0x2071c5 + _0x42ec2b.ny * _0x5e45f0 * _0x5ba85e, _0x42ec2b.x * _0x2071c5 + _0x42ec2b.nx * _0x5e45f0 / _0x522142, _0x22c02e + _0x146540 / _0x522142, _0x42ec2b.y * _0x2071c5 + _0x42ec2b.ny * _0x5e45f0 / _0x522142);
        }
        for (let _0x3bc8d6 = 0; _0x3bc8d6 < _0x5daeff; _0x3bc8d6++) {
          const _0x548626 = _0x4357cc + _0x3bc8d6 * 2;
          _0x295cea.push(_0x548626, _0x548626 + 1, _0x548626 + 2, _0x548626 + 2, _0x548626 + 1, _0x548626 + 3);
        }
      }
      const _0x38a7b1 = new THREE.BufferGeometry();
      _0x38a7b1.setAttribute("position", new THREE.Float32BufferAttribute(_0x305e46, 3));
      _0x38a7b1.setIndex(_0x295cea);
      _0x38a7b1.computeVertexNormals();
      const _0x571210 = new THREE.Mesh(_0x38a7b1, _0x20c646(3815987, {
        side: THREE.DoubleSide
      }));
      _0x2666bf.add(_0x571210);
      const _0x1f57e4 = [];
      for (let _0x13ba3b = _0x597379; _0x13ba3b < _0x143183; _0x13ba3b++) {
        const _0x32ed80 = _0x346422[_0x13ba3b];
        const _0x2fb6d0 = _0x346422[_0x13ba3b + 1];
        const _0xeb3f35 = _0x13f1a1 / 2 + 44;
        const _0x9d343e = (_0x4cac60, _0xa4b6d2) => [(_0x4cac60.x + _0x4cac60.nx * _0xa4b6d2) * _0x2071c5, 0.004, (_0x4cac60.y + _0x4cac60.ny * _0xa4b6d2) * _0x2071c5];
        _0x1f57e4.push(..._0x9d343e(_0x32ed80, -_0xeb3f35), ..._0x9d343e(_0x2fb6d0, -_0xeb3f35), ..._0x9d343e(_0x32ed80, _0xeb3f35), ..._0x9d343e(_0x32ed80, _0xeb3f35), ..._0x9d343e(_0x2fb6d0, -_0xeb3f35), ..._0x9d343e(_0x2fb6d0, _0xeb3f35));
      }
      const _0x34af22 = new THREE.BufferGeometry();
      _0x34af22.setAttribute("position", new THREE.Float32BufferAttribute(_0x1f57e4, 3));
      const _0x26df4f = new THREE.Mesh(_0x34af22, new THREE.MeshBasicMaterial({
        color: new THREE.Color(_0x32aa86.ground),
        side: THREE.DoubleSide
      }));
      _0x2666bf.add(_0x26df4f);
      _0xcb0c94.push(_0x26df4f);
      const _0xe017bf = [];
      for (let _0x3877d7 = 0; _0x3877d7 < _0x3597ee; _0x3877d7++) {
        const _0x424ad2 = _0x346422[_0x3877d7];
        const _0x1b50e0 = _0x346422[(_0x3877d7 + 1) % _0x3597ee];
        if (!((_0x424ad2.z | _0x1b50e0.z) & _0x4e619b) || _0x424ad2.z & _0x174e47 && _0x1b50e0.z & _0x174e47) {
          continue;
        }
        if (_0x424ad2.h > -0.5 && _0x1b50e0.h > -0.5) {
          continue;
        }
        for (const _0x28d9ac of [-1, 1]) {
          const _0x46e2fd = _0x13f1a1 / 2 + 40;
          const _0x50be8b = (_0x486d9c, _0x5cadbf) => [(_0x486d9c.x + _0x486d9c.nx * _0x28d9ac * _0x46e2fd) * _0x2071c5, _0x5cadbf, (_0x486d9c.y + _0x486d9c.ny * _0x28d9ac * _0x46e2fd) * _0x2071c5];
          _0xe017bf.push(..._0x50be8b(_0x424ad2, _0x424ad2.h * _0x2071c5), ..._0x50be8b(_0x1b50e0, _0x1b50e0.h * _0x2071c5), ..._0x50be8b(_0x424ad2, 0.02), ..._0x50be8b(_0x424ad2, 0.02), ..._0x50be8b(_0x1b50e0, _0x1b50e0.h * _0x2071c5), ..._0x50be8b(_0x1b50e0, 0.02));
        }
      }
      if (_0xe017bf.length) {
        const _0x2ac5f8 = new THREE.BufferGeometry();
        _0x2ac5f8.setAttribute("position", new THREE.Float32BufferAttribute(_0xe017bf, 3));
        _0x2ac5f8.computeVertexNormals();
        _0x2666bf.add(new THREE.Mesh(_0x2ac5f8, _0x20c646(3815987, {
          side: THREE.DoubleSide
        })));
      }
    }
    function _0x46f803(_0x163fca, _0x5b8058) {
      const _0xb00b1e = _0x5b8058.pts;
      const _0x43e2ac = _0x5b8058.W / 2;
      const _0x2d8bc5 = _0x5b8058.type === "ice";
      const _0x32682d = [];
      const _0x43ed6b = [];
      const _0x5612b7 = _0x2d8bc5 ? [0.75, 0.9, 0.96] : _0x287ad6(_0x163fca.road);
      const _0x622f1 = [0.48, 0.34, 0.2];
      const _0x32143b = _0x287ad6(_0x163fca.curbA);
      const _0x4f613c = _0x287ad6(_0x163fca.curbB);
      const _0x550627 = (_0x4977ae, _0x33739f, _0x442416, _0x1336f6, _0x4fea18) => {
        _0x32682d.push(..._0x4977ae, ..._0x33739f, ..._0x442416, ..._0x442416, ..._0x33739f, ..._0x1336f6);
        for (let _0x265460 = 0; _0x265460 < 6; _0x265460++) {
          _0x43ed6b.push(_0x4fea18[0], _0x4fea18[1], _0x4fea18[2]);
        }
      };
      const _0x93cacb = (_0x1a8a5f, _0x374005, _0x2a07cb) => [(_0x1a8a5f.x + _0x1a8a5f.nx * _0x374005) * _0x2071c5, _0x2a07cb + _0x1a8a5f.h * _0x2071c5, (_0x1a8a5f.y + _0x1a8a5f.ny * _0x374005) * _0x2071c5];
      for (let _0xc9be64 = 0; _0xc9be64 < _0x5b8058.N - 1; _0xc9be64++) {
        if (_0x5b8058.lipI >= 0 && _0xc9be64 >= _0x5b8058.lipI && _0xc9be64 < _0x5b8058.holeEnd) {
          continue;
        }
        const _0x47516b = _0xb00b1e[_0xc9be64];
        const _0x1f81b9 = _0xb00b1e[_0xc9be64 + 1];
        const _0x3a6b77 = _0xc9be64 >= _0x5b8058.rampI0 && _0xc9be64 < _0x5b8058.lipI;
        const _0x516270 = _0x3a6b77 ? _0xc9be64 >= _0x5b8058.lipI - 2 ? _0xc9be64 % 2 ? [0.98, 0.78, 0.46] : [0.13, 0.13, 0.13] : _0x622f1 : _0x5612b7;
        _0x550627(_0x93cacb(_0x47516b, -_0x43e2ac, 0.025), _0x93cacb(_0x1f81b9, -_0x43e2ac, 0.025), _0x93cacb(_0x47516b, _0x43e2ac, 0.025), _0x93cacb(_0x1f81b9, _0x43e2ac, 0.025), _0x516270);
        if (_0xc9be64 > _0x5b8058.mouthA - 6 && _0xc9be64 < _0x5b8058.mouthB + 6 && !_0x3a6b77) {
          const _0x3e988b = Math.floor(_0xc9be64 / 3) % 2 ? _0x4f613c : _0x32143b;
          _0x550627(_0x93cacb(_0x47516b, _0x43e2ac, 0.03), _0x93cacb(_0x1f81b9, _0x43e2ac, 0.03), _0x93cacb(_0x47516b, _0x43e2ac + 12, 0.03), _0x93cacb(_0x1f81b9, _0x43e2ac + 12, 0.03), _0x3e988b);
          _0x550627(_0x93cacb(_0x47516b, -_0x43e2ac - 12, 0.03), _0x93cacb(_0x1f81b9, -_0x43e2ac - 12, 0.03), _0x93cacb(_0x47516b, -_0x43e2ac, 0.03), _0x93cacb(_0x1f81b9, -_0x43e2ac, 0.03), _0x3e988b);
        }
        if (_0x3a6b77) {
          for (const _0x36632b of [-1, 1]) {
            _0x550627(_0x93cacb(_0x47516b, _0x36632b * _0x43e2ac, 0.025), _0x93cacb(_0x1f81b9, _0x36632b * _0x43e2ac, 0.025), [(_0x47516b.x + _0x47516b.nx * _0x36632b * _0x43e2ac) * _0x2071c5, 0, (_0x47516b.y + _0x47516b.ny * _0x36632b * _0x43e2ac) * _0x2071c5], [(_0x1f81b9.x + _0x1f81b9.nx * _0x36632b * _0x43e2ac) * _0x2071c5, 0, (_0x1f81b9.y + _0x1f81b9.ny * _0x36632b * _0x43e2ac) * _0x2071c5], [0.36, 0.25, 0.15]);
          }
        }
      }
      if (_0x5b8058.lipI >= 0) {
        const _0x499e96 = _0xb00b1e[_0x5b8058.lipI];
        _0x550627(_0x93cacb(_0x499e96, -_0x43e2ac, 0.025), _0x93cacb(_0x499e96, _0x43e2ac, 0.025), [(_0x499e96.x - _0x499e96.nx * _0x43e2ac) * _0x2071c5, -0.2, (_0x499e96.y - _0x499e96.ny * _0x43e2ac) * _0x2071c5], [(_0x499e96.x + _0x499e96.nx * _0x43e2ac) * _0x2071c5, -0.2, (_0x499e96.y + _0x499e96.ny * _0x43e2ac) * _0x2071c5], [0.36, 0.25, 0.15]);
      }
      const _0x36d657 = new THREE.BufferGeometry();
      if (_0x5b8058.route) {
        _0x36d657.name = "QK branch " + _0x5b8058.name;
      }
      _0x36d657.setAttribute("position", new THREE.Float32BufferAttribute(_0x32682d, 3));
      _0x36d657.setAttribute("color", new THREE.Float32BufferAttribute(_0x43ed6b, 3));
      _0x2666bf.add(_0x27ced1(_0x36d657, 0, true));
      if (_0x2d8bc5) {
        const _0x4810c2 = [];
        for (let _0x5f41cf = _0x5b8058.mouthA; _0x5f41cf < _0x5b8058.mouthB - 4; _0x5f41cf += 9) {
          const _0x32a992 = _0xb00b1e[_0x5f41cf];
          const _0x191aed = _0xb00b1e[_0x5f41cf + 4];
          _0x4810c2.push(..._0x93cacb(_0x32a992, -_0x43e2ac * 0.2, 0.032), ..._0x93cacb(_0x191aed, -_0x43e2ac * 0.2, 0.032), ..._0x93cacb(_0x32a992, _0x43e2ac * 0.15, 0.032), ..._0x93cacb(_0x32a992, _0x43e2ac * 0.15, 0.032), ..._0x93cacb(_0x191aed, -_0x43e2ac * 0.2, 0.032), ..._0x93cacb(_0x191aed, _0x43e2ac * 0.15, 0.032));
        }
        const _0x135c14 = new THREE.BufferGeometry();
        _0x135c14.setAttribute("position", new THREE.Float32BufferAttribute(_0x4810c2, 3));
        _0x2666bf.add(new THREE.Mesh(_0x135c14, new THREE.MeshBasicMaterial({
          color: 16777215,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide
        })));
      }
      if (_0x5b8058.lipI < 0) {
        _0x5bff3c(_0x163fca, _0x5b8058);
        return;
      }
      const _0x4d74dd = [];
      const _0x1c81bd = _0xb00b1e[_0x5b8058.lipI];
      const _0x4c22b2 = _0xb00b1e[_0x5b8058.holeEnd];
      const _0x4f4348 = -4;
      const _0x5165ea = _0x43e2ac + 14;
      const _0x16e2a3 = (_0x19ae45, _0x123217, _0x36ede9) => [(_0x19ae45.x + _0x19ae45.nx * _0x123217) * _0x2071c5, _0x36ede9, (_0x19ae45.y + _0x19ae45.ny * _0x123217) * _0x2071c5];
      const _0x10259a = [[_0x16e2a3(_0x1c81bd, -_0x5165ea, 0.01), _0x16e2a3(_0x4c22b2, -_0x5165ea, 0.01), _0x16e2a3(_0x1c81bd, -_0x5165ea, _0x4f4348), _0x16e2a3(_0x4c22b2, -_0x5165ea, _0x4f4348)], [_0x16e2a3(_0x1c81bd, _0x5165ea, 0.01), _0x16e2a3(_0x4c22b2, _0x5165ea, 0.01), _0x16e2a3(_0x1c81bd, _0x5165ea, _0x4f4348), _0x16e2a3(_0x4c22b2, _0x5165ea, _0x4f4348)], [_0x16e2a3(_0x1c81bd, -_0x5165ea, 0.01), _0x16e2a3(_0x1c81bd, _0x5165ea, 0.01), _0x16e2a3(_0x1c81bd, -_0x5165ea, _0x4f4348), _0x16e2a3(_0x1c81bd, _0x5165ea, _0x4f4348)], [_0x16e2a3(_0x4c22b2, -_0x5165ea, 0.01), _0x16e2a3(_0x4c22b2, _0x5165ea, 0.01), _0x16e2a3(_0x4c22b2, -_0x5165ea, _0x4f4348), _0x16e2a3(_0x4c22b2, _0x5165ea, _0x4f4348)], [_0x16e2a3(_0x1c81bd, -_0x5165ea, _0x4f4348), _0x16e2a3(_0x4c22b2, -_0x5165ea, _0x4f4348), _0x16e2a3(_0x1c81bd, _0x5165ea, _0x4f4348), _0x16e2a3(_0x4c22b2, _0x5165ea, _0x4f4348)]];
      for (const [_0x5a8749, _0x221ab3, _0x50d673, _0x559953] of _0x10259a) {
        _0x4d74dd.push(..._0x5a8749, ..._0x221ab3, ..._0x50d673, ..._0x50d673, ..._0x221ab3, ..._0x559953);
      }
      const _0x357caf = new THREE.BufferGeometry();
      _0x357caf.setAttribute("position", new THREE.Float32BufferAttribute(_0x4d74dd, 3));
      _0x2666bf.add(new THREE.Mesh(_0x357caf, new THREE.MeshBasicMaterial({
        color: 329478,
        side: THREE.DoubleSide,
        fog: false
      })));
      _0x5bff3c(_0x163fca, _0x5b8058);
      _0x22beea(_0x5b8058, _0x43e2ac);
    }
    function _0x5bff3c(_0x48c92c, _0xad46f4) {
      if (_0x1fe3a6.openEdges) {
        return;
      }
      const _0x467f6d = _0xad46f4.pts;
      const _0x1bb512 = _0xad46f4.W / 2;
      const _0x5d4a56 = [];
      const _0x108776 = [];
      const _0x21c78f = 0.7;
      const _0x4b367b = _0x1bb512 + 20;
      const _0x227142 = _0x287ad6(_0x48c92c.railA);
      const _0x3db79d = _0x287ad6(_0x48c92c.railB);
      for (const _0x14a191 of [-1, 1]) {
        for (let _0x423f4b = 0; _0x423f4b < _0xad46f4.N - 1; _0x423f4b++) {
          const _0x4818f5 = _0x467f6d[_0x423f4b];
          const _0x4e5b21 = _0x467f6d[_0x423f4b + 1];
          const _0xb302f = (_0x4818f5.x + _0x4e5b21.x) / 2 + _0x4818f5.nx * _0x14a191 * _0x4b367b;
          const _0x1d02e2 = (_0x4818f5.y + _0x4e5b21.y) / 2 + _0x4818f5.ny * _0x14a191 * _0x4b367b;
          if (_0x11c7de(_0xb302f, _0x1d02e2, _0xd00034(_0x423f4b, _0xad46f4)).d < _0x13f1a1 / 2 + 16) {
            continue;
          }
          const _0x4b5f1e = _0x4818f5.h * _0x2071c5;
          const _0x26673b = _0x4e5b21.h * _0x2071c5;
          const _0x394548 = [(_0x4818f5.x + _0x4818f5.nx * _0x14a191 * _0x4b367b) * _0x2071c5, _0x4b5f1e, (_0x4818f5.y + _0x4818f5.ny * _0x14a191 * _0x4b367b) * _0x2071c5];
          const _0x490355 = [(_0x4e5b21.x + _0x4e5b21.nx * _0x14a191 * _0x4b367b) * _0x2071c5, _0x26673b, (_0x4e5b21.y + _0x4e5b21.ny * _0x14a191 * _0x4b367b) * _0x2071c5];
          _0x5d4a56.push(..._0x394548, ..._0x490355, _0x394548[0], _0x4b5f1e + _0x21c78f, _0x394548[2], _0x394548[0], _0x4b5f1e + _0x21c78f, _0x394548[2], ..._0x490355, _0x490355[0], _0x26673b + _0x21c78f, _0x490355[2]);
          const _0x1f04f0 = Math.floor(_0x423f4b / 4) % 2 ? _0x227142 : _0x3db79d;
          for (let _0x275734 = 0; _0x275734 < 6; _0x275734++) {
            _0x108776.push(_0x1f04f0[0], _0x1f04f0[1], _0x1f04f0[2]);
          }
        }
      }
      if (_0x5d4a56.length) {
        const _0xcc0602 = new THREE.BufferGeometry();
        _0xcc0602.setAttribute("position", new THREE.Float32BufferAttribute(_0x5d4a56, 3));
        _0xcc0602.setAttribute("color", new THREE.Float32BufferAttribute(_0x108776, 3));
        _0x2666bf.add(_0x27ced1(_0xcc0602, 0, true));
      }
    }
    function _0x22beea(_0x556025, _0xc5f1be) {
      const _0x161a53 = _0x556025.pts;
      const _0x1085f5 = _0x5f59c7("  ⚠ SCHANZE – NUR MIT TURBO!  ", "#FAC775");
      const _0x18471a = _0x161a53[Math.max(0, _0x556025.rampI0 - 6)];
      for (const _0x1a954e of [-1, 1]) {
        const _0x3be847 = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 5.5 / _0x1085f5.aspect), new THREE.MeshBasicMaterial({
          map: _0x1085f5.tex,
          side: THREE.DoubleSide
        }));
        _0x3be847.position.set((_0x18471a.x + _0x18471a.nx * _0x1a954e * (_0xc5f1be + 34)) * _0x2071c5, 2.2, (_0x18471a.y + _0x18471a.ny * _0x1a954e * (_0xc5f1be + 34)) * _0x2071c5);
        _0x3be847.rotation.y = -_0x18471a.ang + Math.PI / 2;
        _0x2666bf.add(_0x3be847);
        const _0xc8802 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.6, 5), _0x20c646(5913890));
        _0xc8802.position.set(_0x3be847.position.x, 0.8, _0x3be847.position.z);
        _0x2666bf.add(_0xc8802);
      }
    }
    function _0x3d27f0(_0x208896, _0x13a1a4, _0x27ee63) {
      const _0x38b1f5 = document.createElement("canvas");
      _0x38b1f5.width = 64;
      _0x38b1f5.height = 64;
      const _0x5121b8 = _0x38b1f5.getContext("2d");
      _0x5121b8.fillStyle = _0x208896;
      _0x5121b8.fillRect(0, 0, 64, 64);
      _0x5121b8.fillStyle = _0x13a1a4;
      for (let _0x5f62d3 = -2; _0x5f62d3 < 4; _0x5f62d3++) {
        _0x5121b8.beginPath();
        _0x5121b8.moveTo(_0x5f62d3 * 32, 64);
        _0x5121b8.lineTo(_0x5f62d3 * 32 + 16, 64);
        _0x5121b8.lineTo(_0x5f62d3 * 32 + 16 + 64, 0);
        _0x5121b8.lineTo(_0x5f62d3 * 32 + 64, 0);
        _0x5121b8.closePath();
        _0x5121b8.fill();
      }
      const _0x145855 = _0x91b3a7(_0x38b1f5);
      _0x145855.wrapS = _0x145855.wrapT = THREE.RepeatWrapping;
      _0x145855.repeat.set(_0x27ee63 || 1, _0x27ee63 || 1);
      return _0x145855;
    }
    function _0x320f5e() {
      const _0x16c62d = _0x788aa6();
      const _0x40fffd = _0x16c62d.H * _0x2071c5 + 0.4;
      const _0x2c413c = _0x16c62d.r * _0x2071c5;
      const _0x559599 = new THREE.Mesh(new THREE.CylinderGeometry(_0x2c413c, _0x2c413c * 1.04, _0x40fffd, 28), new THREE.MeshToonMaterial({
        map: _0x3d27f0("#ffffff", "#d93a3a", 1),
        gradientMap: _0x54c510
      }));
      _0x559599.material.map.repeat.set(4, Math.max(2, Math.round(_0x40fffd / 4)));
      _0x559599.position.set(_0x16c62d.cx * _0x2071c5, _0x40fffd / 2, _0x16c62d.cy * _0x2071c5);
      _0x3edb73(_0x559599, 1.02);
      _0x2666bf.add(_0x559599);
      const _0x367472 = new THREE.Mesh(new THREE.ConeGeometry(_0x2c413c * 1.12, 5, 28), _0x20c646(14236218));
      _0x367472.position.set(_0x16c62d.cx * _0x2071c5, _0x40fffd + 2.5, _0x16c62d.cy * _0x2071c5);
      _0x3edb73(_0x367472, 1.04);
      _0x2666bf.add(_0x367472);
      const _0x17e1f5 = new THREE.Mesh(new THREE.OctahedronGeometry(1.3, 0), new THREE.MeshBasicMaterial({
        color: 16765503
      }));
      _0x17e1f5.position.set(_0x16c62d.cx * _0x2071c5, _0x40fffd + 6, _0x16c62d.cy * _0x2071c5);
      _0x17e1f5.scale.set(1, 1.3, 0.5);
      _0x2666bf.add(_0x17e1f5);
      _0x5d5156.push(_0x299ea8 => {
        _0x17e1f5.rotation.y = _0x299ea8 * 1.5;
      });
    }
    let _0x3c1ecc = [];
    function _0x3e7427(_0x2ab75e) {
      const _0x20825e = Math.floor(_0x2ab75e.L * 2 / 22);
      const _0x22116f = [];
      for (let _0x16775d = 0; _0x16775d <= _0x20825e; _0x16775d++) {
        const _0x23571c = -_0x2ab75e.L + _0x16775d * 22;
        const _0x116ad9 = _0x2ab75e.x + _0x2ab75e.dx * _0x23571c;
        const _0xc5c156 = _0x2ab75e.y + _0x2ab75e.dy * _0x23571c;
        _0x22116f.push({
          m: _0x34d93e(_0x116ad9 * _0x2071c5, 0.06, _0xc5c156 * _0x2071c5, 0.5, 0.12, 3.2, -_0x2ab75e.ang + Math.PI / 2)
        });
      }
      _0x23c97e(new THREE.BoxGeometry(1, 1, 1), _0x20c646(8017460), _0x22116f);
      for (const _0x3e161c of [-18, 18]) {
        const _0x27ef44 = new THREE.Mesh(new THREE.BoxGeometry(_0x2ab75e.L * 2 * _0x2071c5, 0.12, 0.18), _0x20c646(9080726));
        _0x27ef44.position.set((_0x2ab75e.x - _0x2ab75e.dy * _0x3e161c) * _0x2071c5, 0.14, (_0x2ab75e.y + _0x2ab75e.dx * _0x3e161c) * _0x2071c5);
        _0x27ef44.rotation.y = -_0x2ab75e.ang;
        _0x2666bf.add(_0x27ef44);
      }
      const _0xf205f7 = _0x1fe3a6.pts[_0x2ab75e.i];
      for (const _0x475dc6 of [-1, 1]) {
        const _0x2edc7b = (_0x2ab75e.x + _0x2ab75e.dx * _0x475dc6 * (_0x13f1a1 / 2 + 50) - _0xf205f7.tx * 60 * _0x475dc6) * _0x2071c5;
        const _0x4524df = (_0x2ab75e.y + _0x2ab75e.dy * _0x475dc6 * (_0x13f1a1 / 2 + 50) - _0xf205f7.ty * 60 * _0x475dc6) * _0x2071c5;
        const _0x1fbbd5 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.4, 8), _0x20c646(16777215));
        _0x1fbbd5.position.set(_0x2edc7b, 1.7, _0x4524df);
        _0x3edb73(_0x1fbbd5, 1.2);
        _0x2666bf.add(_0x1fbbd5);
        for (const _0x4d39d2 of [0.75, -0.75]) {
          const _0x2604e6 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.38, 0.08), _0x20c646(16777215));
          _0x2604e6.position.set(_0x2edc7b, 3.1, _0x4524df);
          _0x2604e6.rotation.order = "YXZ";
          _0x2604e6.rotation.y = -_0xf205f7.ang;
          _0x2604e6.rotation.z = _0x4d39d2;
          _0x3edb73(_0x2604e6, 1.15);
          _0x2666bf.add(_0x2604e6);
          const _0x465ddc = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.12, 0.1), _0x20c646(14236218));
          _0x465ddc.position.copy(_0x2604e6.position);
          _0x465ddc.rotation.copy(_0x2604e6.rotation);
          _0x2666bf.add(_0x465ddc);
        }
        const _0x212f40 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 0.2), _0x20c646(2236962));
        _0x212f40.position.set(_0x2edc7b, 2.3, _0x4524df);
        _0x212f40.rotation.y = -_0xf205f7.ang;
        _0x2666bf.add(_0x212f40);
        for (const _0x3626cd of [-0.55, 0.55]) {
          const _0x279f2d = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshBasicMaterial({
            color: 5904922
          }));
          _0x279f2d.position.set(_0x2edc7b + Math.cos(_0xf205f7.ang) * _0x3626cd, 2.3, _0x4524df + Math.sin(_0xf205f7.ang) * _0x3626cd);
          _0x2666bf.add(_0x279f2d);
          _0x279f2d.userData.ri = _0x2ab75e.i;
          _0x3c1ecc.push(_0x279f2d);
        }
      }
    }
    let _0x5c960a = {};
    let _0x1ebca4 = {};
    function _0x4d23fa() {
      const _0x3959f2 = new THREE.Group();
      const _0x21f90d = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.1, 1.8), _0x20c646(12597547));
      _0x21f90d.position.y = 0.9;
      _0x3edb73(_0x21f90d, 1.06);
      _0x3959f2.add(_0x21f90d);
      const _0x3e912d = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1, 1.8), _0x20c646(11088422));
      _0x3e912d.position.set(-1.5, 1.8, 0);
      _0x3959f2.add(_0x3e912d);
      for (const _0x27a8c5 of [-0.8, 0.8]) {
        const _0x597b9d = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 0.16), _0x20c646(16765503));
        _0x597b9d.position.set(0.2, 0.2, _0x27a8c5);
        _0x3959f2.add(_0x597b9d);
      }
      const _0xc3d09 = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 10), _0x20c646(15158332));
      _0xc3d09.position.set(-0.6, 1.9, 0);
      _0x3edb73(_0xc3d09, 1.06);
      _0x3959f2.add(_0xc3d09);
      const _0x5e8aeb = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), _0x20c646(15780000));
      _0x5e8aeb.position.set(-0.5, 2.8, 0);
      _0x3959f2.add(_0x5e8aeb);
      const _0x299839 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), _0x20c646(16777215));
      _0x299839.position.set(-0.2, 2.6, 0);
      _0x299839.scale.set(0.8, 1.1, 1.2);
      _0x3959f2.add(_0x299839);
      const _0xdd9012 = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.8, 10), _0x20c646(15158332));
      _0xdd9012.position.set(-0.55, 3.35, 0);
      _0xdd9012.rotation.z = 0.35;
      _0x3959f2.add(_0xdd9012);
      const _0x37b6ef = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), _0x20c646(16777215));
      _0x37b6ef.position.set(-0.75, 3.7, 0);
      _0x3959f2.add(_0x37b6ef);
      const _0x5c90f5 = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), _0x20c646(9067066));
      _0x5c90f5.position.set(-1.2, 2, 0.5);
      _0x3959f2.add(_0x5c90f5);
      for (const [_0x535616, _0x5df458] of [[3.4, 2236962], [5.4, 16719904]]) {
        const _0x58509b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.7, 0.6), _0x20c646(9067066));
        _0x58509b.position.set(_0x535616, 1.3, 0);
        _0x3edb73(_0x58509b, 1.08);
        _0x3959f2.add(_0x58509b);
        const _0x5a9b49 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.45), _0x20c646(9067066));
        _0x5a9b49.position.set(_0x535616 + 0.85, 1.9, 0);
        _0x3959f2.add(_0x5a9b49);
        const _0x34041a = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({
          color: _0x5df458
        }));
        _0x34041a.position.set(_0x535616 + 1.12, 1.85, 0);
        _0x3959f2.add(_0x34041a);
        for (const _0x257fa6 of [-0.18, 0.18]) {
          const _0x1a1116 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.7, 5), _0x20c646(5913890));
          _0x1a1116.position.set(_0x535616 + 0.75, 2.4, _0x257fa6);
          _0x1a1116.rotation.x = _0x257fa6 * 2;
          _0x3959f2.add(_0x1a1116);
        }
        for (const _0x2959d2 of [-0.5, 0.5]) {
          for (const _0xfa8c9e of [-0.2, 0.2]) {
            const _0x462194 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 5), _0x20c646(5913890));
            _0x462194.position.set(_0x535616 + _0x2959d2, 0.5, _0xfa8c9e);
            _0x3959f2.add(_0x462194);
          }
        }
      }
      _0x3959f2.visible = false;
      _0x2666bf.add(_0x3959f2);
      return _0x3959f2;
    }
    function _0x2a1ef1() {
      const _0x16afb0 = _0x3c5c70.map(_0x368dac => ({
        x: _0x368dac.x,
        y: _0x368dac.y,
        s: 0.8 + _0x368dac.s / 30,
        k: _0x368dac.k
      })).concat(_0x4bbb2b(70, 51));
      const _0x45030f = _0x16afb0.filter(_0x348c27 => _0x348c27.k < 0.3);
      const _0x319f2e = _0x16afb0.filter(_0xea8215 => _0xea8215.k >= 0.3);
      const _0x5a870b = [];
      const _0x14fe3b = [];
      const _0x87cd8e = [];
      const _0xb059af = [];
      _0x319f2e.forEach((_0xab9d0, _0x41b5e0) => {
        const _0x25e49d = _0xab9d0.s * 1.2;
        const _0x238fcc = _0xab9d0.x * _0x2071c5;
        const _0x10c11c = _0xab9d0.y * _0x2071c5;
        _0x87cd8e.push({
          m: _0x34d93e(_0x238fcc, _0x25e49d * 0.6, _0x10c11c, _0x25e49d, _0x25e49d, _0x25e49d)
        });
        for (let _0x435476 = 0; _0x435476 < 3; _0x435476++) {
          _0x5a870b.push({
            m: _0x34d93e(_0x238fcc, (1.6 + _0x435476 * 1.35) * _0x25e49d, _0x10c11c, (1.9 - _0x435476 * 0.45) * _0x25e49d, _0x25e49d, (1.9 - _0x435476 * 0.45) * _0x25e49d, _0x41b5e0)
          });
          _0x14fe3b.push({
            m: _0x34d93e(_0x238fcc, (2.15 + _0x435476 * 1.35) * _0x25e49d, _0x10c11c, (0.95 - _0x435476 * 0.22) * _0x25e49d, _0x25e49d * 0.45, (0.95 - _0x435476 * 0.22) * _0x25e49d, _0x41b5e0)
          });
        }
        if (_0x41b5e0 % 2 === 0) {
          for (let _0x125f55 = 0; _0x125f55 < 4; _0x125f55++) {
            const _0x478e0e = _0x41b5e0 * 1.3 + _0x125f55 * 1.6;
            const _0x53ff8f = (1.5 - _0x125f55 % 3 * 0.35) * _0x25e49d;
            _0xb059af.push({
              m: _0x34d93e(_0x238fcc + Math.cos(_0x478e0e) * _0x53ff8f, (1.3 + _0x125f55 % 3 * 1.3) * _0x25e49d, _0x10c11c + Math.sin(_0x478e0e) * _0x53ff8f, _0x25e49d * 0.28, _0x25e49d * 0.28, _0x25e49d * 0.28),
              c: [14236218, 16765503, 3640029, 16777215][_0x125f55 % 4]
            });
          }
        }
      });
      _0x23c97e(new THREE.CylinderGeometry(0.25, 0.32, 1.2, 6), _0x20c646(7031339), _0x87cd8e);
      _0x23c97e(new THREE.ConeGeometry(1, 2.2, 8), _0x20c646(3111498), _0x5a870b, 1.06);
      _0x23c97e(new THREE.ConeGeometry(1, 1.2, 8), _0x20c646(16777215), _0x14fe3b);
      _0x23c97e(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({
        color: 16777215
      }), _0xb059af);
      const _0x424b51 = new THREE.MeshToonMaterial({
        map: _0x3d27f0("#ffffff", "#d93a3a", 2),
        gradientMap: _0x54c510
      });
      const _0x30790b = new THREE.CylinderGeometry(0.22, 0.22, 3.2, 10);
      _0x30790b.translate(0, 1.6, 0);
      const _0x698295 = new THREE.TorusGeometry(0.55, 0.22, 8, 14, Math.PI);
      _0x698295.translate(0.55, 3.2, 0);
      const _0x114986 = _0x45030f.map((_0x47551e, _0x214ce6) => ({
        m: _0x34d93e(_0x47551e.x * _0x2071c5, 0, _0x47551e.y * _0x2071c5, _0x47551e.s * 1.3, _0x47551e.s * 1.3, _0x47551e.s * 1.3, _0x214ce6 * 1.9)
      }));
      _0x23c97e(_0x30790b, _0x424b51, _0x114986, 1.12);
      _0x23c97e(_0x698295, _0x424b51, _0x114986);
      const _0x2b12ef = [];
      _0x319f2e.filter((_0x1a6ee4, _0x5b0890) => _0x5b0890 % 3 === 0).forEach((_0x39e2dc, _0x490475) => {
        const _0x5eb4ed = _0x490475 * 2.3;
        _0x2b12ef.push({
          m: _0x34d93e(_0x39e2dc.x * _0x2071c5 + Math.cos(_0x5eb4ed) * 2.4, 0.45, _0x39e2dc.y * _0x2071c5 + Math.sin(_0x5eb4ed) * 2.4, 0.9, 0.9, 0.9, _0x5eb4ed),
          c: [14236218, 3640029, 8353757, 1941109][_0x490475 % 4]
        });
      });
      _0x23c97e(new THREE.BoxGeometry(1, 1, 1), _0x20c646(16777215), _0x2b12ef, 1.08);
      _0x23c97e(new THREE.BoxGeometry(1.04, 1.04, 0.2), _0x20c646(16765503), _0x2b12ef);
      const _0x1c34bb = _0x3c5c70.filter((_0x533a3b, _0x595d10) => _0x595d10 % 11 === 5).slice(0, 8);
      const _0x5271d2 = [];
      const _0x111aab = [];
      const _0x306e1b = [];
      _0x1c34bb.forEach((_0x44b54b, _0x50df6f) => {
        const _0x3d9755 = _0x44b54b.x * _0x2071c5 + 2;
        const _0x170c29 = _0x44b54b.y * _0x2071c5 - 1.5;
        _0x5271d2.push({
          m: _0x34d93e(_0x3d9755, 0.9, _0x170c29, 1.1, 1.1, 1.1)
        }, {
          m: _0x34d93e(_0x3d9755, 2.3, _0x170c29, 0.75, 0.75, 0.75)
        }, {
          m: _0x34d93e(_0x3d9755, 3.3, _0x170c29, 0.5, 0.5, 0.5)
        });
        _0x111aab.push({
          m: _0x34d93e(_0x3d9755, 3.85, _0x170c29, 0.42, 0.5, 0.42)
        });
        _0x306e1b.push({
          m: _0x34d93e(_0x3d9755 + 0.5, 3.3, _0x170c29, 0.12, 0.5, 0.12, 0, 0, -Math.PI / 2)
        });
      });
      _0x23c97e(new THREE.SphereGeometry(1, 12, 10), _0x20c646(16777215), _0x5271d2, 1.06);
      _0x23c97e(new THREE.CylinderGeometry(1, 1, 1, 10), _0x20c646(2236962), _0x111aab);
      _0x23c97e(new THREE.ConeGeometry(1, 1, 6), _0x20c646(16747039), _0x306e1b);
      {
        const _0x28f9ef = _0x1fe3a6.pts[0];
        const _0x2145da = (_0x28f9ef.x + _0x28f9ef.nx * (_0x13f1a1 / 2 + 150)) * _0x2071c5;
        const _0x15952f = (_0x28f9ef.y + _0x28f9ef.ny * (_0x13f1a1 / 2 + 150)) * _0x2071c5;
        for (let _0x2f28ed = 0; _0x2f28ed < 4; _0x2f28ed++) {
          const _0x4db3bf = new THREE.Mesh(new THREE.ConeGeometry(4.2 - _0x2f28ed * 0.9, 4, 10), _0x20c646(3111498));
          _0x4db3bf.position.set(_0x2145da, 3 + _0x2f28ed * 2.6, _0x15952f);
          _0x3edb73(_0x4db3bf, 1.04);
          _0x2666bf.add(_0x4db3bf);
        }
        const _0x273504 = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshBasicMaterial({
          color: 16765503
        }));
        _0x273504.position.set(_0x2145da, 13.6, _0x15952f);
        _0x273504.scale.set(1, 1.3, 0.5);
        _0x2666bf.add(_0x273504);
        _0x5d5156.push(_0x23b960 => {
          _0x273504.rotation.y = _0x23b960 * 1.2;
        });
      }
      const _0x167866 = _0x3e9c1e(17);
      const _0x3c3a68 = _0x3838bb * _0x2071c5 / 2;
      const _0x4099bc = _0x4a856e * _0x2071c5 / 2;
      for (let _0x38bd33 = 0; _0x38bd33 < 16; _0x38bd33++) {
        const _0x1e67e3 = _0x38bd33 / 16 * Math.PI * 2 + 0.2;
        const _0x540e9b = 12 + _0x167866() * 12;
        const _0x340369 = new THREE.Mesh(new THREE.ConeGeometry(24 + _0x167866() * 10, _0x540e9b, 7), _0x20c646(15331574));
        _0x340369.position.set(_0x3c3a68 + Math.cos(_0x1e67e3) * (_0x3838bb * _0x2071c5 * 0.62 + 22), _0x540e9b / 2 - 2, _0x4099bc + Math.sin(_0x1e67e3) * (_0x4a856e * _0x2071c5 * 0.78 + 22));
        _0x3edb73(_0x340369, 1.03);
        _0x2666bf.add(_0x340369);
      }
      if (_0x3ae72b >= 1) {
        const _0x27db27 = _0x3ae72b >= 2 ? 1400 : 700;
        const _0x3a9d7d = new Float32Array(_0x27db27 * 3);
        for (let _0x44afc0 = 0; _0x44afc0 < _0x27db27; _0x44afc0++) {
          _0x3a9d7d[_0x44afc0 * 3] = _0x167866() * _0x3838bb * _0x2071c5;
          _0x3a9d7d[_0x44afc0 * 3 + 1] = _0x167866() * 30;
          _0x3a9d7d[_0x44afc0 * 3 + 2] = _0x167866() * _0x4a856e * _0x2071c5;
        }
        const _0x187e98 = new THREE.BufferGeometry();
        _0x187e98.setAttribute("position", new THREE.BufferAttribute(_0x3a9d7d, 3));
        const _0x470ad = new THREE.Points(_0x187e98, new THREE.PointsMaterial({
          color: 16777215,
          size: 0.35
        }));
        _0x2666bf.add(_0x470ad);
        let _0x44ae1e = null;
        _0x5d5156.push(_0x2aab22 => {
          const _0x5c9bcf = _0x44ae1e == null ? 0 : Math.min(0.1, _0x2aab22 - _0x44ae1e);
          _0x44ae1e = _0x2aab22;
          const _0x5069bc = _0x187e98.attributes.position.array;
          for (let _0xd9fd64 = 0; _0xd9fd64 < _0x27db27; _0xd9fd64++) {
            _0x5069bc[_0xd9fd64 * 3 + 1] -= _0x5c9bcf * 3;
            if (_0x5069bc[_0xd9fd64 * 3 + 1] < 0) {
              _0x5069bc[_0xd9fd64 * 3 + 1] += 30;
            }
            _0x5069bc[_0xd9fd64 * 3] += Math.sin(_0x2aab22 + _0xd9fd64) * 0.01;
          }
          _0x187e98.attributes.position.needsUpdate = true;
        });
      }
    }
    function _0x7955d() {
      const _0x35f7e4 = _0x54f9f9 * _0x2071c5;
      const _0x29ae13 = _0x3dec6d * _0x2071c5;
      const _0x55e599 = (_0x13f1a1 + 6) * _0x2071c5;
      const _0x702678 = [[-_0x35f7e4, 0, -_0x55e599 / 2], [0, _0x29ae13, -_0x55e599 / 2], [0, 0, -_0x55e599 / 2], [-_0x35f7e4, 0, _0x55e599 / 2], [0, _0x29ae13, _0x55e599 / 2], [0, 0, _0x55e599 / 2]];
      const _0xa85e3f = [0, 4, 1, 0, 3, 4, 1, 5, 2, 1, 4, 5, 0, 1, 2, 3, 5, 4];
      const _0x89d0a2 = [];
      for (const _0x247265 of _0xa85e3f) {
        _0x89d0a2.push(..._0x702678[_0x247265]);
      }
      const _0x23de1d = new THREE.BufferGeometry();
      _0x23de1d.setAttribute("position", new THREE.Float32BufferAttribute(_0x89d0a2, 3));
      _0x23de1d.computeVertexNormals();
      const _0x356e40 = _0x20c646(15703847, {
        side: THREE.DoubleSide
      });
      const _0x4a4f42 = new THREE.BoxGeometry(0.35, 0.12, _0x55e599);
      for (const _0x470669 of _0x1fe3a6.kickers) {
        const _0x1859f6 = new THREE.Mesh(_0x23de1d, _0x356e40);
        _0x1859f6.position.set(_0x470669.x * _0x2071c5, _0x1e80ea(_0x470669.i) * _0x2071c5 + 0.02, _0x470669.y * _0x2071c5);
        _0x1859f6.rotation.y = -_0x470669.ang;
        _0x3edb73(_0x1859f6, 1.03);
        _0x2666bf.add(_0x1859f6);
        const _0x55d8ff = new THREE.Mesh(_0x4a4f42, _0x1098e5.black);
        _0x55d8ff.position.set(-0.18, _0x29ae13 + 0.02, 0);
        _0x1859f6.add(_0x55d8ff);
      }
    }
    function _0x4a0c57() {
      const _0x46041a = document.createElement("canvas");
      _0x46041a.width = 128;
      _0x46041a.height = 64;
      const _0x3ea56a = _0x46041a.getContext("2d");
      _0x3ea56a.fillStyle = "#7ff0ff";
      _0x3ea56a.fillRect(0, 0, 128, 64);
      _0x3ea56a.strokeStyle = "#1d6f7a";
      _0x3ea56a.lineWidth = 6;
      _0x3ea56a.strokeRect(3, 3, 122, 58);
      _0x3ea56a.lineWidth = 9;
      _0x3ea56a.lineJoin = "round";
      _0x3ea56a.beginPath();
      for (const _0x22a778 of [30, 64, 98]) {
        _0x3ea56a.moveTo(_0x22a778 - 12, 14);
        _0x3ea56a.lineTo(_0x22a778 + 10, 32);
        _0x3ea56a.lineTo(_0x22a778 - 12, 50);
      }
      _0x3ea56a.stroke();
      const _0x49d9d9 = new THREE.MeshBasicMaterial({
        map: _0x91b3a7(_0x46041a),
        transparent: true,
        opacity: 0.95
      });
      for (const _0x235b30 of _0x1fe3a6.pads) {
        const _0x3c4765 = _0x235b30.sc ? 0 : _0x1e80ea(_0x235b30.i) * _0x2071c5;
        const _0x3202ea = new THREE.Mesh(new THREE.PlaneGeometry(_0x235b30.hl * 2 * _0x2071c5, _0x235b30.hw * 2 * _0x2071c5), _0x49d9d9);
        _0x3202ea.rotation.order = "YXZ";
        _0x3202ea.rotation.y = -_0x235b30.ang;
        _0x3202ea.rotation.x = -Math.PI / 2;
        _0x3202ea.position.set(_0x235b30.x * _0x2071c5, 0.05 + _0x3c4765, _0x235b30.y * _0x2071c5);
        _0x2666bf.add(_0x3202ea);
      }
      _0x5d5156.push(_0x59d68d => {
        _0x49d9d9.opacity = 0.75 + Math.sin(_0x59d68d * 5) * 0.2;
      });
    }
    function _0x32c52b() {
      const _0x226b8b = _0x3c5c70.map(_0xbf71f3 => ({
        x: _0xbf71f3.x,
        y: _0xbf71f3.y,
        s: 0.8 + _0xbf71f3.s / 30,
        k: _0xbf71f3.k
      })).concat(_0x4bbb2b(70, 51));
      const _0x299aea = _0x226b8b.filter(_0x591d8b => _0x591d8b.k < 0.5);
      const _0x256f0c = _0x226b8b.filter(_0x5a0177 => _0x5a0177.k >= 0.5);
      const _0x3b0d7c = _0x299aea.map((_0x56f80b, _0xf4d5b5) => ({
        m: _0x34d93e(_0x56f80b.x * _0x2071c5, _0x56f80b.s * 0.7, _0x56f80b.y * _0x2071c5, _0x56f80b.s, _0x56f80b.s, _0x56f80b.s, _0xf4d5b5 * 0.7, 0, (_0xf4d5b5 % 5 - 2) * 0.06)
      }));
      _0x23c97e(new THREE.BoxGeometry(1.1, 1.4, 0.3), _0x20c646(9081998), _0x3b0d7c, 1.08);
      const _0x1529df = new THREE.CylinderGeometry(0.55, 0.55, 0.3, 12, 1, false, 0, Math.PI);
      _0x1529df.rotateX(Math.PI / 2);
      _0x1529df.rotateZ(Math.PI / 2);
      _0x1529df.translate(0, 0.7, 0);
      _0x23c97e(_0x1529df, _0x20c646(9081998), _0x3b0d7c);
      const _0x25a3c5 = new THREE.CylinderGeometry(0.22, 0.38, 4.6, 6);
      _0x25a3c5.translate(0, 2.3, 0);
      _0x23c97e(_0x25a3c5, _0x20c646(2761760), _0x256f0c.map(_0x376be5 => ({
        m: _0x34d93e(_0x376be5.x * _0x2071c5, 0, _0x376be5.y * _0x2071c5, _0x376be5.s, _0x376be5.s, _0x376be5.s)
      })), 1.1);
      const _0xaa95c3 = new THREE.CylinderGeometry(0.07, 0.14, 2.2, 5);
      _0xaa95c3.translate(0, 1.1, 0);
      const _0x47c1dd = [];
      _0x256f0c.forEach((_0x4f6296, _0x27e172) => {
        for (let _0x44f07c = 0; _0x44f07c < 3; _0x44f07c++) {
          const _0x5b0127 = _0x27e172 * 1.7 + _0x44f07c * 2.1;
          _0x47c1dd.push({
            m: _0x34d93e(_0x4f6296.x * _0x2071c5, (2.4 + _0x44f07c * 0.8) * _0x4f6296.s, _0x4f6296.y * _0x2071c5, _0x4f6296.s, _0x4f6296.s, _0x4f6296.s, _0x5b0127, 0, 0.9 - _0x44f07c * 0.15)
          });
        }
      });
      _0x23c97e(_0xaa95c3, _0x20c646(2761760), _0x47c1dd);
      const _0x45b7f0 = _0x3c5c70.filter((_0x526782, _0x2ae0c2) => _0x2ae0c2 % 7 === 0).map((_0x49450a, _0x314bad) => ({
        m: _0x34d93e(_0x49450a.x * _0x2071c5 + 1.6, 0.45, _0x49450a.y * _0x2071c5 + 1.2, 1.2, 0.85, 1.2, _0x314bad)
      }));
      _0x23c97e(new THREE.SphereGeometry(0.6, 10, 8), _0x20c646(16747039), _0x45b7f0, 1.1);
      const _0x6e2774 = _0x3e9c1e(13);
      const _0x2fd9f5 = _0x3838bb * _0x2071c5 / 2;
      const _0x18f7d7 = _0x4a856e * _0x2071c5 / 2;
      for (let _0xe576a4 = 0; _0xe576a4 < 16; _0xe576a4++) {
        const _0x59592d = _0xe576a4 / 16 * Math.PI * 2 + 0.2;
        const _0x58af39 = 14 + _0x6e2774() * 12;
        const _0x11c97a = new THREE.Mesh(new THREE.ConeGeometry(22 + _0x6e2774() * 10, _0x58af39, 6), _0x20c646(2502698));
        _0x11c97a.position.set(_0x2fd9f5 + Math.cos(_0x59592d) * (_0x3838bb * _0x2071c5 * 0.62 + 22), _0x58af39 / 2 - 2, _0x18f7d7 + Math.sin(_0x59592d) * (_0x4a856e * _0x2071c5 * 0.78 + 22));
        _0x3edb73(_0x11c97a, 1.03);
        _0x2666bf.add(_0x11c97a);
      }
      const _0x39913b = new THREE.Mesh(new THREE.SphereGeometry(14, 20, 14), new THREE.MeshBasicMaterial({
        color: 15856870,
        fog: false
      }));
      _0x39913b.position.set(_0x2fd9f5 + 60, 95, _0x18f7d7 - 230);
      _0x2666bf.add(_0x39913b);
      const _0x4d8ed4 = [];
      const _0x5b19d2 = new THREE.MeshBasicMaterial({
        color: 13621459,
        transparent: true,
        opacity: 0.16,
        depthWrite: false
      });
      const _0x2dfcf7 = new THREE.SphereGeometry(1, 12, 6);
      for (let _0x271658 = 0; _0x271658 < 18; _0x271658++) {
        const _0x47e430 = new THREE.Mesh(_0x2dfcf7, _0x5b19d2);
        _0x47e430.scale.set(16 + _0x6e2774() * 14, 1.6, 9 + _0x6e2774() * 8);
        _0x2666bf.add(_0x47e430);
        _0x4d8ed4.push({
          m: _0x47e430,
          x: _0x6e2774() * _0x3838bb * _0x2071c5,
          z: _0x6e2774() * _0x4a856e * _0x2071c5,
          sp: 0.4 + _0x6e2774() * 0.6
        });
      }
      _0x5d5156.push(_0x21c0f5 => _0x4d8ed4.forEach((_0x36847a, _0x3d4051) => {
        _0x36847a.m.position.set((_0x36847a.x + _0x21c0f5 * _0x36847a.sp * 3) % (_0x3838bb * _0x2071c5 + 40) - 20, 0.6, _0x36847a.z + Math.sin(_0x21c0f5 * 0.2 + _0x3d4051) * 4);
      }));
      const _0xbac85a = new THREE.BufferGeometry();
      _0xbac85a.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, -1.4, 0.3, -0.4, -0.5, 0, 0.5, 0, 0, 0, 1.4, 0.3, -0.4, 0.5, 0, 0.5], 3));
      const _0x78ba99 = [];
      for (let _0x2ac276 = 0; _0x2ac276 < 8; _0x2ac276++) {
        const _0x53d1ec = new THREE.Mesh(_0xbac85a, new THREE.MeshBasicMaterial({
          color: 724236,
          side: THREE.DoubleSide
        }));
        _0x2666bf.add(_0x53d1ec);
        _0x78ba99.push(_0x53d1ec);
      }
      _0x5d5156.push(_0x550dea => _0x78ba99.forEach((_0x4d87d5, _0x64492f) => {
        const _0x253698 = _0x550dea * (0.3 + _0x64492f * 0.03) + _0x64492f * 0.8;
        const _0xfd970d = 40 + _0x64492f * 9;
        _0x4d87d5.position.set(_0x2fd9f5 + Math.cos(_0x253698) * _0xfd970d, 14 + _0x64492f * 1.5 + Math.sin(_0x550dea * 3 + _0x64492f) * 1.2, _0x18f7d7 + Math.sin(_0x253698) * _0xfd970d * 0.6);
        _0x4d87d5.rotation.y = -_0x253698;
        _0x4d87d5.scale.set(1, 1 + Math.sin(_0x550dea * 14 + _0x64492f) * 0.6, 1);
      }));
    }
    function _0x357a69() {
      const _0x163e55 = _0x3e9c1e(41 + _0x27f7f3);
      const _0x4c52dc = [];
      const _0x428693 = new THREE.SphereGeometry(1, 9, 6);
      for (let _0x39f030 = 0; _0x39f030 < 16; _0x39f030++) {
        const _0x48d4df = _0x163e55() * _0x3838bb * _0x2071c5;
        const _0x3eff40 = _0x163e55() * _0x4a856e * _0x2071c5;
        const _0x26e15b = 26 + _0x163e55() * 14;
        const _0x555755 = 2.5 + _0x163e55() * 2;
        for (let _0x7b634e = 0; _0x7b634e < 3; _0x7b634e++) {
          _0x4c52dc.push({
            m: _0x34d93e(_0x48d4df + (_0x7b634e - 1) * _0x555755 * 1.3, _0x26e15b + (_0x7b634e === 1 ? _0x555755 * 0.4 : 0), _0x3eff40 + _0x163e55() * 2, _0x555755 * (_0x7b634e === 1 ? 1.3 : 1), _0x555755 * 0.8, _0x555755)
          });
        }
      }
      _0x41ab2e = _0x23c97e(_0x428693, new THREE.MeshToonMaterial({
        color: _0x636ae5().night ? 5858143 : 16777215,
        gradientMap: _0x54c510,
        fog: false
      }), _0x4c52dc);
    }
    function _0x1016c2() {
      const _0x3d5ca5 = _0x3c5c70.map(_0x179d17 => ({
        x: _0x179d17.x,
        y: _0x179d17.y,
        s: 0.8 + _0x179d17.s / 30
      })).concat(_0x4bbb2b(70, 21));
      const _0x10a7a3 = new THREE.ConeGeometry(1.4, 3.4, 7);
      const _0x38fe88 = new THREE.CylinderGeometry(0.28, 0.34, 1.3, 6);
      _0x23c97e(_0x10a7a3, _0x20c646(4168238), _0x3d5ca5.map(_0x3d3e8c => ({
        m: _0x34d93e(_0x3d3e8c.x * _0x2071c5, _0x3d3e8c.s * 3, _0x3d3e8c.y * _0x2071c5, _0x3d3e8c.s, _0x3d3e8c.s, _0x3d3e8c.s)
      })), 1.1);
      _0x23c97e(_0x38fe88, _0x20c646(9067051), _0x3d5ca5.map(_0x2f3b29 => ({
        m: _0x34d93e(_0x2f3b29.x * _0x2071c5, _0x2f3b29.s * 0.65, _0x2f3b29.y * _0x2071c5, _0x2f3b29.s, _0x2f3b29.s, _0x2f3b29.s)
      })));
      const _0x39cc9e = _0x3e9c1e(5);
      const _0x3bd84f = _0x3838bb * _0x2071c5 / 2;
      const _0x12f579 = _0x4a856e * _0x2071c5 / 2;
      for (let _0x1c8442 = 0; _0x1c8442 < 16; _0x1c8442++) {
        const _0x537494 = _0x1c8442 / 16 * Math.PI * 2 + 0.2;
        const _0x217c7d = 16 + _0x39cc9e() * 14;
        const _0x583c63 = new THREE.Mesh(new THREE.ConeGeometry(22 + _0x39cc9e() * 10, _0x217c7d, 6), _0x20c646(6266926));
        _0x583c63.position.set(_0x3bd84f + Math.cos(_0x537494) * (_0x3838bb * _0x2071c5 * 0.62 + 22), _0x217c7d / 2 - 2, _0x12f579 + Math.sin(_0x537494) * (_0x4a856e * _0x2071c5 * 0.78 + 22));
        _0x3edb73(_0x583c63, 1.03);
        _0x2666bf.add(_0x583c63);
      }
    }
    function _0xe07ab6() {
      const _0x1415c7 = _0x3c5c70.map(_0x10c444 => ({
        x: _0x10c444.x,
        y: _0x10c444.y,
        s: 0.8 + _0x10c444.s / 30,
        k: _0x10c444.k
      })).concat(_0x4bbb2b(60, 33));
      const _0x1674e9 = [16735631, 6211839, 16765503, 9166970, 11832575, 16751165];
      const _0x376f6d = _0x1415c7.filter(_0x165078 => _0x165078.k < 0.34);
      const _0x5b3dc7 = _0x1415c7.filter(_0xb2b79a => _0xb2b79a.k >= 0.34 && _0xb2b79a.k < 0.67);
      const _0xd9349c = _0x1415c7.filter(_0x5728ee => _0x5728ee.k >= 0.67);
      const _0x4e024e = new THREE.MeshToonMaterial({
        map: _0x3d27f0("#e8364a", "#ffffff"),
        gradientMap: _0x54c510
      });
      _0x23c97e(new THREE.CylinderGeometry(0.24, 0.24, 3.6, 8), _0x4e024e, _0x376f6d.map(_0x46a5f2 => ({
        m: _0x34d93e(_0x46a5f2.x * _0x2071c5, _0x46a5f2.s * 1.8, _0x46a5f2.y * _0x2071c5, _0x46a5f2.s, _0x46a5f2.s, _0x46a5f2.s)
      })), 1.15);
      _0x23c97e(new THREE.TorusGeometry(0.5, 0.24, 6, 12, Math.PI), _0x4e024e, _0x376f6d.map((_0x3ae6fe, _0xc3e998) => {
        const _0x5ed9dd = _0xc3e998 * 1.3;
        return {
          m: _0x34d93e(_0x3ae6fe.x * _0x2071c5 + Math.cos(_0x5ed9dd) * 0.5 * _0x3ae6fe.s, _0x3ae6fe.s * 3.6, _0x3ae6fe.y * _0x2071c5 - Math.sin(_0x5ed9dd) * 0.5 * _0x3ae6fe.s, _0x3ae6fe.s, _0x3ae6fe.s, _0x3ae6fe.s, _0x5ed9dd)
        };
      }));
      _0x23c97e(new THREE.CylinderGeometry(0.09, 0.09, 2.8, 6), _0x20c646(16777215), _0x5b3dc7.map(_0x4dadb2 => ({
        m: _0x34d93e(_0x4dadb2.x * _0x2071c5, _0x4dadb2.s * 1.4, _0x4dadb2.y * _0x2071c5, _0x4dadb2.s, _0x4dadb2.s, _0x4dadb2.s)
      })));
      const _0x6d3c3c = new THREE.CylinderGeometry(1, 1, 0.28, 16);
      _0x6d3c3c.rotateX(Math.PI / 2);
      _0x23c97e(_0x6d3c3c, new THREE.MeshToonMaterial({
        map: _0x1568a8(),
        gradientMap: _0x54c510
      }), _0x5b3dc7.map((_0x291e8d, _0x4da49e) => ({
        m: _0x34d93e(_0x291e8d.x * _0x2071c5, _0x291e8d.s * 3.3, _0x291e8d.y * _0x2071c5, _0x291e8d.s, _0x291e8d.s, _0x291e8d.s, _0x4da49e * 0.9),
        c: _0x1674e9[_0x4da49e % _0x1674e9.length]
      })), 1.1);
      const _0x25f01b = new THREE.SphereGeometry(0.75, 12, 8);
      _0x25f01b.scale(1.35, 1, 1);
      const _0xced6d8 = new THREE.ConeGeometry(0.5, 0.8, 8);
      _0xced6d8.rotateZ(-Math.PI / 2);
      _0xced6d8.translate(-1.3, 0, 0);
      const _0x418089 = new THREE.ConeGeometry(0.5, 0.8, 8);
      _0x418089.rotateZ(Math.PI / 2);
      _0x418089.translate(1.3, 0, 0);
      const _0x3fa8cf = _0xd9349c.map((_0x2c51dc, _0x48436b) => ({
        m: _0x34d93e(_0x2c51dc.x * _0x2071c5, _0x2c51dc.s * 0.8, _0x2c51dc.y * _0x2071c5, _0x2c51dc.s * 1.3, _0x2c51dc.s * 1.3, _0x2c51dc.s * 1.3, _0x48436b * 0.7),
        c: _0x1674e9[(_0x48436b + 2) % _0x1674e9.length]
      }));
      _0x23c97e(_0x25f01b, _0x20c646(16777215), _0x3fa8cf, 1.1);
      _0x23c97e(_0xced6d8, _0x20c646(16777215), _0x3fa8cf);
      _0x23c97e(_0x418089, _0x20c646(16777215), _0x3fa8cf);
      const _0xbcb715 = _0x3e9c1e(9);
      const _0x1df3ce = _0x3838bb * _0x2071c5 / 2;
      const _0x277143 = _0x4a856e * _0x2071c5 / 2;
      for (let _0xc6ef3e = 0; _0xc6ef3e < 12; _0xc6ef3e++) {
        const _0x43cc78 = _0xc6ef3e / 12 * Math.PI * 2 + 0.2;
        const _0x373c69 = 16 + _0xbcb715() * 10;
        const _0x47084d = new THREE.Mesh(new THREE.SphereGeometry(_0x373c69, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), _0x20c646(_0x1674e9[_0xc6ef3e % _0x1674e9.length]));
        _0x47084d.position.set(_0x1df3ce + Math.cos(_0x43cc78) * (_0x3838bb * _0x2071c5 * 0.62 + 22), -1, _0x277143 + Math.sin(_0x43cc78) * (_0x4a856e * _0x2071c5 * 0.78 + 22));
        _0x3edb73(_0x47084d, 1.03);
        _0x2666bf.add(_0x47084d);
      }
    }
    function _0x1e3804() {
      const _0x44df46 = _0x2e5f59[_0x27f7f3];
      const _0x2f41aa = _0x3e9c1e(17);
      const _0x39f6c0 = _0x3c5c70.map(_0x3014b7 => ({
        x: _0x3014b7.x,
        y: _0x3014b7.y,
        s: 0.8 + _0x3014b7.s / 30,
        k: _0x3014b7.k
      }));
      const _0x1305fb = _0x39f6c0.filter(_0x3265c3 => _0x3265c3.k >= 0.45);
      for (let _0x12c439 = 0; _0x12c439 < 34; _0x12c439++) {
        const _0x31bb0f = _0x12c439 / 34 * Math.PI * 2 + _0x2f41aa() * 0.1;
        const _0x2641cd = 0.95 + _0x2f41aa() * 0.06;
        _0x1305fb.push({
          x: _0x3838bb / 2 + Math.cos(_0x31bb0f) * _0x3838bb * 0.66 * _0x2641cd,
          y: _0x4a856e / 2 + Math.sin(_0x31bb0f) * _0x4a856e * 0.78 * _0x2641cd,
          s: 0.9 + _0x2f41aa() * 0.5
        });
      }
      const _0x556cf4 = _0x1305fb.filter(_0x1ad91c => _0x11c7de(_0x1ad91c.x, _0x1ad91c.y, null).d > _0x13f1a1 / 2 + 40);
      _0x23c97e(new THREE.CylinderGeometry(0.22, 0.32, 3.8, 6), _0x20c646(9067051), _0x556cf4.map(_0x292d0b => ({
        m: _0x34d93e(_0x292d0b.x * _0x2071c5, _0x292d0b.s * 1.9, _0x292d0b.y * _0x2071c5, _0x292d0b.s, _0x292d0b.s, _0x292d0b.s)
      })));
      const _0x50eb3d = new THREE.SphereGeometry(1.7, 7, 4);
      _0x50eb3d.scale(1, 0.32, 1);
      _0x23c97e(_0x50eb3d, _0x20c646(3119674), _0x556cf4.map((_0x23575e, _0x540dbb) => ({
        m: _0x34d93e(_0x23575e.x * _0x2071c5, _0x23575e.s * 3.9, _0x23575e.y * _0x2071c5, _0x23575e.s, _0x23575e.s, _0x23575e.s, _0x540dbb)
      })), 1.1);
      const _0x1dc86b = _0x39f6c0.filter(_0xea1368 => _0xea1368.k < 0.45);
      _0x23c97e(new THREE.DodecahedronGeometry(1, 0), _0x20c646(8024427), _0x1dc86b.map((_0xffe45b, _0x417909) => {
        const _0x5e65a8 = 0.6 + _0xffe45b.k * 2;
        return {
          m: _0x34d93e(_0xffe45b.x * _0x2071c5, _0x5e65a8 * 0.5, _0xffe45b.y * _0x2071c5, _0x5e65a8, _0x5e65a8 * 0.8, _0x5e65a8, _0x417909, _0x417909 * 0.3)
        };
      }), 1.08);
      for (const _0x33d762 of _0x1dc86b.filter((_0xcf0273, _0x31b650) => _0x31b650 % 3 === 0)) {
        const _0x5d4ba0 = new THREE.Mesh(new THREE.CircleGeometry(1.4, 12), new THREE.MeshBasicMaterial({
          color: 16738842
        }));
        _0x5d4ba0.rotation.x = -Math.PI / 2;
        _0x5d4ba0.position.set(_0x33d762.x * _0x2071c5 + 2.2, 0.03, _0x33d762.y * _0x2071c5 + 1.5);
        _0x2666bf.add(_0x5d4ba0);
      }
      const _0x3d98b7 = (_0x232eb6, _0x3d3bff, _0x149ae6, _0x25bc5c, _0x439421, _0x6d0ab9) => {
        const _0x3f8134 = new THREE.Mesh(new THREE.CylinderGeometry(_0x25bc5c, _0x149ae6, _0x439421, 12), _0x20c646(7031354));
        _0x3f8134.position.set(_0x232eb6, _0x439421 / 2, _0x3d3bff);
        _0x3edb73(_0x3f8134, 1.02);
        _0x2666bf.add(_0x3f8134);
        const _0x573a64 = new THREE.Mesh(new THREE.CylinderGeometry(_0x25bc5c * 0.85, _0x25bc5c * 0.85, 0.3, 12), new THREE.MeshBasicMaterial({
          color: 16738842
        }));
        _0x573a64.position.set(_0x232eb6, _0x439421 + 0.05, _0x3d3bff);
        _0x2666bf.add(_0x573a64);
        const _0x2d915e = [];
        for (let _0x729119 = 0; _0x729119 < 5; _0x729119++) {
          const _0x2fd777 = new THREE.Mesh(_0x35dcac.puff, _0x1098e5.smoke);
          _0x2666bf.add(_0x2fd777);
          _0x2d915e.push(_0x2fd777);
        }
        _0x5d5156.push(_0x13f932 => _0x2d915e.forEach((_0x146fb7, _0x4ca680) => {
          const _0xfb56c4 = (_0x13f932 * 0.35 + _0x4ca680 / 5) % 1;
          _0x146fb7.position.set(_0x232eb6 + Math.sin(_0x4ca680 * 2 + _0x13f932) * 0.8 * _0x6d0ab9, _0x439421 + 0.5 + _0xfb56c4 * 8 * _0x6d0ab9, _0x3d3bff);
          _0x146fb7.scale.setScalar((1 + _0xfb56c4 * 4) * _0x6d0ab9);
          _0x146fb7.visible = true;
        }));
      };
      if (_0x44df46.volcano) {
        _0x3d98b7(_0x44df46.volcano[0] * _0x2071c5, _0x44df46.volcano[1] * _0x2071c5, 7.2, 2.6, 9, 1);
      }
      _0x3d98b7(_0x3838bb * _0x2071c5 / 2 + 20, _0x4a856e * _0x2071c5 / 2 - 120, 34, 8, 34, 3.5);
    }
    function _0x2cd00c(_0x1c664a, _0x1793d4, qkIsOwn) {
      const _0x4c72a4 = new THREE.Group();
      const _0x2772e3 = new THREE.Group();
      _0x2772e3.scale.setScalar(0.8);
      _0x4c72a4.add(_0x2772e3);
      _0x4c72a4.rotation.order = "YXZ";
      const _0x28344f = globalThis.QuizKartApex?.paint(THREE, new THREE.Color(_0x1793d4.color)) || _0x20c646(new THREE.Color(_0x1793d4.color));
      const _0x35ccbb = new THREE.Mesh(_0x35dcac.kBody, _0x28344f);
      const _0x4181ab = new THREE.Mesh(_0x35dcac.kWhite, _0x1098e5.white);
      const _0x5272fc = new THREE.Mesh(_0x35dcac.kOut, _0x1cc323);
      const qkGarageKart = qkIsOwn ? globalThis.QuizKartGarage?.mesh3D(THREE, _0x2772e3) : null;
      if (!qkGarageKart) {
        _0x2772e3.add(_0x35ccbb, _0x4181ab, new THREE.Mesh(_0x35dcac.kDark, _0x1098e5.black), _0x5272fc);
      }
      const _0x4f6ee2 = _0x1caff7();
      _0x4f6ee2.visible = false;
      _0x2772e3.add(_0x4f6ee2);
      const _0x10f417 = new THREE.Mesh(_0x35dcac.flame, _0x1098e5.flame);
      _0x10f417.rotation.x = -Math.PI / 2;
      _0x10f417.position.set(0, 0.62, -2.1);
      _0x2772e3.add(_0x10f417);
      const _0x1d0f52 = new THREE.Mesh(_0x35dcac.ice, _0x1098e5.ice);
      _0x1d0f52.position.y = 0.9;
      _0x2772e3.add(_0x1d0f52);
      const _0x2e89ca = new THREE.Group();
      const _0x4c17d0 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 2.2, 10), _0x20c646(4473924));
      _0x4c17d0.rotation.x = Math.PI / 2 - 0.12;
      _0x4c17d0.position.set(0, 1.85, 0.7);
      _0x3edb73(_0x4c17d0, 1.12);
      _0x2e89ca.add(_0x4c17d0);
      const _0x597c6d = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.13, 6, 14), _0x20c646(15703847));
      _0x597c6d.position.set(0, 1.98, 1.8);
      _0x2e89ca.add(_0x597c6d);
      const _0x48ff12 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.9), _0x20c646(6710886));
      _0x48ff12.position.set(0, 1.45, 0.3);
      _0x2e89ca.add(_0x48ff12);
      _0x2e89ca.visible = false;
      _0x2772e3.add(_0x2e89ca);
      const _0x32f7c1 = new THREE.Mesh(_0x35dcac.blob, _0x1098e5.blob);
      _0x32f7c1.rotation.x = -Math.PI / 2;
      _0x32f7c1.position.y = 0.045;
      _0x4c72a4.add(_0x32f7c1);
      const _0x3b9762 = _0x20c646(8384767);
      const _0x22da4e = new THREE.Group();
      for (const _0x12104c of [-1, 1]) {
        const _0x33fff8 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.9), _0x3b9762);
        _0x33fff8.position.set(_0x12104c * 1.7, 0.9, -0.2);
        _0x33fff8.rotation.z = _0x12104c * 0.25;
        _0x3edb73(_0x33fff8, 1.1);
        _0x22da4e.add(_0x33fff8);
      }
      _0x22da4e.visible = false;
      _0x2772e3.add(_0x22da4e);
      const _0x11c5bf = [];
      for (let _0x3e35c9 = 0; _0x3e35c9 < 4; _0x3e35c9++) {
        const _0x1e90a7 = new THREE.Mesh(_0x35dcac.puff, _0x1098e5.smoke);
        _0x1e90a7.visible = false;
        _0x2772e3.add(_0x1e90a7);
        _0x11c5bf.push(_0x1e90a7);
      }
      const _0x1d03fb = _0x5f59c7(_0x1793d4.name, "#fff");
      const _0x7bee57 = new THREE.Sprite(new THREE.SpriteMaterial({
        map: _0x1d03fb.tex,
        transparent: true
      }));
      _0x7bee57.scale.set(_0x1d03fb.aspect * 0.75, 0.75, 1);
      const _0x1e980c = new THREE.Sprite(new THREE.SpriteMaterial({
        map: _0x4b0690[1],
        transparent: true
      }));
      _0x1e980c.scale.set(1.3, 1.3, 1);
      const _0x3ea81e = new THREE.Sprite(new THREE.SpriteMaterial({
        map: _0x12b848 ||= _0x42221f(),
        color: 16747039,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      _0x3ea81e.visible = false;
      _0x2666bf.add(_0x4c72a4, _0x7bee57, _0x1e980c, _0x3ea81e);
      const qkLook = {
        g: _0x4c72a4,
        inner: _0x2772e3,
        flame: _0x10f417,
        ice: _0x1d0f52,
        shield: _0x2e89ca,
        smoke: _0x11c5bf,
        label: _0x7bee57,
        icon: _0x1e980c,
        glow: _0x3ea81e,
        labelTex: _0x1d03fb.tex,
        bodyMat: _0x28344f,
        baseColor: new THREE.Color(_0x1793d4.color).getHex(),
        aspect: _0x1d03fb.aspect,
        hy: null,
        kb: _0x35ccbb,
        kw: _0x4181ab,
        ko: _0x5272fc,
        ultra: _0x4f6ee2,
        blob: _0x32f7c1,
        wings: _0x22da4e,
        qkGarageKart: qkGarageKart,
        hull: _0x35dcac.kOut
      };
      try {
        globalThis.QuizKartSunset?.kart(THREE, _0x2666bf, qkLook);
      } catch (err) {
        console.warn("Quiz Kart: Kartlack bleibt wie bisher.", err);
      }
      return qkLook;
    }
    function _0x3f412c(_0x3b1c79, _0x5e84e7) {
      const _0x3a4ed0 = [..._0x3b1c79.karts.entries()].map(([_0x28eadf, _0x4e9aa3]) => _0x28eadf + _0x4e9aa3.name + _0x4e9aa3.color).join("|") + "#" + _0x5e84e7 + "#" + (_0x5e84e7 ? globalThis.QuizKartGarage?.activeKey() || "" : "");
      if (_0x3a4ed0 === _0x1f2339) {
        return;
      }
      _0x1f2339 = _0x3a4ed0;
      _0x12bc72 = 0;
      _0x1b961a = performance.now() + 1500;
      for (const _0x2834bc of _0x19c6eb.values()) {
        _0x2666bf.remove(_0x2834bc.g, _0x2834bc.label, _0x2834bc.icon, _0x2834bc.glow);
        _0x2834bc.glow.material.dispose();
        _0x2834bc.labelTex.dispose();
        _0x2834bc.label.material.dispose();
        _0x2834bc.icon.material.dispose();
        _0x2834bc.bodyMat.dispose();
        _0x2834bc.qkGarageKart?.dispose();
      }
      _0x19c6eb.clear();
      for (const [_0x41b94b, _0x16b418] of _0x3b1c79.karts) {
        _0x19c6eb.set(_0x41b94b, _0x2cd00c(_0x41b94b, _0x16b418, _0x41b94b === _0x5e84e7));
      }
    }
    function _0x1a41a4(_0x23dac4) {
      _0x3ae72b = _0x23dac4;
      _0x49b89a = 0;
      _0x4dd8cd();
    }
    function _0x4dd8cd() {
      if (_0x1cc323) {
        _0x1cc323.visible = _0x3ae72b >= 1;
      }
      for (const _0x1631d5 of _0x433ba9) {
        _0x1631d5.visible = _0x3ae72b >= 1;
      }
      if (_0x41ab2e) {
        _0x41ab2e.visible = _0x3ae72b >= 2;
      }
    }
    function _0x484b8e(_0x2b83bf) {
      _0x2b83bf = _0x2b83bf | 0;
      if (_0x2b83bf === _0x338844) {
        return;
      }
      _0x338844 = _0x2b83bf;
      _0x1a042a = false;
      _0x2ca9ee = 0;
      if (_0x27aea3) {
        return;
      }
      if (_0x338844 > 0) {
        _0x1a41a4(_0x338844 - 1);
      } else {
        _0x1a41a4(2);
      }
    }
    function _0x24f13a(_0x4536ad) {
      return _0x536a21(_0x4536ad) + (_0x4536ad[19] || 0);
    }
    function _0x536a21(_0x456b15) {
      const _0x2696f7 = _0x456b15[5];
      const _0x2eaf61 = _0x456b15[4];
      if (_0x2696f7 & 256 && _0x1fe3a6.sc) {
        const _0x1ac246 = _0x1fe3a6.scs[qkBranchIndex(_0x2696f7)] || _0x1fe3a6.sc;
        const _0x138fe3 = _0x4daa5e(_0x456b15[1], _0x456b15[2], _0x1ac246);
        if (_0x2eaf61 === 8 && (_0x456b15[9] || 0) > _0x29478e / 2) {
          return -(_0x29478e - _0x456b15[9]) * 260;
        }
        if (_0x1ac246.airOnly) {
          return _0x138fe3.p.h;
        }
        if (_0x2696f7 & 512) {
          const _0x343e34 = Math.max(0, Math.min(1, (_0x138fe3.i - _0x1ac246.lipI) / (_0x1ac246.holeEnd - _0x1ac246.lipI)));
          return _0x435cd9 * (1 - _0x343e34) + _0x76baab * 4 * _0x343e34 * (1 - _0x343e34);
        }
        return _0x1ac246.pts[_0x138fe3.i].h;
      }
      const _0x30ded2 = _0x1e80ea(_0x456b15[14] | 0);
      const _0x157d22 = _0x456b15[17] || 0;
      if (_0x157d22 > 0) {
        const _0x3346bf = 1 - _0x157d22 / _0x1ff049;
        return _0x30ded2 + _0x3dec6d * (1 - _0x3346bf) + _0x5b6e2d * 4 * _0x3346bf * (1 - _0x3346bf);
      }
      if (!(_0x2696f7 & 256)) {
        for (const _0x59b2bc of _0x1fe3a6.kickers || []) {
          const _0x31ee70 = (_0x456b15[1] - _0x59b2bc.x) * _0x59b2bc.tx + (_0x456b15[2] - _0x59b2bc.y) * _0x59b2bc.ty;
          const _0x2ab949 = (_0x456b15[1] - _0x59b2bc.x) * _0x59b2bc.nx + (_0x456b15[2] - _0x59b2bc.y) * _0x59b2bc.ny;
          if (_0x31ee70 > -_0x54f9f9 && _0x31ee70 <= 0 && Math.abs(_0x2ab949) < _0x13f1a1 / 2 + 10) {
            return _0x30ded2 + _0x3dec6d * (1 + _0x31ee70 / _0x54f9f9);
          }
        }
      }
      return _0x30ded2;
    }
    function _0x3b66e4(_0x37ec9c) {
      const _0x43007a = _0x1fe3a6.scs[qkBranchIndex(_0x37ec9c[5])] || _0x1fe3a6.sc;
      const _0x29ec7b = _0x4daa5e(_0x37ec9c[1], _0x37ec9c[2], _0x43007a);
      if (!_0x43007a.airOnly && _0x37ec9c[5] & 512) {
        const _0x149ae8 = (_0x43007a.holeEnd - _0x43007a.lipI) * _0x43007a.step;
        const _0x120b3b = Math.max(0, Math.min(1, (_0x29ec7b.i - _0x43007a.lipI) / (_0x43007a.holeEnd - _0x43007a.lipI)));
        return (-_0x435cd9 + _0x76baab * 4 * (1 - _0x120b3b * 2)) / _0x149ae8;
      }
      return (_0x43007a.pts[Math.min(_0x43007a.N - 1, _0x29ec7b.i + 2)].h - _0x43007a.pts[Math.max(0, _0x29ec7b.i - 2)].h) / (_0x43007a.step * 4);
    }
    function _0x42221f() {
      const _0x47fe33 = document.createElement("canvas");
      _0x47fe33.width = _0x47fe33.height = 64;
      const _0x42c5bf = _0x47fe33.getContext("2d");
      const _0x53bc37 = _0x42c5bf.createRadialGradient(32, 32, 0, 32, 32, 32);
      _0x53bc37.addColorStop(0, "rgba(255,255,255,1)");
      _0x53bc37.addColorStop(0.35, "rgba(255,255,255,.55)");
      _0x53bc37.addColorStop(1, "rgba(255,255,255,0)");
      _0x42c5bf.fillStyle = _0x53bc37;
      _0x42c5bf.fillRect(0, 0, 64, 64);
      return _0x91b3a7(_0x47fe33);
    }
    function _0x1808a2(_0x451848) {
      const _0x1b304b = new THREE.Color(_0x451848.sky);
      const _0x40e5ca = new THREE.Color(_0x451848.fog || _0x451848.sky);
      if (_0x451848.night) {
        _0x1b304b.multiplyScalar(0.5);
      } else {
        _0x1b304b.offsetHSL(0, 0.15, -0.2);
      }
      _0x40e5ca.offsetHSL(0, 0, _0x451848.night ? 0.03 : 0.05);
      const _0x2351c9 = new THREE.SphereGeometry(200, 24, 12);
      const _0x23e7ae = _0x2351c9.attributes.position;
      const _0xdd9d9c = [];
      for (let _0x5623ff = 0; _0x5623ff < _0x23e7ae.count; _0x5623ff++) {
        const _0x2d0d12 = Math.max(0, Math.min(1, _0x23e7ae.getY(_0x5623ff) / 200 * 1.6 + 0.05));
        const _0x2812fa = _0x40e5ca.clone().lerp(_0x1b304b, _0x2d0d12);
        _0xdd9d9c.push(_0x2812fa.r, _0x2812fa.g, _0x2812fa.b);
      }
      _0x2351c9.setAttribute("color", new THREE.Float32BufferAttribute(_0xdd9d9c, 3));
      _0x40e1de = new THREE.Mesh(_0x2351c9, new THREE.MeshBasicMaterial({
        vertexColors: true,
        side: THREE.BackSide,
        fog: false,
        depthWrite: false,
        depthTest: false
      }));
      _0x40e1de.renderOrder = -100;
      _0x40e1de.frustumCulled = false;
      _0x2666bf.add(_0x40e1de);
    }
    const _0x5a7d88 = 360;
    // Bright boxes while questions are active, plain grey during the pause.
    function qkTintBoxes(paused) {
      const tinted = !paused && _0x3053b5?.name === "QK box";
      const hues = ["#ffc93c", "#ff8a5c", "#ff7ab8", "#b18cff", "#5cc8ff", "#4fe0b0", "#a6e34f"];
      const tint = new THREE.Color();
      for (let i = 0; i < _0x2c65fd.count; i++) {
        _0x2c65fd.setColorAt(i, tint.set(tinted ? hues[i % hues.length] : "#ffffff"));
      }
      _0x2c65fd.instanceColor.needsUpdate = true;
    }
    let qkPuffMap = null;
    function qkPuffTexture() {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d");
      const fade = g.createRadialGradient(32, 32, 2, 32, 32, 31);
      fade.addColorStop(0, "rgba(255,255,255,.95)");
      fade.addColorStop(0.45, "rgba(255,255,255,.7)");
      fade.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = fade;
      g.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    }
    function _0x1252ac() {
      _0x53ea40 = [];
      _0x126f6a = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.3, 2.3), new THREE.MeshBasicMaterial({
        color: 16777215,
        map: qkPuffMap ||= qkPuffTexture(),
        transparent: true,
        opacity: 0.8,
        depthWrite: false
      }), _0x5a7d88);
      _0x126f6a.name = "QK particles";
      _0x126f6a.renderOrder = 5;
      _0x126f6a.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      _0x126f6a.setColorAt(0, new THREE.Color(16777215));
      _0x126f6a.frustumCulled = false;
      _0x126f6a.count = 0;
      _0x2666bf.add(_0x126f6a);
      if (!_0x3c2bed) {
        _0x3c2bed = new THREE.Matrix4();
      }
    }
    function _0x2715e5() {
      if (_0x3ae72b >= 2) {
        return _0x5a7d88;
      } else if (_0x3ae72b === 1) {
        return 180;
      } else {
        return 70;
      }
    }
    function _0x1fdc9e(_0x1af535, _0x58d6eb, _0x2a2805, _0x22548d, _0x190fc4) {
      if (!_0x126f6a) {
        return;
      }
      const _0x125515 = _0x2715e5();
      for (let _0x27e70e = 0; _0x27e70e < _0x22548d && _0x53ea40.length < _0x125515; _0x27e70e++) {
        const _0x75e087 = Math.random() * Math.PI * 2;
        const _0x10b846 = (_0x190fc4.sp || 4) * (0.4 + Math.random() * 0.8);
        const _0x4d4e14 = _0x190fc4.up == null ? 0.5 : _0x190fc4.up;
        _0x53ea40.push({
          x: _0x1af535,
          y: _0x58d6eb,
          z: _0x2a2805,
          vx: Math.cos(_0x75e087) * _0x10b846,
          vy: (_0x4d4e14 + Math.random() * 0.5) * (_0x190fc4.sp || 4),
          vz: Math.sin(_0x75e087) * _0x10b846,
          life: 0,
          max: (_0x190fc4.life || 0.6) * (0.7 + Math.random() * 0.6),
          s: (_0x190fc4.size || 0.3) * (0.7 + Math.random() * 0.6),
          g: _0x190fc4.grav == null ? 9 : _0x190fc4.grav,
          c: new THREE.Color(Array.isArray(_0x190fc4.color) ? _0x190fc4.color[Math.random() * _0x190fc4.color.length | 0] : _0x190fc4.color),
          grow: _0x190fc4.grow || 0,
          floor: _0x190fc4.floor == null ? _0x58d6eb - 1.2 : _0x190fc4.floor
        });
      }
    }
    function _0x2274aa(_0x3475f0) {
      if (!_0x126f6a) {
        return;
      }
      for (let _0x513413 = _0x53ea40.length - 1; _0x513413 >= 0; _0x513413--) {
        const _0xf4e8d4 = _0x53ea40[_0x513413];
        _0xf4e8d4.life += _0x3475f0;
        if (_0xf4e8d4.life >= _0xf4e8d4.max) {
          _0x53ea40[_0x513413] = _0x53ea40[_0x53ea40.length - 1];
          _0x53ea40.pop();
        }
      }
      let _0x391391 = 0;
      const _0x3ca966 = Math.exp(_0x3475f0 * -2.2);
      for (const _0x435936 of _0x53ea40) {
        _0x435936.vy -= _0x435936.g * _0x3475f0;
        _0x435936.x += _0x435936.vx * _0x3475f0;
        _0x435936.y += _0x435936.vy * _0x3475f0;
        _0x435936.z += _0x435936.vz * _0x3475f0;
        _0x435936.vx *= _0x3ca966;
        _0x435936.vz *= _0x3ca966;
        if (_0x435936.y < _0x435936.floor + 0.05) {
          _0x435936.y = _0x435936.floor + 0.05;
          _0x435936.vy = Math.abs(_0x435936.vy) * 0.3;
        }
        const _0x170c32 = 1 - _0x435936.life / _0x435936.max;
        const qkNear = Math.min(1, Math.max(0.15, (Math.hypot(_0x435936.x - _0x3a6f2c.position.x, _0x435936.y - _0x3a6f2c.position.y, _0x435936.z - _0x3a6f2c.position.z) - 1) / 6));
        const _0x1a82d3 = Math.max(0.0001, qkNear * _0x435936.s * (_0x435936.grow ? (1 + _0x435936.grow * (1 - _0x170c32)) * Math.min(1, _0x170c32 * 3) : _0x170c32));
        _0x3c2732.set(_0x435936.x, _0x435936.y, _0x435936.z);
        _0x11f482.set(_0x1a82d3, _0x1a82d3, _0x1a82d3);
        _0x1868d4.copy(_0x3a6f2c.quaternion);
        _0x126f6a.setMatrixAt(_0x391391, _0x3c2bed.compose(_0x3c2732, _0x1868d4, _0x11f482));
        _0x126f6a.setColorAt(_0x391391, _0x435936.c);
        _0x391391++;
      }
      _0x126f6a.count = _0x391391;
      _0x126f6a.instanceMatrix.needsUpdate = true;
      if (_0x126f6a.instanceColor) {
        _0x126f6a.instanceColor.needsUpdate = true;
      }
    }
    // Lowest bridge deck above each road sample, in track units. Built once per track.
    let qkRoofTrack = null;
    let qkRoofs = null;
    function qkRoof(from, to, height) {
      const T = _0x1fe3a6;
      const N = T.N;
      if (qkRoofTrack !== T) {
        qkRoofTrack = T;
        qkRoofs = new Float32Array(N).fill(Infinity);
        const reach = (_0x13f1a1 / 2 + 60) ** 2;
        for (let i = 0; i < N; i++) {
          const p = T.pts[i];
          for (let j = 0; j < N; j++) {
            const q = T.pts[j];
            if (q.h > p.h + 45 && q.h < qkRoofs[i] && (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < reach && !(q.z & _0x569641)) {
              const gap = Math.abs(i - j);
              if (Math.min(gap, N - gap) > 25) {
                qkRoofs[i] = q.h;
              }
            }
          }
        }
      }
      let roof = Infinity;
      const span = Math.min(40, (to - from + N) % N);
      for (let s = -6; s <= span + 6; s++) {
        const h = qkRoofs[(from + s + N) % N];
        if (h < roof && h > height + 45) {
          roof = h;
        }
      }
      return roof;
    }
    function _0x4b5eea(_0x2c7b90, _0x110f3c, _0x6fd4e5) {
      if (!_0x54ffe7) {
        return;
      }
      const _0x43efea = performance.now();
      if (_0x43efea - _0x191da1 > 250) {
        _0x12bc72 = 0;
        _0x1b961a = Math.max(_0x1b961a, _0x43efea);
      }
      const _0x253b58 = Math.min(0.1, (_0x43efea - _0x191da1) / 1000);
      const _0x1ad556 = _0x43efea / 1000;
      _0x191da1 = _0x43efea;
      if (_0x19e89d !== _0x27f7f3) {
        _0xc90fe4();
        _0x21ec1f();
      }
      if (_0x2c7b90 && _0x2c7b90.gq != null) {
        _0x484b8e(_0x2c7b90.gq);
      }
      for (const _0x33c75d of _0x5d5156) {
        _0x33c75d(_0x1ad556);
      }
      const _0x40795c = _0x1e84e0.clientWidth;
      const _0x2e5a84 = _0x1e84e0.clientHeight;
      if (_0x40795c !== _0x49b89a || _0x2e5a84 !== _0x552dbe) {
        _0x49b89a = _0x40795c;
        _0x552dbe = _0x2e5a84;
        const _0x44814c = _0x3ae72b >= 2 ? Math.min(1.5, window.devicePixelRatio || 1) : _0x3ae72b === 1 ? 1 : 0.85;
        const _0xde58c4 = _0x3ae72b >= 2 ? 1900000 : _0x3ae72b === 1 ? 1200000 : 750000;
        _0x54ffe7.setPixelRatio(Math.max(0.6, Math.min(_0x44814c, Math.sqrt(_0xde58c4 / Math.max(1, _0x40795c * _0x2e5a84)))));
        _0x54ffe7.setSize(_0x40795c, _0x2e5a84, false);
        _0x3a6f2c.aspect = _0x40795c / Math.max(1, _0x2e5a84);
      }
      _0x3f412c(_0x110f3c, _0x6fd4e5);
      const _0xdd9862 = new Set();
      let _0x15b171 = null;
      const _0x294b73 = _0x2c7b90 && _0x2c7b90.k && _0x6fd4e5 ? _0x2c7b90.k.find(_0x1d09ec => _0x1d09ec[0] === _0x6fd4e5) : null;
      const _0x31669b = !_0x294b73 || _0x2c7b90.ph !== "race" && _0x2c7b90.ph !== "countdown";
      const _0x412593 = _0x2c7b90 && _0x2c7b90.k ? _0x2c7b90.k.length : 0;
      const _0x3242fe = _0x412593 > 12 ? 0.45 : _0x412593 > 8 ? 0.7 : 1;
      const _0x1f049b = _0x3a6f2c.position.x;
      const _0x4e5b0f = _0x3a6f2c.position.z;
      if (_0x2c7b90 && _0x2c7b90.k) {
        for (const _0x46246d of _0x2c7b90.k) {
          const _0x7f7105 = _0x19c6eb.get(_0x46246d[0]);
          if (!_0x7f7105) {
            continue;
          }
          _0xdd9862.add(_0x46246d[0]);
          if (_0x46246d[0] === _0x6fd4e5) {
            _0x15b171 = _0x46246d;
          }
          const _0x4888fe = _0x46246d[1] * _0x2071c5;
          const _0x59ea5b = _0x46246d[2] * _0x2071c5;
          const _0x4bd685 = _0x46246d[4];
          const _0x50a79e = _0x46246d[5];
          const _0x51670c = _0x46246d[0] === _0x6fd4e5 || _0x31669b || (_0x4888fe - _0x1f049b) * (_0x4888fe - _0x1f049b) + (_0x59ea5b - _0x4e5b0f) * (_0x59ea5b - _0x4e5b0f) < 3600;
          const _0x30d60b = _0x46246d[0] === _0x6fd4e5 ? 1 : _0x51670c ? _0x3242fe : 0;
          const _0x1ad723 = _0x46246d[14] | 0;
          const _0x406e4c = _0x24f13a(_0x46246d) * _0x2071c5;
          _0x7f7105.hy = _0x7f7105.hy == null || Math.abs(_0x7f7105.hy - _0x406e4c) > 3 ? _0x406e4c : _0x7f7105.hy + (_0x406e4c - _0x7f7105.hy) * Math.min(1, _0x253b58 * 12);
          const _0x107157 = _0x50a79e & 256 && _0x1fe3a6.sc ? _0x3b66e4(_0x46246d) : (_0x1e80ea(_0x1ad723 + 4) - _0x1e80ea(_0x1ad723 - 4)) / 64;
          _0x7f7105.g.visible = _0x4bd685 !== 8 || !((_0x46246d[9] || 0) <= _0x29478e / 2) || !(Math.floor(_0x1ad556 * 8) % 2);
          _0x7f7105.g.position.set(_0x4888fe, _0x7f7105.hy, _0x59ea5b);
          _0x7f7105.g.rotation.y = Math.PI / 2 - _0x46246d[3] - (_0x4bd685 === 3 ? _0x1ad556 * 14 : 0);
          const _0x280cf7 = _0x50a79e & 256 && _0x1fe3a6.sc ? _0x4daa5e(_0x46246d[1], _0x46246d[2], _0x1fe3a6.scs[qkBranchIndex(_0x50a79e)] || _0x1fe3a6.sc).p : _0x1fe3a6.pts[(_0x1ad723 % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N];
          const _0x4feaed = Math.cos(_0x46246d[3]) * _0x280cf7.tx + Math.sin(_0x46246d[3]) * _0x280cf7.ty;
          _0x7f7105.g.rotation.x = -Math.atan(_0x107157) * Math.sign(_0x4feaed || 1);
          _0x7f7105.flame.visible = !!(_0x50a79e & 1) || !!(_0x50a79e & 4096);
          if (_0x7f7105.flame.visible) {
            _0x7f7105.flame.scale.set(1, (_0x50a79e & 4096 ? 1.3 : 0.8) + Math.random() * 0.6, 1);
          }
          {
            const _0x1f562a = _0x46246d[19] || 0;
            _0x7f7105.blob.position.y = 0.045 - _0x1f562a * _0x2071c5;
            _0x7f7105.blob.scale.setScalar(Math.max(0.45, 1 - _0x1f562a / 160));
            _0x7f7105.wings.visible = _0x1f562a > 3;
            if (_0x50a79e & 4096 && Math.random() < _0x253b58 * 30 * _0x30d60b) {
              _0x1fdc9e(_0x4888fe - Math.cos(_0x46246d[3]) * 1.7, _0x7f7105.hy + 0.6, _0x59ea5b - Math.sin(_0x46246d[3]) * 1.7, 1, {
                color: [8384767, 3640029, 16777215],
                sp: 1.2,
                up: -0.2,
                life: 0.5,
                size: 0.3,
                grav: 0,
                floor: _0x7f7105.hy - _0x1f562a * _0x2071c5 - 1
              });
            }
          }
          _0x7f7105.ice.visible = _0x4bd685 === 4;
          _0x7f7105.shield.visible = !!(_0x50a79e & 4);
          const _0x3522a3 = !!(_0x50a79e & 128);
          _0x7f7105.ultra.visible = _0x3522a3;
          _0x7f7105.kb.visible = !_0x3522a3;
          _0x7f7105.kw.visible = !_0x3522a3;
          _0x7f7105.ko.visible = !_0x3522a3;
          if (_0x7f7105.qkGarageKart) {
            _0x7f7105.qkGarageKart.group.visible = !_0x3522a3;
          }
          if (_0x3522a3) {
            const _0x183a24 = 1 + Math.sin(_0x1ad556 * 9) * 0.08;
            _0x7f7105.ultra.userData.ring.scale.set(_0x183a24, _0x183a24 * 1.55, _0x183a24);
            _0x7f7105.inner.scale.setScalar(0.92);
          } else if (!(_0x50a79e & 32)) {
            _0x7f7105.inner.scale.setScalar(0.8);
          }
          {
            const _0x3397a0 = _0x46246d[15] || 0;
            const _0x10fae3 = _0x46246d[16] || 0;
            if (_0x3397a0 || _0x10fae3 || _0x7f7105.tricking) {
              _0x7f7105.inner.rotation.set(_0x3397a0, -_0x10fae3, 0);
              if (!_0x33d72d) {
                _0x33d72d = new THREE.Vector3();
              }
              _0x33d72d.set(0, 0.7, 0).applyEuler(_0x7f7105.inner.rotation);
              _0x7f7105.inner.position.set(-_0x33d72d.x, 0.7 - _0x33d72d.y, -_0x33d72d.z);
              _0x7f7105.tricking = !!_0x3397a0 || !!_0x10fae3;
            }
            if (_0x50a79e & 2048 && !_0x7f7105.trickBurst && _0x30d60b) {
              _0x1fdc9e(_0x4888fe, _0x7f7105.hy + 1.5, _0x59ea5b, 30, {
                color: [16765503, 8384767, 16777215, 13915006],
                sp: 6,
                up: 1.2,
                life: 0.9,
                size: 0.26,
                grav: 6,
                floor: _0x7f7105.hy
              });
            }
            _0x7f7105.trickBurst = !!(_0x50a79e & 2048);
          }
          const _0x27c964 = _0x50a79e & 32 ? 2.4 : 1;
          if (_0x4bd685 === 6) {
            _0x7f7105.g.scale.set(1.3, 0.22, 1.3);
          } else {
            _0x7f7105.g.scale.set(_0x27c964, _0x27c964, _0x27c964);
          }
          _0x7f7105.smoke.forEach((_0x5b53be, _0x8e1577) => {
            _0x5b53be.visible = _0x4bd685 === 7;
            if (_0x4bd685 === 7) {
              const _0x442e79 = (_0x1ad556 * 0.9 + _0x8e1577 / 4) % 1;
              _0x5b53be.position.set(Math.sin(_0x8e1577 * 2.3 + _0x1ad556 * 3) * 0.4, 1.4 + _0x442e79 * 3, 0.6 - _0x442e79 * 0.8);
              _0x5b53be.scale.setScalar(0.6 + _0x442e79 * 1.4);
            }
          });
          _0x7f7105.bodyMat.color.set(_0x4bd685 === 7 ? 3355443 : _0x7f7105.baseColor);
          {
            const _0x25a02f = _0x46246d[13] || 0;
            const _0x8cf5a1 = !!(_0x50a79e & 1);
            const _0x21370f = !!(_0x50a79e & 128);
            const _0x24791a = Math.cos(_0x46246d[3]);
            const _0x1258dd = Math.sin(_0x46246d[3]);
            if ((_0x8cf5a1 || _0x21370f) && _0x4bd685 !== 8) {
              const _0x582923 = _0x21370f ? 7 + Math.sin(_0x1ad556 * 8) * 0.7 : 3.4;
              _0x7f7105.glow.visible = true;
              _0x7f7105.glow.scale.set(_0x582923, _0x582923, 1);
              _0x7f7105.glow.material.color.setHex(_0x21370f ? 16765503 : 16747039);
              _0x7f7105.glow.material.opacity = _0x21370f ? 0.7 : 0.55;
              _0x7f7105.glow.position.set(_0x4888fe - (_0x21370f ? 0 : _0x24791a * 1.7), _0x7f7105.hy + (_0x21370f ? 1.2 : 0.7), _0x59ea5b - (_0x21370f ? 0 : _0x1258dd * 1.7));
            } else {
              _0x7f7105.glow.visible = false;
            }
            if (_0x4bd685 === 0 && Math.abs(_0x25a02f) > 110 && !(_0x50a79e & 512) && _0x3ae72b >= 1) {
              const _0x3d48f0 = _0x4888fe - _0x24791a * 1.7;
              const _0x4d51ac = _0x59ea5b - _0x1258dd * 1.7;
              if (_0x8cf5a1) {
                if (Math.random() < _0x253b58 * 40 * _0x30d60b) {
                  _0x1fdc9e(_0x3d48f0, _0x7f7105.hy + 0.5, _0x4d51ac, 1, {
                    color: [16765503, 16747039, 16734751],
                    sp: 2.5,
                    up: 0.3,
                    life: 0.35,
                    size: 0.32,
                    grav: -2,
                    floor: _0x7f7105.hy
                  });
                }
              } else if (Math.random() < _0x253b58 * Math.min(14, Math.abs(_0x25a02f) / 22) * (_0x3ae72b >= 2 ? 1 : 0.5) * _0x30d60b) {
                _0x1fdc9e(_0x3d48f0, _0x7f7105.hy + 0.2, _0x4d51ac, 1, {
                  color: _0x2e4c4d,
                  sp: 1,
                  up: 0.35,
                  life: 0.5,
                  size: 0.22,
                  grow: 1.1,
                  grav: -0.5,
                  floor: _0x7f7105.hy
                });
              }
            }
            if (_0x7f7105.lastSt !== undefined && _0x7f7105.lastSt !== _0x4bd685 && _0x30d60b) {
              if (_0x4bd685 === 3) {
                _0x1fdc9e(_0x4888fe, _0x7f7105.hy + 1, _0x59ea5b, 10, {
                  color: [16765503, 16777215],
                  sp: 5,
                  up: 0.8,
                  life: 0.6,
                  size: 0.25,
                  floor: _0x7f7105.hy
                });
              } else if (_0x4bd685 === 4) {
                _0x1fdc9e(_0x4888fe, _0x7f7105.hy + 1, _0x59ea5b, 12, {
                  color: [11920639, 16777215],
                  sp: 4,
                  up: 0.9,
                  life: 0.7,
                  size: 0.3,
                  floor: _0x7f7105.hy
                });
              } else if (_0x4bd685 === 5) {
                _0x1fdc9e(_0x4888fe, _0x7f7105.hy + 1.5, _0x59ea5b, 40, {
                  color: [14830410, 3640029, 16435061, 9946201, 13915006, 16777215],
                  sp: 6,
                  up: 1.4,
                  life: 1.4,
                  size: 0.28,
                  grav: 7,
                  floor: _0x7f7105.hy
                });
              } else if (_0x4bd685 === 2) {
                _0x1fdc9e(_0x4888fe, _0x7f7105.hy + 0.6, _0x59ea5b, 8, {
                  color: 7829367,
                  sp: 2,
                  up: 0.6,
                  life: 0.7,
                  size: 0.4,
                  grow: 1,
                  floor: _0x7f7105.hy
                });
              }
              if (_0x46246d[0] === _0x6fd4e5 && (_0x4bd685 === 3 || _0x4bd685 === 6 || _0x4bd685 === 7) && !_0x1113ee) {
                _0x4c2558 = 0.4;
              }
            }
            if (_0x7f7105.lastItem !== undefined && _0x7f7105.lastItem < 0 && _0x46246d[8] >= 0 && _0x30d60b) {
              _0x1fdc9e(_0x4888fe, _0x7f7105.hy + 2, _0x59ea5b, 14, {
                color: [16765503, 16774064, 16777215],
                sp: 3.5,
                up: 1,
                life: 0.7,
                size: 0.22,
                grav: 4,
                floor: _0x7f7105.hy
              });
            }
            _0x7f7105.lastSt = _0x4bd685;
            _0x7f7105.lastItem = _0x46246d[8];
          }
          const _0x390ca5 = _0x31669b ? 3.2 : 0.75 * Math.min(1, Math.max(0.5, Math.hypot(_0x4888fe - _0x1f049b, _0x59ea5b - _0x4e5b0f) / 16));
          _0x7f7105.label.scale.set(_0x390ca5 * _0x7f7105.aspect, _0x390ca5, 1);
          _0x7f7105.label.position.set(_0x4888fe, _0x7f7105.hy + (_0x31669b ? 3.6 : 2.3) + (_0x50a79e & 32 ? 2.5 : 0), _0x59ea5b);
          _0x7f7105.label.visible = _0x46246d[0] !== _0x6fd4e5 && (_0x31669b || Math.hypot(_0x4888fe - _0x1f049b, _0x59ea5b - _0x4e5b0f) > 4.5);
          _0x7f7105.label.material.opacity = _0x50a79e & 8 ? 0.45 : 1;
          if (_0x4bd685 === 1 || _0x4bd685 === 2 || _0x4bd685 === 5 || _0x4bd685 === 6 || _0x4bd685 === 7 || _0x4bd685 === 8) {
            _0x7f7105.icon.visible = true;
            if (_0x7f7105.icon.material.map !== _0x4b0690[_0x4bd685]) {
              _0x7f7105.icon.material.map = _0x4b0690[_0x4bd685];
              _0x7f7105.icon.material.needsUpdate = true;
            }
            _0x7f7105.icon.position.set(_0x4888fe, _0x7f7105.hy + (_0x46246d[0] === _0x6fd4e5 ? 2.6 : 3.4), _0x59ea5b);
          } else {
            _0x7f7105.icon.visible = false;
          }
        }
      }
      for (const [_0x38e7ff, _0x5f38b5] of _0x19c6eb) {
        if (!_0xdd9862.has(_0x38e7ff)) {
          _0x5f38b5.g.visible = false;
          _0x5f38b5.label.visible = false;
          _0x5f38b5.icon.visible = false;
          _0x5f38b5.glow.visible = false;
        }
      }
      const _0x562dd7 = !!_0x294b73 && !!(_0x294b73[10] > 0);
      if (_0x562dd7 !== _0x1f78fd) {
        _0x1f78fd = _0x562dd7;
        if (_0x2c65fd) {
          _0x2c65fd.material = _0x562dd7 ? _0xf8430d : _0x26f954;
          qkTintBoxes(_0x562dd7);
        }
      }
      if (_0x2c65fd) {
        _0x503e74.forEach((_0x5381d6, _0x101226) => {
          const _0x20cdae = !!_0x2c7b90 && !!_0x2c7b90.b && _0x2c7b90.b[_0x101226] !== "0" && _0x2c7b90.ph !== "lobby";
          const qkBoxDist = Math.hypot(_0x5381d6.x - _0x3a6f2c.position.x, _0x5381d6.y - _0x3a6f2c.position.y, _0x5381d6.z - _0x3a6f2c.position.z);
          const _0x375c8d = _0x20cdae && qkBoxDist > 3 ? Math.min(1, (qkBoxDist - 3) / 3 + 0.0001) : 0.0001;
          const _0x49e566 = _0x34d93e(_0x5381d6.x, _0x5381d6.y + Math.sin(_0x1ad556 * 3 + _0x101226) * 0.15, _0x5381d6.z, _0x375c8d, _0x375c8d, _0x375c8d, _0x1ad556 * 1.5 + _0x101226);
          _0x2c65fd.setMatrixAt(_0x101226, _0x49e566);
          _0x4fc5e4.setMatrixAt(_0x101226, _0x49e566);
        });
        _0x2c65fd.instanceMatrix.needsUpdate = true;
        _0x4fc5e4.instanceMatrix.needsUpdate = true;
      }
      if (_0x1fe3a6.rails.length) {
        _0x1bee61(_0x2c7b90);
        const _0x4abbe4 = performance.now();
        const _0x43451c = !!_0x2c7b90 && !!_0x2c7b90.pause;
        for (const _0x4c3a1b of _0x1fe3a6.rails) {
          const _0x532833 = _0x5c960a[_0x4c3a1b.i] ||= _0x4d23fa();
          const _0x8d011e = _0x2c7b90 && _0x2c7b90.o ? _0x2c7b90.o.find(_0x442745 => _0x442745[0] === 7 && _0x442745[4] === _0x4c3a1b.i) : null;
          _0x3c1ecc.forEach((_0x1d1fa4, _0x31fb95) => {
            if (_0x1d1fa4.userData.ri === _0x4c3a1b.i) {
              _0x1d1fa4.material.color.setHex(_0x8d011e && !_0x43451c && (Math.floor(_0x1ad556 * 4) + _0x31fb95) % 2 ? 16724016 : _0x8d011e ? 9054762 : 5904922);
            }
          });
          if (_0x8d011e) {
            const _0x1a96e6 = Math.abs(_0x8d011e[3]);
            const _0x58eb69 = Math.sign(_0x8d011e[3]) || 1;
            const _0x1ae44c = _0x1ebca4[_0x4c3a1b.i];
            if (!_0x1ae44c || Math.abs(_0x1ae44c.v - _0x1a96e6) > 0.001 || _0x43451c) {
              _0x1ebca4[_0x4c3a1b.i] = {
                v: _0x1a96e6,
                at: _0x4abbe4
              };
            }
            const _0x3cfe00 = _0x1ebca4[_0x4c3a1b.i];
            const _0x55bb02 = Math.min(_0x258200 + _0x3b60b6, _0x3cfe00.v + (_0x4abbe4 - _0x3cfe00.at) / 1000);
            if (_0x55bb02 > _0x258200) {
              const _0x96a27e = (_0x55bb02 - _0x258200) / _0x3b60b6;
              const _0x4d803f = (-_0x4c3a1b.L + _0x4c3a1b.L * 2 * _0x96a27e) * _0x58eb69;
              _0x532833.visible = true;
              _0x532833.position.set((_0x4c3a1b.x + _0x4c3a1b.dx * _0x4d803f) * _0x2071c5, 0.1 + Math.abs(Math.sin(_0x1ad556 * 12)) * 0.15, (_0x4c3a1b.y + _0x4c3a1b.dy * _0x4d803f) * _0x2071c5);
              _0x532833.rotation.y = -Math.atan2(_0x4c3a1b.dy * _0x58eb69, _0x4c3a1b.dx * _0x58eb69);
            } else {
              _0x532833.visible = false;
            }
          } else {
            _0x532833.visible = false;
            _0x1ebca4[_0x4c3a1b.i] = null;
          }
        }
      }
      for (const _0x292c3a of _0xcb0c94) {
        _0x292c3a.visible = !_0x31669b;
      }
      if (_0x41ab2e) {
        _0x41ab2e.visible = _0x3ae72b >= 2 && !_0x31669b;
      }
      let _0x8a80ae = 0;
      let _0x19ff13 = 0;
      let _0x2b40be = 0;
      for (const _0x33aa56 of _0x2c7b90 && _0x2c7b90.o || []) {
        if (_0x33aa56[0] === 2 || _0x33aa56[0] === 3 || _0x33aa56[0] === 6) {
          if (_0x33aa56[3] < 0.2) {
            const _0x7754d2 = _0x33aa56[0] + ":" + Math.round(_0x33aa56[1] / 40) + ":" + Math.round(_0x33aa56[2] / 40);
            if (!_0x2909f3.has(_0x7754d2)) {
              _0x2909f3.set(_0x7754d2, _0x1ad556);
              const _0x3d151f = _0x33aa56[4] >= 0 ? _0x1e80ea(_0x33aa56[4]) * _0x2071c5 : 0;
              if (_0x33aa56[0] === 2) {
                _0x1fdc9e(_0x33aa56[1] * _0x2071c5, _0x3d151f + 1, _0x33aa56[2] * _0x2071c5, 18, {
                  color: [8353757, 11832575, 16777215],
                  sp: 5,
                  up: 0.6,
                  life: 0.6,
                  size: 0.25,
                  grav: 2,
                  floor: _0x3d151f
                });
              } else {
                _0x1fdc9e(_0x33aa56[1] * _0x2071c5, _0x3d151f + 0.8, _0x33aa56[2] * _0x2071c5, _0x33aa56[0] === 6 ? 40 : 24, {
                  color: [16738842, 16765503, 16726810, 5592405],
                  sp: _0x33aa56[0] === 6 ? 9 : 6,
                  up: 0.9,
                  life: 0.8,
                  size: 0.4,
                  grav: 6,
                  floor: _0x3d151f
                });
              }
            }
          }
          let _0x114fc7 = _0x1c5216[_0x2b40be];
          if (!_0x114fc7) {
            _0x114fc7 = new THREE.Mesh(_0x35dcac.ring, new THREE.MeshBasicMaterial({
              color: 8353757,
              transparent: true
            }));
            _0x114fc7.rotation.x = Math.PI / 2;
            _0x2666bf.add(_0x114fc7);
            _0x1c5216.push(_0x114fc7);
          }
          _0x114fc7.material.color.set(_0x33aa56[0] === 2 ? 8353757 : 16738842);
          const _0x2522c9 = _0x33aa56[0] === 6;
          const _0xd0908b = _0x2522c9 ? 1.5 + _0x33aa56[3] * 9 : 1 + _0x33aa56[3] * 4;
          _0x114fc7.scale.set(_0xd0908b, _0xd0908b, _0x2522c9 ? _0xd0908b * 0.6 : _0xd0908b);
          _0x114fc7.material.opacity = Math.max(0, 1 - _0x33aa56[3] / (_0x2522c9 ? 0.9 : 0.8));
          _0x114fc7.visible = true;
          _0x114fc7.position.set(_0x33aa56[1] * _0x2071c5, (_0x2522c9 ? 0.6 + _0x33aa56[3] * 3 : 0.4 + _0x33aa56[3] * 2) + (_0x33aa56[4] >= 0 ? _0x1e80ea(_0x33aa56[4]) * _0x2071c5 : 0), _0x33aa56[2] * _0x2071c5);
          _0x2b40be++;
        } else if (_0x33aa56[0] === 0) {
          let _0x1c539f = _0x422d1b[_0x8a80ae];
          if (!_0x1c539f) {
            _0x1c539f = new THREE.Group();
            const _0x7cab2b = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.3, 8), _0x20c646(14830410));
            _0x7cab2b.rotation.x = Math.PI / 2;
            _0x3edb73(_0x7cab2b, 1.15);
            _0x1c539f.add(_0x7cab2b);
            const _0x508334 = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.6, 8), _0x1098e5.white);
            _0x508334.rotation.x = Math.PI / 2;
            _0x508334.position.z = 0.95;
            _0x1c539f.add(_0x508334);
            const _0x57b5f3 = new THREE.Mesh(_0x35dcac.flame, _0x1098e5.flame);
            _0x57b5f3.rotation.x = -Math.PI / 2;
            _0x57b5f3.position.z = -1.3;
            _0x57b5f3.scale.setScalar(0.6);
            _0x1c539f.add(_0x57b5f3);
            _0x2666bf.add(_0x1c539f);
            _0x422d1b.push(_0x1c539f);
          }
          _0x1c539f.visible = true;
          _0x1c539f.position.set(_0x33aa56[1] * _0x2071c5, 0.9 + (_0x33aa56[4] >= 0 ? _0x1e80ea(_0x33aa56[4]) * _0x2071c5 : 0), _0x33aa56[2] * _0x2071c5);
          _0x1c539f.rotation.y = Math.PI / 2 - _0x33aa56[3];
          _0x8a80ae++;
          if (_0x3ae72b >= 1 && Math.random() < _0x253b58 * 30) {
            _0x1fdc9e(_0x1c539f.position.x - Math.cos(_0x33aa56[3]) * 1.2, _0x1c539f.position.y, _0x1c539f.position.z - Math.sin(_0x33aa56[3]) * 1.2, 1, {
              color: 12303291,
              sp: 0.6,
              up: 0.3,
              life: 0.5,
              size: 0.25,
              grow: 1.5,
              grav: -1,
              floor: _0x1c539f.position.y - 1
            });
          }
        } else if (_0x33aa56[0] === 1) {
          let _0x2da50e = _0x25c3e4[_0x19ff13];
          if (!_0x2da50e) {
            _0x2da50e = new THREE.Mesh(new THREE.CircleGeometry(1.15, 10), new THREE.MeshBasicMaterial({
              color: 3811864
            }));
            _0x2da50e.rotation.x = -Math.PI / 2;
            _0x2da50e.scale.set(1.3, 0.9, 1);
            _0x2666bf.add(_0x2da50e);
            _0x25c3e4.push(_0x2da50e);
          }
          _0x2da50e.visible = true;
          _0x2da50e.position.set(_0x33aa56[1] * _0x2071c5, 0.05 + (_0x33aa56[4] >= 0 ? _0x1e80ea(_0x33aa56[4]) * _0x2071c5 : 0), _0x33aa56[2] * _0x2071c5);
          _0x19ff13++;
        }
      }
      let _0x5bb6fb = 0;
      for (const _0x4e0117 of _0x2c7b90 && _0x2c7b90.o || []) {
        if (_0x4e0117[0] !== 5) {
          continue;
        }
        let _0x36f6e6 = _0x24677e[_0x5bb6fb];
        if (!_0x36f6e6) {
          _0x36f6e6 = new THREE.Group();
          const _0x5d229f = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 10), _0x20c646(2763306));
          _0x5d229f.position.y = 0.75;
          _0x3edb73(_0x5d229f, 1.08);
          _0x36f6e6.add(_0x5d229f);
          const _0x2313a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 8), _0x20c646(7829367));
          _0x2313a1.position.y = 1.55;
          _0x36f6e6.add(_0x2313a1);
          const _0x182e07 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 6), _0x20c646(9071946));
          _0x182e07.position.set(0.12, 1.85, 0);
          _0x182e07.rotation.z = -0.4;
          _0x36f6e6.add(_0x182e07);
          const _0x3da0a4 = new THREE.Mesh(_0x35dcac.puff, new THREE.MeshBasicMaterial({
            color: 16765503
          }));
          _0x3da0a4.position.set(0.25, 2.1, 0);
          _0x36f6e6.add(_0x3da0a4);
          const _0x21dd91 = new THREE.Mesh(new THREE.SphereGeometry(0.78, 14, 10), new THREE.MeshBasicMaterial({
            color: 14830410,
            transparent: true,
            opacity: 0
          }));
          _0x21dd91.position.y = 0.75;
          _0x36f6e6.add(_0x21dd91);
          _0x36f6e6.userData = {
            spark: _0x3da0a4,
            glow: _0x21dd91
          };
          _0x2666bf.add(_0x36f6e6);
          _0x24677e.push(_0x36f6e6);
        }
        const _0x4a0032 = _0x4e0117[3];
        const _0xe0f66c = _0x426615 - _0x4a0032;
        const _0x231215 = Math.sin(_0x4a0032 * (6 + _0x4a0032 * 5)) > 0;
        _0x36f6e6.userData.glow.material.opacity = _0xe0f66c < 3 && _0x231215 ? 0.75 : 0;
        _0x36f6e6.userData.spark.scale.setScalar(0.25 + Math.random() * 0.25);
        _0x36f6e6.visible = true;
        _0x36f6e6.position.set(_0x4e0117[1] * _0x2071c5, _0x4e0117[4] >= 0 ? _0x1e80ea(_0x4e0117[4]) * _0x2071c5 : 0, _0x4e0117[2] * _0x2071c5);
        _0x5bb6fb++;
      }
      for (let _0x1fc250 = _0x5bb6fb; _0x1fc250 < _0x24677e.length; _0x1fc250++) {
        _0x24677e[_0x1fc250].visible = false;
      }
      let _0x3ab8f5 = 0;
      for (const _0x5d1838 of _0x2c7b90 && _0x2c7b90.o || []) {
        if (_0x5d1838[0] !== 4) {
          continue;
        }
        let _0x28d5af = _0x3630aa[_0x3ab8f5];
        if (!_0x28d5af) {
          _0x28d5af = new THREE.Group();
          const _0x5e1203 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), new THREE.MeshBasicMaterial({
            color: 16734751
          }));
          _0x28d5af.add(_0x5e1203);
          const _0x3fb60d = new THREE.Mesh(new THREE.SphereGeometry(0.33, 8, 6), new THREE.MeshBasicMaterial({
            color: 16769162
          }));
          _0x3fb60d.position.z = 0.25;
          _0x28d5af.add(_0x3fb60d);
          const _0x45ca3a = new THREE.Mesh(_0x35dcac.flame, _0x1098e5.flame);
          _0x45ca3a.rotation.x = -Math.PI / 2;
          _0x45ca3a.position.z = -0.9;
          _0x45ca3a.scale.setScalar(0.7);
          _0x28d5af.add(_0x45ca3a);
          _0x2666bf.add(_0x28d5af);
          _0x3630aa.push(_0x28d5af);
        }
        _0x28d5af.visible = true;
        _0x28d5af.position.set(_0x5d1838[1] * _0x2071c5, 1 + (_0x5d1838[4] >= 0 ? _0x1e80ea(_0x5d1838[4]) * _0x2071c5 : 0), _0x5d1838[2] * _0x2071c5);
        _0x28d5af.rotation.y = Math.PI / 2 - _0x5d1838[3];
        _0x28d5af.children[2].scale.y = 0.5 + Math.random() * 0.6;
        _0x3ab8f5++;
        if (_0x3ae72b >= 1 && Math.random() < _0x253b58 * 30) {
          _0x1fdc9e(_0x28d5af.position.x, _0x28d5af.position.y, _0x28d5af.position.z, 1, {
            color: [16734751, 16765503],
            sp: 1,
            up: 0.2,
            life: 0.3,
            size: 0.3,
            grav: -1,
            floor: _0x28d5af.position.y - 1
          });
        }
      }
      for (let _0x47955d = _0x3ab8f5; _0x47955d < _0x3630aa.length; _0x47955d++) {
        _0x3630aa[_0x47955d].visible = false;
      }
      for (let _0x32d330 = _0x8a80ae; _0x32d330 < _0x422d1b.length; _0x32d330++) {
        _0x422d1b[_0x32d330].visible = false;
      }
      for (let _0x1eaf40 = _0x19ff13; _0x1eaf40 < _0x25c3e4.length; _0x1eaf40++) {
        _0x25c3e4[_0x1eaf40].visible = false;
      }
      for (let _0x3686a4 = _0x2b40be; _0x3686a4 < _0x1c5216.length; _0x3686a4++) {
        _0x1c5216[_0x3686a4].visible = false;
      }
      const _0x56c611 = !!_0x15b171 && !!_0x2c7b90 && (_0x2c7b90.ph === "race" || _0x2c7b90.ph === "countdown");
      let _0x17a9e3;
      let _0x4dc958;
      let _0x23f8cf;
      if (_0x56c611) {
        const _0x75a3f3 = _0x15b171[1] * _0x2071c5;
        const _0x33363d = _0x15b171[2] * _0x2071c5;
        const _0xe7e9c6 = Math.cos(_0x15b171[3]);
        const _0x63a831 = Math.sin(_0x15b171[3]);
        const _0x3b3525 = _0x15b171[14] | 0;
        const _0x5e693e = _0x24f13a(_0x15b171) * _0x2071c5;
        const _0x35f0ff = !!(_0x1fe3a6.pts[(_0x3b3525 % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N].z & _0x174e47);
        const _0x59953f = _0x1fe3a6.pts[(_0x3b3525 % _0x1fe3a6.N + _0x1fe3a6.N) % _0x1fe3a6.N];
        const _0x17de25 = !!(_0x59953f.z & _0x39245e) && _0x59953f.h < 30;
        const _0x5c4020 = _0x15b171[5] & 32 && !_0x35f0ff && !_0x17de25;
        const _0x454428 = _0x5c4020 ? 10 : _0x35f0ff ? 5.6 : 6.5;
        const _0x38b976 = _0x5c4020 ? 6 : _0x35f0ff ? 2.6 : 3.4;
        let _0x29a986 = _0x75a3f3 - _0xe7e9c6 * _0x454428;
        let _0x3dabf6 = _0x33363d - _0x63a831 * _0x454428;
        const _0x1dbf1e = _0x11c7de(_0x29a986 / _0x2071c5, _0x3dabf6 / _0x2071c5, _0x3b3525);
        const _0x126b54 = _0x1fe3a6.pts[_0x1dbf1e.i];
        const _0x570fe1 = (_0x29a986 / _0x2071c5 - _0x126b54.x) * _0x126b54.nx + (_0x3dabf6 / _0x2071c5 - _0x126b54.y) * _0x126b54.ny;
        const _0x31e49b = _0x13f1a1 / 2 + 10;
        if ((_0x126b54.z & _0x174e47 || _0x35f0ff) && Math.abs(_0x570fe1) > _0x31e49b) {
          const _0x3e44c4 = (Math.abs(_0x570fe1) - _0x31e49b) * Math.sign(_0x570fe1);
          _0x29a986 -= _0x126b54.nx * _0x3e44c4 * _0x2071c5;
          _0x3dabf6 -= _0x126b54.ny * _0x3e44c4 * _0x2071c5;
        }
        const _0x101dfa = Math.max(_0x38b976 + _0x5e693e, (_0x5b4ccc(_0x1dbf1e.i, _0x3b3525) ? _0x126b54.h * _0x2071c5 : _0x5e693e) + 1.4);
        const qkCeiling = qkRoof(_0x1dbf1e.i, _0x3b3525, _0x15b171[5] & 256 ? Infinity : _0x5e693e / _0x2071c5) * _0x2071c5 - 1.1;
        _0x17a9e3 = new THREE.Vector3(_0x29a986, Math.max(_0x5e693e + 1.5, Math.min(_0x101dfa, qkCeiling)), _0x3dabf6);
        _0x4dc958 = new THREE.Vector3(_0x75a3f3 + _0xe7e9c6 * 5, 0.8 + _0x5e693e, _0x33363d + _0x63a831 * 5);
        _0x23f8cf = 66 + (_0x15b171[5] & 1 ? 8 : 0) + (_0x15b171[5] & 128 ? 4 : 0);
      } else {
        const _0x5a3ebc = _0x3838bb * _0x2071c5 / 2;
        const _0x1b3d1b = _0x4a856e * _0x2071c5 / 2;
        _0x23f8cf = 50;
        const _0x37b147 = Math.tan(_0x23f8cf * Math.PI / 360);
        const _0xd9a1d5 = _0x3838bb * _0x2071c5 * 0.55 / (_0x37b147 * Math.max(0.5, _0x3a6f2c.aspect));
        const _0x1f9dfc = _0x4a856e * _0x2071c5 * 0.62 / _0x37b147;
        const _0x38eedf = Math.max(_0xd9a1d5, _0x1f9dfc, 60);
        _0x17a9e3 = new THREE.Vector3(_0x5a3ebc, _0x38eedf * 0.8, _0x1b3d1b + _0x38eedf * 0.6);
        _0x4dc958 = new THREE.Vector3(_0x5a3ebc, 0, _0x1b3d1b + 2);
      }
      if (!_0x3db4f8 || _0x56c611 !== _0x2e36f0 || _0x3db4f8.distanceTo(_0x17a9e3) > 30) {
        _0x3db4f8 = _0x17a9e3.clone();
        _0x1fdf5e = _0x4dc958.clone();
      } else {
        const _0x251155 = 1 - Math.exp(-_0x253b58 * (_0x56c611 ? 8 : 3));
        _0x3db4f8.lerp(_0x17a9e3, _0x251155);
        _0x1fdf5e.lerp(_0x4dc958, _0x251155);
      }
      _0x2e36f0 = _0x56c611;
      const _0x46f572 = _0x636ae5().night;
      _0x2666bf.fog.near = _0x56c611 ? _0x46f572 ? 28 : 70 : 400;
      _0x2666bf.fog.far = _0x56c611 ? _0x3ae72b >= 1 ? _0x46f572 ? 150 : 190 : _0x46f572 ? 110 : 120 : 600;
      _0x3a6f2c.far = _0x56c611 ? 260 : 700;
      if (Math.abs(_0xaf90d1 - _0x23f8cf) > 12 || _0x1113ee) {
        _0xaf90d1 = _0x23f8cf;
      } else {
        _0xaf90d1 += (_0x23f8cf - _0xaf90d1) * Math.min(1, _0x253b58 * 4);
      }
      _0x3a6f2c.fov = _0xaf90d1;
      _0x3a6f2c.updateProjectionMatrix();
      _0x3a6f2c.position.copy(_0x3db4f8);
      _0x3a6f2c.lookAt(_0x1fdf5e);
      if (_0x4c2558 > 0 && _0x56c611) {
        _0x4c2558 -= _0x253b58;
        const _0x5052d7 = Math.max(0, _0x4c2558) * 0.7;
        _0x3a6f2c.position.x += (Math.random() - 0.5) * _0x5052d7;
        _0x3a6f2c.position.y += (Math.random() - 0.5) * _0x5052d7;
      }
      if (_0x40e1de) {
        _0x40e1de.position.copy(_0x3a6f2c.position);
      }
      for (const [_0xa6107c, _0xc49996] of _0x2909f3) {
        if (_0x1ad556 - _0xc49996 > 2) {
          _0x2909f3.delete(_0xa6107c);
        }
      }
      _0x2274aa(_0x253b58);
      _0x2666bf.userData.qkKalimariTrain?.(qkTrainFrame);
      _0x2666bf.userData.qkTrackInteractions?.(qkTrainFrame);
      _0x2666bf.userData.qkTrackside?.(performance.now() / 1000, _0x3ae72b);
      _0x2666bf.userData.qkSunset?.(performance.now() / 1000, _0x3ae72b, _0x3a6f2c);
      _0x54ffe7.render(_0x2666bf, _0x3a6f2c);
      _0x12bc72++;
      if (_0x43efea < _0x1b961a) {
        _0x12bc72 = 0;
      } else if (_0x43efea - _0x1b961a > 2500) {
        const _0x1438a6 = _0x12bc72 * 1000 / (_0x43efea - _0x1b961a);
        _0x12bc72 = 0;
        _0x1b961a = _0x43efea;
        _0x3c5af4 = Math.round(_0x1438a6);
        _0x238ba9 = _0x1438a6 < (_0x60a2dc ? _0x60a2dc * 0.8 : 32) && !document.hidden ? _0x238ba9 + 1 : 0;
        if (!_0x338844 && _0x238ba9 >= 2 && _0x3ae72b > 0) {
          _0x5e20a0++;
          if (_0x5e20a0 >= 2 || _0x43efea - _0x209778 < 20000) {
            _0x1a042a = true;
          }
          _0x1a41a4(_0x3ae72b - 1);
          _0x2ca9ee = 0;
          _0x238ba9 = 0;
        }
        if (!_0x338844 && !_0x1a042a && !_0x27aea3 && _0x1438a6 > (_0x60a2dc ? _0x60a2dc * 0.92 : 55) && _0x3ae72b < 2) {
          if (!_0x2ca9ee) {
            _0x2ca9ee = _0x43efea;
          } else if (_0x43efea - _0x2ca9ee > 10000) {
            _0x209778 = _0x43efea;
            _0x2ca9ee = 0;
            _0x1a41a4(_0x3ae72b + 1);
          }
        } else if (_0x1438a6 <= (_0x60a2dc ? _0x60a2dc * 0.92 : 55)) {
          _0x2ca9ee = 0;
        }
        if (_0x27aea3 && _0x3ae72b > 0) {
          _0x1a41a4(0);
        }
      }
    }
    function _0x961709(_0x3427a2) {
      _0x27aea3 = _0x3427a2;
      if (_0x54ffe7) {
        _0x1a41a4(_0x3427a2 ? 0 : _0x338844 > 0 ? _0x338844 - 1 : 2);
      }
    }
    return {
      init: _0x3a2df7,
      render: _0x4b5eea,
      disable: _0x193bf4,
      setLight: _0x961709,
      setCap(_0xfbc680) {
        if (_0xfbc680 !== _0x60a2dc) {
          _0x60a2dc = _0xfbc680;
          _0x238ba9 = 0;
          _0x2ca9ee = 0;
        }
      },
      rebuild() {
        if (_0x54ffe7) {
          _0xc90fe4();
          _0x21ec1f();
        }
      },
      get failed() {
        return _0x4f23d6;
      },
      get ready() {
        return !!_0x54ffe7;
      },
      get quality() {
        return _0x3ae72b;
      },
      get fps() {
        return _0x3c5af4;
      }
    };
  })();
  let _0x16e01c = _0x5bfa48("quizkart-3d", "1") === "1";
  let qkTrainFrame = 0;
  let qkTrainClock = {};
  function _0x5f4cc2(_0x415445, _0x571c36, _0xaa70f5, _0x7cfe11) {
    const qkWarning = _0x1c5d68("qkTrainWarning");
    let qkStatus = null;
    if (_0x1fe3a6.train) {
      const train = globalThis.QuizKartKalimariTrain;
      qkTrainFrame = train.renderClock(qkTrainClock, _0x415445, performance.now());
      const k = _0x415445?.ph === "race" && !_0x415445.pause && _0x415445.k?.find(k => k[0] === _0xaa70f5);
      if (k) {
        qkStatus = train.warn(_0x1fe3a6.train, k[1], k[2], qkTrainFrame);
      }
    } else if (_0x1fe3a6.qkInteractions) {
      qkTrainFrame = globalThis.QuizKartKalimariTrain.renderClock(qkTrainClock, _0x415445, performance.now());
      const k = _0x415445?.ph === "race" && !_0x415445.pause && _0x415445.k?.find(k => k[0] === _0xaa70f5);
      if (k) {
        const label = globalThis.QuizKartTrackInteractions.warning(_0x1fe3a6.qkInteractions, k[1], k[2], qkTrainFrame);
        if (label) {
          qkStatus = {
            label
          };
        }
      }
    } else {
      qkTrainClock.init = false;
    }
    if (qkWarning) {
      qkWarning.classList.toggle("hidden", !qkStatus);
      if (qkStatus) {
        const text = qkStatus.label || (qkStatus.occupied ? "🚂 Zug am Übergang" : "⚠️ Zug nähert sich");
        if (qkWarning.textContent !== text) {
          qkWarning.textContent = text;
          qkWarning.style.background = qkStatus.occupied ? "#ff7767" : "#ffd15c";
        }
      }
    }
    {
      const _0x18cf75 = _0x1c5d68("timerPill");
      const _0x4fdcef = !!_0x415445 && _0x415445.tl != null && (_0x415445.ph === "race" || _0x415445.ph === "countdown");
      _0x18cf75.classList.toggle("hidden", !_0x4fdcef);
      if (_0x4fdcef) {
        const _0x9c3317 = Math.floor(_0x415445.tl / 60);
        const _0x8ad21d = _0x415445.tl % 60;
        const _0x19e3de = "⏱ " + _0x9c3317 + ":" + (_0x8ad21d < 10 ? "0" : "") + _0x8ad21d;
        if (_0x18cf75.textContent !== _0x19e3de) {
          _0x18cf75.textContent = _0x19e3de;
        }
        _0x18cf75.style.background = _0x415445.tl <= 10 ? "#F7C1C1" : "";
      }
    }
    const _0x59587c = _0x1c5d68("cv");
    const _0x2254f1 = _0x1c5d68("cv3");
    if (_0x16e01c && !_0x109eb6.ready && !_0x109eb6.failed) {
      _0x109eb6.init(_0x2254f1);
    }
    if (_0x16e01c && _0x109eb6.ready) {
      _0x2254f1.classList.remove("hidden");
      try {
        _0x109eb6.render(_0x415445, _0x571c36, _0xaa70f5);
      } catch (_0x12b8b3) {
        console.error(_0x12b8b3);
        _0x109eb6.disable();
        _0x16e01c = false;
        _0x2254f1.classList.add("hidden");
        _0x59fa81(_0x59587c, _0x415445, _0x571c36, _0xaa70f5, _0x7cfe11);
        return;
      }
      _0x59fa81(_0x59587c, _0x415445, _0x571c36, _0xaa70f5, Object.assign({}, _0x7cfe11, {
        overlayOnly: true,
        minimap: !!_0xaa70f5
      }));
    } else {
      _0x2254f1.classList.add("hidden");
      _0x59fa81(_0x59587c, _0x415445, _0x571c36, _0xaa70f5, _0x7cfe11);
    }
  }
  function _0x56e540() {
    const _0x183862 = _0x1c5d68("modeBtn");
    const _0xfa4aed = () => {
      _0x183862.textContent = _0x16e01c && !_0x109eb6.failed ? "2D-Ansicht" : "3D-Ansicht";
    };
    _0xfa4aed();
    _0x183862.addEventListener("click", () => {
      if (_0x109eb6.failed) {
        _0x183862.textContent = "3D nicht verfügbar";
        return;
      }
      _0x16e01c = !_0x16e01c;
      _0x24ba7e("quizkart-3d", _0x16e01c ? "1" : "0");
      _0xfa4aed();
      _0x183862.blur();
    });
    setTimeout(_0xfa4aed, 1500);
  }
  let _0x385d1d = null;
  function _0x59983e(_0x4baee3) {
    const _0x2b3214 = _0x1c5d68("toast");
    _0x2b3214.textContent = _0x4baee3;
    _0x2b3214.classList.remove("hidden");
    clearTimeout(_0x385d1d);
    _0x385d1d = setTimeout(() => _0x2b3214.classList.add("hidden"), 2800);
  }
  class _0x2377be {
    constructor(_0xbb4220, _0x17d666) {
      this.send = _0xbb4220;
      this.solo = !!_0x17d666.solo;
      this.myId = null;
      this.myName = "";
      this.roster = {
        karts: new Map(),
        lobby: [],
        laps: 3
      };
      this.prev = null;
      this.cur = null;
      this.tp = 0;
      this.tc = 0;
      this.q = null;
      this.inp = 0;
      this.lastCd = null;
      this.lastPh = null;
      this.results = null;
      this.lastRight = "";
      this.overlayKey = "";
      this.kicked = false;
      this.lost = false;
    }
    onMessage(_0x457df2) {
      if (!_0x457df2 || typeof _0x457df2 !== "object") {
        return;
      }
      if (_0x457df2.t === "qkGrandPrix") {
        globalThis.QuizKartGrandPrix?.receive(this, _0x457df2);
        return;
      }
      if (_0x457df2.t === "qkPeerTournament") {
        globalThis.QuizKartPeerTournament?.receive(this, _0x457df2);
        return;
      }
      switch (_0x457df2.t) {
        case "welcome":
          this.myId = _0x457df2.id;
          this.myName = _0x457df2.name;
          this.lost = false;
          this.overlayKey = "";
          break;
        case "roster":
          if (_0x457df2.tr != null && _0x457df2.tr !== _0x27f7f3) {
            _0xf6043d(_0x457df2.tr);
          }
          this.roster = {
            karts: new Map((_0x457df2.karts || []).map(_0x2a2cc3 => [_0x2a2cc3[0], {
              name: _0x2a2cc3[1],
              color: _0x2a2cc3[2],
              bot: _0x2a2cc3[3]
            }])),
            lobby: _0x457df2.lobby || [],
            laps: _0x457df2.laps || 3
          };
          this.overlayKey = "";
          this.updateOverlay();
          break;
        case "s":
          this.onSnap(_0x457df2);
          break;
        case "q":
          this.showQuestion(_0x457df2);
          break;
        case "qr":
          this.feedback(_0x457df2);
          break;
        case "res":
          this.results = _0x457df2.list || [];
          this.overlayKey = "";
          this.updateOverlay();
          break;
        case "fx":
          _0x59983e(_0x457df2.text || "");
          _0x4ca48d.beep(330, 0.25, "triangle", 0.07);
          break;
        case "pong":
          this.rtt = Math.round(performance.now() - _0x457df2.ts);
          this.lastPong = performance.now();
          break;
        case "replaced":
          this.kicked = true;
          this.replaced = true;
          this.overlayKey = "";
          this.hideQ();
          this.updateOverlay();
          break;
        case "kick":
          this.kicked = true;
          this.overlayKey = "";
          this.hideQ();
          this.updateOverlay();
          break;
      }
    }
    onSnap(_0x58d735) {
      if (!(globalThis.QuizKartRenderSync?.isFresh(this.lastN, _0x58d735.n) ?? (_0x58d735.n == null || this.lastN == null || _0x58d735.n > this.lastN))) {
        return;
      }
      if (_0x58d735.n != null) {
        this.lastN = _0x58d735.n;
      }
      if (_0x58d735.k) {
        for (const _0x2cba1c of _0x58d735.k) {
          while (_0x2cba1c.length < 21) {
            _0x2cba1c.push(0);
          }
        }
      }
      if (_0x58d735.tr != null && _0x58d735.tr !== _0x27f7f3) {
        _0xf6043d(_0x58d735.tr);
        this.cur = null;
        this.hist = [];
        this.qkDrawTime = null;
      }
      const _0x3bdfbb = performance.now();
      if (this.tc) {
        const _0x54d893 = _0x3bdfbb - this.tc;
        if (_0x54d893 > 0 && _0x54d893 < 500) {
          this.ivl = this.ivl ? this.ivl * 0.9 + _0x54d893 * 0.1 : _0x54d893;
        }
      }
      this.prev = this.cur;
      this.tp = this.tc;
      this.cur = _0x58d735;
      this.tc = _0x3bdfbb;
      (this.hist ||= []).push({
        m: _0x58d735,
        t: _0x3bdfbb
      });
      if (this.hist.length > 10) {
        this.hist.shift();
      }
      if (this.pred) {
        this.reconcile(this.me());
      }
      if (this.lost && !this.kicked) {
        this.lost = false;
        this.overlayKey = "";
      }
      if (_0x58d735.ph !== "race" && _0x58d735.ph !== "countdown") {
        if (this.q) {
          this.hideQ();
        }
        _0x1c5d68("flatBox").classList.add("hidden");
      }
      if (_0x58d735.ph === "countdown" && _0x58d735.cd !== this.lastCd && _0x58d735.cd > 0 && !_0x58d735.pause) {
        _0x4ca48d.beep(440, 0.15, "square", 0.05);
      }
      if (_0x58d735.ph === "race" && this.lastPh === "countdown") {
        _0x4ca48d.beep(880, 0.35, "square", 0.06);
      }
      _0x218035.update(_0x58d735.ph, _0x58d735.pause);
      this.lastCd = _0x58d735.cd;
      const _0x145795 = this.me();
      const _0x4539e2 = this.prev && this.myId ? (this.prev.k || []).find(_0x3600a2 => _0x3600a2[0] === this.myId) : null;
      if (_0x145795 && _0x4539e2 && _0x58d735.ph === "race" && _0x145795[4] === 0 && !_0x58d735.pause && !(_0x145795[5] & 256)) {
        const _0x3b981b = _0x145795[1] - _0x4539e2[1];
        const _0x5619d8 = _0x145795[2] - _0x4539e2[2];
        if (_0x3b981b * _0x3b981b + _0x5619d8 * _0x5619d8 > 4 && _0x3b981b * _0x3b981b + _0x5619d8 * _0x5619d8 < 6400) {
          const _0x272109 = _0x1fe3a6.pts[_0x11c7de(_0x145795[1], _0x145795[2], _0x145795[14] ?? null).i];
          this.wrongT = _0x3b981b * _0x272109.tx + _0x5619d8 * _0x272109.ty < 0 && Math.cos(_0x145795[3] - _0x272109.ang) < -0.3 ? (this.wrongT || 0) + 0.05 : 0;
        }
      } else {
        this.wrongT = 0;
      }
      const _0x11955b = this.wrongT > 0.6;
      _0x1c5d68("wrongWay").classList.toggle("hidden", !_0x11955b);
      if (_0x11955b && (!this.wwBeep || performance.now() - this.wwBeep > 900)) {
        this.wwBeep = performance.now();
        _0x4ca48d.beep(300, 0.18, "square", 0.06);
        _0x4ca48d.beep(220, 0.18, "square", 0.06, 0.2);
      }
      if (_0x58d735.ph !== this.lastPh) {
        if (_0x58d735.ph === "countdown" || _0x58d735.ph === "lobby") {
          this.results = null;
          this.hideQ();
          this.specId = null;
        }
        this.lastPh = _0x58d735.ph;
        this.overlayKey = "";
      }
      this.updateHud();
      this.updateOverlay();
    }
    me() {
      if (this.cur && this.myId) {
        return (this.cur.k || []).find(_0x529df8 => _0x529df8[0] === this.myId) || null;
      } else {
        return null;
      }
    }
    predictStep(_0xbede5e) {
      const _0x2da6c7 = this.cur;
      const _0xd54062 = this.me();
      if (this.solo || !_0x2da6c7 || !_0xd54062 || _0x2da6c7.ph !== "race" || _0x2da6c7.pause || _0xd54062[4] !== 0) {
        if (this.pred) {
          this.lastV = this.pred.v;
        }
        this.pred = null;
        return;
      }
      if (!this.pred) {
        this.pred = {
          x: _0xd54062[1],
          y: _0xd54062[2],
          a: _0xd54062[3],
          v: _0xd54062[13] || 0,
          lastIdx: _0x11c7de(_0xd54062[1], _0xd54062[2], _0xd54062[14] ?? null).i,
          onRail: false,
          epoch: _0xd54062[12] | 0
        };
        this.scSync(this.pred, _0xd54062);
      }
      const _0x590160 = this.pred;
      const _0x1ab9d2 = _0xd54062[5];
      const qkTrainTime = (_0x1fe3a6.train || _0x1fe3a6.qkInteractions) && this.cur?.ph === "race" && !this.cur.pause ? this.cur.rt + Math.max(0, Math.min(0.1, (performance.now() - this.tc) / 1000)) : null;
      let _0x27cff9 = Math.min(_0xbede5e, 0.1);
      while (_0x27cff9 > 0.0001) {
        const _0x3ff236 = Math.min(_0x27cff9, 1 / 60);
        const qkBeforeX = _0x590160.x;
        const qkBeforeY = _0x590160.y;
        _0x1918c7(_0x590160, this.inp, _0x3ff236, {
          qkTrainTime: qkTrainTime,
          turbo: !!(_0x1ab9d2 & 1),
          slow: !!(_0x1ab9d2 & 2),
          monster: !!(_0x1ab9d2 & 32),
          ultra: !!(_0x1ab9d2 & 128),
          skill: 1,
          done: false,
          fly: (_0xd54062[18] || 0) > 0
        }); // Resolve a longitudinal turbo lead from subsequent forward movement,
        // not by drawing or reporting a frame behind the previous frame.
        if (_0x590160.qkTurboDebt > 0) {
          const qkDx = _0x590160.x - qkBeforeX;
          const qkDy = _0x590160.y - qkBeforeY;
          const qkTravel = Math.hypot(qkDx, qkDy);
          if (_0x590160.fell || _0x590160.qkVoid || _0x590160.onSc || _0x590160.v <= _0x410798 + 15 || _0x1fca5f(_0x590160) || qkTravel > 18) {
            _0x590160.qkTurboDebt = 0;
          } else if (qkTravel > 0) {
            const qkPay = Math.min(_0x590160.qkTurboDebt, qkTravel * 0.42);
            _0x590160.x -= qkDx * qkPay / qkTravel;
            _0x590160.y -= qkDy * qkPay / qkTravel;
            _0x590160.qkTurboDebt -= qkPay;
          }
        }
        if (_0x590160.qkFlightLanding) {
          _0x590160.lastIdx = _0x590160.qkFlightLanding.i;
          _0x590160.qkFlightLanding = null;
        } else if (!_0x590160.qkFreeFlight && !_0x590160.fell && (!_0x1fe3a6.openEdges || !_0x590160.qkVoid)) {
          _0x590160.lastIdx = _0x590160.onSc && _0x1fe3a6.sc ? _0xd00034(_0x590160.scI, _0x400bd3(_0x590160)) : _0x11c7de(_0x590160.x, _0x590160.y, _0x590160.lastIdx).i;
        }
        const _0x69f8f6 = _0x1fca5f(_0x590160);
        if (_0x69f8f6) {
          if (!_0x590160.wasAir) {
            _0x590160.trickP = 0;
            _0x590160.trickY = 0;
            _0x590160.trickBlock = this.inp & 15;
          }
          _0x4840ee(_0x590160, this.inp, _0x3ff236);
        } else {
          _0x590160.trickP = 0;
          _0x590160.trickY = 0;
        }
        _0x590160.wasAir = _0x69f8f6;
        _0x27cff9 -= _0x3ff236;
      }
      const _0x528ba7 = performance.now();
      (_0x590160.hist ||= []).push({
        t: _0x528ba7,
        x: _0x590160.x,
        y: _0x590160.y
      });
      while (_0x590160.hist.length && _0x528ba7 - _0x590160.hist[0].t > 1500) {
        _0x590160.hist.shift();
      }
    }
    scSync(_0x11a8d8, _0x234d29) {
      _0x11a8d8.onSc = !!(_0x234d29[5] & 256);
      _0x11a8d8.scK = qkBranchIndex(_0x234d29[5]);
      _0x11a8d8.air = _0x234d29[5] & 512 ? 1 : 0;
      _0x11a8d8.fell = 0;
      _0x11a8d8.padT = 0;
      _0x11a8d8.mvA = null;
      _0x11a8d8.spinV = 0;
      _0x11a8d8.iceM = false;
      _0x11a8d8.iceKick = _0x11a8d8.onSc;
      _0x11a8d8.scI = _0x1fe3a6.sc ? _0x4daa5e(_0x11a8d8.x, _0x11a8d8.y, _0x400bd3(_0x11a8d8), globalThis.QuizKartBranchRoutes?.hint(_0x400bd3(_0x11a8d8), _0x234d29[14])).i : 0;
      if (_0x11a8d8.onSc) {
        _0x11a8d8.lastIdx = _0x234d29[14] | 0;
      }
      _0x11a8d8.hopT = _0x234d29[17] || 0;
      _0x11a8d8.flyH = _0x234d29[19] || 0;
      if (_0x11a8d8.flyH > 0 && _0x234d29[14] != null) {
        _0x11a8d8.lastIdx = _0x234d29[14];
      }
      globalThis.QuizKartFlightCut?.restore(_0x1fe3a6, _0x11a8d8, _0x13f1a1);
    }
    reconcile(_0x5afb6d) {
      const _0x3636fe = this.pred;
      if (!_0x3636fe || !_0x5afb6d) {
        return;
      }
      _0x3636fe.qkTurboDebt = 0;
      const _0xdf25f6 = Math.min(1000, (this.rtt || 100) + 25);
      const _0x4d93b4 = performance.now() - _0xdf25f6;
      let _0x61ecf6 = null;
      for (const _0xc6f704 of _0x3636fe.hist || []) {
        if (_0xc6f704.t <= _0x4d93b4) {
          _0x61ecf6 = _0xc6f704;
        } else {
          break;
        }
      }
      if (!_0x61ecf6) {
        _0x61ecf6 = _0x3636fe.hist && _0x3636fe.hist[0] || _0x3636fe;
      }
      if ((_0x5afb6d[17] || 0) > 0.15 && !(_0x3636fe.hopT > 0) && !_0x3636fe.wasAir) {
        _0x3636fe.hopT = _0x5afb6d[17];
        _0x3636fe.trickP = 0;
        _0x3636fe.trickY = 0;
        _0x3636fe.trickBlock = this.inp & 15;
        _0x3636fe.wasAir = true;
      }
      if (_0x3636fe.fell && _0x5afb6d[5] & 512) {
        _0x3636fe.x = _0x5afb6d[1];
        _0x3636fe.y = _0x5afb6d[2];
        _0x3636fe.a = _0x5afb6d[3];
        _0x3636fe.v = _0x5afb6d[13] || 0;
        _0x3636fe.hist = [];
        this.scSync(_0x3636fe, _0x5afb6d);
        return;
      }
      if (Math.abs((_0x3636fe.flyH || 0) - (_0x5afb6d[19] || 0)) > 45) {
        _0x3636fe.flyH = _0x5afb6d[19] || 0;
      }
      const _0x5162ad = _0x5afb6d[1] - _0x61ecf6.x;
      const _0x583782 = _0x5afb6d[2] - _0x61ecf6.y;
      const _0x1347fe = Math.hypot(_0x5162ad, _0x583782);
      if ((_0x5afb6d[12] | 0) !== _0x3636fe.epoch) {
        _0x3636fe.epoch = _0x5afb6d[12] | 0;
        _0x3636fe.x = _0x5afb6d[1];
        _0x3636fe.y = _0x5afb6d[2];
        _0x3636fe.a = _0x5afb6d[3];
        _0x3636fe.v = _0x5afb6d[13] || 0;
        _0x3636fe.lastIdx = _0x11c7de(_0x3636fe.x, _0x3636fe.y, _0x5afb6d[14] ?? null).i;
        _0x3636fe.hist = [];
        this.scSync(_0x3636fe, _0x5afb6d);
        return;
      }
      // An unchanged epoch and agreeing high forward speeds distinguish ordinary
      // turbo lead from reset, a hit, falling, jumping or changing track branches.
      const qkFlags = _0x5afb6d[5] | 0;
      const qkHostSpeed = _0x5afb6d[13] || 0;
      if (_0x1347fe > 40 && _0x5afb6d[4] === 0 && qkFlags & 1 && !(qkFlags & 770) && qkHostSpeed > _0x410798 + 20 && _0x3636fe.v > _0x410798 + 20 && !_0x3636fe.fell && !_0x3636fe.qkVoid && !_0x3636fe.onSc && !_0x1fca5f(_0x3636fe) && !(_0x5afb6d[17] > 0) && !(_0x5afb6d[19] > 0) && Math.abs(_0x1ab62e(_0x5afb6d[3] - _0x3636fe.a)) < 0.46) {
        const qkC = Math.cos(_0x5afb6d[3]);
        const qkS = Math.sin(_0x5afb6d[3]);
        const qkAlong = _0x5162ad * qkC + _0x583782 * qkS;
        const qkSide = _0x583782 * qkC - _0x5162ad * qkS;
        if (qkAlong < -40 && qkAlong >= -Math.min(360, qkHostSpeed * 0.8) && Math.abs(qkSide) <= 24) {
          _0x3636fe.qkTurboDebt = -qkAlong;
          return;
        }
      }
      if (_0x1347fe > 160) {
        _0x3636fe.x = _0x5afb6d[1];
        _0x3636fe.y = _0x5afb6d[2];
        _0x3636fe.a = _0x5afb6d[3];
        _0x3636fe.lastIdx = _0x11c7de(_0x3636fe.x, _0x3636fe.y, _0x5afb6d[14] ?? null).i;
        _0x3636fe.hist = [];
        this.scSync(_0x3636fe, _0x5afb6d);
      } else if (_0x1347fe > 40) {
        const _0xcfaa24 = _0x5162ad * 0.25;
        const _0xad21c3 = _0x583782 * 0.25;
        _0x3636fe.x += _0xcfaa24;
        _0x3636fe.y += _0xad21c3;
        for (const _0x133fe9 of _0x3636fe.hist || []) {
          _0x133fe9.x += _0xcfaa24;
          _0x133fe9.y += _0xad21c3;
        }
      }
    }
    snap() {
      const _0x4ebb17 = this.cur;
      if (!_0x4ebb17) {
        return null;
      }
      const _0x94b94c = this.solo ? [] : (this.hist || []).filter(_0x322acb => _0x322acb.m.tr == null || _0x322acb.m.tr === _0x27f7f3);
      if (_0x94b94c.length < 2) {
        return this.withPred(Object.assign({}, _0x4ebb17));
      }
      const _0x1ebf49 = Math.max(50, Math.min(180, (this.ivl || 50) * 1.5 + 15));
      const qkDesired = performance.now() - _0x1ebf49;
      const _0x3209ac = globalThis.QuizKartRenderSync?.playhead(this, qkDesired, _0x94b94c[0].t, _0x94b94c[_0x94b94c.length - 1].t) ?? qkDesired;
      let _0x35e045 = _0x94b94c.length - 2;
      while (_0x35e045 > 0 && _0x94b94c[_0x35e045].t > _0x3209ac) {
        _0x35e045--;
      }
      const _0x188d62 = _0x94b94c[_0x35e045];
      const _0x5505d0 = _0x94b94c[_0x35e045 + 1];
      if (_0x3209ac <= _0x188d62.t) {
        return this.withPred(Object.assign({}, _0x188d62.m));
      }
      if (_0x3209ac >= _0x5505d0.t) {
        return this.withPred(Object.assign({}, _0x4ebb17));
      }
      const _0x29e23a = _0x188d62.m;
      const _0x1690c0 = Math.max(16, _0x5505d0.t - _0x188d62.t);
      const _0x55d0cb = globalThis.QuizKartRenderSync?.fraction(_0x3209ac, _0x188d62.t, _0x5505d0.t) ?? Math.min(1, (_0x3209ac - _0x188d62.t) / _0x1690c0);
      const _0x407eb6 = _0x5505d0.m;
      const _0x1fd9f3 = new Map((_0x29e23a.k || []).map(_0x1dcad8 => [_0x1dcad8[0], _0x1dcad8]));
      const _0x53e11d = (_0x407eb6.k || []).map(_0x28c8a9 => {
        const _0xf9e700 = _0x1fd9f3.get(_0x28c8a9[0]);
        if (!_0xf9e700 || globalThis.QuizKartRenderSync?.switchedEpoch(_0xf9e700, _0x28c8a9) || (_0x28c8a9[1] - _0xf9e700[1]) ** 2 + (_0x28c8a9[2] - _0xf9e700[2]) ** 2 > 40000) {
          return _0x28c8a9;
        }
        const _0x299dcb = _0x28c8a9.slice();
        _0x299dcb[1] = _0xf9e700[1] + (_0x28c8a9[1] - _0xf9e700[1]) * _0x55d0cb;
        _0x299dcb[2] = _0xf9e700[2] + (_0x28c8a9[2] - _0xf9e700[2]) * _0x55d0cb;
        _0x299dcb[3] = _0xf9e700[3] + _0x1ab62e(_0x28c8a9[3] - _0xf9e700[3]) * _0x55d0cb;
        for (const _0x53762e of [15, 16, 17]) {
          if (_0x28c8a9[_0x53762e] != null && _0xf9e700[_0x53762e] != null && Math.abs(_0x28c8a9[_0x53762e] - _0xf9e700[_0x53762e]) < 1.5) {
            _0x299dcb[_0x53762e] = _0xf9e700[_0x53762e] + (_0x28c8a9[_0x53762e] - _0xf9e700[_0x53762e]) * _0x55d0cb;
          }
        }
        if (_0x28c8a9[19] != null && _0xf9e700[19] != null) {
          _0x299dcb[19] = _0xf9e700[19] + (_0x28c8a9[19] - _0xf9e700[19]) * _0x55d0cb;
        }
        return _0x299dcb;
      });
      return this.withPred(Object.assign({}, _0x407eb6, {
        k: _0x53e11d
      }));
    }
    withPred(_0x295e38) {
      if (!this.pred || !_0x295e38 || !_0x295e38.k) {
        return _0x295e38;
      }
      _0x295e38.k = _0x295e38.k.map(_0x5e70e7 => {
        if (_0x5e70e7[0] !== this.myId) {
          return _0x5e70e7;
        }
        const _0x1ed89e = _0x5e70e7.slice();
        _0x1ed89e[1] = this.pred.x;
        _0x1ed89e[2] = this.pred.y;
        _0x1ed89e[3] = this.pred.a;
        _0x1ed89e[17] = this.pred.hopT > 0 ? this.pred.hopT : 0;
        _0x1ed89e[15] = this.pred.trickP || 0;
        _0x1ed89e[16] = this.pred.trickY || 0;
        if (this.pred.lastIdx != null) {
          _0x1ed89e[14] = this.pred.lastIdx;
        }
        if (_0x1fe3a6.sc?.route) {
          const p = this.pred;
          _0x1ed89e[5] = _0x1ed89e[5] & ~9984 | (p.onSc ? qkBranchFlags(p.scK) | 256 : 0) | (p.air ? 512 : 0);
        }
        _0x1ed89e[19] = this.pred.flyH || 0;
        _0x1ed89e[5] = _0x1ed89e[5] & ~4096 | (this.pred.flyRise ? 4096 : 0);
        return _0x1ed89e;
      });
      return _0x295e38;
    }
    updateHud() {
      const _0x1218b8 = this.cur;
      const _0x41a282 = this.me();
      const _0x1226fa = _0x1218b8 && (_0x1218b8.ph === "countdown" || _0x1218b8.ph === "race") && _0x41a282 && !this.kicked;
      _0x1c5d68("hud").classList.toggle("hidden", !_0x1226fa);
      globalThis.QuizKartTop3?.update(_0x1226fa ? _0x1218b8 : null, this.roster, this.myId);
      if (!_0x1226fa) {
        _0x1c5d68("flatBox").classList.add("hidden");
        return;
      }
      _0x1c5d68("hudPlace").textContent = "Platz " + _0x41a282[6] + "/" + _0x1218b8.k.length;
      _0x1c5d68("hudLap").textContent = _0x41a282[4] === 5 ? "🏁 Im Ziel!" : _0x1218b8.tl != null ? "Runde " + _0x41a282[7] : "Runde " + _0x41a282[7] + "/" + _0x1218b8.laps;
      const _0x16399f = _0x41a282[8] >= 0 ? _0x364e71[_0x41a282[8]] : null;
      _0x1c5d68("itemIcon").textContent = _0x16399f ? _0x494d96[_0x16399f] : "";
      const _0x7ba14a = _0x41a282[11] || 0;
      const _0x4ac6f7 = !!(_0x41a282[5] & 132) || _0x41a282[4] === 1 || _0x41a282[4] === 2;
      const _0x2acda2 = !!_0x16399f && !_0x4ac6f7 && _0x7ba14a > 0 && _0x7ba14a <= 10;
      _0x1c5d68("itemHint").textContent = _0x16399f ? _0x2acda2 ? "noch " + _0x7ba14a + " s!" : _0x33ae05[_0x16399f] + " · " + _0x42e693() : "leer";
      const _0x4f1431 = _0x16399f ? " · danach " + _0x494d96[_0x16399f] : "";
      if (_0x41a282[5] & 4) {
        _0x1c5d68("itemIcon").textContent = "🔥";
        _0x1c5d68("itemHint").textContent = "Feuer! · " + _0x42e693() + _0x4f1431;
      }
      if (_0x41a282[5] & 128) {
        _0x1c5d68("itemIcon").textContent = "🌟";
        _0x1c5d68("itemHint").textContent = "Raketen! · " + _0x42e693() + _0x4f1431;
      }
      _0x1c5d68("itemSlot").classList.toggle("full", !!_0x16399f && !_0x2acda2);
      {
        const _0xdf9cf2 = _0x41a282[18] || 0;
        const _0x667f42 = _0x41a282[19] || 0;
        const _0x36f389 = _0x41a282[20] || 0;
        const _0x1e8c24 = _0xdf9cf2 > 0 || _0x667f42 > 0 || _0x36f389 > 0;
        _0x1c5d68("boostBox").classList.toggle("hidden", !_0x1e8c24);
        if (_0x1e8c24) {
          _0x1c5d68("boostTxt").textContent = _0xdf9cf2 > 0 || _0x667f42 > 0 ? "🚀 Flug-Boost · " + (_0x5ebe7f ? "FLIEGEN halten" : "F halten") : "🔥 Serie " + _0x36f389 + "/" + _0x561aa6;
          _0x1c5d68("boostFill").style.width = (_0xdf9cf2 > 0 || _0x667f42 > 0 ? Math.min(1, _0xdf9cf2 / _0x1fd9fc) * 100 : Math.min(_0x36f389, _0x561aa6) * 100 / _0x561aa6) + "%";
          _0x1c5d68("boostFill").style.background = _0xdf9cf2 > 0 || _0x667f42 > 0 ? "#378ADD" : "#EF9F27";
        }
        _0x1c5d68("tFly").classList.toggle("hidden", !(_0xdf9cf2 > 0) && !(_0x667f42 > 0));
      }
      _0x1c5d68("itemSlot").classList.toggle("expiring", _0x2acda2);
      const _0x33412b = _0x41a282[4] === 2;
      if (_0x33412b && (!this.q || !!_0x1c5d68("qBox").classList.contains("hidden"))) {
        _0x1c5d68("flatBox").classList.remove("hidden");
        _0x1c5d68("flatCount").textContent = Math.max(1, Math.ceil(_0x41a282[9]));
        _0x1c5d68("flatRight").textContent = this.lastRight ? "Richtig wäre gewesen: " + this.lastRight : "";
      } else if (!_0x33412b) {
        _0x1c5d68("flatBox").classList.add("hidden");
      }
      if (_0x41a282[4] !== 1 && this.q && !this.q.answered && (this.q.n == null || _0x1218b8.n == null || _0x1218b8.n >= this.q.n)) {
        this.hideQ();
      }
      const _0x554f18 = performance.now();
      if (_0x41a282[4] === 1 && !this.q && _0x1218b8.ph === "race" && !_0x1218b8.pause) {
        if (!this.qMissT) {
          this.qMissT = _0x554f18;
        } else if (_0x554f18 - this.qMissT > 4000 && this.onStuck) {
          this.onStuck();
        } else if (_0x554f18 - this.qMissT > 1200 && (!this.qReqT || _0x554f18 - this.qReqT > 2000)) {
          this.qReqT = _0x554f18;
          this.send({
            t: "qreq"
          });
        }
      } else {
        this.qMissT = 0;
      }
      if (this.q && _0x1218b8.pause) {
        this.q.shownAt = (this.q.shownAt || _0x554f18) + (_0x554f18 - (this.lastHudT || _0x554f18));
      }
      this.lastHudT = _0x554f18;
      _0x1c5d68("qBox").classList.toggle("remind", !!this.q && !this.q.answered && !_0x1218b8.pause && !!(_0x554f18 - (this.q.shownAt || _0x554f18) > 20000));
      _0x1c5d68("slime").classList.toggle("hidden", !(_0x41a282[5] & 64) || _0x41a282[4] === 5);
      this.updateSpecBar(_0x41a282);
    }
    viewId() {
      const _0x5f08d7 = this.me();
      if (_0x5f08d7 && _0x5f08d7[4] === 5 && this.specId != null && this.cur && (this.cur.k || []).some(_0x5bb13d => _0x5bb13d[0] === this.specId)) {
        return this.specId;
      }
      return this.myId;
    }
    updateSpecBar(_0x4918dd) {
      const _0x261f4f = _0x1c5d68("specBar");
      const _0x2919bd = this.cur;
      const _0x11ab00 = !!_0x4918dd && _0x4918dd[4] === 5 && _0x2919bd && _0x2919bd.ph === "race";
      if (!_0x11ab00) {
        if (!_0x261f4f.classList.contains("hidden")) {
          _0x261f4f.classList.add("hidden");
          _0x261f4f.innerHTML = "";
          this.specKey = "";
        }
        return;
      }
      const _0x1d30c3 = (_0x2919bd.k || []).filter(_0x5234f8 => _0x5234f8[0] !== this.myId).sort((_0xbb7213, _0x269000) => _0xbb7213[6] - _0x269000[6]);
      const _0x23af21 = _0x1d30c3.map(_0x57fa2c => _0x57fa2c[0] + ":" + (_0x57fa2c[4] === 5 ? 1 : 0)).join(",") + "|" + this.specId;
      _0x261f4f.classList.remove("hidden");
      if (_0x23af21 === this.specKey) {
        return;
      }
      this.specKey = _0x23af21;
      _0x261f4f.innerHTML = "<div class=\"t\">🏁 Du bist im Ziel! Wem willst du zuschauen?</div>";
      const _0x1bc816 = (_0x5b8a3c, _0x5b75bc) => {
        const _0x1b0bea = document.createElement("button");
        _0x1b0bea.className = "sec" + (this.specId === _0x5b8a3c ? " on" : "");
        _0x1b0bea.textContent = _0x5b75bc;
        _0x1b0bea.addEventListener("click", () => {
          this.specId = _0x5b8a3c;
          this.specKey = "";
          this.updateSpecBar(this.me());
          _0x1b0bea.blur();
        });
        _0x261f4f.appendChild(_0x1b0bea);
      };
      _0x1bc816(null, "🙋 Ich");
      for (const _0x1431d9 of _0x1d30c3) {
        const _0x2ecf70 = this.roster.karts.get(_0x1431d9[0]);
        _0x1bc816(_0x1431d9[0], _0x1431d9[6] + ". " + (_0x2ecf70 ? _0x2ecf70.name : "?") + (_0x1431d9[4] === 5 ? " 🏁" : ""));
      }
    }
    updateOverlay() {
      const _0x24f6bf = this.cur;
      const _0x1c8189 = _0x24f6bf ? _0x24f6bf.ph : "lobby";
      const _0x2291ff = this.me();
      let _0x3a7189;
      let _0xa25ddc = null;
      let _0x205759 = "";
      if (this.kicked || this.lost) {
        _0x1c5d68("flatBox").classList.add("hidden");
        _0x1c5d68("qBox").classList.add("hidden");
        _0x1c5d68("hud").classList.add("hidden");
      }
      if (this.replaced) {
        _0x3a7189 = "repl";
        _0xa25ddc = "<div class=\"card\"><h2>Hier nicht mehr aktiv</h2><p>Dein Kart wird jetzt in einem anderen Fenster oder Tab gesteuert. Dieses Fenster kannst du schliessen.</p></div>";
      } else if (this.kicked) {
        _0x3a7189 = "kick";
        _0xa25ddc = "<div class=\"card\"><h2>Du wurdest entfernt</h2><p>Die Lehrperson hat dich aus dem Raum genommen.</p></div>";
      } else if (this.lost && this.noAuto) {
        _0x3a7189 = "lost2";
        _0xa25ddc = "<div class=\"card\"><h2>Verbindung wackelt 📡</h2><p>Die Verbindung bricht immer wieder ab. Dein Kart wartet auf dich. Melde dich bei der Lehrperson, falls es so bleibt.</p><button onclick=\"rejoin()\">Neu verbinden</button></div>";
      } else if (this.lost) {
        _0x3a7189 = "lost";
        _0xa25ddc = "<div class=\"card\"><h2>Verbindung kurz weg 📡</h2><p>Keine Sorge, dein Kart wartet auf dich. Ich verbinde gleich automatisch neu …</p><button onclick=\"rejoin()\">Jetzt neu verbinden</button></div>";
      } else if (_0x1c8189 === "results" && this.results) {
        _0x3a7189 = "res" + this.results.length;
        const _0x11103f = this.results.find(_0x5422ee => _0x5422ee.id === this.myId);
        _0xa25ddc = "<div class=\"card\"><h2>🏁 Rangliste</h2><div class=\"reslist\">" + this.results.map(_0x1f8caf => "<div class=\"" + (_0x1f8caf.id === this.myId ? "me" : "") + "\"><span class=\"pl\">" + _0x1f8caf.place + ".</span><span class=\"nm\">" + _0x3debb9(_0x1f8caf.name) + "</span><span>" + (_0x1f8caf.time == null && _0x1f8caf.laps != null ? String(_0x1f8caf.laps).replace(".", ",") + (_0x1f8caf.laps === 1 ? " Runde" : " Runden") : _0x20646e(_0x1f8caf.time)) + "</span></div>").join("") + ("</div>" + (_0x11103f && !_0x11103f.bot ? "<p><b>Deine Fragen:</b> " + _0x11103f.right + " richtig, " + _0x11103f.wrong + " falsch</p>" : "") + "<p class=\"note\">" + (this.solo ? "Im Panel kannst du Strecke und Fragen wechseln." : "Warte auf das nächste Rennen …") + "</p>" + (this.solo && _0x1c5d68("panel").contains(_0x1c5d68("btnStart")) && document.getElementById("codeCard").classList.contains("hidden") && !document.getElementById("qkGrandPrixMode")?.checked ? "<button type=\"button\" onclick=\"document.getElementById('btnStart').click()\">🏁 Nochmals fahren</button>" : "") + "</div>");
      } else if (_0x1c8189 === "lobby" && !this.solo) {
        _0x3a7189 = "lobby" + this.roster.lobby.join(",") + _0x27f7f3;
        _0xa25ddc = "<div class=\"card\"><h2>Hallo " + _0x3debb9(this.myName) + "! 👋</h2><p>Du bist im Raum. Gleich startet die Lehrperson das Rennen.</p>\n        <p>" + (_0x5ebe7f ? "<b>GAS</b> und <b>BREMSE</b> rechts, <b>◀ ▶</b> links zum Lenken, <b>Power-up-Feld</b> links über den Pfeilen antippen" : "<kbd>↑</kbd> Gas &nbsp; <kbd>↓</kbd> Bremse &nbsp; <kbd>←</kbd><kbd>→</kbd> Lenken &nbsp; <kbd>Leertaste</kbd> Power-up") + "<br>Jede <b>?-Reihe ist ein Fragen-Tor</b>: Wer sie überquert, muss eine Frage beantworten – ausweichen bringt nichts. Falsche Antwort = Platten (5 s)! Graue Tore heissen: kurze Fragen-Pause für dich. Power-ups verfallen nach 30 s!</p>\n        <p>🤸 <b>Tricks in der Luft</b> (orange Rampen, Schanzen, Turm): Lass in der Luft kurz los und drück neu. " + (_0x5ebe7f ? "GAS" : "↑") + " = Salto vorwärts, " + (_0x5ebe7f ? "BREMSE" : "↓") + " = Salto rückwärts, ◀ ▶ = Drehung. Dreh dich genau einmal ganz herum und lande gerade: Turbo! Landest du schief, gibt es eine Bruchlandung (2,5 s Stillstand). Nichts drücken ist auch okay.</p>\n        <p>Strecke: <b>" + _0x3debb9(_0x2e5f59[_0x27f7f3].name) + "</b> (" + _0x3debb9(_0x2e5f59[_0x27f7f3].level) + ")</p>\n        " + (_0x1fe3a6.rail ? "<p>🎄 Am <b>Turm</b> geht es spiralförmig hoch und per Sprung zurück auf die Strecke. Die <b>Eisbahn</b> ist eine spiegelglatte Abkürzung – beim Auffahren beginnt dein Kart sich zu drehen – lenk sofort gegen! Die <b>Schanzen-Abkürzung</b> schaffst du nur mit Turbo. Achtung an den zwei <b>Bahnübergängen</b>: Wenn die Lichter blinken, saust der Weihnachtsmann vorbei!</p>" : _0x1fe3a6.sc ? "<p>🎃 Leuchtende <b>Turbofelder</b> geben Schub. Die <b>Abkürzung mit Schanze</b> schaffst du nur mit Turbo – ohne Turbo fällst du ins Loch!</p>" : "") + "\n        <p class=\"note\">Im Raum: " + this.roster.lobby.map(_0x3debb9).join(", ") + "</p></div>";
      } else if ((_0x1c8189 === "race" || _0x1c8189 === "countdown") && !_0x2291ff) {
        _0x3a7189 = "spect";
        _0x205759 = this.spectText || "👀 Du schaust zu – im nächsten Rennen fährst du mit.";
      } else {
        _0x3a7189 = "none";
      }
      _0x1c5d68("banner").textContent = _0x205759;
      _0x1c5d68("banner").classList.toggle("hidden", !_0x205759);
      if (_0x3a7189 === this.overlayKey) {
        return;
      }
      this.overlayKey = _0x3a7189;
      const _0x1fa135 = _0x1c5d68("overlay");
      if (_0xa25ddc) {
        _0x1fa135.innerHTML = _0xa25ddc;
        _0x1fa135.classList.remove("hidden");
      } else {
        _0x1fa135.innerHTML = "";
        _0x1fa135.classList.add("hidden");
      }
      if (_0x3a7189.startsWith("lobby")) {
        globalThis.QuizKartGarage?.mount(_0x1fa135.firstElementChild, "waiting");
      }
    }
    showQuestion(_0x393538) {
      if (this.q && !this.q.answered && this.q.text === _0x393538.text) {
        this.q.n = _0x393538.n;
        return;
      }
      this.q = {
        ans: _0x393538.ans || [],
        answered: false,
        choice: -1,
        n: _0x393538.n,
        text: _0x393538.text,
        shownAt: performance.now()
      };
      _0x1c5d68("qBox").classList.remove("remind");
      _0x4ca48d.pick();
      _0x1c5d68("qText").textContent = _0x393538.text;
      const _0x1d9bb1 = _0x1c5d68("qAnswers");
      _0x1d9bb1.innerHTML = "";
      this.q.ans.forEach((_0x201e8b, _0x545bf5) => {
        const _0x209005 = document.createElement("button");
        _0x209005.innerHTML = "<span class=\"num\">" + (_0x545bf5 + 1) + "</span>";
        _0x209005.appendChild(document.createTextNode(_0x201e8b));
        _0x209005.addEventListener("click", () => this.answer(_0x545bf5));
        _0x209005.addEventListener("touchstart", _0xe8ace7 => {
          if (_0xe8ace7.cancelable) {
            _0xe8ace7.preventDefault();
          }
          this.answer(_0x545bf5);
        }, {
          passive: false
        });
        _0x1d9bb1.appendChild(_0x209005);
      });
      _0x1c5d68("qFb").textContent = "";
      _0x1c5d68("flatBox").classList.add("hidden");
      _0x1c5d68("qBox").classList.remove("hidden");
    }
    answer(_0x18903a) {
      if (!this.q || this.q.answered || _0x18903a < 0 || _0x18903a >= this.q.ans.length) {
        return;
      }
      this.q.answered = true;
      this.q.choice = _0x18903a;
      [..._0x1c5d68("qAnswers").children].forEach((_0x7cbd53, _0xce71dc) => _0x7cbd53.classList.toggle("chosen", _0xce71dc === _0x18903a));
      _0x1c5d68("qFb").textContent = "…";
      this.send({
        t: "a",
        i: _0x18903a
      });
    }
    feedback(_0x471ee5) {
      if (!this.q) {
        return;
      }
      const _0x51f568 = [..._0x1c5d68("qAnswers").children];
      _0x51f568.forEach((_0xc5a3c6, _0xfb9b39) => {
        if (this.q.ans[_0xfb9b39] === _0x471ee5.right) {
          _0xc5a3c6.classList.add("right");
        } else if (_0xfb9b39 === this.q.choice) {
          _0xc5a3c6.classList.add("wrong");
        }
      });
      if (_0x471ee5.ok) {
        _0x4ca48d.right();
        _0x1c5d68("qFb").textContent = _0x471ee5.kept ? "✅ Richtig! Du behältst dein Power-up " + (_0x494d96[_0x471ee5.item] || "") + " " + (_0x33ae05[_0x471ee5.item] || "") + " – " + (_0x5ebe7f ? "tipp aufs Power-up-Feld!" : "setz es mit der Leertaste ein!") : "✅ Richtig! Du bekommst: " + (_0x494d96[_0x471ee5.item] || "") + " " + (_0x33ae05[_0x471ee5.item] || "") + " – " + (_0x5ebe7f ? "tipp aufs Power-up-Feld!" : "drücke die Leertaste!");
        this.lastRight = "";
      } else {
        _0x4ca48d.wrong();
        _0x1c5d68("qFb").textContent = "❌ Leider falsch. Richtig ist: " + _0x471ee5.right;
        this.lastRight = _0x471ee5.right;
      }
      const _0x1d3291 = this.q;
      setTimeout(() => {
        if (this.q === _0x1d3291) {
          this.hideQ();
        }
        this.updateHud();
      }, _0x471ee5.ok ? 1300 : 1600);
    }
    hideQ() {
      this.q = null;
      _0x1c5d68("qBox").classList.add("hidden");
      _0x1c5d68("qBox").classList.remove("remind");
    }
  }
  function _0x5a20f0(_0x3455df, _0x425c75) {
    const _0x24c627 = {
      ArrowUp: 1,
      KeyW: 1,
      ArrowDown: 2,
      KeyS: 2,
      ArrowLeft: 4,
      KeyA: 4,
      ArrowRight: 8,
      KeyD: 8,
      KeyF: 32,
      ShiftLeft: 32,
      ShiftRight: 32
    };
    const _0x4434dd = _0x2d2f5a => {
      const _0x47a671 = _0x2d2f5a.target && _0x2d2f5a.target.tagName;
      return _0x47a671 === "INPUT" || _0x47a671 === "TEXTAREA" || _0x47a671 === "SELECT" || !_0x1c5d68("editor").classList.contains("hidden");
    };
    window.addEventListener("keydown", _0x3aa7c6 => {
      if (_0x4434dd(_0x3aa7c6)) {
        return;
      }
      if (_0x3455df && _0x3455df.q && !_0x3455df.q.answered && /^(Digit|Numpad)[1-4]$/.test(_0x3aa7c6.code)) {
        _0x3aa7c6.preventDefault();
        _0x3455df.answer(+_0x3aa7c6.code.slice(-1) - 1);
        return;
      }
      if (_0x425c75 && _0x3aa7c6.code === "KeyH") {
        _0xa965ab();
        return;
      }
      if (!_0x3455df || _0x425c75 && !_0x3455df.myId) {
        return;
      }
      const _0x2ab151 = _0x24c627[_0x3aa7c6.code];
      if (_0x2ab151) {
        _0x3aa7c6.preventDefault();
        if (!(_0x3455df.inp & _0x2ab151)) {
          _0x3455df.inp |= _0x2ab151;
          _0x3455df.send({
            t: "in",
            k: _0x3455df.inp
          });
        }
        return;
      }
      if (_0x3aa7c6.code === "Space") {
        _0x3aa7c6.preventDefault();
        if (!_0x3aa7c6.repeat) {
          const _0x3e2b2a = _0x3455df.me();
          if (_0x3e2b2a && _0x3e2b2a[4] === 0 && (_0x3e2b2a[8] >= 0 || _0x3e2b2a[5] & 4 || _0x3e2b2a[5] & 128)) {
            _0x4ca48d.use();
          }
          _0x3455df.send({
            t: "use"
          });
        }
      }
    });
    window.addEventListener("keyup", _0x127371 => {
      if (!_0x3455df || _0x425c75 && !_0x3455df.myId && !_0x3455df.inp) {
        return;
      }
      const _0x320214 = _0x24c627[_0x127371.code];
      if (_0x320214 && _0x3455df.inp & _0x320214) {
        _0x3455df.inp &= ~_0x320214;
        _0x3455df.send({
          t: "in",
          k: _0x3455df.inp
        });
      }
    });
    window.addEventListener("blur", () => {
      if (_0x3455df && _0x3455df.inp) {
        _0x3455df.inp = 0;
        _0x3455df.send({
          t: "in",
          k: 0
        });
      }
    });
    if (_0x3455df) {
      setInterval(() => {
        if (_0x3455df.myId) {
          _0x3455df.send({
            t: "in",
            k: _0x3455df.inp
          });
        }
      }, 300);
    }
  }
  let _0x5ebe7f = false;
  try {
    _0x5ebe7f = window.matchMedia && matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
  } catch (_0x1b6aaf) {}
  function _0x42e693() {
    if (_0x5ebe7f) {
      return "antippen";
    } else {
      return "Leertaste";
    }
  }
  function _0x5c6475() {
    if (!_0x5ebe7f) {
      _0x5ebe7f = true;
    }
    document.body.classList.add("touch");
  }
  if (_0x5ebe7f) {
    document.body.classList.add("touch");
  }
  document.addEventListener("gesturestart", _0x47d96b => _0x47d96b.preventDefault());
  document.addEventListener("gesturechange", _0x242a0d => _0x242a0d.preventDefault());
  document.addEventListener("touchmove", _0x238d68 => {
    if (_0x238d68.touches.length > 1 && _0x238d68.cancelable) {
      _0x238d68.preventDefault();
    }
  }, {
    passive: false
  });
  document.addEventListener("touchstart", _0x2a42af => {
    if (_0x2a42af.touches.length > 1 && _0x2a42af.cancelable && (!_0x2a42af.target.closest || !_0x2a42af.target.closest("button, input, select, textarea, label"))) {
      _0x2a42af.preventDefault();
    }
  }, {
    passive: false
  });
  document.addEventListener("dblclick", _0x13aa47 => _0x13aa47.preventDefault(), {
    passive: false
  });
  let _0x2e7f6c = 0;
  document.addEventListener("touchend", _0x26d922 => {
    const _0x27d2b4 = Date.now();
    const _0x5e0c5c = _0x26d922.target;
    if (_0x27d2b4 - _0x2e7f6c < 350 && _0x26d922.cancelable && (!_0x5e0c5c.closest || !_0x5e0c5c.closest("input, textarea, select, button, label"))) {
      _0x26d922.preventDefault();
    }
    _0x2e7f6c = _0x27d2b4;
  }, {
    passive: false
  });
  document.addEventListener("focusout", () => {
    const _0x2dd4a5 = document.querySelector("meta[name=\"viewport\"]");
    if (!_0x2dd4a5) {
      return;
    }
    const _0xf5e31a = _0x2dd4a5.content;
    _0x2dd4a5.content = _0xf5e31a + ", minimum-scale=1";
    setTimeout(() => {
      _0x2dd4a5.content = _0xf5e31a;
    }, 60);
    setTimeout(() => {
      const _0x51c92d = document.activeElement;
      if (!_0x51c92d || !/^(INPUT|TEXTAREA|SELECT)$/.test(_0x51c92d.tagName)) {
        window.scrollTo(0, 0);
      }
    }, 120);
  });
  window.addEventListener("touchstart", _0x5c6475, {
    passive: true
  });
  window.addEventListener("keydown", _0x3ebf93 => {
    if (_0x5ebe7f && /^(Arrow|Space|Key[WASD]$)/.test(_0x3ebf93.code)) {
      _0x5ebe7f = false;
      document.body.classList.remove("touch");
    }
  });
  function _0x2b13a0(_0x42c501, _0x190095) {
    if (!_0x42c501) {
      return;
    }
    const _0x2bfe6b = [["tLeft", 4], ["tRight", 8], ["tBrake", 2], ["tGas", 1], ["tFly", 32]];
    let _0x5a2011 = 0;
    let _0x49a038 = 0;
    const _0x41c742 = () => !_0x1c5d68("touchCtl").classList.contains("hidden");
    const _0x574b92 = (_0x1198c9, _0x58192d) => {
      let _0x4fb7fb = 0;
      let _0xbf91d9 = Infinity;
      for (const [_0x30644c, _0x472805] of _0x2bfe6b) {
        const _0xe76777 = _0x1c5d68(_0x30644c).getBoundingClientRect();
        const _0x1da930 = 30;
        if (!_0xe76777.width) {
          continue;
        }
        if (_0x1198c9 < _0xe76777.left - _0x1da930 || _0x1198c9 > _0xe76777.right + _0x1da930 || _0x58192d < _0xe76777.top - _0x1da930 || _0x58192d > _0xe76777.bottom + _0x1da930) {
          continue;
        }
        const _0x4a7a49 = Math.hypot(_0x1198c9 - (_0xe76777.left + _0xe76777.right) / 2, _0x58192d - (_0xe76777.top + _0xe76777.bottom) / 2);
        if (_0x4a7a49 < _0xbf91d9) {
          _0xbf91d9 = _0x4a7a49;
          _0x4fb7fb = _0x472805;
        }
      }
      return _0x4fb7fb;
    };
    const _0x4e64bc = () => {
      const _0x291bc1 = _0x5a2011 | _0x49a038;
      for (const [_0x40cc02, _0xf31181] of _0x2bfe6b) {
        _0x1c5d68(_0x40cc02).classList.toggle("on", !!(_0x291bc1 & _0xf31181));
      }
      const _0x56396b = _0x42c501.inp & ~47 | _0x291bc1;
      if (_0x56396b !== _0x42c501.inp) {
        _0x42c501.inp = _0x56396b;
        _0x42c501.send({
          t: "in",
          k: _0x42c501.inp
        });
      }
    };
    const _0x497bc1 = (_0x1097f3, _0x37848b) => {
      const _0x2b170e = _0x1c5d68("itemSlot").getBoundingClientRect();
      const _0x4ce526 = 16;
      return _0x1097f3 >= _0x2b170e.left - _0x4ce526 && _0x1097f3 <= _0x2b170e.right + _0x4ce526 && _0x37848b >= _0x2b170e.top - _0x4ce526 && _0x37848b <= _0x2b170e.bottom + _0x4ce526;
    };
    const _0x28229a = () => {
      const _0x4f8870 = _0x42c501.me();
      if (_0x4f8870 && _0x4f8870[4] === 0 && (_0x4f8870[8] >= 0 || _0x4f8870[5] & 4 || _0x4f8870[5] & 128)) {
        _0x4ca48d.use();
      }
      _0x42c501.send({
        t: "use"
      });
    };
    const _0x2f5398 = _0x3bec00 => {
      if (!_0x41c742()) {
        if (_0x5a2011) {
          _0x5a2011 = 0;
          _0x4e64bc();
        }
        return;
      }
      const _0x56bb8a = _0x3bec00.target;
      const _0xcb004a = !!_0x56bb8a && !!_0x56bb8a.closest && !!_0x56bb8a.closest("#qBox button, #overlay, #specBar, #panel, button:not(.tb)");
      let _0x30423a = 0;
      let _0x2c3321 = false;
      for (const _0x4f21ee of _0x3bec00.touches) {
        _0x30423a |= _0x574b92(_0x4f21ee.clientX, _0x4f21ee.clientY);
      }
      for (const _0xb5eaeb of _0x3bec00.changedTouches) {
        if (_0x574b92(_0xb5eaeb.clientX, _0xb5eaeb.clientY)) {
          _0x2c3321 = true;
        }
        if (_0x3bec00.type === "touchstart" && !_0xcb004a && _0x497bc1(_0xb5eaeb.clientX, _0xb5eaeb.clientY)) {
          _0x2c3321 = true;
          _0x28229a();
        }
      }
      if (!_0xcb004a && (_0x2c3321 || _0x3bec00.touches.length > 1) && _0x3bec00.cancelable) {
        _0x3bec00.preventDefault();
      }
      if (_0x30423a !== _0x5a2011) {
        _0x5a2011 = _0x30423a;
        _0x4e64bc();
      }
    };
    for (const _0x18b31e of ["touchstart", "touchmove", "touchend", "touchcancel"]) {
      document.addEventListener(_0x18b31e, _0x2f5398, {
        passive: false
      });
    }
    for (const [_0x216224, _0x3a65b4] of _0x2bfe6b) {
      const _0x4c02f1 = _0x1c5d68(_0x216224);
      _0x4c02f1.addEventListener("mousedown", _0x522ce4 => {
        _0x522ce4.preventDefault();
        _0x49a038 |= _0x3a65b4;
        _0x4e64bc();
      });
      _0x4c02f1.addEventListener("contextmenu", _0x402ad2 => _0x402ad2.preventDefault());
    }
    window.addEventListener("mouseup", () => {
      if (_0x49a038) {
        _0x49a038 = 0;
        _0x4e64bc();
      }
    });
    _0x1c5d68("itemSlot").addEventListener("mousedown", () => {
      if (_0x5ebe7f) {
        _0x28229a();
      }
    });
    setInterval(() => {
      const _0x99f507 = _0x42c501.me && _0x42c501.me();
      const _0xdf329b = _0x5ebe7f && !!_0x42c501.myId && !!_0x99f507 && _0x99f507[4] !== 5 && !_0x1c5d68("hud").classList.contains("hidden");
      _0x1c5d68("touchCtl").classList.toggle("hidden", !_0xdf329b);
      if (!_0xdf329b && (_0x5a2011 || _0x49a038)) {
        _0x5a2011 = 0;
        _0x49a038 = 0;
        _0x4e64bc();
      }
    }, 200);
  }
  function _0xa965ab() {
    const _0x986df3 = _0x1c5d68("panel");
    const _0x4b51b3 = !_0x986df3.classList.contains("hidden");
    _0x986df3.classList.toggle("hidden", _0x4b51b3);
    _0x1c5d68("showPanelBtn").classList.toggle("hidden", !_0x4b51b3);
  }
  const _0x905050 = "quizkart-sets";
  const _0x59a230 = "quizkart-selected";
  let _0xcfb3a1 = {};
  function _0x363409() {
    _0xcfb3a1 = null;
    try {
      const _0x1d09c1 = JSON.parse(_0x5bfa48(_0x905050, "null"));
      if (_0x1d09c1 && typeof _0x1d09c1 === "object" && Object.keys(_0x1d09c1).length) {
        _0xcfb3a1 = _0x1d09c1;
      }
    } catch (_0x1b0e8d) {}
    if (!_0xcfb3a1) {
      _0xcfb3a1 = {
        [_0x24c991]: _0x385321
      };
    }
    let _0x427630 = [];
    try {
      _0x427630 = JSON.parse(_0x5bfa48("quizkart-builtins", "[]")) || [];
    } catch (_0x523c82) {}
    let _0x457611 = false;
    for (const _0x6447cb of Object.keys(_0x444705)) {
      if (!_0x427630.includes(_0x6447cb)) {
        if (_0xcfb3a1[_0x6447cb] === undefined) {
          _0xcfb3a1[_0x6447cb] = _0x444705[_0x6447cb];
        }
        _0x427630.push(_0x6447cb);
        _0x457611 = true;
      }
    }
    if (_0x457611) {
      _0x1c4f20();
      _0x24ba7e("quizkart-builtins", JSON.stringify(_0x427630));
      if (!_0x5bfa48(_0x59a230, "")) {
        _0x24ba7e(_0x59a230, "Dossier: alles gemischt");
      }
    }
  }
  function _0x1c4f20() {
    return _0x24ba7e(_0x905050, JSON.stringify(_0xcfb3a1));
  }
  function _0x2c7c86(_0xafcf95) {
    const _0x1fe5fb = _0x1c5d68("sSet");
    _0x1fe5fb.innerHTML = "";
    for (const _0x29d2c3 of Object.keys(_0xcfb3a1)) {
      const _0xc0d442 = document.createElement("option");
      _0xc0d442.value = _0x29d2c3;
      _0xc0d442.textContent = _0x29d2c3 + " (" + _0x29ae42(_0xcfb3a1[_0x29d2c3]).questions.length + ")";
      _0x1fe5fb.appendChild(_0xc0d442);
    }
    const _0x4e75e4 = _0xafcf95 || _0x5bfa48(_0x59a230, "");
    if (_0x4e75e4 && _0xcfb3a1[_0x4e75e4] !== undefined) {
      _0x1fe5fb.value = _0x4e75e4;
    }
    globalThis.QuizKartBank?.appendToRaceSelect(_0x1fe5fb, _0x4e75e4);
  }
  function _0x477201() {
    const _0x2f4aff = _0x1c5d68("sSet").value;
    _0x1c5d68("eName").value = globalThis.QuizKartBank?.localCopyTitle(_0x2f4aff) || _0x2f4aff || "";
    _0x1c5d68("eText").value = globalThis.QuizKartBank?.raceText(_0x2f4aff) ?? (_0xcfb3a1[_0x2f4aff] || "");
    _0x5723a8();
    _0x1c5d68("editor").classList.remove("hidden");
    _0x1c5d68("eText").focus();
  }
  function _0x5723a8(_0x56ecff) {
    const {
      questions: _0x5982e1,
      errors: _0x4040a1
    } = _0x29ae42(_0x1c5d68("eText").value);
    let _0x3fc2c6 = "<div class=\"msg " + (_0x5982e1.length ? "ok" : "warn") + "\">" + _0x5982e1.length + " Fragen erkannt" + (_0x5982e1.length && _0x5982e1.length < 20 ? " – für eine ganze Klasse sind 20 oder mehr empfehlenswert, sonst wiederholen sie sich oft." : "") + "</div>";
    if (_0x4040a1.length) {
      _0x3fc2c6 += "<div class=\"msg err\">" + _0x4040a1.slice(0, 6).map(_0x3debb9).join("<br>") + (_0x4040a1.length > 6 ? "<br>…" : "") + "</div>";
    }
    if (_0x56ecff) {
      _0x3fc2c6 += "<div class=\"msg " + _0x56ecff[0] + "\">" + _0x3debb9(_0x56ecff[1]) + "</div>";
    }
    _0x1c5d68("eInfo").innerHTML = _0x3fc2c6;
  }
  function _0x4a8eb4(_0x13b0d3) {
    let _0x5ae372 = new Uint8Array(_0x13b0d3);
    if (_0x5ae372[0] === 255 && _0x5ae372[1] === 254) {
      return new TextDecoder("utf-16le").decode(_0x5ae372.subarray(2));
    }
    if (_0x5ae372[0] === 254 && _0x5ae372[1] === 255) {
      return new TextDecoder("utf-16be").decode(_0x5ae372.subarray(2));
    }
    if (_0x5ae372[0] === 239 && _0x5ae372[1] === 187 && _0x5ae372[2] === 191) {
      _0x5ae372 = _0x5ae372.subarray(3);
    }
    try {
      return new TextDecoder("utf-8", {
        fatal: true
      }).decode(_0x5ae372);
    } catch (_0x4d7ccd) {
      return new TextDecoder("windows-1252").decode(_0x5ae372);
    }
  }
  function _0x3b4291(_0x596ef6) {
    const _0x33c121 = _0x596ef6.split(/\r?\n/).slice(0, 30);
    const _0x1ca83a = _0x33c121.find(_0x1f26cf => /question|frage/i.test(_0x1f26cf));
    const _0x2dd85c = _0x1ca83a || _0x33c121.slice(0, 8).join("\n");
    const _0x3650d8 = _0x4b5e37 => {
      let _0x5d06bf = 0;
      let _0x2a23ed = false;
      for (const _0x4e4ade of _0x2dd85c) {
        if (_0x4e4ade === "\"") {
          _0x2a23ed = !_0x2a23ed;
        } else if (!_0x2a23ed && _0x4e4ade === _0x4b5e37) {
          _0x5d06bf++;
        }
      }
      return _0x5d06bf;
    };
    const _0x2467b7 = [",", ";", "\t"].sort((_0x4763dd, _0x1fc1bc) => _0x3650d8(_0x1fc1bc) - _0x3650d8(_0x4763dd))[0];
    const _0x540e01 = [];
    let _0x5ad79d = [];
    let _0x25f791 = "";
    let _0x5d35a1 = false;
    for (let _0x10215a = 0; _0x10215a < _0x596ef6.length; _0x10215a++) {
      const _0x3d2178 = _0x596ef6[_0x10215a];
      if (_0x5d35a1) {
        if (_0x3d2178 === "\"") {
          if (_0x596ef6[_0x10215a + 1] === "\"") {
            _0x25f791 += "\"";
            _0x10215a++;
          } else {
            _0x5d35a1 = false;
          }
        } else {
          _0x25f791 += _0x3d2178;
        }
      } else if (_0x3d2178 === "\"") {
        _0x5d35a1 = true;
      } else if (_0x3d2178 === _0x2467b7) {
        _0x5ad79d.push(_0x25f791);
        _0x25f791 = "";
      } else if (_0x3d2178 === "\n" || _0x3d2178 === "\r") {
        if (_0x3d2178 === "\r" && _0x596ef6[_0x10215a + 1] === "\n") {
          _0x10215a++;
        }
        _0x5ad79d.push(_0x25f791);
        _0x540e01.push(_0x5ad79d);
        _0x5ad79d = [];
        _0x25f791 = "";
      } else {
        _0x25f791 += _0x3d2178;
      }
    }
    if (_0x25f791 !== "" || _0x5ad79d.length) {
      _0x5ad79d.push(_0x25f791);
      _0x540e01.push(_0x5ad79d);
    }
    return _0x540e01;
  }
  async function _0x38075b(_0x4c4227) {
    const _0xff6f72 = new Uint8Array(_0x4c4227);
    const _0x4c26cc = new DataView(_0x4c4227);
    let _0x49d77e = -1;
    for (let _0x155ef2 = _0xff6f72.length - 22; _0x155ef2 >= Math.max(0, _0xff6f72.length - 70000); _0x155ef2--) {
      if (_0x4c26cc.getUint32(_0x155ef2, true) === 101010256) {
        _0x49d77e = _0x155ef2;
        break;
      }
    }
    if (_0x49d77e < 0) {
      throw new Error("keine Excel-Datei");
    }
    const _0x52b46c = _0x4c26cc.getUint16(_0x49d77e + 10, true);
    let _0x29438d = _0x4c26cc.getUint32(_0x49d77e + 16, true);
    const _0x4e2aa1 = new Map();
    const _0x1b24bc = new TextDecoder();
    for (let _0x49ae2a = 0; _0x49ae2a < _0x52b46c; _0x49ae2a++) {
      if (_0x4c26cc.getUint32(_0x29438d, true) !== 33639248) {
        break;
      }
      const _0x510c65 = _0x4c26cc.getUint16(_0x29438d + 10, true);
      const _0x1f2274 = _0x4c26cc.getUint32(_0x29438d + 20, true);
      const _0x2e373d = _0x4c26cc.getUint16(_0x29438d + 28, true);
      const _0x1fdd02 = _0x4c26cc.getUint16(_0x29438d + 30, true);
      const _0x550fe4 = _0x4c26cc.getUint16(_0x29438d + 32, true);
      const _0x3a88d0 = _0x4c26cc.getUint32(_0x29438d + 42, true);
      const _0x143871 = _0x1b24bc.decode(_0xff6f72.subarray(_0x29438d + 46, _0x29438d + 46 + _0x2e373d));
      _0x4e2aa1.set(_0x143871, {
        method: _0x510c65,
        csize: _0x1f2274,
        lho: _0x3a88d0
      });
      _0x29438d += 46 + _0x2e373d + _0x1fdd02 + _0x550fe4;
    }
    const _0x41e2db = async _0x208629 => {
      const _0x1b7d0f = _0x4e2aa1.get(_0x208629);
      if (!_0x1b7d0f) {
        return null;
      }
      const _0x4cffaa = _0x1b7d0f.lho + 30 + _0x4c26cc.getUint16(_0x1b7d0f.lho + 26, true) + _0x4c26cc.getUint16(_0x1b7d0f.lho + 28, true);
      const _0x1212e3 = _0xff6f72.subarray(_0x4cffaa, _0x4cffaa + _0x1b7d0f.csize);
      if (_0x1b7d0f.method === 0) {
        return _0x1b24bc.decode(_0x1212e3);
      }
      if (typeof DecompressionStream !== "function") {
        throw new Error("Browser zu alt");
      }
      const _0x111c33 = new Blob([_0x1212e3]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return await new Response(_0x111c33).text();
    };
    const _0x222d38 = _0x3be81d => new DOMParser().parseFromString(_0x3be81d, "application/xml");
    const _0x41a4e9 = (_0x1f8053, _0x21f5dc) => _0x1f8053.getElementsByTagNameNS("*", _0x21f5dc);
    const _0x284a79 = [];
    const _0x25e210 = await _0x41e2db("xl/sharedStrings.xml");
    if (_0x25e210) {
      for (const _0x1b2a4f of _0x41a4e9(_0x222d38(_0x25e210), "si")) {
        _0x284a79.push([..._0x41a4e9(_0x1b2a4f, "t")].filter(_0x47442d => !_0x47442d.parentNode || _0x47442d.parentNode.localName !== "rPh").map(_0x15a254 => _0x15a254.textContent).join(""));
      }
    }
    let _0x283400 = "xl/worksheets/sheet1.xml";
    try {
      const _0x3ec9b0 = _0x222d38(await _0x41e2db("xl/workbook.xml"));
      const _0x43433b = _0x41a4e9(_0x3ec9b0, "sheet")[0];
      const _0x1aa563 = _0x43433b && (_0x43433b.getAttribute("r:id") || _0x43433b.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id"));
      const _0x38a17c = _0x222d38(await _0x41e2db("xl/_rels/workbook.xml.rels"));
      for (const _0x49d360 of _0x41a4e9(_0x38a17c, "Relationship")) {
        if (_0x49d360.getAttribute("Id") === _0x1aa563) {
          const _0x189f37 = _0x49d360.getAttribute("Target");
          _0x283400 = _0x189f37.startsWith("/") ? _0x189f37.slice(1) : "xl/" + _0x189f37.replace(/^\.\//, "");
        }
      }
    } catch (_0x323172) {}
    const _0x5c3c47 = (await _0x41e2db(_0x283400)) || (await _0x41e2db("xl/worksheets/sheet1.xml"));
    if (!_0x5c3c47) {
      throw new Error("kein Tabellenblatt");
    }
    const _0x49a82d = [];
    let _0x30c0d3 = -1;
    for (const _0x69a4bf of _0x41a4e9(_0x222d38(_0x5c3c47), "row")) {
      const _0x3804de = (+_0x69a4bf.getAttribute("r") || _0x30c0d3 + 2) - 1;
      const _0x47f3cc = [];
      _0x30c0d3 = _0x3804de;
      let _0x20b96f = 0;
      for (const _0x574622 of _0x41a4e9(_0x69a4bf, "c")) {
        const _0x4aa641 = _0x574622.getAttribute("r") || "";
        const _0x5bfebb = _0x4aa641.match(/^[A-Z]+/);
        let _0x3b4f36 = _0x20b96f;
        if (_0x5bfebb) {
          _0x3b4f36 = 0;
          for (const _0x395fa2 of _0x5bfebb[0]) {
            _0x3b4f36 = _0x3b4f36 * 26 + _0x395fa2.charCodeAt(0) - 64;
          }
          _0x3b4f36--;
        }
        _0x20b96f = _0x3b4f36 + 1;
        const _0x48a464 = _0x574622.getAttribute("t");
        const _0x1b0c13 = _0x41a4e9(_0x574622, "v")[0];
        let _0x4f9a97 = "";
        if (_0x48a464 === "s") {
          _0x4f9a97 = _0x284a79[+(_0x1b0c13 && _0x1b0c13.textContent)] || "";
        } else if (_0x48a464 === "inlineStr") {
          _0x4f9a97 = [..._0x41a4e9(_0x574622, "t")].map(_0x11d497 => _0x11d497.textContent).join("");
        } else if (!_0x48a464 || _0x48a464 === "n") {
          _0x4f9a97 = _0x1b0c13 ? _0x1b0c13.textContent : "";
          if (_0x4f9a97 !== "" && isFinite(+_0x4f9a97)) {
            _0x4f9a97 = String(+(+_0x4f9a97).toPrecision(12));
          }
        } else {
          _0x4f9a97 = _0x1b0c13 ? _0x1b0c13.textContent : "";
        }
        _0x47f3cc[_0x3b4f36] = _0x4f9a97;
      }
      _0x49a82d[_0x3804de] = _0x47f3cc;
    }
    return _0x49a82d.map(_0x1e4397 => _0x1e4397 ? Array.from(_0x1e4397, _0x842bce => _0x842bce == null ? "" : _0x842bce) : []);
  }
  function _0x54187b(_0x3a09e8) {
    const _0x4b9087 = _0x17e89d => String(_0x17e89d == null ? "" : _0x17e89d).trim();
    let _0x4a973c = -1;
    for (let _0x4709ff = 0; _0x4709ff < Math.min(_0x3a09e8.length, 30); _0x4709ff++) {
      const _0x51d849 = (_0x3a09e8[_0x4709ff] || []).map(_0x2b8283 => _0x4b9087(_0x2b8283).toLowerCase());
      if (_0x51d849.some(_0x5e4a8d => /^(question|frage)/.test(_0x5e4a8d)) && _0x51d849.some(_0x2e374e => /^(answer|antwort|option)\s*1|correct answer|incorrect answer|richtige antwort/.test(_0x2e374e))) {
        _0x4a973c = _0x4709ff;
        break;
      }
    }
    if (_0x4a973c < 0) {
      return {
        error: "Keine Blooket- oder Kahoot-Vorlage erkannt: Es fehlt eine Kopfzeile mit «Question» und «Answer 1» (bzw. «Correct Answer»)."
      };
    }
    const _0x405c59 = _0x3a09e8[_0x4a973c].map(_0x59b3f6 => _0x4b9087(_0x59b3f6).toLowerCase());
    let _0x161eb6 = _0x405c59.findIndex(_0x5251ce => /^question text/.test(_0x5251ce));
    if (_0x161eb6 < 0) {
      _0x161eb6 = _0x405c59.findIndex(_0x4b8ce6 => /^(question|frage)/.test(_0x4b8ce6) && !/#|type|typ|nr/.test(_0x4b8ce6));
    }
    const _0x650945 = [];
    _0x405c59.forEach((_0x3fe41b, _0x49dec4) => {
      const _0x1b5a14 = _0x3fe41b.match(/^(answer|antwort|option)\s*(\d+)/);
      if (_0x1b5a14 && +_0x1b5a14[2] >= 1 && +_0x1b5a14[2] <= 6) {
        _0x650945[+_0x1b5a14[2] - 1] = _0x49dec4;
      }
    });
    const _0x14653e = [];
    _0x405c59.forEach((_0x45ceaf, _0x54b59b) => {
      if (/^incorrect answer/.test(_0x45ceaf)) {
        _0x14653e.push(_0x54b59b);
      }
    });
    const _0x3cb565 = _0x405c59.findIndex(_0x49691a => /correct answer|richtige antwort|korrekt/.test(_0x49691a) && !/^incorrect/.test(_0x49691a));
    const _0x5ce124 = _0x405c59.some(_0x13c807 => /^incorrect answer/.test(_0x13c807)) ? "Gimkit" : _0x405c59.some(_0x6b43f0 => /^question text/.test(_0x6b43f0)) ? "Blooket" : _0x405c59.some(_0x18bf3c => /^question - max|correct answer\(s\) - /.test(_0x18bf3c)) ? "Kahoot" : "Tabelle";
    const _0x48ec77 = _0x2cb5b0 => _0x4b9087(_0x2cb5b0).replace(/\s*[;\t\r\n]+\s*/g, ", ");
    const _0x3c04d0 = [];
    const _0x5ef71f = [];
    let _0x2db7f8 = 0;
    for (let _0x1801b3 = _0x4a973c + 1; _0x1801b3 < _0x3a09e8.length; _0x1801b3++) {
      const _0x3cc692 = _0x3a09e8[_0x1801b3] || [];
      const _0x560c9e = _0x48ec77(_0x3cc692[_0x161eb6]).replace(/^#+\s*/, "");
      if (!_0x560c9e) {
        continue;
      }
      let _0x53e5e4 = "";
      let _0x578da5 = [];
      if (_0x5ce124 === "Gimkit") {
        _0x53e5e4 = _0x48ec77(_0x3cc692[_0x3cb565]);
        _0x578da5 = _0x14653e.map(_0x4b0704 => _0x48ec77(_0x3cc692[_0x4b0704])).filter(Boolean);
      } else {
        const _0xdd6fea = [];
        for (let _0x2ef6ee = 0; _0x2ef6ee < _0x650945.length; _0x2ef6ee++) {
          _0xdd6fea[_0x2ef6ee] = _0x650945[_0x2ef6ee] != null ? _0x48ec77(_0x3cc692[_0x650945[_0x2ef6ee]]) : "";
        }
        const _0x2aa98c = _0x4b9087(_0x3cc692[_0x3cb565]);
        const _0x18b6b5 = _0x2aa98c.split(/[,;\s]+/).filter(Boolean).map(_0x57eadd => {
          if (/^\d+(\.0+)?$/.test(_0x57eadd)) {
            return parseInt(_0x57eadd, 10) - 1;
          }
          if (/^[a-dA-D]$/.test(_0x57eadd)) {
            return _0x57eadd.toUpperCase().charCodeAt(0) - 65;
          }
          return -1;
        }).filter(_0x20ae8e => _0x20ae8e >= 0 && _0xdd6fea[_0x20ae8e]);
        let _0x4ae3f6 = _0x18b6b5.length ? _0x18b6b5[0] : _0xdd6fea.findIndex(_0x518dcf => _0x518dcf && _0x518dcf.toLowerCase() === _0x48ec77(_0x2aa98c).toLowerCase());
        if (_0x18b6b5.length > 1) {
          _0x2db7f8++;
        }
        if (_0x4ae3f6 < 0 || !_0xdd6fea[_0x4ae3f6]) {
          _0x5ef71f.push("Zeile " + (_0x1801b3 + 1) + ": keine gültige richtige Antwort");
          continue;
        }
        _0x53e5e4 = _0xdd6fea[_0x4ae3f6];
        _0x578da5 = _0xdd6fea.filter((_0x412a8d, _0x5028d1) => _0x412a8d && _0x5028d1 !== _0x4ae3f6 && !_0x18b6b5.includes(_0x5028d1));
      }
      const _0x130be5 = new Set([_0x53e5e4.toLowerCase()]);
      _0x578da5 = _0x578da5.filter(_0x2c701c => {
        const _0x40f8d = _0x2c701c.toLowerCase();
        if (_0x130be5.has(_0x40f8d)) {
          return false;
        }
        _0x130be5.add(_0x40f8d);
        return true;
      });
      if (!_0x53e5e4 || !_0x578da5.length || !_0x560c9e) {
        _0x5ef71f.push("Zeile " + (_0x1801b3 + 1) + ": braucht eine richtige und mindestens eine falsche Antwort");
        continue;
      }
      if (_0x3c04d0.length >= 2000) {
        _0x5ef71f.push("mehr als 2000 Fragen – der Rest wurde weggelassen");
        break;
      }
      _0x3c04d0.push([_0x560c9e, _0x53e5e4, ..._0x578da5.slice(0, 3)].join("; "));
    }
    return {
      lines: _0x3c04d0,
      skipped: _0x5ef71f,
      multi: _0x2db7f8,
      kind: _0x5ce124
    };
  }
  async function _0x571f8c(_0x11e078) {
    const _0x208f4d = _0x11e078.name || "";
    const _0x3fa0bc = (_0x208f4d.split(".").pop() || "").toLowerCase();
    if (_0x3fa0bc === "xls") {
      return {
        error: "Alte Excel-Dateien (.xls) gehen leider nicht. Bitte in Excel als «.xlsx» oder «CSV» speichern."
      };
    }
    const _0x288ff5 = await _0x11e078.arrayBuffer();
    let _0x22ac83;
    try {
      const _0x430c70 = _0x288ff5.byteLength > 4 && new DataView(_0x288ff5).getUint32(0, true) === 67324752;
      _0x22ac83 = _0x430c70 ? await _0x38075b(_0x288ff5) : _0x3b4291(_0x4a8eb4(_0x288ff5));
    } catch (_0x472caf) {
      return {
        error: "Die Datei konnte nicht gelesen werden (" + _0x472caf.message + "). Speichere sie in Excel oder Google Sheets als CSV und versuche es nochmals."
      };
    }
    const _0x2142ee = _0x54187b(_0x22ac83);
    _0x2142ee.file = _0x208f4d;
    return _0x2142ee;
  }
  function _0x279fde() {
    _0x1c5d68("btnEdit").addEventListener("click", _0x477201);
    _0x1c5d68("eText").addEventListener("input", () => _0x5723a8());
    _0x1c5d68("eClose").addEventListener("click", () => _0x1c5d68("editor").classList.add("hidden"));
    _0x1c5d68("eNew").addEventListener("click", () => {
      _0x1c5d68("eName").value = "";
      _0x1c5d68("eText").value = "";
      _0x5723a8();
      _0x1c5d68("eName").focus();
    });
    _0x1c5d68("eSave").addEventListener("click", () => {
      const _0x48a970 = _0x1c5d68("eName").value.trim();
      if (!_0x48a970) {
        _0x5723a8(["err", "Bitte dem Set einen Namen geben."]);
        return;
      }
      _0xcfb3a1[_0x48a970] = _0x1c5d68("eText").value;
      const _0xb2f584 = _0x1c4f20();
      _0x24ba7e(_0x59a230, _0x48a970);
      _0x2c7c86(_0x48a970);
      _0x5723a8(_0xb2f584 ? ["ok", "Gespeichert ✔"] : ["warn", "Konnte nicht dauerhaft speichern (Browser blockiert Speicher). Für diese Sitzung ist das Set aber verfügbar."]);
    });
    _0x1c5d68("eDel").addEventListener("click", () => {
      const _0x1a7b05 = _0x1c5d68("eName").value.trim();
      if (_0xcfb3a1[_0x1a7b05] === undefined) {
        _0x5723a8(["warn", "Dieses Set ist nicht gespeichert."]);
        return;
      }
      if (Object.keys(_0xcfb3a1).length <= 1) {
        _0x5723a8(["warn", "Mindestens ein Set muss bleiben."]);
        return;
      }
      if (!confirm("Set «" + _0x1a7b05 + "» wirklich löschen?")) {
        return;
      }
      delete _0xcfb3a1[_0x1a7b05];
      _0x1c4f20();
      _0x2c7c86();
      _0x1c5d68("eName").value = _0x1c5d68("sSet").value;
      _0x1c5d68("eText").value = _0xcfb3a1[_0x1c5d68("sSet").value] || "";
      _0x5723a8(["ok", "Gelöscht."]);
    });
    _0x1c5d68("sSet").addEventListener("change", () => _0x24ba7e(_0x59a230, _0x1c5d68("sSet").value));
    _0x1c5d68("eImport").addEventListener("click", () => {
      _0x1c5d68("eFile").value = "";
      _0x1c5d68("eFile").click();
    });
    _0x1c5d68("eFile").addEventListener("change", async () => {
      const _0x1714e8 = _0x1c5d68("eFile").files && _0x1c5d68("eFile").files[0];
      if (!_0x1714e8) {
        return;
      }
      _0x5723a8(["warn", "Lese «" + _0x1714e8.name + "» …"]);
      const _0x163301 = await _0x571f8c(_0x1714e8);
      if (_0x163301.error) {
        _0x5723a8(["err", _0x163301.error]);
        return;
      }
      if (!_0x163301.lines.length) {
        _0x5723a8(["err", "In «" + _0x163301.file + "» wurden keine Multiple-Choice-Fragen gefunden." + (_0x163301.skipped.length ? " " + _0x163301.skipped.slice(0, 3).join(" · ") : "")]);
        return;
      }
      const _0x5eefd3 = _0x1c5d68("eText").value.trim();
      _0x1c5d68("eText").value = (_0x5eefd3 ? _0x5eefd3 + "\n" : "") + _0x163301.lines.join("\n");
      if (!_0x1c5d68("eName").value.trim()) {
        _0x1c5d68("eName").value = _0x163301.file.replace(/\.[^.]+$/, "").slice(0, 60);
      }
      let _0x353a98 = "📥 " + _0x163301.lines.length + " Fragen aus «" + _0x163301.file + "» übernommen" + (_0x163301.kind !== "Tabelle" ? " (" + _0x163301.kind + "-Vorlage erkannt)" : "") + (_0x5eefd3 ? ", unten angefügt" : "") + ". Jetzt «💾 Speichern» drücken.";
      if (_0x163301.multi) {
        _0x353a98 += " " + _0x163301.multi + " Frage(n) hatten mehrere richtige Antworten – die erste gilt.";
      }
      if (_0x163301.skipped.length) {
        _0x353a98 += " Übersprungen: " + _0x163301.skipped.length + " (" + _0x163301.skipped.slice(0, 3).join(" · ") + (_0x163301.skipped.length > 3 ? " …" : "") + ").";
      }
      _0x5723a8(["ok", _0x353a98]);
    });
  } // Mini Nonen: absorb brief classroom Wi-Fi interruptions without tearing down the race link.
  const QK_PEER_SILENCE_MS = 12000;
  const QK_GAMESTATE_SILENCE_MS = 15000;
  let _0x348df1 = null;
  let _0x1dab76 = "";
  let _0x333fbe = new Map();
  function _0x2deb3c(_0x4b68dd) {
    _0x1c5d68("startScreen").classList.add("hidden");
    _0x1c5d68("gameScreen").classList.remove("hidden");
    _0x1c5d68("panel").classList.remove("hidden");
    _0x1c5d68("codeCard").classList.toggle("hidden", _0x4b68dd);
    _0x348df1 = new _0x257d87();
    if (!_0x4b68dd && globalThis.QuizKartPeerTournament) {
      _0x348df1 = globalThis.QuizKartPeerTournament.attach(_0x348df1, () => new _0x257d87(), {
        localId: () => _0x537711
      });
    }
    if (globalThis.QuizKartGrandPrix) {
      _0x348df1 = globalThis.QuizKartGrandPrix.attach(_0x348df1, {
        solo: _0x4b68dd
      });
    }
    if (!_0x4b68dd) {
      const _0x120711 = _0x348df1.broadcast.bind(_0x348df1);
      _0x348df1.broadcast = _0x5e1bd4 => {
        if (_0x5e1bd4 && _0x5e1bd4.t === "fx") {
          _0x59983e(_0x5e1bd4.text);
        }
        _0x120711(_0x5e1bd4);
      };
    }
    _0x363409();
    _0x2c7c86();
    _0x279fde();
    _0x1c5d68("sLaps").value = Math.max(1, Math.min(40, parseInt(_0x5bfa48("quizkart-laps", "4"), 10) || 4));
    _0x1c5d68("sMode").value = _0x5bfa48("quizkart-mode", "laps") === "time" ? "time" : "laps";
    _0x1c5d68("sMin").value = Math.max(1, Math.min(30, parseInt(_0x5bfa48("quizkart-min", "5"), 10) || 5));
    const _0x3b3041 = () => {
      const _0x728455 = _0x1c5d68("sMode").value === "time";
      _0x1c5d68("sMin").disabled = !_0x728455;
      _0x1c5d68("sLaps").disabled = _0x728455;
    };
    _0x1c5d68("sMode").addEventListener("change", _0x3b3041);
    _0x3b3041();
    _0x1c5d68("sFreq").value = ["0", "5", "10", "15"].includes(_0x5bfa48("quizkart-freq", "10")) ? _0x5bfa48("quizkart-freq", "10") : "10";
    const qkSyncRaceContent = () => {
      const onlyPower = _0x1c5d68("sFreq").value === "0";
      _0x1c5d68("sSet").disabled = onlyPower;
      _0x1c5d68("btnEdit").disabled = onlyPower;
    };
    _0x1c5d68("sFreq").addEventListener("change", qkSyncRaceContent);
    qkSyncRaceContent();
    const _0x434dbf = _0x1c5d68("sTrack");
    _0x2e5f59.forEach((_0xd41fa8, _0x19b35a) => {
      const _0x36751c = document.createElement("option");
      _0x36751c.value = _0x19b35a;
      _0x36751c.textContent = _0xd41fa8.name + " (" + _0xd41fa8.level + ")";
      _0x434dbf.appendChild(_0x36751c);
    });
    globalThis.QuizKartN64?.groupOptions(_0x434dbf, _0x2e5f59);
    _0x434dbf.value = String(Math.max(0, Math.min(_0x2e5f59.length - 1, parseInt(_0x5bfa48("quizkart-track", "0"), 10) || 0)));
    _0xf6043d(+_0x434dbf.value);
    _0x434dbf.addEventListener("change", () => {
      _0x24ba7e("quizkart-track", _0x434dbf.value);
      if (_0x348df1.phase !== "race" && _0x348df1.phase !== "countdown") {
        _0xf6043d(+_0x434dbf.value);
        _0x348df1.boxes = _0x968e7a();
      }
    });
    let _0x1d5630 = null;
    let _0x4161db = null;
    try {
      _0x1d5630 = JSON.parse(_0x5bfa48("quizkart-items", "null"));
      _0x4161db = JSON.parse(_0x5bfa48("quizkart-items-known", "null"));
    } catch (_0x55c6bd) {}
    if (!Array.isArray(_0x4161db)) {
      _0x4161db = ["turbo", "rocket", "oil", "freeze", "teleport", "monster", "bomb"];
    }
    if (Array.isArray(_0x1d5630)) {
      _0x1d5630 = _0x1d5630.filter(_0x32b4f7 => _0x364e71.includes(_0x32b4f7));
    }
    _0x24ba7e("quizkart-items-known", JSON.stringify(_0x364e71));
    const _0x4821fa = _0x1c5d68("sItems");
    for (const _0x4cd3e3 of _0x364e71) {
      const _0x428aa4 = document.createElement("label");
      _0x428aa4.className = "chk";
      const _0x360370 = document.createElement("input");
      _0x360370.type = "checkbox";
      _0x360370.value = _0x4cd3e3;
      _0x360370.checked = !Array.isArray(_0x1d5630) || _0x1d5630.includes(_0x4cd3e3) || !_0x4161db.includes(_0x4cd3e3);
      _0x360370.addEventListener("change", () => _0x24ba7e("quizkart-items", JSON.stringify(_0x18bf56())));
      _0x428aa4.appendChild(_0x360370);
      _0x428aa4.appendChild(document.createTextNode(" " + _0x494d96[_0x4cd3e3] + " " + _0x33ae05[_0x4cd3e3]));
      _0x4821fa.appendChild(_0x428aa4);
    }
    _0x24ba7e("quizkart-items", JSON.stringify(_0x18bf56()));
    _0x1c5d68("sBots").value = _0x4b68dd ? 7 : 0;
    _0x1c5d68("sSound").addEventListener("change", () => {
      _0x4ca48d.on = _0x1c5d68("sSound").checked;
      if (!_0x4ca48d.on) {
        _0x218035.stop();
      }
    });
    _0x218035.init("quizkart-music", "1");
    _0x1c5d68("sMusic").checked = _0x218035.on;
    _0x1c5d68("sMusic").addEventListener("change", () => {
      _0x218035.setOn(_0x1c5d68("sMusic").checked);
      if (_0x348df1 && _0x218035.on) {
        _0x218035.update(_0x348df1.phase, _0x348df1.paused);
      }
    });
    _0x1c5d68("btnHidePanel").addEventListener("click", _0xa965ab);
    _0x1c5d68("showPanelBtn").addEventListener("click", _0xa965ab);
    let _0x274f4b = null;
    let _0x1c6d03 = null;
    let _0x537711 = null;
    const _0x1329d7 = () => !_0x4b68dd && !!_0x537711;
    _0x1c5d68("sDriveBox").classList.toggle("hidden", !!_0x4b68dd);
    if (!_0x4b68dd) {
      _0x274f4b = new _0x2377be(_0x1fd967 => {
        if (_0x537711) {
          _0x348df1.onMsg(_0x537711, _0x1fd967);
        }
      }, {
        solo: true
      });
      const _0x438cde = _0x1c5d68("sDriveName");
      const _0xb57b49 = _0x1c5d68("sDrive");
      _0x438cde.value = _0x5bfa48("quizkart-drivename", "Lehrperson") || "Lehrperson";
      const _0xb03703 = _0x5609d3 => {
        if (_0x5609d3 && !_0x537711) {
          const _0x33c277 = _0x348df1.findByName(_0xe04d94(_0x438cde.value));
          const _0x56ee88 = _0x33c277 ? {
            error: "taken"
          } : _0x348df1.addPlayer(_0x438cde.value, "solo", _0x3d398b => _0x274f4b.onMessage(_0x3d398b));
          if (_0x56ee88.error) {
            _0xb57b49.checked = false;
            _0x1c5d68("sDriveNote").innerHTML = "<span style=\"color:#b3261e\">" + (_0x56ee88.error === "taken" ? "Dieser Name ist schon vergeben – bitte einen anderen wählen." : _0x56ee88.error === "full" ? "Der Raum ist voll (24 Karts)." : _0x56ee88.error === "kicked" ? "Dieser Name ist gesperrt." : "Bitte einen Namen eingeben.") + "</span>";
            return;
          }
          _0x537711 = _0x56ee88.pid;
          _0x438cde.value = _0x348df1.players.get(_0x537711).name;
          _0x24ba7e("quizkart-drivename", _0x438cde.value);
          _0x1c5d68("sDriveNote").textContent = "Du fährst mit. Der Beamer zeigt deine Sicht. Panel ein-/ausblenden mit Taste H.";
          _0x348df1.onChange();
          _0x274f4b.overlayKey = "";
          _0x274f4b.updateOverlay();
        } else if (!_0x5609d3 && _0x537711) {
          _0x348df1.players.delete(_0x537711);
          _0x537711 = null;
          _0x274f4b.myId = null;
          _0x274f4b.results = null;
          _0x274f4b.q = null;
          _0x274f4b.hideQ();
          _0x274f4b.overlayKey = "";
          _0x1c5d68("overlay").classList.add("hidden");
          _0x1c5d68("overlay").innerHTML = "";
          _0x1c5d68("hud").classList.add("hidden");
          _0x1c5d68("sDriveNote").textContent = "Du fährst wie alle anderen, auch mit Fragen. Der Beamer zeigt dann deine Sicht. Panel ein-/ausblenden mit Taste H.";
          _0x348df1.sendRoster();
          _0x348df1.onChange();
        }
        _0xb57b49.checked = !!_0x537711;
        _0x1c5d68("sDriveNameRow").classList.toggle("hidden", !!_0x537711);
        _0x109eb6.setLight(_0x268ff9 && !_0x1329d7());
      };
      _0xb57b49.addEventListener("change", () => {
        if (_0x348df1.phase === "race" || _0x348df1.phase === "countdown") {
          _0xb57b49.checked = !!_0x537711;
          _0x1c5d68("sDriveNote").textContent = "Umschalten geht nur vor dem Start oder nach dem Rennen.";
          return;
        }
        _0xb03703(_0xb57b49.checked);
        _0xb57b49.blur();
      });
      _0x1c5d68("sDriveNameRow").classList.remove("hidden");
    }
    if (_0x4b68dd) {
      _0x274f4b = new _0x2377be(_0x211413 => {
        if (_0x1c6d03) {
          _0x348df1.onMsg(_0x1c6d03, _0x211413);
        }
      }, {
        solo: true
      });
      const _0x42093f = _0x348df1.addPlayer("Du", "solo", _0x50f8ef => _0x274f4b.onMessage(_0x50f8ef));
      _0x1c6d03 = _0x42093f.pid;
    } else if (globalThis.QuizKartRaceServer) {
      globalThis.QuizKartRaceServer.host(_0x348df1, {
        status: _0x17ee8e,
        notice: _0x331d70,
        track: () => _0x27f7f3,
        setTrack: _0xf6043d,
        ready: code => {
          _0x1dab76 = code;
          _0x1c5d68("pCode").textContent = code;
          _0x17ee8e("ok", "Rennserver bereit. SuS können beitreten.");
        }
      });
    } else {
      _0x31954c();
    }
    if (_0x4b68dd) {
      const _0x23261c = _0x348df1.broadcast.bind(_0x348df1);
      _0x348df1.broadcast = _0x182c55 => {
        _0x23261c(_0x182c55);
        if (!_0x1c6d03) {
          _0x274f4b.onMessage(_0x182c55);
        }
      };
    }
    _0x14c350(_0x4b68dd, {
      canSpectate: () => _0x4b68dd,
      setSpectate: _0xe59ce8 => {
        if (_0xe59ce8 && _0x1c6d03) {
          _0x348df1.players.delete(_0x1c6d03);
          _0x1c6d03 = null;
          _0x274f4b.myId = null;
          _0x274f4b.spectText = "🎮 Gamemaster-Ansicht – du schaust aus der Vogelperspektive zu.";
          _0x274f4b.results = null;
          _0x274f4b.hideQ();
          _0x274f4b.overlayKey = "";
          _0x274f4b.updateOverlay();
          _0x348df1.sendRoster();
          _0x348df1.onChange();
        }
        if (!_0xe59ce8 && !_0x1c6d03) {
          _0x1c6d03 = _0x348df1.addPlayer("Du", "solo", _0x52df21 => _0x274f4b.onMessage(_0x52df21)).pid;
          _0x274f4b.spectText = "";
        }
      }
    });
    _0x5a20f0(_0x274f4b, true);
    _0x2b13a0(_0x274f4b, true);
    if (!_0x4b68dd) {
      setInterval(() => {
        if (_0x537711) {
          const _0x1d996d = _0x348df1.players.get(_0x537711);
          if (_0x1d996d) {
            _0x1d996d.seen = Date.now();
          }
        }
      }, 1000);
    }
    _0x56e540();
    let qkPanelAway = false;
    const qkSoloPanel = () => {
      const racing = _0x348df1.phase === "race" || _0x348df1.phase === "countdown";
      const open = !_0x1c5d68("panel").classList.contains("hidden");
      if (racing && !qkPanelAway) {
        qkPanelAway = true;
        if (open) {
          _0xa965ab();
        }
      } else if (!racing && qkPanelAway) {
        qkPanelAway = false;
        if (!open) {
          _0xa965ab();
        }
      }
    };
    _0x348df1.onChange = () => {
      _0x54dd22(_0x4b68dd, _0x537711);
      if (_0x4b68dd) {
        qkSoloPanel();
      }
    };
    _0x54dd22(_0x4b68dd, _0x537711);
    if (!_0x4b68dd) {
      setInterval(_0x15a970, 2000);
    }
    _0x1c5d68("sLightRow").classList.toggle("hidden", !!_0x4b68dd);
    _0x1c5d68("sLight").checked = _0x5bfa48("quizkart-light", "0") === "1";
    _0x268ff9 = _0x1c5d68("sLight").checked;
    _0x109eb6.setLight(_0x268ff9 && !_0x4b68dd && !_0x1329d7());
    _0x1c5d68("sLight").addEventListener("change", () => {
      _0x268ff9 = _0x1c5d68("sLight").checked;
      _0x24ba7e("quizkart-light", _0x268ff9 ? "1" : "0");
      _0x109eb6.setLight(_0x268ff9 && !_0x4b68dd && !_0x1329d7());
    });
    _0x1c5d68("sGfx").value = _0x5bfa48("quizkart-gfx", "0");
    _0x348df1.gfx = +_0x1c5d68("sGfx").value || 0;
    _0x1c5d68("sGfx").addEventListener("change", () => {
      _0x348df1.gfx = +_0x1c5d68("sGfx").value || 0;
      _0x24ba7e("quizkart-gfx", String(_0x348df1.gfx));
    });
    _0x1c5d68("btnStart").addEventListener("click", () => {
      if (_0x348df1.phase === "race" || _0x348df1.phase === "countdown") {
        return;
      }
      const qkOnlyPower = _0x1c5d68("sFreq").value === "0";
      const qBankSelected = _0x1c5d68("sSet").value;
      const _0x383c39 = qkOnlyPower ? "" : globalThis.QuizKartBank?.raceText(qBankSelected) ?? (_0xcfb3a1[qBankSelected] || "");
      const {
        questions: _0x88731b
      } = _0x29ae42(_0x383c39);
      const _0x341629 = Math.max(0, Math.min(_0xa42843 - 1, parseInt(_0x1c5d68("sBots").value, 10) || 0));
      const _0x241473 = [..._0x348df1.players.values()].filter(_0x125c44 => _0x125c44.online).length;
      if (document.getElementById("qkPeerTournamentMode")?.checked && _0x241473 < 4) {
        _0x331d70("warn", "Fürs Turnier braucht es 4 bis 24 menschliche Mitfahrende.");
        return;
      }
      if (_0x241473 + _0x341629 === 0) {
        _0x331d70("err", "Noch niemand da. Warte auf SuS oder stelle Bots ein.");
        return;
      }
      const _0x5e659d = _0x18bf56();
      if (!_0x5e659d.length) {
        _0x331d70("err", "Bitte mindestens ein Power-up auswählen.");
        return;
      }
      _0x331d70(qkOnlyPower || _0x88731b.length ? "" : "warn", qkOnlyPower || _0x88731b.length ? "" : "Das Fragenset ist leer – Power-ups gibt es diesmal ohne Frage.");
      if (document.activeElement) {
        document.activeElement.blur();
      }
      _0x24ba7e("quizkart-freq", _0x1c5d68("sFreq").value);
      const _0xd1ec76 = parseInt(_0x1c5d68("sLaps").value, 10);
      const _0x82b696 = Math.max(1, Math.min(40, isNaN(_0xd1ec76) ? 4 : _0xd1ec76));
      _0x1c5d68("sLaps").value = _0x82b696;
      _0x24ba7e("quizkart-laps", String(_0x82b696));
      const _0x56e5a2 = parseInt(_0x1c5d68("sMin").value, 10);
      const _0x32da18 = Math.max(1, Math.min(30, isNaN(_0x56e5a2) ? 5 : _0x56e5a2));
      const _0x18ed1a = _0x1c5d68("sMode").value === "time";
      _0x1c5d68("sMin").value = _0x32da18;
      _0x24ba7e("quizkart-mode", _0x1c5d68("sMode").value);
      _0x24ba7e("quizkart-min", String(_0x32da18));
      _0x348df1.startRace(_0x88731b, _0x82b696, _0x341629, +_0x1c5d68("sTrack").value, _0x5e659d, +_0x1c5d68("sFreq").value, _0x18ed1a ? _0x32da18 * 60 : 0);
    });
    _0x1c5d68("btnPause").addEventListener("click", () => {
      if (_0x348df1.phase !== "race" && _0x348df1.phase !== "countdown") {
        return;
      }
      _0x348df1.paused = !_0x348df1.paused;
      _0x54dd22(_0x4b68dd, _0x537711);
    });
    _0x1c5d68("btnStop").addEventListener("click", () => {
      _0x348df1.toLobby();
      _0x331d70("", "");
    });
    _0x1c5d68("btnFinish").addEventListener("click", () => {
      if (_0x348df1.phase === "race" || _0x348df1.phase === "countdown") {
        _0x348df1.paused = false;
        _0x348df1.finish();
      }
    });
    let _0x4aaa8d = performance.now();
    let _0xf260d9 = 0;
    let _0x257eeb = 0;
    const _0xdd966a = () => {
      const _0x62a5ca = performance.now();
      if (_0x62a5ca - _0x4aaa8d < 1) {
        return;
      }
      let _0x23a1a8 = Math.min(1, (_0x62a5ca - _0x4aaa8d) / 1000);
      _0x4aaa8d = _0x62a5ca;
      const _0x29dcdb = Math.max(1, Math.ceil(_0x23a1a8 / (1 / 60)));
      const _0x1a1659 = _0x23a1a8 / _0x29dcdb;
      for (let _0x548b9f = 0; _0x548b9f < _0x29dcdb; _0x548b9f++) {
        _0x348df1.tick(_0x1a1659);
      }
      _0xf260d9 += _0x23a1a8;
      _0x257eeb += _0x23a1a8;
      let _0x3ea7ea = 0;
      for (const _0x1672ae of _0x348df1.players.values()) {
        if (_0x1672ae.online && _0x1672ae.token !== "solo") {
          _0x3ea7ea++;
        }
      }
      const qkRacePeriod = _0x3ea7ea <= 8 ? 0.05 : _0x3ea7ea <= 14 ? 1 / 15 : 1 / 12;
      const _0x490e37 = globalThis.QuizKartLanPacing?.snapshotPeriod?.(_0x3ea7ea, _0x348df1, qkRacePeriod) ?? qkRacePeriod;
      if (_0xf260d9 >= _0x490e37) {
        _0xf260d9 = Math.min(_0xf260d9 - _0x490e37, _0x490e37);
        _0x348df1.broadcastSnap(_0x348df1.snapshot());
      }
      if (_0x257eeb >= 1) {
        if (_0x4b68dd) {
          const _0x3f0afc = _0x1c5d68("netInfo");
          const _0x45b892 = _0x109eb6.ready && !_0x109eb6.failed && _0x109eb6.fps > 0;
          _0x3f0afc.classList.toggle("hidden", !_0x45b892);
          if (_0x45b892) {
            _0x3f0afc.textContent = _0x109eb6.fps + " fps · Grafik " + ["niedrig", "mittel", "hoch"][_0x109eb6.quality];
            _0x3f0afc.title = "Bilder pro Sekunde und aktuelle Grafikstufe";
          }
        }
        _0x257eeb = 0;
        for (const _0x16dd56 of _0x348df1.staleConnections(QK_PEER_SILENCE_MS)) {
          const _0xfb3ec4 = _0x333fbe.get(_0x16dd56.pid);
          _0x348df1.disconnect(_0x16dd56.pid, _0x16dd56.conn);
          if (_0xfb3ec4) {
            _0x333fbe.delete(_0x16dd56.pid);
            _0xfb3ec4._pid = null;
            try {
              _0xfb3ec4.close();
            } catch (_0x1f471a) {}
          }
        }
      }
    };
    _0x4b543d(_0xdd966a);
    globalThis.QuizKartCommentary?.bind(value => _0x218035.setVolume?.(value));
    let _0x2ffbef = null;
    let _0x1d7944 = null;
    let _0x39c24d = 0;
    const _0xc8b4a1 = _0x1c5d68("cv");
    let _0x466f73 = 0;
    let _0x1fedb7 = 8;
    const _0x3a409 = _0x173fb4 => {
      if (_0x268ff9 && !_0x4b68dd && !_0x1329d7() && _0x39c24d++ & 1) {
        requestAnimationFrame(_0x3a409);
        return;
      }
      _0xdd966a();
      {
        let _0x1ddb71 = 0;
        for (const _0x22f62e of _0x348df1.players.values()) {
          if (_0x22f62e.online && _0x22f62e.token !== "solo") {
            _0x1ddb71++;
          }
        }
        const _0x46c13e = globalThis.QuizKartLanPacing?.hostFrameInterval(_0x4b68dd) || (_0x4b68dd || _0x1ddb71 < 8 ? 0 : _0x1329d7() ? _0x1fedb7 > 14 ? 33 : 0 : _0x1fedb7 > 14 ? 50 : 33);
        const _0x3b01fd = _0x173fb4 || performance.now();
        _0x109eb6.setCap(_0x46c13e ? Math.round(1000 / _0x46c13e) : 0);
        if (_0x46c13e && _0x3b01fd - _0x466f73 < _0x46c13e - 5) {
          requestAnimationFrame(_0x3a409);
          return;
        }
        _0x466f73 = _0x3b01fd;
      }
      const _0x1eef7a = performance.now();
      const _0x2d2e24 = _0x348df1.snapshot();
      if (!_0x4b68dd && !_0x1329d7()) {
        if (_0x2d2e24.ph === "countdown" && _0x2d2e24.cd !== _0x2ffbef && _0x2d2e24.cd > 0 && !_0x2d2e24.pause) {
          _0x4ca48d.beep(440, 0.15);
        }
        if (_0x2d2e24.ph === "race" && _0x1d7944 === "countdown") {
          _0x4ca48d.beep(880, 0.35);
        }
        _0x218035.update(_0x2d2e24.ph, _0x2d2e24.pause);
        _0x2ffbef = _0x2d2e24.cd;
        _0x1d7944 = _0x2d2e24.ph;
      }
      const _0x1eaf5c = {
        karts: new Map(_0x348df1.karts.map(_0x1dab30 => [_0x1dab30.id, {
          name: _0x1dab30.name,
          color: _0x1dab30.color
        }]))
      };
      const _0x185faf = [..._0x348df1.players.values()].filter(_0x50814a => _0x50814a.online).length;
      const _0x4bc29a = _0x4b68dd ? _0x1c6d03 && _0x274f4b.myId === _0x1c6d03 ? _0x274f4b.viewId() : _0x1c6d03 : _0x537711 ? _0x274f4b.myId === _0x537711 ? _0x274f4b.viewId() : _0x537711 : null;
      globalThis.QuizKartCommentary?.observe(_0x2d2e24, _0x4ca48d.on, _0x1eaf5c.karts);
      _0x5f4cc2(_0x2d2e24, _0x1eaf5c, _0x4bc29a, {
        mode: _0x4b68dd ? "solo" : "host",
        code: _0x1dab76,
        count: _0x185faf - (_0x537711 && _0x348df1.players.has(_0x537711) ? 1 : 0)
      });
      _0x1fedb7 = _0x1fedb7 * 0.9 + (performance.now() - _0x1eef7a) * 0.1;
      requestAnimationFrame(_0x3a409);
    };
    requestAnimationFrame(_0x3a409);
    window.addEventListener("beforeunload", _0x5aa301 => {
      if (!_0x4b68dd && _0x348df1.players.size) {
        _0x5aa301.preventDefault();
        _0x5aa301.returnValue = "";
      }
    });
  }
  function _0x4b543d(_0x5c4e86) {
    try {
      const _0x146820 = URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},16)"], {
        type: "text/javascript"
      }));
      const _0x31addc = new Worker(_0x146820);
      _0x31addc.onmessage = _0x5c4e86;
      _0x31addc.onerror = () => {
        _0x31addc.terminate();
        setInterval(_0x5c4e86, 16);
      };
      return;
    } catch (_0x2a15cd) {}
    setInterval(_0x5c4e86, 16);
  }
  const _0x63b231 = "bb28a8fd9ae680ab02cd40266b8e6b1fcc67bf8fa8b357aa29780df2ee4bea08";
  function _0x14c350(_0x30c228, _0x3779a2) {
    let _0x287b17 = false;
    const _0x2ec672 = () => {
      if (_0x287b17) {
        _0x287b17 = false;
        _0x1c5d68("gmSpect").checked = true;
        _0x1c5d68("gmMsg").innerHTML = "";
      }
      _0x1c5d68("gmLock").classList.add("hidden");
      _0x1c5d68("gmBody").classList.remove("hidden");
      _0x1c5d68("gmMsg").innerHTML = "";
      _0x1c5d68("gmState").textContent = "aktiv";
      try {
        sessionStorage.setItem("qk-gm", "1");
      } catch (_0x54869f) {}
      _0xa3ea3d();
    };
    _0x1c5d68("gmExit").addEventListener("click", () => {
      if (_0x1c5d68("gmSpect").checked) {
        if (_0x348df1.phase === "race" || _0x348df1.phase === "countdown") {
          _0x1c5d68("gmMsg").innerHTML = "<div class=\"msg warn\">Während des Rennens bleibst du Zuschauer. Beenden geht, du fährst ab dem nächsten Rennen wieder mit.</div>";
        }
        _0x1c5d68("gmSpect").checked = false;
        if (_0x348df1.phase !== "race" && _0x348df1.phase !== "countdown") {
          _0x3779a2.setSpectate(false);
        } else {
          _0x287b17 = true;
        }
      }
      _0x1c5d68("gmBody").classList.add("hidden");
      _0x1c5d68("gmLock").classList.remove("hidden");
      _0x1c5d68("gmState").textContent = "";
      try {
        sessionStorage.removeItem("qk-gm");
      } catch (_0x76b458) {}
    });
    const _0x3f9794 = async () => {
      if ((await _0x1b9b8f(_0x1c5d68("gmCode").value.trim())) === _0x63b231) {
        _0x1c5d68("gmCode").value = "";
        _0x2ec672();
      } else {
        _0x1c5d68("gmMsg").innerHTML = "<div class=\"msg err\">Falscher Code.</div>";
      }
      _0x1c5d68("gmCode").blur();
    };
    _0x1c5d68("gmBtn").addEventListener("click", _0x3f9794);
    _0x1c5d68("gmCode").addEventListener("keydown", _0x8b95f9 => {
      if (_0x8b95f9.key === "Enter") {
        _0x3f9794();
      }
    });
    if (!_0x3779a2.canSpectate()) {
      _0x1c5d68("gmSpectWrap").classList.add("hidden");
      _0x1c5d68("gmSpectNote").textContent = "Der Beamer zeigt das Rennen aus der Vogelperspektive. Mitfahren kannst du unter Einstellungen mit «Selbst mitfahren».";
    }
    _0x1c5d68("gmSpect").addEventListener("change", () => {
      if (_0x348df1.phase === "race" || _0x348df1.phase === "countdown") {
        _0x1c5d68("gmSpect").checked = !_0x1c5d68("gmSpect").checked;
        _0x1c5d68("gmSpectNote").textContent = "Umschalten geht nur vor dem Start.";
        return;
      }
      _0x1c5d68("gmSpectNote").textContent = "";
      _0x3779a2.setSpectate(_0x1c5d68("gmSpect").checked);
    });
    for (const _0x393c90 of _0x364e71) {
      const _0x1d0133 = document.createElement("option");
      _0x1d0133.value = _0x393c90;
      _0x1d0133.textContent = _0x494d96[_0x393c90] + " " + _0x33ae05[_0x393c90];
      _0x1c5d68("gmItem").appendChild(_0x1d0133);
    }
    _0x1c5d68("gmGive").addEventListener("click", () => {
      const _0x287d6f = _0x1c5d68("gmWho").value;
      if (!_0x287d6f || _0x348df1.phase !== "race" && _0x348df1.phase !== "countdown") {
        _0x1c5d68("gmMsg").innerHTML = "<div class=\"msg warn\">Power-ups kannst du während des Rennens verteilen.</div>";
        return;
      }
      _0x1c5d68("gmMsg").innerHTML = _0x348df1.gmGive(_0x287d6f, _0x1c5d68("gmItem").value) ? "" : "<div class=\"msg warn\">Das geht bei diesem Kart gerade nicht (schon im Ziel?).</div>";
      _0xa3ea3d();
    });
    _0x348df1.onLog = () => _0xa3ea3d();
    let _0x3b6bd3 = "";
    setInterval(() => {
      if (_0x287b17 && _0x348df1.phase !== "race" && _0x348df1.phase !== "countdown") {
        _0x287b17 = false;
        _0x3779a2.setSpectate(false);
        _0x1c5d68("gmMsg").innerHTML = "";
      }
      if (_0x1c5d68("gmBody").classList.contains("hidden")) {
        return;
      }
      const _0x3d4948 = _0x348df1.karts.slice().sort((_0x29efea, _0x15df71) => _0x29efea.place - _0x15df71.place);
      const _0x44381c = {
        race: "",
        question: "❓",
        flat: "🔧",
        spin: "💫",
        frozen: "❄️",
        done: "🏁",
        squash: "🥞",
        smoke: "💥",
        fall: "🕳️"
      };
      _0x1c5d68("gmRank").innerHTML = _0x3d4948.length ? _0x3d4948.map(_0x3bc69c => "<tr><td class=\"n\">" + _0x3bc69c.place + ".</td><td>" + _0x3debb9(_0x3bc69c.name) + (_0x3bc69c.offline ? " (offline)" : "") + "</td><td>R" + Math.max(1, Math.min(_0x348df1.laps, Math.floor(_0x3bc69c.prog) + 1)) + "</td><td>" + (_0x3bc69c.item ? _0x494d96[_0x3bc69c.item] : "") + (_0x3bc69c.monsterT > 0 ? "🛻" : "") + (_0x44381c[_0x3bc69c.state] || "") + "</td></tr>").join("") : "<tr><td class=\"note\">Noch kein Rennen gestartet.</td></tr>";
      const _0x5e1e3d = _0x3d4948.map(_0x4ebb82 => _0x4ebb82.id).sort().join(",");
      if (_0x5e1e3d !== _0x3b6bd3) {
        _0x3b6bd3 = _0x5e1e3d;
        const _0x5eee93 = _0x1c5d68("gmWho");
        const _0x1a8116 = _0x5eee93.value;
        _0x5eee93.innerHTML = "";
        _0x3d4948.slice().sort((_0x5a1ad6, _0x42e381) => (_0x5a1ad6.bot ? 1 : 0) - (_0x42e381.bot ? 1 : 0) || _0x5a1ad6.name.localeCompare(_0x42e381.name)).forEach(_0x11338f => {
          const _0x1f738b = document.createElement("option");
          _0x1f738b.value = _0x11338f.id;
          _0x1f738b.textContent = _0x11338f.name;
          _0x5eee93.appendChild(_0x1f738b);
        });
        if (_0x1a8116 && _0x3d4948.some(_0x35d1fe => _0x35d1fe.id === _0x1a8116)) {
          _0x5eee93.value = _0x1a8116;
        }
      }
    }, 300);
    try {
      if (sessionStorage.getItem("qk-gm") === "1") {
        _0x2ec672();
      }
    } catch (_0x4ad237) {}
  }
  function _0xa3ea3d() {
    if (_0x1c5d68("gmBody").classList.contains("hidden")) {
      return;
    }
    _0x1c5d68("gmLog").innerHTML = _0x348df1.events.length ? _0x348df1.events.slice(0, 40).map(_0x54a679 => "<div><span class=\"note\">" + _0x54a679.t + "s</span> " + _0x3debb9(_0x54a679.text) + "</div>").join("") : "<div class=\"note\">Noch nichts passiert.</div>";
  }
  function _0x18bf56() {
    return [...document.querySelectorAll("#sItems input:checked")].map(_0x196d38 => _0x196d38.value);
  }
  function _0x331d70(_0x186dc4, _0x4d4a8e) {
    _0x1c5d68("pRaceMsg").innerHTML = _0x4d4a8e ? "<div class=\"msg " + (_0x186dc4 || "ok") + "\">" + _0x3debb9(_0x4d4a8e) + "</div>" : "";
  }
  function _0x17ee8e(_0x5d133d, _0x2627a9) {
    _0x1c5d68("pStatus").innerHTML = "<div class=\"msg " + _0x5d133d + "\">" + _0x2627a9 + "</div>";
  }
  function _0x31954c() {
    if (typeof Peer !== "function") {
      _0x17ee8e("err", "Die Verbindungs-Bibliothek konnte nicht geladen werden. Bitte die Seite neu laden. Solo-Training funktioniert trotzdem.");
      return;
    }
    _0x17ee8e("warn", "Verbinde mit dem Vermittlungsserver …");
    const _0x2ee502 = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    const _0x7a7ab1 = _0xd2b5a5 => {
      let _0x431528 = "";
      for (let _0x4f07ae = 0; _0x4f07ae < 4; _0x4f07ae++) {
        _0x431528 += _0x2ee502[Math.floor(Math.random() * _0x2ee502.length)];
      }
      const _0x3ea4ae = new Peer(_0x24c82f + _0x431528, {
        debug: 1
      });
      _0x3ea4ae.on("open", () => {
        _0x1dab76 = _0x431528;
        _0x1c5d68("pCode").textContent = _0x431528;
        globalThis.QuizKartJoin?.show(_0x431528);
        _0x17ee8e("ok", "Bereit – SuS können beitreten.");
      });
      _0x3ea4ae.on("error", _0x472553 => {
        if (_0x472553.type === "unavailable-id" && _0xd2b5a5 < 5) {
          _0x3ea4ae.destroy();
          _0x7a7ab1(_0xd2b5a5 + 1);
          return;
        }
        if (_0x472553.type === "peer-unavailable") {
          return;
        }
        _0x17ee8e("err", "Verbindungsproblem (" + _0x3debb9(_0x472553.type) + "). Möglicherweise blockiert das Schulnetz <b>0.peerjs.com</b>. Seite neu laden oder im Handy-Hotspot testen.");
      });
      _0x3ea4ae.on("disconnected", () => {
        _0x17ee8e("warn", "Kurz vom Vermittlungsserver getrennt – verbinde neu … Laufende Rennen gehen weiter.");
        setTimeout(() => {
          try {
            if (!_0x3ea4ae.destroyed) {
              _0x3ea4ae.reconnect();
            }
          } catch (_0x42bcac) {}
        }, 1500);
      });
      _0x3ea4ae.on("connection", _0x4fe1cb);
    };
    _0x7a7ab1(0);
  }
  function _0x4fe1cb(_0x31c09d) {
    const _0x46e10c = _0x31c09d.metadata || {};
    if (_0x46e10c.fast) {
      try {
        _0x31c09d.close();
      } catch (_0x342324) {}
      return;
    }
    _0x31c09d.on("open", () => {
      const _0x58dc4e = _0x31c09d.metadata || {};
      const _0x2c91b7 = String(_0x58dc4e.token || "");
      const _0x4d01fe = _0x348df1.addPlayer(String(_0x58dc4e.name || ""), _0x2c91b7 === "solo" ? "net-solo" : _0x2c91b7, _0x312f70 => {
        try {
          if (_0x31c09d.open) {
            _0x31c09d.send(_0x312f70?.t === "welcome" && globalThis.QuizKartNetLite?.enabled() && globalThis.QuizKartNetLite.readPosition && globalThis.QuizKartLanPacing?.enabled ? {
              ..._0x312f70,
              qkPos: 1
            } : _0x312f70);
          }
        } catch (_0x15c094) {}
      });
      if (_0x4d01fe.error) {
        try {
          _0x31c09d.send({
            t: "reject",
            reason: _0x4d01fe.error
          });
        } catch (_0xb29983) {}
        setTimeout(() => {
          try {
            _0x31c09d.close();
          } catch (_0x4a7454) {}
        }, 600);
        return;
      }
      const _0x359491 = _0x333fbe.get(_0x4d01fe.pid);
      _0x333fbe.set(_0x4d01fe.pid, _0x31c09d);
      _0x31c09d._pid = _0x4d01fe.pid;
      _0x31c09d._tag = _0x4d01fe.tag;
      const _0x47a532 = _0x348df1.players.get(_0x4d01fe.pid);
      if (_0x47a532) {
        _0x47a532.busy = () => !!_0x31c09d.dataChannel && (!!(_0x31c09d.dataChannel.bufferedAmount > 65536) || !!globalThis.QuizKartLanPacing?.congested(_0x31c09d.dataChannel, "snapshotReliable"));
      }
      _0x45c846(_0x31c09d, _0x4d01fe.pid);
      if (_0x359491 && _0x359491 !== _0x31c09d) {
        _0x359491._pid = null;
        setTimeout(() => {
          try {
            _0x359491.close();
          } catch (_0x2d7216) {}
        }, 800);
      }
    });
    _0x31c09d.on("data", _0x1d6168 => {
      if (!_0x31c09d._pid) {
        return;
      }
      if (_0x1d6168 && _0x1d6168.t === "nofast") {
        _0x31c09d.qkNoFast = true;
        const _0x26058c = _0x348df1.players.get(_0x31c09d._pid);
        if (_0x26058c) {
          if (_0x26058c.fastDc) {
            try {
              _0x26058c.fastDc.close();
            } catch (_0xbe3add) {}
          }
          _0x26058c.fastDc = null;
          _0x26058c.sendFast = null;
        }
        return;
      }
      if (_0x1d6168 && _0x1d6168.t === "ping") {
        try {
          _0x31c09d.send({
            t: "pong",
            ts: _0x1d6168.ts
          });
        } catch (_0x1709cc) {}
        const _0x5362e0 = _0x348df1.players.get(_0x31c09d._pid);
        if (_0x5362e0) {
          _0x5362e0.rtt = _0x1d6168.rtt | 0;
          _0x5362e0.fps = _0x1d6168.fps | 0;
          _0x5362e0.seen = Date.now();
        }
        return;
      }
      _0x348df1.onMsg(_0x31c09d._pid, _0x1d6168);
    });
    const _0x4e79d9 = () => {
      if (!_0x31c09d._pid) {
        return;
      }
      _0x348df1.disconnect(_0x31c09d._pid, _0x31c09d._tag);
      if (_0x333fbe.get(_0x31c09d._pid) === _0x31c09d) {
        _0x333fbe.delete(_0x31c09d._pid);
      }
      _0x31c09d._pid = null;
    };
    _0x31c09d.on("close", _0x4e79d9);
    _0x31c09d.on("error", _0x4e79d9);
  }
  const _0x2eb32a = {
    negotiated: true,
    id: 9,
    ordered: false,
    maxRetransmits: 0
  };
  function _0x45c846(_0x4c6a5a, _0xf5e4fc) {
    let _0x4c2a44;
    try {
      _0x4c2a44 = _0x4c6a5a.peerConnection.createDataChannel("qk-fast", _0x2eb32a);
    } catch (_0x1bd3a3) {
      return;
    }
    const _0x5eba31 = _0x348df1.players.get(_0xf5e4fc);
    _0x4c2a44.binaryType = "arraybuffer";
    _0x4c2a44.onopen = () => {
      const _0x17be3c = _0x348df1.players.get(_0xf5e4fc);
      if (_0x4c6a5a.qkNoFast || !_0x17be3c || _0x333fbe.get(_0xf5e4fc) !== _0x4c6a5a) {
        try {
          _0x4c2a44.close();
        } catch (_0x24920e) {}
        return;
      }
      _0x17be3c.qkSnapV1 = !!globalThis.QuizKartNetLite?.enabled() && _0x4c6a5a.metadata?.qkSnap === globalThis.QuizKartNetLite.VERSION;
      _0x17be3c.qkSnap24 = _0x4c6a5a.metadata?.qkSnapMax === 24;
      _0x17be3c.fastDc = _0x4c2a44;
      _0x17be3c.sendFast = _0x3b4950 => {
        try {
          if (_0x4c2a44.readyState === "open") {
            if (_0x4c2a44.bufferedAmount < 16384 && !globalThis.QuizKartLanPacing?.congested(_0x4c2a44, "snapshotFast")) {
              _0x4c2a44.send(_0x3b4950);
            }
          } else if (_0x17be3c.fastDc === _0x4c2a44) {
            _0x17be3c.sendFast = null;
            _0x17be3c.fastDc = null;
          }
        } catch (_0x24fded) {}
      };
    };
    _0x4c2a44.onmessage = _0x1b9549 => {
      try {
        const _0xfee794 = typeof _0x1b9549.data === "string" ? JSON.parse(_0x1b9549.data) : globalThis.QuizKartNetLite?.readPosition?.(_0x1b9549.data);
        if (_0xfee794 && _0xfee794.t === "pos" && _0x4c6a5a._pid) {
          _0x348df1.onMsg(_0x4c6a5a._pid, _0xfee794);
        }
      } catch (_0x5c52a0) {}
    };
    const _0x4e0378 = () => {
      const _0x342004 = _0x348df1.players.get(_0xf5e4fc);
      if (_0x342004 && _0x342004.fastDc === _0x4c2a44) {
        _0x342004.sendFast = null;
        _0x342004.fastDc = null;
      }
    };
    _0x4c2a44.onclose = _0x4e0378;
    _0x4c2a44.onerror = _0x4e0378;
  }
  function _0x2bec9e(_0x100c1e) {
    if (!_0x348df1) {
      return;
    }
    const _0x81f07d = _0x333fbe.get(_0x100c1e);
    _0x348df1.kick(_0x100c1e);
    if (_0x81f07d) {
      _0x333fbe.delete(_0x100c1e);
      _0x81f07d._pid = null;
      setTimeout(() => {
        try {
          _0x81f07d.close();
        } catch (_0x18c476) {}
      }, 400);
    }
  }
  let _0x268ff9 = false;
  function _0x15a970() {
    if (!_0x348df1) {
      return;
    }
    for (const _0x3bba2b of document.querySelectorAll("#pPlayers [data-net]")) {
      const _0xfbda18 = _0x348df1.players.get(_0x3bba2b.getAttribute("data-net"));
      if (!_0xfbda18 || !_0xfbda18.online || !_0xfbda18.rtt) {
        _0x3bba2b.textContent = "";
        continue;
      }
      _0x3bba2b.textContent = _0xfbda18.rtt + " ms" + (_0xfbda18.fps ? " · " + _0xfbda18.fps + " fps" : "");
      _0x3bba2b.style.color = _0xfbda18.rtt > 250 || _0xfbda18.fps && _0xfbda18.fps < 25 ? "#a32d2d" : _0xfbda18.rtt > 120 ? "#854f0b" : "#3b6d11";
    }
  }
  function _0x54dd22(_0x31ec31, _0x1663fc) {
    const _0x362890 = [..._0x348df1.players.values()];
    _0x1c5d68("pCount").textContent = _0x362890.filter(_0x5a7a73 => _0x5a7a73.online).length;
    const _0x2d8345 = _0x1c5d68("pPlayers");
    _0x2d8345.innerHTML = "";
    if (!_0x362890.length) {
      _0x2d8345.innerHTML = "<li class=\"note\">Noch niemand – Code an die Wandtafel schreiben.</li>";
    }
    for (const _0xeed30a of _0x362890) {
      const _0x218943 = document.createElement("li");
      const _0x523fbf = "<span class=\"note\" data-net=\"" + _0xeed30a.pid + "\" title=\"Antwortzeit · Bilder pro Sekunde\"></span>";
      _0x218943.innerHTML = "<span class=\"sw\" style=\"background:" + _0xeed30a.color + "\"></span><span class=\"n\">" + _0x3debb9(_0xeed30a.name) + "</span>" + _0x523fbf + (_0xeed30a.online ? "" : "<span class=\"off\">offline</span>");
      if (!_0x31ec31 && _0xeed30a.pid !== _0x1663fc) {
        const _0x4d0a9f = document.createElement("button");
        _0x4d0a9f.className = "small sec";
        _0x4d0a9f.textContent = "✕";
        _0x4d0a9f.title = "Entfernen";
        _0x4d0a9f.addEventListener("click", () => _0x2bec9e(_0xeed30a.pid));
        _0x218943.appendChild(_0x4d0a9f);
      }
      _0x2d8345.appendChild(_0x218943);
    }
    _0x15a970();
    const _0x2b6283 = _0x348df1.phase === "race" || _0x348df1.phase === "countdown";
    _0x1c5d68("btnStart").textContent = _0x2b6283 ? "🏎️ Rennen läuft …" : _0x348df1.phase === "results" ? "▶ Nächstes Rennen" : "▶ Rennen starten";
    _0x1c5d68("btnPause").textContent = _0x348df1.paused ? "▶ Weiter" : "⏸ Pause";
    const _0x1cffc6 = _0x1c5d68("pResults");
    if (_0x348df1.phase === "results" && _0x348df1.results) {
      const _0x5f27a5 = [..._0x348df1.qstats.entries()].map(([_0x284c79, _0x42eed0]) => ({
        q: _0x284c79,
        ..._0x42eed0,
        n: _0x42eed0.r + _0x42eed0.w
      })).filter(_0x455df0 => _0x455df0.n > 0).sort((_0x268164, _0x16a78f) => _0x16a78f.w / _0x16a78f.n - _0x268164.w / _0x268164.n || _0x16a78f.w - _0x268164.w).slice(0, 10);
      _0x1cffc6.innerHTML = "<b>🏁 Rangliste</b><ol style=\"margin:6px 0 10px;padding-left:22px\">" + _0x348df1.results.map(_0x1bae24 => "<li>" + _0x3debb9(_0x1bae24.name) + " <span class=\"note\">" + (_0x1bae24.time == null && _0x1bae24.laps != null ? String(_0x1bae24.laps).replace(".", ",") + (_0x1bae24.laps === 1 ? " Runde" : " Runden") : _0x20646e(_0x1bae24.time)) + "</span></li>").join("") + "</ol><b>Fragen mit den meisten Fehlern</b>" + (_0x5f27a5.length ? "<table class=\"qs\">" + _0x5f27a5.map(_0x23364e => "<tr><td>" + _0x3debb9(_0x23364e.q) + "</td><td class=\"n\">" + _0x23364e.w + " / " + _0x23364e.n + " falsch</td></tr>").join("") + "</table>" : "<div class=\"note\">Keine Fragen beantwortet.</div>") + "<div class=\"note\">Nur als Lernstand für dich – nichts wird gespeichert oder weitergegeben.</div>";
      _0x1cffc6.classList.remove("hidden");
      if (!_0x31ec31 && !_0x1663fc) {
        _0xa7ed1c();
      }
    } else {
      _0x1cffc6.classList.add("hidden");
      if (!_0x31ec31 && !_0x1663fc) {
        _0x1c5d68("overlay").classList.add("hidden");
        _0x1c5d68("overlay").innerHTML = "";
      }
    }
  }
  function _0xa7ed1c() {
    const _0x51e926 = _0x1c5d68("overlay");
    _0x51e926.innerHTML = "<div class=\"card\"><h2>🏁 Rangliste</h2><div class=\"reslist\">" + _0x348df1.results.map(_0x24a8cf => "<div><span class=\"pl\">" + _0x24a8cf.place + ".</span><span class=\"nm\">" + _0x3debb9(_0x24a8cf.name) + "</span><span>" + (_0x24a8cf.time == null && _0x24a8cf.laps != null ? String(_0x24a8cf.laps).replace(".", ",") + (_0x24a8cf.laps === 1 ? " Runde" : " Runden") : _0x20646e(_0x24a8cf.time)) + "</span></div>").join("") + "</div></div>";
    _0x51e926.classList.remove("hidden");
  }
  let _0x2f7cd4 = null;
  let _0x117231 = null;
  let _0x52121b = false;
  function _0x218232(_0xca205d) {
    _0x1c5d68("joinMsg").innerHTML = "<div class=\"msg err\">" + _0x3debb9(_0xca205d) + "</div>";
    _0x1c5d68("btnJoin").disabled = false;
  }
  function _0x1d0ed3() {
    const _0x271540 = _0x1c5d68("inCode").value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    const _0x4fa034 = _0xe04d94(_0x1c5d68("inName").value);
    if (_0x271540.length !== 4) {
      _0x218232("Bitte den 4-stelligen Raumcode eingeben.");
      return;
    }
    if (!_0x4fa034) {
      _0x218232("Bitte deinen Vornamen eingeben.");
      return;
    }
    if (!globalThis.QuizKartRaceServer && typeof Peer !== "function") {
      _0x218232("Die Verbindungs-Bibliothek konnte nicht geladen werden. Bist du mit dem Internet verbunden?");
      return;
    }
    try {
      sessionStorage.setItem("qk-join", JSON.stringify({
        code: _0x271540,
        name: _0x4fa034
      }));
    } catch (_0x5a569e) {}
    let _0x555a57 = "";
    try {
      _0x555a57 = sessionStorage.getItem("qk-token") || "";
    } catch (_0x409374) {}
    if (!_0x555a57) {
      _0x555a57 = Math.random().toString(36).slice(2) + Date.now().toString(36);
      try {
        sessionStorage.setItem("qk-token", _0x555a57);
      } catch (_0x302478) {}
    }
    if (_0x117231) {
      try {
        _0x117231.destroy();
      } catch (_0x2e0ada) {}
      _0x117231 = null;
    }
    _0x1c5d68("btnJoin").disabled = true;
    _0x1c5d68("joinMsg").innerHTML = "<div class=\"msg warn\">Verbinde …</div>";
    let _0x141619 = null;
    let _0x1e0d1b = false;
    let _0x307942 = null;
    const _0x3d9e56 = new _0x2377be(_0x144136 => {
      try {
        if (_0x141619 && _0x141619.open && (_0x144136?.t !== "pos" || !globalThis.QuizKartLanPacing?.congested(_0x141619.dataChannel, "positionReliable"))) {
          _0x141619.send(_0x144136);
        }
      } catch (_0x474329) {}
    }, {
      solo: false
    });
    _0x2f7cd4 = _0x3d9e56;
    const _0x2c2b03 = new (globalThis.QuizKartRaceServer?.GuestPeer || Peer)({
      debug: 1
    });
    _0x117231 = _0x2c2b03;
    const _0x2f593e = (_0x4b49f4, _0x5e1d22, _0x41100a) => {
      if (_0x307942) {
        clearTimeout(_0x307942);
        _0x307942 = null;
      }
      if (_0x117231 !== _0x2c2b03) {
        return;
      }
      try {
        _0x2c2b03.destroy();
      } catch (_0xa8695b) {}
      _0x117231 = null;
      if ((_0x8f2216 > 0 || _0x41100a) && !_0x5e1d22 && _0x8f2216 < 10) {
        _0x218232("Verbindung wird wiederhergestellt … (Versuch " + (_0x8f2216 + 1) + " von 10)");
        setTimeout(() => _0x5a1064(_0x8f2216 + 1), 3000);
        return;
      }
      _0x8f2216 = 0;
      _0x218232(_0x4b49f4);
    };
    _0x2c2b03.on("open", () => {
      _0x141619 = _0x2c2b03.connect(_0x24c82f + _0x271540, {
        metadata: {
          name: _0x4fa034,
          token: _0x555a57,
          qkSnap: globalThis.QuizKartNetLite?.enabled() ? globalThis.QuizKartNetLite.VERSION : 0,
          qkSnapMax: globalThis.QuizKartNetLite?.MAX_KARTS ?? 20
        },
        reliable: true
      });
      _0x307942 = setTimeout(() => {
        if (!_0x1e0d1b && _0x117231 === _0x2c2b03) {
          _0x2f593e("Keine Verbindung zur Lehrperson. Stimmt der Code? Wenn ja, blockiert vermutlich das WLAN die Verbindung.", false, true);
        }
      }, 12000);
      _0x141619.on("data", _0x6d2b63 => {
        if (!_0x6d2b63 || typeof _0x6d2b63 !== "object") {
          return;
        }
        if (_0x6d2b63.t === "reject") {
          clearTimeout(_0x307942);
          _0x2f593e({
            name: "Ungültiger Name.",
            kicked: "Mit diesem Namen kannst du nicht mehr beitreten.",
            taken: "Dieser Name ist schon besetzt. Ergänze z. B. den ersten Buchstaben deines Nachnamens.",
            full: "Der Raum ist voll (24 Plätze)."
          }[_0x6d2b63.reason] || "Beitritt abgelehnt.", _0x6d2b63.reason !== "taken");
          return;
        }
        if (_0x6d2b63.t === "welcome" && !_0x1e0d1b) {
          _0x1e0d1b = true;
          clearTimeout(_0x307942);
          _0x8f2216 = 0;
          _0x3d9e56.onStuck = () => _0x275e82(_0x3d9e56);
          _0x200987(_0x3d9e56);
          try {
            const _0x447ab3 = _0x141619.peerConnection.createDataChannel("qk-fast", {
              negotiated: true,
              id: 9,
              ordered: false,
              maxRetransmits: 0
            });
            const _0x80c5b3 = {
              get open() {
                return _0x447ab3.readyState === "open";
              },
              send(_0x4e99d1) {
                if (_0x447ab3.readyState === "open" && _0x447ab3.bufferedAmount < 16384 && !globalThis.QuizKartLanPacing?.congested(_0x447ab3, "positionFast")) {
                  _0x447ab3.send(_0x6d2b63.qkPos === 1 && globalThis.QuizKartLanPacing?.enabled && globalThis.QuizKartNetLite?.enabled() && globalThis.QuizKartNetLite.position?.(_0x4e99d1) || JSON.stringify(_0x4e99d1));
                }
              },
              close() {
                try {
                  _0x447ab3.close();
                } catch (_0x411ab8) {}
              }
            };
            _0x447ab3.binaryType = "arraybuffer";
            _0x447ab3.onmessage = _0x525c8e => {
              try {
                const _0x5952e3 = globalThis.QuizKartNetLite ? globalThis.QuizKartNetLite.readFast(_0x525c8e.data) : JSON.parse(_0x525c8e.data);
                if (_0x5952e3 && typeof _0x5952e3 === "object") {
                  _0x3d9e56.onMessage(_0x5952e3);
                }
              } catch (_0x240b03) {}
            };
            _0x447ab3.onopen = () => {
              _0x3d9e56.fast = _0x80c5b3;
            };
            setTimeout(() => {
              if (_0x3d9e56.fast !== _0x80c5b3) {
                _0x80c5b3.close();
                _0x3d9e56.send({
                  t: "nofast"
                });
              }
            }, 5000);
            _0x447ab3.onclose = () => {
              if (_0x3d9e56.fast === _0x80c5b3) {
                _0x3d9e56.fast = null;
              }
            };
            _0x447ab3.onerror = () => {
              if (_0x3d9e56.fast === _0x80c5b3) {
                _0x3d9e56.fast = null;
              }
            };
          } catch (_0x3bca16) {
            _0x3d9e56.send({
              t: "nofast"
            });
          }
        }
        _0x3d9e56.onMessage(_0x6d2b63);
      });
      _0x141619.on("close", () => {
        if (_0x1e0d1b && !_0x3d9e56.kicked) {
          _0x275e82(_0x3d9e56);
        }
      });
    });
    _0x2c2b03.on("error", _0x5f24c5 => {
      if (_0x5f24c5.type === "server-unavailable" && !_0x1e0d1b) {
        _0x2f593e(_0x5f24c5.message, true);
        return;
      }
      if (_0x5f24c5.type === "peer-unavailable") {
        _0x2f593e("Diesen Raumcode gibt es nicht. Bitte nochmals prüfen.");
      } else if (!_0x1e0d1b) {
        _0x2f593e("Verbindungsproblem (" + _0x5f24c5.type + "). Bitte die Lehrperson informieren.");
      }
    });
    _0x2c2b03.on("disconnected", () => {
      try {
        if (!_0x2c2b03.destroyed) {
          _0x2c2b03.reconnect();
        }
      } catch (_0x278120) {}
    });
  }
  function _0x200987(_0x5cbfb4) {
    if (_0x52121b) {
      return;
    }
    _0x52121b = true;
    _0x5cbfb4.lastPong = performance.now();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        const _0x13449b = performance.now();
        if (_0x5cbfb4.tc) {
          _0x5cbfb4.tc = _0x13449b;
        }
        _0x5cbfb4.lastPong = _0x13449b;
      }
    });
    if (document.activeElement) {
      document.activeElement.blur();
    }
    setInterval(() => {
      if (_0x5cbfb4.fast && _0x5cbfb4.tc && performance.now() - _0x5cbfb4.tc > 1500) {
        try {
          _0x5cbfb4.fast.close();
        } catch (_0x34fb48) {}
        _0x5cbfb4.fast = null;
        _0x5cbfb4.send({
          t: "nofast"
        });
      }
      if (document.hidden) {
        _0x5cbfb4.tc = _0x5cbfb4.tc && performance.now();
        return;
      }
      if (!_0x5cbfb4.kicked && !_0x5cbfb4.lost && _0x5cbfb4.tc && performance.now() - _0x5cbfb4.tc > QK_PEER_SILENCE_MS) {
        _0x275e82(_0x5cbfb4);
      }
      if (!_0x5cbfb4.kicked && !_0x5cbfb4.lost && _0x5cbfb4.lastPong && performance.now() - _0x5cbfb4.lastPong > QK_GAMESTATE_SILENCE_MS && _0x5cbfb4.tc && performance.now() - _0x5cbfb4.tc < 2000) {
        _0x275e82(_0x5cbfb4);
      }
    }, 1000);
    _0x1c5d68("startScreen").classList.add("hidden");
    _0x1c5d68("gameScreen").classList.remove("hidden");
    _0x1c5d68("muteBtn").classList.remove("hidden");
    _0x1c5d68("muteBtn").addEventListener("click", () => {
      _0x4ca48d.on = !_0x4ca48d.on;
      _0x1c5d68("muteBtn").textContent = _0x4ca48d.on ? "🔊" : "🔇";
      _0x1c5d68("muteBtn").blur();
      if (!_0x4ca48d.on) {
        _0x218035.stop();
      } else if (_0x5cbfb4.cur) {
        _0x218035.update(_0x5cbfb4.cur.ph, _0x5cbfb4.cur.pause);
      }
    });
    _0x218035.init("quizkart-music-sus", "0");
    const _0x2a5925 = _0x1c5d68("musicBtn");
    _0x2a5925.classList.remove("hidden");
    const _0x46203c = () => {
      _0x2a5925.textContent = _0x218035.on ? "🎵 an" : "🎵 aus";
    };
    _0x46203c();
    _0x2a5925.addEventListener("click", () => {
      _0x218035.setOn(!_0x218035.on);
      _0x46203c();
      _0x2a5925.blur();
      if (_0x218035.on && _0x5cbfb4.cur) {
        _0x218035.update(_0x5cbfb4.cur.ph, _0x5cbfb4.cur.pause);
      }
    });
    _0x5a20f0(_0x5cbfb4, false);
    _0x2b13a0(_0x5cbfb4, false);
    _0x56e540();
    const _0x328a43 = _0x1c5d68("cv");
    let _0x3e60e3 = 0;
    let _0x28de9f = 0;
    let _0x1cc40f = performance.now();
    let _0x183cd5 = performance.now();
    let _0x76dc0e = 0;
    let qkPaceSnap = null;
    let qkPosPeriod = 0.05;
    setInterval(() => {
      _0x5cbfb4.send({
        t: "ping",
        ts: performance.now(),
        rtt: _0x5cbfb4.rtt || 0,
        fps: _0x3e60e3
      });
      const _0x36a261 = _0x1c5d68("netInfo");
      _0x36a261.classList.remove("hidden");
      const _0x5215bb = (_0x5cbfb4.rtt || 0) > 250 || _0x3e60e3 < 25;
      const _0x21eb0b = (_0x5cbfb4.rtt || 0) > 120 || _0x3e60e3 < 40;
      _0x36a261.textContent = "📶 " + (_0x5cbfb4.rtt != null ? _0x5cbfb4.rtt + " ms" : "…") + " · " + _0x3e60e3 + " fps";
      _0x36a261.style.background = _0x5215bb ? "#F7C1C1" : _0x21eb0b ? "#FAC775" : "#C0DD97";
    }, 2000);
    const _0x3e1427 = () => {
      const _0x12e19c = performance.now();
      const _0x24c28c = Math.min(0.1, (_0x12e19c - _0x183cd5) / 1000);
      _0x183cd5 = _0x12e19c;
      _0x28de9f++;
      if (_0x12e19c - _0x1cc40f >= 1000) {
        _0x3e60e3 = Math.round(_0x28de9f * 1000 / (_0x12e19c - _0x1cc40f));
        _0x28de9f = 0;
        _0x1cc40f = _0x12e19c;
      }
      _0x5cbfb4.predictStep(_0x24c28c);
      _0x76dc0e += _0x24c28c;
      if (qkPaceSnap !== _0x5cbfb4.cur) {
        qkPaceSnap = _0x5cbfb4.cur;
        qkPosPeriod = globalThis.QuizKartLanPacing?.reportPeriod(qkPaceSnap) ?? 0.05;
      }
      if (_0x5cbfb4.pred && _0x76dc0e >= qkPosPeriod) {
        _0x76dc0e = qkPosPeriod === 0.05 ? 0 : Math.min(_0x76dc0e - qkPosPeriod, 1 / 60);
        const _0x12140d = {
          t: "pos",
          x: Math.round(_0x5cbfb4.pred.x * 10) / 10,
          y: Math.round(_0x5cbfb4.pred.y * 10) / 10,
          a: Math.round(_0x1ab62e(_0x5cbfb4.pred.a) * 1000) / 1000,
          v: Math.round(_0x5cbfb4.pred.v),
          e: _0x5cbfb4.pred.epoch | 0,
          s: _0x5cbfb4.posSeq = (_0x5cbfb4.posSeq || 0) + 1
        };
        try {
          if (_0x5cbfb4.fast && _0x5cbfb4.fast.open) {
            _0x5cbfb4.fast.send(_0x12140d);
          } else {
            _0x5cbfb4.send(_0x12140d);
          }
        } catch (_0xfd89b3) {}
      }
      _0x5f4cc2(_0x5cbfb4.snap(), _0x5cbfb4.roster, _0x5cbfb4.viewId(), {
        mode: "client"
      });
      requestAnimationFrame(_0x3e1427);
    };
    requestAnimationFrame(_0x3e1427);
  }
  function _0x5a1064(_0x15f12d) {
    try {
      sessionStorage.setItem("qk-auto", String(_0x15f12d || 1));
    } catch (_0x3b198f) {}
    location.reload();
  }
  let _0x8f2216 = 0;
  function _0x275e82(_0x2e2b55) {
    if (_0x2e2b55.kicked || _0x2e2b55.autoRe) {
      return;
    }
    let _0x386fc1 = [];
    try {
      _0x386fc1 = JSON.parse(sessionStorage.getItem("qk-recon") || "[]").filter(_0x4c80f4 => Date.now() - _0x4c80f4 < 120000);
    } catch (_0x53159e) {}
    _0x2e2b55.autoRe = true;
    _0x2e2b55.lost = true;
    _0x2e2b55.overlayKey = "";
    _0x2e2b55.hideQ();
    if (_0x386fc1.length >= 5) {
      _0x2e2b55.noAuto = true;
      _0x2e2b55.updateOverlay();
      return;
    }
    _0x386fc1.push(Date.now());
    try {
      sessionStorage.setItem("qk-recon", JSON.stringify(_0x386fc1));
    } catch (_0xcbbef9) {}
    _0x2e2b55.updateOverlay();
    setTimeout(() => _0x5a1064(1), 1500 + Math.floor(Math.random() * 1500));
  }
  document.addEventListener("contextmenu", _0x555a82 => {
    if (!_0x555a82.target || !_0x555a82.target.closest || !_0x555a82.target.closest("input, textarea")) {
      _0x555a82.preventDefault();
    }
  });
  window.addEventListener("keydown", _0x2073b8 => {
    const _0x2abfb4 = (_0x2073b8.key || "").toLowerCase();
    const _0x22fd9b = _0x2073b8.ctrlKey || _0x2073b8.metaKey;
    if (_0x2073b8.key === "F12" || _0x22fd9b && (_0x2abfb4 === "u" || _0x2abfb4 === "s") || _0x22fd9b && _0x2073b8.shiftKey && (_0x2abfb4 === "i" || _0x2abfb4 === "j" || _0x2abfb4 === "c") || _0x2073b8.metaKey && _0x2073b8.altKey && (_0x2abfb4 === "i" || _0x2abfb4 === "u" || _0x2abfb4 === "j")) {
      _0x2073b8.preventDefault();
    }
  }, true);
  async function _0x1b9b8f(_0x230cbe) {
    const _0x2ee558 = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("qk26-" + _0x230cbe));
    return [...new Uint8Array(_0x2ee558)].map(_0x49ace6 => _0x49ace6.toString(16).padStart(2, "0")).join("");
  }
  try {
    sessionStorage.removeItem("qk-gate");
  } catch (_0x4f2503) {}
  try {
    sessionStorage.removeItem("qk-teacher");
  } catch (_0x2601f6) {}
  _0x1c5d68("btnHost").addEventListener("click", () => _0x2deb3c(false));
  _0x1c5d68("btnSolo").addEventListener("click", () => _0x2deb3c(true));
  _0x1c5d68("btnJoin").addEventListener("click", _0x1d0ed3);
  _0x1c5d68("inName").addEventListener("keydown", _0x1a61ed => {
    if (_0x1a61ed.key === "Enter") {
      _0x1d0ed3();
    }
  });
  _0x1c5d68("inCode").addEventListener("keydown", _0xb42a71 => {
    if (_0xb42a71.key === "Enter") {
      _0x1c5d68("inName").focus();
    }
  });
  try {
    const _0x512b8a = JSON.parse(sessionStorage.getItem("qk-join") || "null");
    if (_0x512b8a) {
      _0x1c5d68("inCode").value = _0x512b8a.code || "";
      _0x1c5d68("inName").value = _0x512b8a.name || "";
    }
    const _0xe361a3 = +(sessionStorage.getItem("qk-auto") || 0);
    const qkInvite = globalThis.QuizKartJoin?.invited();
    if (qkInvite && !(_0xe361a3 > 0)) {
      _0x1c5d68("inCode").value = qkInvite;
    }
    if (_0xe361a3 > 0) {
      sessionStorage.removeItem("qk-auto");
      if (_0x512b8a) {
        _0x8f2216 = _0xe361a3;
        setTimeout(_0x1d0ed3, 300);
      }
    }
  } catch (_0x317c65) {}
  window.rejoin = _0x5a1064;
})();