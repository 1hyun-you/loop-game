# 엔지니어 이펙트 구성 (회차 110 C3, Claude · 게임 미적용)

- 원본: `dev/pfx/game/eng-*.js` 24종 + 공용 색 `eng-pal.js` (도적 rog-*.js와 같은 형식, meta + draw)
- 확인: 영상 1개(/tmp, 저장소 미저장) — 20장면, 어두운 풀밭 + 인물 40 네모 기준
- 확인 근거: docs/characters/engineer.md 1~5장, DESIGN 9·10장, DOT_STYLE '이펙트' 장, REWORK_MEETING 1-2, src/h60-engineer.js(효과 종류·발동 위치)
- 크기 기준: 이펙트 1칸 ≈ 월드 1.25 (pfx72), 반경 칸 = 월드 반경 ÷ 1.25

## 1. 색 단계 (eng-pal.js)

- 구리 CU(주색): #2a1408 #4e2410 #7a3a18 #b8652f #d8874a #f0b27a #fbe0c0
- 철회색 FE(보조색): #16191e #262b33 #3a4048 #5e6670 #838b95 #aab1ba #d2d7dd
- 용접 파랑 WB(포인트색): #0c2a4a #1a5390 #2f7fd0 #4fa8ff #8cc8ff #c4e4ff #eaf5ff
- 쇳물·화약 열기 HOT: #3a1006 #7a240c #b8461a #e07a2a #f6a845 #ffd27a #fff0c8
- 화약 연기 SMK: #1e1c1a #2e2b28 #423e3a #5a5550 #77716a #968f86 #b8b1a6
- 흙 DIRT: #1e160e #33261a #4a3826 #634c34 #7e6446 #9c8060
- 경고 노랑 AM(임시 기계·지휘 경고등만, 무기 각성 줄무늬 #ffd23f 계열): #5a3a08 #a8740f #e8a820 #ffd23f #ffe88a
- 순수 흰색·검은색·자홍 없음, 반투명은 실제 반투명(px·bar, 바둑판 점무늬 없음)
- 파랑 사용처: 용접 토치(DESIGN 10장 예외), 전기 울타리, 궁극기(포인트색 크게), 엄호 조준, 리벳·용접 불꽃 점(작게)

## 2. 기술 → 효과 대응표

| 기술 | 파일 · 옵션 | 크기(칸) / 기준 | 지속 | 모양 |
| --- | --- | --- | --- | --- |
| 기본 포탑 발사 | eng-muzzle | 96×64, 원점 [16,32] | 0.35(불꽃 0.07) | 구리 총구 불꽃 + 옆 꽃잎 + 연기 |
| 기본 포탑 총알 | eng-shot kind bullet | 72×32 루프 | 0.2 | 구리 탄두 + 예광 줄 |
| 발현 A 쌍열 | eng-muzzle twin 1 + bullet 2발 | 〃 | 〃 | 포신 2개 불꽃 |
| 무기 각성 A 회전 기관포 | eng-muzzle twin 1 rapid 0~1 | 〃 | 〃 | 과열(포신 달아오름) + 탄피 배출, rapid = m.gat ÷ 연속 상한 |
| 발현 B 대구경 포탄 | eng-shot kind shell → eng-burst | burst 72×72, radius 24(=30) | 0.42 | 철 포탄 → 섬광·불덩이·철회색 포연·파편 |
| 무기 각성 B 박격포 | eng-shot kind shell(포물선) → eng-mortar | 176×176, radius 64(=80) | 0.7 | 팬 자리·갈라짐·흙덩이 솟구침·흙먼지 기둥 |
| 설치 완료 | eng-build | 72×56, radius 13 | 0.42 | 꺾쇠 철판 '[ ]' 두 쪽이 맞물림 + 리벳 불꽃 + 흙먼지 |
| 기계 부서짐 | eng-wreck | 96×96 | 0.6 | 번쩍 + 기름 연기 + 톱니·철판·볼트 흩어짐 |
| 철거·영역 밖 분해 | eng-wreck calm 1 | 〃 | 〃 | 볼트 4개 풀림 + 철판 주저앉음 + 구리 먼지 |
| 대검 기계병 베기 | eng-cleave | 168×168, radius 69(=86) | 0.32 | 110° 강철 앞날 + 반투명 구리 띠 + 유압 불꽃 + 증기 |
| 대검 기계병 회전 베기 | eng-cleave full 1 | 〃 | 〃 | 한 바퀴 띠 + 사방 증기 |
| 칼날 드론 비행 | eng-dash (루프) | 56×20 | 0.12 | 뒤 구리 속도 줄 3가닥 + 파란 추진빛 |
| 칼날 드론 긋기 / 돌아오는 길 | eng-nick / back 1 | 48×40 | 0.24 | 짧은 강철 칼자국 + 구리 불티 |
| 쇠뇌 포대 쇠살 | eng-shot kind bolt | 72×32 루프 | 0.2 | 굵은 쇠막대 + 구리 깃 + 바람 줄 |
| 쇠뇌 포대 관통 | eng-pierce | 64×40 | 0.22 | 철빛 번쩍 + 앞 좁은 부채꼴 쇳조각 |
| 용광로 쇳물 덩이 | eng-shot kind melt | 72×32 루프 | 0.2 | 출렁이는 쇳물 + 떨어지는 방울 |
| 용광로 착탄 | eng-melt | 88×88, radius 28(=35) | 0.6 | 쇳물 웅덩이(식으며 구리·철) + 방울 + 김, 불꽃 없음 |
| 용광로 달궈진 몸통 | eng-heat (루프) | 80×88, radius 32(=40) | 1.0 | 바닥 열기 빛 + 아지랑이 + 불티 |
| 용접 토치 | eng-torch len·heat (루프) | 140×48, len 100 | 0.2 | 곧은 파란 불꽃 줄기 + 닿은 점 + 주황 용접 똥 + 적 달아오름 |
| 경보종 울림 | eng-bell | 240×240, radius 112(=140) | 0.5 | 끊어진 호 3겹(엇갈린 틈) + 놋쇠 번쩍 |
| 경보종 배선 | eng-wire kind signal len | 200×24 | 0.32 | 땅 위 전선 + 달리는 구리 신호·파란 머리 |
| 경보종 메아리 | eng-bell echo 1 radius 72(=90) | 240×240 | 0.5 | 호 2겹·옅게·가운데 파랑 |
| 철조망 발사 | eng-wire kind barb len | 200×24 | 0.18 | 꼬인 가시철사 다발이 뻗음 |
| 철조망 묶임 | eng-bind radius = 적 r | 64×56 | 0.65 | 발치 두 바퀴 반 감아 조임 → 끊어져 떨어짐 |
| 엄호 사격 | eng-cover radius = 적 r | 56×56 | 0.35 | 파란 조준 꺾쇠 4개 좁혀 듦 + 십자 눈금 |
| 인물 각성 A 지휘 범위 | eng-beacon (루프) | 48×32 | 0.6 | 머리 위 노란 회전 경고등 |
| 궁극기 A 총지휘 | eng-flare + eng-beacon cmd 1 + eng-muzzle big | flare 128×168 | 1.2 | 신호탄 → 파란 여덟 갈래 별 → 불씨, 파란 빠른 경고등, 일제 사격 큰 불꽃 |
| 인물 각성 B 전기 울타리 | eng-zap | 56×56 | 0.3 | 지그재그 파란 전기 줄(0.05초마다 바뀜) + 발치 기둥 |
| 궁극기 B 결전 병기 | eng-assemble → eng-muzzle big → eng-shot kind big → eng-blast | assemble 144×128, blast 224×224 radius 88(=110) | 0.8 / 0.75 | 철판 6장 조립·용접 불꽃 → 대형 포탄·연기 꼬리 → 파란 섬광·구리 불덩이·파편 방사·흙먼지 |
| 기본 궁극기 긴급 증설 | eng-drop + eng-temp + eng-repair | drop 112×104 radius 32(=40) | 0.55 | 네모 흙먼지 + 모서리 말뚝 파란·구리 불꽃 / 임시 = 네 방향 경고 띠 / 수리 = 톱니 테 반 바퀴 + 불티 |

## 3. 게임 연결 메모 (통합 대화용, src/pfx72.js SPEC 키 가안 e*)

- 키 예: emz(muzzle) emzT(twin) emzR(rapid 단계 0·0.35·0.7·1 네 개를 따로 굽기) emzB(big) / esh·eshB·eshS·eshK·eshM(shot 5종, fps 30) / eburst eblast emortar ebuild ewreck ewreckC ecleave ecleaveF edash enick enickB epierce emelt eheat etorch0~3(heat 단계 4개 굽기) ebell ebellE ewireS ewireB ebind ecover ebeacon ebeaconC ezap edrop etemp erepair eflare easm
- 발동 위치·방향 (h60-engineer.js 기준)
  - 총구 불꽃: turretAtk65 shoot 직전, 위치 = 포탑 (m.x + cos(m.a)·14, m.y − 6 + sin(m.a)·14), 각도 m.a, 따라가지 않음
  - 탄: shoot 탄환마다 vx·vy = 탄 속도, 각도 = ang / 박격포·용광로 lobs는 포물선이라 vx·vy 대신 매 프레임 위치 갱신(인스턴스 x·y를 lob 계산식으로), 각도 = 접선
  - burst: on44 explode 위치 / mortar·melt: lobs 착탄 시 E.booms push 자리 / blast: cannonTick65 폭발 자리, 결전 병기 shake와 같은 순간
  - build: place65 (옛 fx ring 대체) / wreck: breakM65 why broke → wreck, removed·out → wreckC, tmp → wreckC
  - cleave: MACT65.cleave에서 E.booms sw push 자리, 각도 m.a, spin이면 cleaveF / dash: m.dr 동안 드론 위치 따라가기(fol), 각도 = 진행 방향 / nick: cut60 호출 자리(적), back은 돌아오는 길
  - bolt: arrow shoot마다 eshK vx·vy, pierce: 관통 피해 순간 적 자리(damageEnemy src 'arrow' 중 e65 쇠살), 각도 = 쇠살 각도
  - heat: 용광로 기계마다 계속(keep 루프, 바닥 층 L 'g' 권장), 기계 사라지면 정지
  - torch: m.tg 있는 동안 루프, 원점 = 기계 (m.x, m.y − 6), 각도 m.a, sx = 거리 ÷ (100 × 1.25), heat 단계 = floor(m.link) 0·1·2·3 → etorch0~3
  - bell: 울린 기계 자리, sx = R ÷ (112 × 1.25) / wireS: E.links wire 자리(바닥 층 L 'g'), 각도 = 대상 기계 방향, sx = 거리 ÷ (104 × 1.25) / bellE: G.later 메아리 자리
  - barb: E.links wire(thorn) 자리, 각도 m.a / bind: root60 대상마다, 적 따라가기(e), radius = 적 r ÷ 1.25
  - cover: cover65가 nearCover65 결과를 고른 순간(S60().cover 증가 자리), 적 따라가기, 같은 적 0.6초에 1번
  - beacon: drawE65 지휘 경고등 자리(m.x + m.r·0.6, m.y − m.r − 2), cmdT > 0 이면 cmd 1 / flare: ultCmd65 시작, 원점 = 엔지니어
  - zap: fenceTick65 sparks push 자리 / assemble: ultCannon65 시작, 원점 = K.x·K.y / drop: ultRush65 uLater 착지 자리, temp: 임시 기계(m.tmp) 동안 루프 바닥 층, repair: ultRush65 수리 대상 기계마다
- 바닥 층(L 'g'): mortar 팬 자리는 위 층 권장(흙덩이 솟음), heat·wireS·temp는 바닥
- 옛 효과 숨김 대상(drawE65): booms ring(종)·sw(베기)·parts(부서짐)·기본 원(포탄·쇳물 폭발)·big 포연, links wire·drop 그림자 원, sparks(감전), flare(붉은 신호탄), 지휘 경고등 점, 임시 기계 노란 점선 원, place65 fx ring / 종 금색 #e8c35a(프리스트 금색 겹침) 제거
- 유지: 영역 바닥색·테두리, 설치 미리보기·진행 바, 철거 X, 무너짐 게이지, 결전 병기 몸체·포신(그림), 드론 몸체(GPT 도트), 철조망 F60 vines는 eng-bind로 대체 검토
- 연성 효과는 화면 안 적 대상 기준: 기계가 화면 밖이어도 대상이 화면 안이면 재생, 둘 다 밖이면 생략(도적 vpfx78 점검 방식)

## 4. 판단해서 정한 것 (가안)

- 총구 불꽃·포탄 폭발은 구리·쇳물 열기 색, 파랑은 궁극기·용접·전기·조준에만 → 엔지니어 = 구리, 파랑 = 특별한 순간
- 같은 고리 반복 방지: 고리 모양은 경보종(끊어진 호)만, 설치 = 꺾쇠, 수리 = 톱니 테, 박격포 = 팬 자리·흙, 결전 병기 = 섬광·파편 방사, 긴급 증설 = 네모 흙먼지, 엄호 = 꺾쇠 4개(파랑, 적 위)
- 박격포 vs 결전 병기 구분(engineer.md 5장 애매 항목): 흙색·솟구침 vs 파란 섬광·파편 방사로 모양을 나눔
- 총지휘 신호탄을 붉은색 → 파란 별로 교체(인물 색 규칙), 경고등 노랑·파랑 2단계
- 회전 기관포 과열 4단계 굽기, 용접 토치 열기 4단계 굽기(실행 중 옵션 변경 대신)
- 철조망 묶임 = 드루이드 초록 덩굴과 구분되는 철회색 가시철사, 묶임 끝에 끊어짐
- 결전 병기 폭발 연기가 넓음(궁극기 등급) → 실기기에서 캐릭터 가림 정도 확인 필요

## 5. 실기기에서 볼 것

- 기본 포탑 총구 불꽃·총알이 기계 5~10대 동시 발사 때 지나치게 번쩍이는지(이펙트 강도 r 대상 권장: muzzle·bullet·nick·pierce·torch)
- 경보종 240칸 호가 다른 기계·적 위를 덮는 정도, 결전 병기·박격포 흙먼지 가림
- 용접 토치 파랑과 사령술사·프리스트 하늘색 혼동 여부(한 판 한 인물이라 문제없을 것으로 추정)
- 설치 꺾쇠·엄호 꺾쇠가 크기 차이로 구분되는지
