/* ============================================================
   0.72 pixelfx 이펙트 엔진 (회차 105) — 기준: docs/DOT_STYLE.md '이펙트' 장
   • pixelfx(src/pfx-lib.js)의 효과를 실행 중에 나눠 구워(한 프레임에 4ms 이내) 그림 묶음으로 보관 → 월드 좌표에 그림
   • 다 구워지기 전에는 각 인물의 옛 그리기(임시 도형)를 그대로 씀 (PFX72.on(키)로 확인)
   • 반투명·빛 번짐 허용 (DOT_STYLE 1장 이펙트 예외), 연기는 흙먼지 갈색 (pfx-lib 안에서 교체)
   • 광전사(0.72~0.75)·도적(0.78 r* 키) 등록, 다른 인물은 같은 틀로 키를 추가
   • 0.75: 인스턴스 이동(vx·vy, 투기살 검기), 대지 분쇄 warQuake·칼무덤 탑다운 돔·피의 갈증 핏빛 교체
   • 0.73: 층 나누기(L 'g' = 바닥, 적·캐릭터 아래 / 그 밖 = 위), 설정 '이펙트 강도'(약하게·보통·강하게, 자기 반복 공격 r: 투명도 0.45·0.7·1 / 그 밖 0.7·0.9·1), 캐릭터 위치 표시
   ============================================================ */
