# 드루이드 이펙트 구성 (회차 110, Claude · 게임 미적용 원본)

- 원본: `dev/pfx/game/dru-*.js` 26종 + 공용 색·도구 `dru-pal.js` (도적 rog-*.js와 같은 meta + draw 형식, pixelfx @5294518)
- 상태: GitHub 저장만, `src/`·`entry.js`·`build.sh` 미수정 → 통합 대화에서 entry.js import·MODS 등록 → `sh dev/pfx/build.sh` → `src/pfx72.js` SPEC 키 → `src/h60-druid.js` 연결
- 확인: docs/characters/druid.md 1~5장, DESIGN 10장, DOT_STYLE '이펙트' 장, REWORK_MEETING 1-2 [한정: 이펙트], src/h60-druid.js(효과 종류·발동 위치)
- 칸 기준: 효과 1칸 ≈ 게임 좌표 1.25 (캐릭터 40 ≈ 32칸), 확인 영상도 같은 비율

## 1. 원칙 적용

- 정체성 = 색·재질: 잎 초록(주) + 나무 갈색(보조) + 꽃가루 노랑(포인트, 번쩍임·끝점만), 자연 소재(잎·덩굴·가시·뿌리·포자·꽃가루)만
- 형태 구분 = 굵기·색·크기: 늑대 = 가는 초록, 곰 = 굵은 갈색 (같은 파일 `bear` 옵션), 동작은 같음
- 기술 구분 = 모양·움직임: 고리 모양은 쓰지 않음 — 내려찍기 = 발자국 + 바깥으로 눕는 풀결, 포효 = 나선 바람, 자연의 응답 = 솟는 싹 물결, 초롱꽃 = 뭉게구름, 수호목 가지 = 길쭉한 그림자 + 평행 홈 3줄
- 발톱 3줄은 앞발 휩쓸기 전용 (드루이드 대표 표현), 매 할퀴기는 작은 V자 2개로 구분
- 그림(GPT 도트) 대상인 것은 궤적·충격만: 고목(수호목 192), 숲의 매·초롱꽃 40, 식충 꽃·포자 버섯 48
- 라이브러리 옆모습 효과 미사용, 전부 위에서 본 모양으로 새로 제작
- 반투명은 `blend`(실제 반투명)만, 바둑판 점무늬 없음 / 넓은 바닥 효과(숲·꽃가루 막)는 투명도 0.07~0.22
- 자홍·분홍 없음(옛 가시꽃 분홍 꽃술 #E88AB8 → 크림·노랑), 순수 흰색·검은색 없음, 불 없음(포자 버섯 = 빛 없는 포자 구름)

## 2. 색 단계 (dru-pal.js)

- 잎 초록 LF: #0c2410 #163d1c #22552a #2e6b34 #45874a #68a862 #a4cf8c
- 나무 갈색 BR: #1e140b #33231a #4f3722 #6b4a2b #8a6440 #ab8458 #cfae80
- 꽃가루 노랑 PL: #4a4418 #8a7f2e #c4b84a #e6d86a #f4ecaa #fbf6d8
- 달빛 크림 MN (만월·야성 3단계 전용, 도적 차가운 은백과 구분): #5a5a44 #9c9a78 #d8d4ac #efeccc #fbf8e6
- 독액 SAP (식충 꽃 전용, 황록): #26340e #3f5a18 #5f8424 #8aac36 #bcd062
- 흙 SOIL: #1c150e #2e2318 #46362a #5e4b38 #7a644c #9a8466
- 겹침 점검: 광전사 붉은 투기·도적 먹색/은백/청록·궁수 밝은 연두와 겹치는 단계 없음 (가장 밝은 잎 #a4cf8c는 잎맥·밝은 면 1칸에만)

## 3. 기술·연성 대응표

키 이름은 제안(통합 대화에서 확정), `d` 접두. 크기 = meta.size(칸), 원점 = meta.origin

| 기술 | 키(제안) | 파일·옵션 | 크기 / 원점 | 길이 | 모양 한 줄 |
| --- | --- | --- | --- | --- | --- |
| 가시 덩굴 (기본) | dvine / dvineB | dru-vine · bear 0/1, R 28 | 72×80 / 36,58 | 0.6 | 흙이 갈라지며 가시 줄기가 나선으로 감아 오르고 끝이 노랗게 찌름 |
| 가시 덩굴 무기 각성 공통 | dvineA / dvineAB | dru-vine · aw 1 | 〃 | 0.6 | 줄기에 잎·꽃망울 추가 |
| 얽는 덩굴 (발현 A) | dtend / dtendB | dru-tendril · len 56, bear | 76×36 / 6,22 | 0.55 | 땅을 기어 옆 적까지 뻗고 끝이 고리로 감김 |
| 가시 창 (발현 B) | dspear / dspearB | dru-spear · bear | 56×76 / 28,62 | 0.6 | 굵은 가시 하나가 곧게 솟아 꿰고 0.45초 뒤 부서짐 |
| 덩굴 덤불 (무기 각성 A) | dbush / dbushB | dru-bush 루프 · R 24, bear | 64×52 / 32,28 | 루프 1.2 | 흔들리는 가시 잔가지·잎 뭉치, 꽃망울 맥박 |
| 가시꽃 (무기 각성 B) | dbloom / dbloomB | dru-bloom · L 72, bear | 168×168 / 84,84 | 0.6 | 크림 꽃이 피고 6방향 가시 줄기가 땅을 따라 뻗음 |
| 곰 전환 내려찍기 | dslam | dru-slam · R 88, k | 200×200 / 100,100 | 0.6 | 앞발 자국 + 바깥으로 눕는 풀결 + 흙덩이·잎 튐 |
| 늑대 전환 포효 | dhowl | dru-howl · R 96, k | 216×216 / 108,108 | 0.55 | 나선 바람 3갈래가 잎을 휘감아 바깥으로 |
| 변신 연출 | dshiftB / dshiftW | dru-shift · to bear/wolf | 96×100 / 48,70 | 0.65 | 잎이 몸을 감아 오르다 노란 빛과 함께 터져 흩날림 |
| 자연의 응답 곰 (원형 150) | dsurge | dru-surge · R 120, arc 0 | 344×344 / 172,172 | 0.65 | 가시 싹이 줄지어 솟는 물결이 바깥으로 |
| 자연의 응답 늑대 (부채꼴 200·100도) | dsurgeF | dru-surge · R 160, arc 100 | 〃 | 0.65 | 같은 물결, 앞쪽 부채꼴 |
| 자연의 응답·숲 분출 맞은 적 | dvineX / dvineXB | dru-vine · big 1, bear | 72×80 | 0.6 | 굵은 덩굴 |
| 수호목 솟음 | drise | dru-rise | 140×100 / 70,52 | 0.7 | 고목 밑동에서 굵은 뿌리가 사방으로 뻗고 흙이 들림 |
| 수호목 가지 내려치기 ×4 | dbranch | dru-branch · R 72 | 184×184 / 92,92 | 0.6 | 가지 그림자가 덮쳐 오다 쾅, 평행 홈 3줄·나무 조각·잎 |
| 수호목 잎 흩뿌림 (회복) | dheal | dru-leafheal | 120×120 / 60,84 | 1.1 | 잎이 나풀나풀 내려앉고 꽃가루 빛이 위로 |
| 만월 시작 | dmoonS | dru-moonfall | 120×200 / 60,160 | 0.75 | 하늘에서 따뜻한 달빛 기둥 → 발밑 달빛 번짐 |
| 만월 유지 8초 | dmoon | dru-moon 루프 | 96×140 / 48,112 | 루프 1.6 | 발밑 달빛 웅덩이·오르는 크림 가루·머리 위 둥근 달 표식 |
| 깊어지는 야성 단계 상승 | dwild2 / dwild3 | dru-wild · lv 2/3 | 88×100 / 44,76 | 0.6 | 갈기 같은 털빛 줄기 + 위로 솟는 갈매기 무늬 (3단계 크림·크게) |
| 숲의 부름 | dgrove | dru-grove 루프 · R 160 | 352×352 / 176,176 | 루프 2 | 둘레 나무 수관 16그루, 안쪽 옅은 그늘·햇빛 얼룩·떨어지는 잎 |
| 앞발 휩쓸기 | dclaw / dclawB, 둘째 dclawS / dclawBS | dru-claw · R 69, arc 110, bear, side ±1 | 168×168 / 84,84 | 0.32 | 발톱 자국 3줄이 부채꼴로 휩씀 (둘째 = side -1 반대 발) |
| 칼잎 (날아감) | dleaf / dleafB | dru-leaf 루프 · bear | 40×24 / 26,12 | 루프 0.2 | 날 선 잎이 돌며 날아감, 잎 잔상 |
| 칼잎 (맞음) | dleafcut / dleafcutB | dru-leafcut · bear | 44×32 / 22,16 | 0.32 | 살짝 휜 초록 선 + 잘린 잎 조각 |
| 매 강하 궤적 | dhawk / dhawkW | dru-hawk 루프 · wide | 96×40 / 80,20 | 루프 0.25 | 갈라지는 바람결 2줄 + 떨어지는 깃털 |
| 매 할퀴기 | drake | dru-rake | 40×36 / 20,18 | 0.35 | 작은 갈고리 자국 V자 2개 + 깃털 |
| 식충 꽃 독액 방울 | dspit / dspitB | dru-spit 루프 · bear | 28×20 / 18,10 | 루프 0.3 | 출렁이는 황록 방울 + 떨어지는 작은 방울 |
| 식충 꽃 바닥 독액 | dpool | dru-pool · R 22 | 64×48 / 32,24 | 1.5 | 튀는 방울 → 웅덩이 거품 → 말라 사라짐 |
| 포자 버섯 | dspore / dsporeN | dru-spore · R 36, cap 1/0 | 104×96 / 52,56 | 0.7 | 갓이 부풀다(0.25초) 펑, 포자 구름·갓 조각 |
| 생명 뿌리 | droot / drootB | dru-root 루프 · len 112, bear | 128×28 / 4,16 | 루프 0.8 | 땅 위 뿌리, 초록 맥박이 적 → 드루이드로 흐름 |
| 초롱꽃 | dpollen | dru-pollen · R 112 | 248×248 / 124,124 | 1.3 | 꽃가루 뭉게구름이 번지고 0.8초 가루가 떠다님 |

## 4. 게임 연결 메모 (통합 대화용)

크기 배율: 게임 반경 ÷ (옵션 반경 × 1.25) = sx·sy (곰 범위 +30%·S.area·야성 배율도 여기에)

| 키 | 발동 위치 (h60-druid.js) | 따라감 | 방향·속도 | 층 | 옛 효과 숨김 |
| --- | --- | --- | --- | --- | --- |
| dvine* | pThorn68 대상 적 발밑 (D.spikes) | e = 대상 적 | 없음 | 위 | thornShape68 (spikes 비-lift) |
| dtend | pThorn68 얽는 덩굴 (spikes.from) | 시작점 고정 | rot = 첫 자리 → 옆 적, sx = 거리 ÷ 70 | 바닥 | spikes.from 곡선 |
| dspear* | pThorn68 가시 창 (spikes.lift) | e = 대상 적 | 없음, 적 그림 0.4초 위로 띄움(게임) | 위 | lift 막대 |
| dbush* | bushTick68 덤불 자리 | 고정 | life 3초 | 바닥 | D.bushes 그리기 |
| dbloom* | 가시꽃 G.later 0.3초 뒤 (D.blooms) | 고정 | rot = a0 | 바닥 | D.blooms 그리기 (분홍 꽃술 포함) |
| dslam | shiftFx68 곰 / 만월 k2 | 고정 | 만월 시작 = sx 1.2·투명도 1 가안 | 바닥 | booms.slam (전환 효과만, 수호목 가지 slam은 dbranch로) |
| dhowl | shiftFx68 늑대 / 만월 k2 | 고정 | 없음 | 바닥 | booms.roar |
| dshift* | formTick68 전환 순간 (shiftFx68 직전) | fol | 전환 순간 재생, 잎이 덮는 0.24초 동안 짐승 그림 반투명 0.4 → 0.24초에 새 형태로 (가안) | 위 | 없음 |
| dsurge / dsurgeF | answer68 | 고정 | 부채꼴 rot = 바라보는 방향 | 바닥 | booms.ring·booms.fan |
| dvineX* | answer68 맞은 적 (spikes.big) | e | 없음 | 위 | thornShape68 big |
| drise | ultTree68 고목 자리 (T.x, T.y) | 고정 | 없음 | 바닥 | 없음 (고목 임시 도형은 GPT 그림 오면 교체) |
| dbranch | treeTick68 가지 대상 (T.hits) | 고정 | rot = 고목 → 대상 | 위 | booms.slam(가지)·T.hits 가지 선 |
| dheal | treeTick68 회복 순간 | fol | 없음 | 위 | D.fx leaf |
| dmoonS | ultMoon68 | 고정 | 없음 | 위 | 없음 |
| dmoon | D.moon > 0 동안 | fol | life = 8초 | 바닥 | beast68 만월 원 |
| dwild2/3 | wildLv68 단계가 오르는 순간 (현재 이벤트 없음 → formTick68에서 단계 비교 추가 필요) | fol | 없음 | 위 | 없음 |
| dgrove | ultForest68 숲 자리 | 고정 | life 8초, 시작 0.4초 sx 0.3→1 | 바닥 | drawD68 forest |
| dclaw* | fSwipe68 sw(side) | 드루이드 위치(발동 순간) | rot = a0, side = ±1 옵션 키 분리 (flip 대신) | 위 | D.swipes |
| dleaf* | fLeaf68 (D.leaves) | 이동: 시작 → 대상 0.22초 | rot = 진행 방향 | 위 | D.leaves |
| dleafcut* | 칼잎 도착 순간 대상 적 | e | rot = 진행 방향 | 위 | 없음 |
| dhawk* | hawkTick68 매 위치 (D.hawks) | 매 좌표 매 프레임 | rot = s.a, 매 그림은 GPT 도트 위에 | 위 | 궤적 선 (매 임시 도형은 GPT 그림 오면 교체) |
| drake | hawkTick68 s.hit 추가 순간 | e | rot = s.a | 위 | 없음 |
| dspit* | flowerTick68 D.spits | 포물선 이동 (높이 18 기존 유지) | rot = 진행 방향 | 위 | spits 원 |
| dpool | spit 도착 (D.pools) | 고정 | sx = s.R ÷ 27.5 | 바닥 | D.pools 타원 |
| dspore / dsporeN | fShroom68 booms.grow 시작 | 고정 | sx = R ÷ 45, 곰 = bear 상태라 sx 큼 | 위 | booms.grow·booms.spore |
| droot* | 생명 뿌리 w.lk 각 적 | 양 끝 매 프레임 (드루이드 → 적) | rot·sx 매 프레임 갱신 | 바닥 | 뿌리 곡선·맥박 원 |
| dpollen | fBellf68 (D.pollens) | 고정 (드루이드 몸 중심) | sx = R ÷ 140 | 위(가루), 막은 투명도 0.07 | D.pollens 그리기 |

- 연성 대상: 화면(+10%) 안 적만 (REWORK_MEETING 1-2) — 매 강하 '가장 먼 적', 포자 버섯 '가장 몰린 곳'도 화면 안에서만 고름
- 반복 공격 r 표시(이펙트 강도 옅게) 대상 가안: dvine*, dclaw*, dleaf*, dleafcut*, dhawk*, drake, dspit*, droot*
- 바닥 층 L 'g': dtend, dbush, dbloom, dslam, dhowl, dsurge, drise, dmoon, dgrove, dpool, droot
- 다 굽기 전에는 기존 임시 도형 유지 (PFX72.on 확인, 기존 방식)

## 5. 판단해서 정한 것 (가안)

- 고리 금지 해석: 포효를 고리 3겹 → 나선 바람, 초롱꽃 꽃가루 고리 → 뭉게구름 앞머리 (기술 설명의 '꽃가루 고리'를 구름 띠로 표현)
- 곰 내려찍기 발자국이 곰 몸 아래 가려짐 → 게임에서 앞쪽(바라보는 방향 10) 이동 검토
- 변신 연출(dshift)은 새로 추가 (기획 문서에는 전환 효과만 있음), 짐승 그림 교체 시점 처리는 4장 메모
- 만월: 달빛 크림 계열 새로 추가(3단계 은빛 늑대와 연결), 시작 순간 '전환 효과 2배'는 기존 dslam·dhowl 재사용
- 깊어지는 야성 단계 상승 효과 새로 추가 (현재 게임에 단계 상승 알림 없음)
- 포자 버섯 갓은 효과 안에 포함(cap 1), GPT 버섯 그림 쓰면 cap 0
- 가시꽃 꽃술 분홍 → 크림 꽃잎·노랑 꽃술 (자홍 금지와 거리)
- 식충 꽃 독액 황록(SAP): 잎 초록과 구분되는 별도 색 1종 추가
- 수치(크기·길이)는 게임 수치 그대로 칸 환산, 시간은 기존 임시 도형 dur 기준

## 6. 실기기에서 볼 것

- 초록 효과가 풀밭 바닥과 묻히는지 (특히 늑대 가시 덩굴·생명 뿌리) → 묻히면 밝은 면 한 단계 올림
- 숲의 부름 수관 16그루가 적 그림을 가리는지, 그늘 투명도
- 초롱꽃 꽃가루 구름이 3초마다 반복될 때 화면이 노랗게 탁해지는지
- 앞발 휩쓸기 2연속·칼잎 3장·매 강하가 겹칠 때 무엇이 발동했는지 구분되는지
- 확인 영상: /tmp 전용(저장 안 함), 20장면·62초, 캐릭터 = 게임 좌표 40 네모