const PFX72 = (() => {
  const RAGE = ['#1a0508', '#4a0c12', '#8a1420', '#c4202a', '#ee4a30', '#ff8a4a', '#ffd09a'];
  const RAGE_DARK = ['#0e0204', '#2a060a', '#5a0c14', '#8a1420', '#b8202a', '#e0482e', '#ff9a6a'];
  const SPARK = ['#ffd09a', '#ff8a4a', '#ee4a30', '#8a1420'];
  const BROWN = '#4a3a2e';
  // 키: m = pfx-lib 효과 이름, o = 옵션(색 등), T = 구울 길이(초, 원본보다 짧으면 끝을 흐리게), fps, pv = 기준점('c' = 그림 중심, [x, y] = 원점 기준 칸)
  const SPEC = {
    slash: { m: 'swordSlash', o: { palette: RAGE, sparks: SPARK }, T: 0.6, pv: [0, -20], r: 1 },
    heavy: { m: 'heavyCleave', o: { palette: RAGE, stone: BROWN }, T: 1.0, pv: [0, -20], r: 1 },
    spin: { m: 'spinSlash', o: { palette: RAGE, sparks: SPARK }, T: 0.7, pv: 'c', r: 1 },
    thrust: { m: 'thrust', o: { palette: RAGE, sparks: SPARK }, T: 0.6, pv: [0, -20], r: 1 },
    claw: { m: 'clawSwipe', o: { palette: RAGE, sparks: SPARK }, T: 0.7, pv: 'c', r: 1 },
    flame: { m: 'spiritFlame', o: { palette: ['#1a0508', '#4a0c12', '#8a1420', '#c4202a', '#ee4a30', '#ff6a3a', '#ff8a4a', '#ffd09a', '#fff0d0'] }, fps: 20, pv: [0, 0], r: 1 },
    dust: { m: 'groundSlam', o: { palette: RAGE, stone: BROWN }, T: 1.1, fps: 24, pv: [0, 0], L: 'g' },   // 0.75: 무거운 베기 B 칼끝 흙먼지 (0.74 결정 유지, 대지 분쇄와 모양 구분)
    quake: { m: 'warQuake', o: {}, fps: 24, pv: [0, 0], L: 'g' },   // 0.75: 위에서 본 정원 갈라짐 (groundSlam은 옆에서 본 모습이라 눕혀진 원으로 보임)
    spike: { m: 'earthSpike', o: { palette: RAGE, glow: ['#4a0c12', '#c4202a', '#ff8a4a', '#ffd09a', '#fff0d0'] }, T: 1.0, fps: 24, pv: [0, 0], L: 'g' },
    pillar: { m: 'flamePillar', o: { stone: BROWN }, T: 1.1, fps: 24, pv: [0, 0] },
    boom: { m: 'smallExplosion', o: { stone: BROWN }, T: 0.9, fps: 24, pv: [0, 0] },
    bolt: { m: 'warBolt', o: {}, pv: [0, 0], r: 1 },   // 0.75부터 투기살은 wave 사용 (옛 광선, 남겨 둠)
    wave: { m: 'warWave', o: {}, pv: [0, 0] },          // 0.75 투기살: 초승달 검기 (날아가는 위치는 인스턴스 vx·vy)
    beat: { m: 'warBeat', o: { squash: 1 }, pv: [0, 0], L: 'g', r: 1 },
    dome: { m: 'warDome', o: {}, fps: 20, pv: [0, 0], L: 'g' },
    domeOn: { m: 'warDome', o: { palette: RAGE_DARK }, fps: 20, pv: [0, 0], L: 'g' },
    roar: { m: 'warRoar', o: { squash: 1 }, pv: [0, 0], L: 'g' },
    drain: { m: 'warSoul', o: {}, fps: 20, pv: [0, 0] },   // 0.75: 반복 공격 옅게(r) 제외 — 덜 투명하게(사용자 결정)   // 0.74: 디멘터처럼 혼을 빨아들임 (war-drain 대체)
    gash: { m: 'warGash', o: {}, pv: [0, 0], r: 1 },   // 0.74 칼자국: 굵은 사선 1줄 (발톱 3줄은 드루이드 늑대 표현이라 대체)
    blades: { m: 'warBlades', o: {}, pv: [0, 0], L: 'g' },
    // ★0.78 도적 (회차 108): 먹색 그림자 + 은백 칼빛 + 청록 포인트, 붉은색은 각성 B 상처(rwound·rburst)만 — 원본 dev/pfx/game/rog-*.js
    rcut: { m: 'rogCut', o: {}, pv: [0, 0], r: 1 },                 // 단검 칼자국 (은빛 실선)
    rcutD: { m: 'rogCut', o: { dark: 1 }, pv: [0, 0], r: 1 },       // 그림자가 그은 칼자국 (먹색 몸통 + 은빛 테 + 청록 번쩍임)
    rline: { m: 'rogLine', o: {}, pv: [0, 0], r: 1 },               // 긴 선 (원점 = 시작점, 길이 96칸)
    rlineH: { m: 'rogLine', o: { heavy: 1 }, pv: [0, 0] },          // 그림자 균열 큰 가르기
    rrift: { keep: 1, m: 'rogRift', o: {}, fps: 20, pv: [0, 0], L: 'g' },    // 그림자 균열 (바닥 루프, 길이 128칸)
    rpuff: { m: 'rogPuff', o: {}, pv: [0, 0] },                     // 그림자 연기 (그림자 등장·분신)
    rpuffB: { m: 'rogPuff', o: { radius: 20, n: 11 }, pv: [0, 0] }, // 잠행 시작·끝
    rsmoke: { m: 'rogPuff', o: { palette: ['#1f2430', '#2e3442', '#444b5a', '#5e6576', '#7d8494', '#9ea5b3', '#c2c8d2'], radius: 22, n: 10 }, pv: [0, 0] },   // 대역 통나무 연막
    rglint: { m: 'rogGlint', o: {}, pv: [0, 0], r: 1 },             // 치명타 반짝임
    rx: { m: 'rogX', o: {}, pv: [0, 0] },                           // 각성 A 3번째 연격 X자 (반경 46칸)
    rwound: { keep: 1, m: 'rogWound', o: {}, fps: 20, pv: [0, 0] },          // 각성 B 늦게 터지는 상처 (루프)
    rburst: { m: 'rogBurst', o: {}, pv: [0, 0] },                   // 상처 폭발
    rissen: { keep: 1, m: 'rogIssen', o: {}, pv: [0, 0] },                   // 일섬 (가운데 원점, 길이 300칸)
    rgale: { m: 'rogGale', o: {}, pv: [0, 0] },                     // 흑풍 (반지름 70칸)
    rstar: { m: 'rogStar', o: {}, fps: 40, pv: [0, 0], r: 1 },      // 그림자 표창 (루프, vx·vy로 날아감)
    rkburst: { m: 'rogKburst', o: {}, pv: [0, 0] },                 // 통나무 쿠나이 폭발 (반지름 112칸)
    rblast: { m: 'rogBlast', o: {}, pv: [0, 0] },                   // 기폭찰 폭발 (반경 28칸)
    rthread: { m: 'rogThread', o: {}, fps: 20, pv: [0, 0] },        // 그림자 도둑 실 (루프, 원점 = 도적, 120칸 끝 = 적)
    rtear: { m: 'rogTear', o: {}, pv: [0, 0] },                     // 그림자 뜯기
    rripple: { m: 'rogRipple', o: {}, pv: [0, 0], L: 'g' },         // 숨죽인 파문 (반지름 112칸)
    rrippleB: { m: 'rogRipple', o: { back: 1 }, pv: [0, 0], L: 'g' },
    rhand: { m: 'rogHand', o: {}, pv: [0, 0] },                     // 올가미 그림자 손 조임
    rmark: { keep: 1, m: 'rogMark', o: {}, fps: 20, pv: [0, 16] },           // 잠행 표식 (적 머리 위 16)
    rspin: { m: 'rogWhirl', o: {}, pv: [0, 0] },
    // ★회차 111 화염술사 p* (원본 dev/pfx/game/pyr-*.js, 구성 dev/pfx/plan/pyromancer.md 3장)
    pbolt: { m: 'pyrBolt', o: {}, pv: [0, 0], r: 1 }, pboltT: { m: 'pyrBolt', o: { tail: 1 }, pv: [0, 0], r: 1 },
    pboom: { m: 'pyrBoom', o: {}, pv: [0, 0], r: 1 }, ppillar: { m: 'pyrPillar', o: {}, pv: [0, 0] },
    pspear: { m: 'pyrSpear', o: { width: 10 }, pv: [0, 0], r: 1 }, pstuck: { m: 'pyrStuck', o: {}, pv: [0, 0] }, pblast: { m: 'pyrBlast', o: {}, pv: [0, 0] },
    pignite: { keep: 1, m: 'pyrIgnite', o: {}, pv: [0, 0] }, pgather: { m: 'pyrGather', o: {}, pv: [0, 0] }, pnova: { m: 'pyrNova', o: {}, pv: [0, 0] },
    pwisp: { m: 'pyrWisp', o: {}, pv: [0, 0] }, pphoenix: { keep: 1, m: 'pyrPhoenix', o: {}, pv: [0, 0] }, phop: { m: 'pyrHop', o: {}, pv: [0, 0] },
    pmeteor: { m: 'pyrMeteor', o: {}, pv: [0, 0] }, pcrash: { m: 'pyrCrash', o: {}, pv: [0, 0] }, pblade: { m: 'pyrBlade', o: { blade: 1 }, pv: [0, 0] },
    pxcut: { m: 'pyrXcut', o: { len: 16 }, pv: [0, 0], r: 1 }, pbow: { m: 'pyrBow', o: {}, pv: [0, 0] }, parrow: { m: 'pyrArrow', o: {}, pv: [0, 0], r: 1 }, psplash: { m: 'pyrSplash', o: {}, pv: [0, 0] },
    psprite: { keep: 1, m: 'pyrSprite', o: {}, pv: [0, 0] }, pflare: { m: 'pyrFlare', o: {}, pv: [0, 0] }, plamp: { keep: 1, m: 'pyrLamp', o: { frame: 1 }, pv: [0, 0] },
    pstream0: { m: 'pyrStream', o: { heat: 0 }, pv: [0, 0], r: 1 }, pstream1: { m: 'pyrStream', o: { heat: 1 }, pv: [0, 0], r: 1 }, pstream2: { m: 'pyrStream', o: { heat: 2 }, pv: [0, 0], r: 1 },
    pbreath: { m: 'pyrBreath', o: {}, pv: [0, 0], L: 'g' }, pbreath2: { m: 'pyrBreath', o: { second: 1 }, pv: [0, 0], L: 'g' }, pvine: { m: 'pyrVine', o: {}, pv: [0, 0] },
    // ★회차 111 궁수 a* (원본 dev/pfx/game/arc-*.js, 구성 dev/pfx/plan/archer.md 3장, 효과 1칸 ≈ 월드 1.25)
    ashot0: { m: 'arcShot', o: { focus: 0 }, pv: [0, 0], r: 1 }, ashot1: { m: 'arcShot', o: { focus: 1 }, pv: [0, 0], r: 1 }, ashot2: { m: 'arcShot', o: { focus: 2 }, pv: [0, 0], r: 1 }, ashot3: { m: 'arcShot', o: { focus: 3 }, pv: [0, 0], r: 1 },
    ashotS: { m: 'arcShot', o: { silver: 1 }, pv: [0, 0], r: 1 }, ahit: { m: 'arcHit', o: {}, pv: [0, 0], r: 1 }, ahitB: { m: 'arcHit', o: { big: 1 }, pv: [0, 0] },
    aflinch: { m: 'arcFlinch', o: {}, pv: [0, 0], r: 1 }, afocus1: { m: 'arcFocus', o: { level: 1 }, pv: [0, 0], L: 'g' }, afocus2: { m: 'arcFocus', o: { level: 2 }, pv: [0, 0], L: 'g' }, afocus3: { m: 'arcFocus', o: { level: 3 }, pv: [0, 0], L: 'g' },
    afan: { m: 'arcFan', o: {}, pv: [0, 0] }, avolley: { m: 'arcVolley', o: {}, pv: [0, 0] }, agiant: { m: 'arcGiant', o: {}, pv: [0, 0] },
    aup: { m: 'arcUp', o: {}, pv: [0, 0] }, adrop: { m: 'arcDrop', o: {}, pv: [0, 0], L: 'g' }, ahunt: { m: 'arcHunt', o: {}, pv: [0, 0] }, agaze: { m: 'arcGaze', o: {}, pv: [0, 0] }, astorm: { m: 'arcStorm', o: {}, pv: [0, 0] },
    amoon: { m: 'arcMoon', o: {}, pv: [0, 0] }, aknife: { m: 'arcKnife', o: {}, pv: [0, 0], r: 1 }, astuck: { m: 'arcStuck', o: {}, pv: [0, 0], r: 1 },
    aperch: { m: 'arcPerch', o: {}, pv: [0, 0], L: 'g' }, aclaw: { m: 'arcClaw', o: {}, pv: [0, 0] }, afire: { m: 'arcFire', o: {}, pv: [0, 0] },
    arope: { m: 'arcRope', o: {}, pv: [0, 0], r: 1 }, areel: { m: 'arcRope', o: { reel: 1 }, pv: [0, 0] }, abite: { m: 'arcBite', o: {}, pv: [0, 0], r: 1 },
    awhine: { m: 'arcWhine', o: {}, pv: [0, 0], r: 1 }, ahowl: { m: 'arcHowl', o: {}, pv: [0, 0], L: 'g' }, alash: { m: 'arcLash', o: {}, pv: [0, 0] }, awrap: { m: 'arcWrap', o: {}, pv: [0, 0], L: 'g' },
    // ★회차 111 엔지니어 e* (원본 dev/pfx/game/eng-*.js, 구성 dev/pfx/plan/engineer.md 3장, 효과 1칸 ≈ 월드 1.25)
    emz: { m: 'engMuzzle', o: {}, pv: [0, 0], r: 1 }, emzT: { m: 'engMuzzle', o: { twin: 1 }, pv: [0, 0], r: 1 }, emzR0: { m: 'engMuzzle', o: { twin: 1, rapid: 0 }, pv: [0, 0], r: 1 }, emzR1: { m: 'engMuzzle', o: { twin: 1, rapid: 0.35 }, pv: [0, 0], r: 1 },
    emzR2: { m: 'engMuzzle', o: { twin: 1, rapid: 0.7 }, pv: [0, 0], r: 1 }, emzR3: { m: 'engMuzzle', o: { twin: 1, rapid: 1 }, pv: [0, 0], r: 1 }, emzB: { m: 'engMuzzle', o: { big: 1 }, pv: [0, 0] }, esh: { m: 'engShot', o: { kind: 'bullet' }, pv: [0, 0], r: 1 },
    eshK: { m: 'engShot', o: { kind: 'bolt' }, pv: [0, 0], r: 1 }, eshS: { m: 'engShot', o: { kind: 'shell' }, pv: [0, 0], r: 1 }, eshM: { m: 'engShot', o: { kind: 'melt' }, pv: [0, 0], r: 1 }, eshB: { m: 'engShot', o: { kind: 'big' }, pv: [0, 0] },
    eburst: { m: 'engBurst', o: {}, pv: [0, 0], r: 1 }, eblast: { m: 'engBlast', o: {}, pv: [0, 0] }, emortar: { m: 'engMortar', o: {}, pv: [0, 0] }, ebuild: { m: 'engBuild', o: {}, pv: [0, 0] },
    ewreck: { m: 'engWreck', o: {}, pv: [0, 0] }, ewreckC: { m: 'engWreck', o: { calm: 1 }, pv: [0, 0] }, ecleave: { m: 'engCleave', o: {}, pv: [0, 0] }, ecleaveF: { m: 'engCleave', o: { full: 1 }, pv: [0, 0] },
    edash: { m: 'engDash', o: {}, pv: [0, 0] }, enick: { m: 'engNick', o: {}, pv: [0, 0], r: 1 }, enickB: { m: 'engNick', o: { back: 1 }, pv: [0, 0], r: 1 }, epierce: { m: 'engPierce', o: {}, pv: [0, 0], r: 1 },
    emelt: { m: 'engMelt', o: {}, pv: [0, 0] }, eheat: { m: 'engHeat', o: {}, pv: [0, 0], L: 'g' }, etorch0: { m: 'engTorch', o: { heat: 0 }, pv: [0, 0], r: 1 }, etorch1: { m: 'engTorch', o: { heat: 1 }, pv: [0, 0], r: 1 },
    etorch2: { m: 'engTorch', o: { heat: 2 }, pv: [0, 0], r: 1 }, etorch3: { m: 'engTorch', o: { heat: 3 }, pv: [0, 0], r: 1 }, ebell: { m: 'engBell', o: {}, pv: [0, 0] }, ebellE: { m: 'engBell', o: { echo: 1, radius: 72 }, pv: [0, 0] },
    ewireS: { m: 'engWire', o: { kind: 'signal' }, pv: [0, 0], L: 'g' }, ewireB: { m: 'engWire', o: { kind: 'barb' }, pv: [0, 0] }, ebind: { m: 'engBind', o: {}, pv: [0, 0], L: 'g' }, ecover: { m: 'engCover', o: {}, pv: [0, 0] },
    ebeacon: { m: 'engBeacon', o: {}, pv: [0, 0] }, ebeaconC: { m: 'engBeacon', o: { cmd: 1 }, pv: [0, 0] }, eflare: { m: 'engFlare', o: {}, pv: [0, 0] }, ezap: { m: 'engZap', o: {}, pv: [0, 0] },
    easm: { m: 'engAssemble', o: {}, pv: [0, 0] }, edrop: { m: 'engDrop', o: {}, pv: [0, 0], L: 'g' }, etemp: { m: 'engTemp', o: {}, pv: [0, 0], L: 'g' }, erepair: { m: 'engRepair', o: {}, pv: [0, 0] },
    // ★회차 111 사령술사 n* (원본 dev/pfx/game/nec-*.js, 구성 dev/pfx/plan/necromancer.md 3장, 효과 1칸 ≈ 월드 1.25)
    nsoul: { m: 'necSouldrop', o: {}, pv: [0, 0] }, nrise: { m: 'necRise', o: {}, pv: [0, 0] }, nswipe: { m: 'necSwipe', o: {}, pv: [0, 0], r: 1 }, npeck: { m: 'necSwipe', o: { small: 1 }, pv: [0, 0], r: 1 },
    nbeam: { m: 'necBeam', o: {}, pv: [0, 0], r: 1 }, nbeamB: { m: 'necBeam', o: { thick: 1.5 }, pv: [0, 0], r: 1 }, nmaw: { m: 'necMaw', o: {}, pv: [0, 0], L: 'g' }, nmawL: { m: 'necMaw', o: { radius: 6 }, pv: [0, 0] },
    nburst: { m: 'necBurst', o: {}, pv: [0, 0], keep: 1 }, ngiant: { m: 'necGiant', o: {}, pv: [0, 0] }, ngiantB: { m: 'necGiant', o: { back: 1 }, pv: [0, 0] }, nscythe: { m: 'necScythe', o: {}, pv: [0, 0] },
    nscytheS: { m: 'necScythe', o: { radius: 40, w: 9 }, pv: [0, 0] }, nspill: { m: 'necSpill', o: {}, pv: [0, 0] }, nmote: { m: 'necMote', o: {}, pv: [0, 0], r: 1 }, nmoteHit: { m: 'necBurst', o: { radius: 14, grow: 0 }, pv: [0, 0] },
    nbind: { m: 'necBind', o: {}, pv: [0, 0] }, naura: { m: 'necAura', o: {}, pv: [0, 0], L: 'g' }, neat: { m: 'necSweep', o: {}, pv: [0, 0] }, nsip: { m: 'necSip', o: {}, pv: [0, 0] },
    nrend: { m: 'necRend', o: {}, pv: [0, 0], r: 1 }, nrendG: { m: 'necRend', o: { ghost: 1 }, pv: [0, 0], r: 1 }, narrow: { m: 'necArrow', o: {}, pv: [0, 0], r: 1 }, nshiver: { m: 'necShiver', o: {}, pv: [0, 0] },
    ngrave: { m: 'necGrave', o: {}, pv: [0, 0], L: 'g' }, nriseG: { m: 'necRise', o: { ground: 1 }, pv: [0, 0] }, nwisp: { m: 'necWisp', o: {}, pv: [0, 0] }, nwboom: { m: 'necWispboom', o: {}, pv: [0, 0] },
    nbell: { m: 'necBell', o: {}, pv: [0, 0], keep: 1 }, nhowl: { m: 'necHowl', o: {}, pv: [0, 0] }, nhand: { m: 'necHands', o: {}, pv: [0, 0] },
    // ★회차 111 프리스트 h* (원본 dev/pfx/game/pri-*.js, 구성 dev/pfx/plan/priest.md 4장 — 제안 키 p*는 화염술사와 겹쳐 h*로, 효과 1칸 ≈ 월드 1)
    hbell: { m: 'priBell', o: {}, pv: [0, 0], r: 1, L: 'g' }, hbellB: { m: 'priBell', o: { burst: 1 }, pv: [0, 0], L: 'g' }, hecho: { m: 'priEcho', o: {}, pv: [0, 0], r: 1 }, hreso: { m: 'priReso', o: {}, pv: [0, 0], r: 1 },
    hfan: { m: 'priFan', o: {}, pv: [0, 0], L: 'g' }, hfanL: { m: 'priFan', o: { last: 1 }, pv: [0, 0], L: 'g' }, hmotes1: { m: 'priMotes', o: { lv: 1 }, pv: [0, 0] }, hmotes2: { m: 'priMotes', o: { lv: 2 }, pv: [0, 0] },
    hmotesH: { m: 'priMotes', o: { hold: 1 }, pv: [0, 0] }, hgather: { m: 'priGather', o: {}, pv: [0, 0] }, hpray: { m: 'priPray', o: {}, pv: [0, 0], L: 'g' }, hprayB: { m: 'priPray', o: { big: 1 }, pv: [0, 0], L: 'g' },
    hshield: { m: 'priShield', o: {}, pv: [0, 0], keep: 1 }, hshieldB: { m: 'priShieldB', o: {}, pv: [0, 0] }, hheal: { m: 'priHeal', o: {}, pv: [0, 0] }, hbolt: { m: 'priBolt', o: {}, pv: [0, 0] },
    hboltB: { m: 'priBolt', o: { big: 1 }, pv: [0, 0] }, hveil: { m: 'priVeil', o: {}, pv: [0, 0], keep: 1 }, hdrop: { m: 'priSkydrop', o: {}, pv: [0, 0], L: 'g' }, htoll: { m: 'priToll', o: {}, pv: [0, 0], L: 'g' },
    htollL: { m: 'priToll', o: { last: 1 }, pv: [0, 0], L: 'g' }, hzone: { m: 'priZone', o: {}, pv: [0, 0], keep: 1, L: 'g' }, hdescend: { m: 'priDescend', o: {}, pv: [0, 0] }, hdescend3: { m: 'priDescend', o: { cnt: 3 }, pv: [0, 0] },
    hsword: { m: 'priSword', o: {}, pv: [0, 0], r: 1 }, hswordB: { m: 'priSword', o: { big: 1 }, pv: [0, 0] }, hshard: { m: 'priShard', o: {}, pv: [0, 0] }, hcross: { m: 'priCross', o: {}, pv: [0, 0], r: 1 },
    hcrossL: { m: 'priCross', o: { len: 64, long: 1 }, pv: [0, 0], r: 1 }, harrow: { m: 'priArrow', o: {}, pv: [0, 0], r: 1 }, hprism: { m: 'priSplit', o: { ray: 0 }, pv: [0, 0] }, hsplit: { m: 'priSplit', o: {}, pv: [0, 0], r: 1 },
    hcandle: { m: 'priCandle', o: {}, pv: [0, 0], keep: 1, L: 'g' }, hsinge: { m: 'priSinge', o: {}, pv: [0, 0], r: 1 }, hflare: { m: 'priFlare', o: {}, pv: [0, 0] }, hholy: { m: 'priHoly', o: {}, pv: [0, 0], r: 1 },
    hholyX: { m: 'priHolyX', o: {}, pv: [0, 0], r: 1 }, hdrain: { m: 'priDrain', o: {}, pv: [0, 0], r: 1, keep: 1 }, hbind: { m: 'priBind', o: {}, pv: [0, 0], L: 'g' }, hchain: { m: 'priChain', o: {}, pv: [0, 0] },
    // ★회차 111 드루이드 d* (원본 dev/pfx/game/dru-*.js, 구성 dev/pfx/plan/druid.md 3·4장, 효과 크기 = 게임 반경 ÷ 옵션 반경, 크기 없는 것 1.25)
    dvine: { m: 'druVine', o: {}, pv: [0, 0], r: 1 }, dvineB: { m: 'druVine', o: { bear: 1 }, pv: [0, 0], r: 1 }, dvineA: { m: 'druVine', o: { aw: 1 }, pv: [0, 0], r: 1 }, dvineAB: { m: 'druVine', o: { aw: 1, bear: 1 }, pv: [0, 0], r: 1 },
    dvineX: { m: 'druVine', o: { big: 1 }, pv: [0, 0] }, dvineXB: { m: 'druVine', o: { big: 1, bear: 1 }, pv: [0, 0] }, dtend: { m: 'druTendril', o: {}, pv: [0, 0], L: 'g' }, dtendB: { m: 'druTendril', o: { bear: 1 }, pv: [0, 0], L: 'g' },
    dspear: { m: 'druSpear', o: {}, pv: [0, 0] }, dspearB: { m: 'druSpear', o: { bear: 1 }, pv: [0, 0] }, dbush: { m: 'druBush', o: {}, pv: [0, 0], L: 'g' }, dbushB: { m: 'druBush', o: { bear: 1 }, pv: [0, 0], L: 'g' },
    dbloom: { m: 'druBloom', o: {}, pv: [0, 0], L: 'g' }, dbloomB: { m: 'druBloom', o: { bear: 1 }, pv: [0, 0], L: 'g' }, dslam: { m: 'druSlam', o: {}, pv: [0, 0], L: 'g' }, dhowl: { m: 'druHowl', o: {}, pv: [0, 0], L: 'g' },
    dshiftB: { m: 'druShift', o: { to: 'bear' }, pv: [0, 0] }, dshiftW: { m: 'druShift', o: { to: 'wolf' }, pv: [0, 0] }, dsurge: { m: 'druSurge', o: {}, pv: [0, 0], L: 'g' }, dsurgeF: { m: 'druSurge', o: { R: 160, arc: 100 }, pv: [0, 0], L: 'g' },
    drise: { m: 'druRise', o: {}, pv: [0, 0], L: 'g' }, dbranch: { m: 'druBranch', o: {}, pv: [0, 0] }, dheal: { m: 'druLeafheal', o: {}, pv: [0, 0] }, dmoonS: { m: 'druMoonfall', o: {}, pv: [0, 0] },
    dmoon: { m: 'druMoon', o: {}, pv: [0, 0], keep: 1, L: 'g' }, dwild2: { m: 'druWild', o: { lv: 2 }, pv: [0, 0] }, dwild3: { m: 'druWild', o: { lv: 3 }, pv: [0, 0] }, dgrove: { m: 'druGrove', o: {}, pv: [0, 0], keep: 1, L: 'g' },
    dclaw: { m: 'druClaw', o: {}, pv: [0, 0], r: 1 }, dclawB: { m: 'druClaw', o: { bear: 1 }, pv: [0, 0], r: 1 }, dclawS: { m: 'druClaw', o: { side: -1 }, pv: [0, 0], r: 1 }, dclawBS: { m: 'druClaw', o: { bear: 1, side: -1 }, pv: [0, 0], r: 1 },
    dleaf: { m: 'druLeaf', o: {}, pv: [0, 0], r: 1 }, dleafB: { m: 'druLeaf', o: { bear: 1 }, pv: [0, 0], r: 1 }, dleafcut: { m: 'druLeafcut', o: {}, pv: [0, 0], r: 1 }, dleafcutB: { m: 'druLeafcut', o: { bear: 1 }, pv: [0, 0], r: 1 },
    dhawk: { m: 'druHawk', o: {}, pv: [0, 0], r: 1 }, dhawkW: { m: 'druHawk', o: { wide: 1 }, pv: [0, 0], r: 1 }, drake: { m: 'druRake', o: {}, pv: [0, 0], r: 1 }, dspit: { m: 'druSpit', o: {}, pv: [0, 0], r: 1 },
    dspitB: { m: 'druSpit', o: { bear: 1 }, pv: [0, 0], r: 1 }, dpool: { m: 'druPool', o: {}, pv: [0, 0], L: 'g' }, dspore: { m: 'druSpore', o: {}, pv: [0, 0] }, droot: { m: 'druRoot', o: {}, pv: [0, 0], r: 1, L: 'g' },
    drootB: { m: 'druRoot', o: { bear: 1 }, pv: [0, 0], r: 1, L: 'g' }, dpollen: { m: 'druPollen', o: {}, pv: [0, 0] },
    /*@NEXT*/                    // 통나무 회전 반격 (위에서 본 통나무 한 바퀴·나무 가시 파편, 광전사 회전 베기와 모양 구분)
  };
  const S = {}, Q = [];
  let list = [], gRef = null;
  const ok = () => typeof PFX !== 'undefined' && typeof document !== 'undefined';
  function want(keys) { if (!ok()) return; for (const k of keys) if (SPEC[k] && !S[k]) { S[k] = { st: 'q' }; Q.push(k); } }
  function start(k) {
    const sp = SPEC[k], st = S[k], frames = [];
    let bb = [1e9, 1e9, -1, -1];
    st.job = PFX.bakeJob(sp.m, sp.o, { maxT: sp.T, fps: sp.fps }, (i, rgba, w, h) => {
      const cp = new Uint8ClampedArray(rgba); frames.push(cp);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (cp[(y * w + x) * 4 + 3] > 8) { if (x < bb[0]) bb[0] = x; if (y < bb[1]) bb[1] = y; if (x > bb[2]) bb[2] = x; if (y > bb[3]) bb[3] = y; }
    });
    st.frames = frames; st.bb = bb; st.st = 'b';
  }
  function finish(k) {
    const st = S[k], I = st.job.info, bb = st.bb, n = I.n;
    if (bb[2] < 0) { st.st = 'x'; return; }
    const cw = bb[2] - bb[0] + 1, ch = bb[3] - bb[1] + 1, cols = Math.max(1, Math.min(n, Math.floor(4096 / cw)));
    const cv = document.createElement('canvas'); cv.width = cw * cols; cv.height = ch * Math.ceil(n / cols);
    const c = cv.getContext('2d'), img = c.createImageData(I.w, I.h);
    st.frames.forEach((f, i) => { img.data.set(f); c.putImageData(img, (i % cols) * cw - bb[0], Math.floor(i / cols) * ch - bb[1], bb[0], bb[1], cw, ch); });
    const sp = SPEC[k], pv = sp.pv === 'c' ? [(bb[0] + bb[2]) / 2 - I.ox, (bb[1] + bb[3]) / 2 - I.oy] : sp.pv;
    // 그릴 때 기준: 잘라 낸 그림의 왼쪽 위가 기준점에서 얼마나 떨어졌는지 (효과 칸 단위)
    Object.assign(st, { cv, cw, ch, cols, n, fps: I.fps, loop: I.loop, dur: I.dur, trim: sp.T && !I.loop, dx: bb[0] - I.ox - pv[0], dy: bb[1] - I.oy - pv[1], st: 'ok' });
    delete st.frames; delete st.job;
  }
  function bake(ms) {
    const t0 = performance.now();
    while (Q.length && performance.now() - t0 < ms) {
      const k = Q[0], st = S[k];
      try {
        if (st.st === 'q') start(k);
        if (st.job.step(Math.max(1, ms - (performance.now() - t0)))) { finish(k); Q.shift(); }
      } catch (e) { st.st = 'x'; Q.shift(); if (typeof console !== 'undefined') console.warn('PFX72', k, e); }
    }
  }
  const on = k => !!(S[k] && S[k].st === 'ok');
  // 인스턴스: { k, x, y, rot, flip, sx, sy, t, e(따라갈 적), fol(캐릭터 따라감), a(투명도) }
  function play(k, x, y, o = {}) {
    if (!on(k)) return null;
    if (G !== gRef) { gRef = G; list = []; }
    if (list.length >= 80) { const j = list.findIndex(q => !SPEC[q.k].keep); const q = list.splice(j < 0 ? 0 : j, 1)[0]; if (q) q.dead = 1; }   // 0.78: 오래 가는 효과(keep)는 나중에 지움
    let rot = o.rot || 0, flip = !!o.flip;
    if (o.dir !== undefined) { rot = o.dir; if (Math.cos(o.dir) < 0) { flip = true; rot = o.dir - Math.PI; } }
    const s = o.s || 1, inst = { k, x, y, rot, flip, sx: o.sx || s, sy: o.sy || s, t: -(o.delay || 0), e: o.e || null, ox: o.ox || 0, oy: o.oy || 0, fol: !!o.fol, a: o.a ?? 1, L: SPEC[k].L || 't', vx: o.vx || 0, vy: o.vy || 0, life: o.life };
    list.push(inst); return inst;
  }
  function tick(dt) {
    bake(4);
    if (G !== gRef) { gRef = G; list = []; return; }
    // 0.78: 따라가는 위치 차이(ox·oy), 따라가던 적이 죽으면 루프 효과 끝냄
    for (const p of list) { p.t += dt; if (p.e) { if (!p.e.dead) { p.x = p.e.x + p.ox; p.y = p.e.y + p.oy; } else if (S[p.k] && S[p.k].loop && !(p.life < p.t)) p.life = p.t; } if (p.fol && G.p) { p.x = G.p.x + p.ox; p.y = G.p.y + p.oy; } if (p.vx || p.vy) { if (p.t > 0) { p.x += p.vx * dt; p.y += p.vy * dt; } } }
    list = list.filter(p => { const st = S[p.k]; return st && (st.loop ? p.t < (p.life ?? 1e9) : p.t < st.dur); });
  }
  function frame(c, k, x, y, t, o) {
    const st = S[k]; if (!st || st.st !== 'ok' || t < 0) return;
    let i = Math.floor(t * st.fps); if (st.loop) i %= st.n; else if (i >= st.n) return;
    let a = (o.a ?? 1) * strength(k); if (st.trim) { const u = t / st.dur; if (u > 0.7) a *= Math.max(0, (1 - u) / 0.3); }
    if (st.loop && o.life !== undefined && o.life - t < 0.08) a *= Math.max(0, (o.life - t) / 0.08);   // 0.75 날아가는 루프(투기살) 끝 흐림
    if (a <= 0.01) return;
    const sx = o.sx, sy = o.sy;
    c.save(); c.imageSmoothingEnabled = false; c.globalAlpha = Math.min(1, a);
    c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(o.flip ? -sx : sx, sy);
    c.drawImage(st.cv, (i % st.cols) * st.cw, Math.floor(i / st.cols) * st.ch, st.cw, st.ch, st.dx, st.dy, st.cw, st.ch);
    c.restore();
  }
  // 설정 '이펙트 강도' (SETTINGS.fx72 = 'l'·'m'·'h', 기본 보통)
  const STR = { r: { l: 0.45, m: 0.7, h: 1 }, o: { l: 0.7, m: 0.9, h: 1 } };
  function strength(k) { const v = (typeof SETTINGS !== 'undefined' && SETTINGS.fx72) || 'm'; return (SPEC[k] && SPEC[k].r ? STR.r : STR.o)[v] ?? 1; }
  function draw(c, layer = 't') { if (G !== gRef) return; for (const p of list) if (p.L === layer) frame(c, p.k, p.x, p.y, p.t, p); }
  // ★회차 111: 상태 목록을 직접 그릴 때 쓰는 한 줄 그리기 (구워졌으면 그리고 true, 아니면 false → 옛 도형)
  //   o: s(배율)·sx·sy·rot·dir(진행 방향, 왼쪽이면 좌우 반전)·flip·a(투명도)·life(루프 끝 흐림)
  function at(c, k, x, y, t, o = {}) {
    if (!on(k)) return false;
    let rot = o.rot || 0, flip = !!o.flip; if (o.dir !== undefined) { rot = o.dir; if (Math.cos(o.dir) < 0) { flip = !flip; rot = o.dir - Math.PI; } }
    const s = o.s || 1; frame(c, k, x, y, t, { rot, flip, sx: o.sx || s, sy: o.sy || s, a: o.a ?? 1, life: o.life }); return true;
  }
  const dur = k => (on(k) ? S[k].dur : 0);   // 구운 효과 길이(초), 굽기 전 0 → 상태 목록 표시 시간 늘리기에 씀
  const unders = [];                         // 인물별 바닥 층 그리기 (광전사 PFX72.under 외 추가)
  return { SPEC, want, on, play, tick, draw, frame, at, dur, unders, bake, strength, state: S, under: null, count: () => (G === gRef ? list.length : 0) };
})();

/* 옛 이펙트 숨기기: fx 객체에 hide72가 있으면 그리지 않음 (동작 판정·몸 휘두름 연출은 그대로) */
const _drawFx72 = drawFx;
drawFx = function (c) {
  const all = G && G.fx; if (!all || !all.some(f => f.hide72)) return _drawFx72(c);
  G.fx = all.filter(f => !f.hide72);
  try { _drawFx72(c); } finally { G.fx = all; }   // 그리기는 읽기 전용 (game.js fx 주석)
};
const hideLast72 = (kind, key) => { if (!PFX72.on(key)) return; const f = G.fx[G.fx.length - 1]; if (f && f.kind === kind && f.t === 0) f.hide72 = 1; };

/* 0.73 바닥 층: 적·캐릭터보다 먼저 그림 (돔·균열·가시·맥박·포효 바람) — 캐릭터가 이펙트에 묻히지 않게 */
const _drawEnemies72 = drawEnemies;
drawEnemies = function (c, inView) {
  if (G && G.p) { c.save(); try { if (PFX72.under) PFX72.under(c); for (const f of PFX72.unders) f(c); PFX72.draw(c, 'g'); } finally { c.restore(); } }
  return _drawEnemies72.apply(this, arguments);
};
/* 0.73 설정 '이펙트 강도' — 설정 화면 '상단 화면 크기' 아래에 한 줄 추가 */
const FX72_NM = { l: '약하게', m: '보통', h: '강하게' };
const _showSettings72 = showSettings;
showSettings = function (back) {
  _showSettings72.apply(this, arguments);
  const hud = document.getElementById('s_hud'); if (!hud) return;
  const v = SETTINGS.fx72 || 'm', row = hud.closest('.row');
  row.insertAdjacentHTML('afterend', `<div class="row"><div class="rt"><b>이펙트 강도</b><span>${v === 'l' ? '약하게: 내 반복 공격 이펙트를 옅게 (캐릭터가 잘 보임)' : v === 'h' ? '강하게: 모든 이펙트를 원래 밝기로' : '보통: 내 반복 공격 이펙트를 조금 옅게'}</span></div><button class="tg" id="s_fx72">${FX72_NM[v]}</button></div>`);
  on('s_fx72', () => { SETTINGS.fx72 = { l: 'm', m: 'h', h: 'l' }[SETTINGS.fx72 || 'm']; saveSettings(); keepScroll(() => showSettings(back)); });
};

/* ★회차 111 옛 투사체 그림 숨기기: 투사체에 hide72가 있으면 화면 그리기 동안만 목록에서 뺌 (이펙트로 대신 그림, 판정·이동은 그대로)
   인물 그리기(hook60 draw)는 render 안에서 불리므로 인물 쪽은 자기 tick에서 모은 목록으로 그림 */
const _render111 = render;
render = function () {
  const all = G && G.proj; if (!all || !all.some(q => q.hide72)) return _render111.apply(this, arguments);
  G.proj = all.filter(q => !q.hide72);
  try { return _render111.apply(this, arguments); } finally { G.proj = all; }
};
