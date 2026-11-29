# 사령술사 이펙트 구성 (회차 110, Claude · 게임 적용 전 원본)

- 원본: `dev/pfx/game/nec-*.js` 23종 + 공용 색 `nec-pal.js` (도적 rog-*.js와 같은 meta + draw 형식, pixelfx @5294518)
- 확인: docs/characters/necromancer.md 1~5장, DESIGN 10장 사령술사 3색, DOT_STYLE '이펙트' 장, REWORK_MEETING 1-1·1-2 [한정: 이펙트], src/h60-necromancer.js 효과 목록
- 상태: 전부 가안 (실기기 확인 전), 게임 연결은 통합 대화에서 진행
- 점검: pixelfx `tools/check.mjs` 23종 통과 (nec-pal은 meta 없는 공용 파일이라 제외 대상)

## 1. 색 단계 (nec-pal.js)

| 이름 | 용도 | hex (짙음 → 밝음) |
| --- | --- | --- |
| NV 보라 | 몸통·연기·안개 (주색 #5B2A86 계열) | #140c22 #1f1430 #2e1c48 #43276a #5b2a86 #7444a6 #9168c4 |
| SC 영혼 청백 | 핵심부·날 끝·빛 (포인트 #9FE3FF) | #163447 #255f7e #3e8fb8 #6cc0e8 #9fe3ff #c6f0ff #e4f8ff |
| AS 잿빛 | 죽음의 물건 전용 (망자의 손·묘비 흙·낡은 종·봉혼 창살) | #24212c #36323f #4b4656 #625c70 #7e778c #a19bb0 #c4bfd2 |

- 순수 흰색·검은색 없음, 보라는 청보라 쪽(색상 260~272도)으로 자홍과 거리 둠
- 다른 인물과 구분: 광전사 붉은 투기 없음 / 도적 먹색·은백·청록 #2fc4b2 없음 (영혼 청백은 더 파랗고 밝음)
- 반투명은 실제 반투명(`px`·`area`·`disc`), 바둑판 점무늬 없음

## 2. 기술·연성별 대응표

- 크기 = 칸(효과 1칸 ≈ 월드 1.25), 키 = src/pfx72.js SPEC에 넣을 때 제안 이름(n*), 층 g = 바닥 층(적·캐릭터 아래)

| 기술 | 키(제안) | 파일·옵션 | 크기 | 지속 | 모양 |
| --- | --- | --- | --- | --- | --- |
| 영혼 떨어짐 | nsoul | nec-souldrop | 28×44 | 0.45 | 처치 자리 청백 불꽃이 솟았다 내려앉음 |
| 망령 소환 | nrise | nec-rise | 64×76 | 0.7 | 등불에서 나선 연기 3가닥 → 두건 모양 |
| 망령 할퀴기 | nswipe | nec-swipe | 36×32 | 0.25 | 휘어진 반투명 한 줄 + 꼬리 안개 |
| 작은 망령 쪼기 (각성 A) | npeck | nec-swipe {small:1} | 36×32 | 0.25 | 짧은 찌름 + 점 2개 |
| 영혼 등불 줄기 (기본·흡혼) | nbeam | nec-beam {len} 루프 | 152×30 | 0.6 루프 | 꼬인 보라 두 가닥 + 청백 영혼 덩이가 등불로 |
| 귀속 중 줄기 | nbeamB | nec-beam {thick:1.5} | 152×30 | 루프 | 같은 줄기 굵게 |
| 무기 각성 A 봉혼 | nmaw / nmawL | nec-maw {radius:13} / {radius:6} | 56×48 | 0.8 | 적 발밑에 등불 창(팔각·창살 3줄) 구멍, 테두리 불빛 혀 → 닫힘 → 불씨 꺼짐 |
| 무기 각성 B 폭혼 | nburst | nec-burst {radius:48, grow:1.2} | 120×116 | 1.6 | 1.2초 맥박치며 부풂 → 눈물방울 조각 12개 방사 |
| 궁극기 거대 망령 등장 | ngiant | nec-giant | 104×100 | 1.0 | 등불 뚜껑 열림 → 연기 흐름 → 망령 자리 큰 덩이 |
| 거대 망령 복귀 | ngiantB | nec-giant {back:1} | 104×100 | 1.0 | 거꾸로 등불로 돌아감 |
| 거대 망령 낫 | nscythe | nec-scythe {radius:104, w:20} | 124×224 | 0.4 | 앞쪽 반원 굵은 안개 초승달, 바깥 날만 청백 |
| 강한 망령 휘두르기 (각성 B) | nscytheS | nec-scythe {radius:40, w:9} | 124×224 | 0.4 | 같은 낫 궤적 작게 |
| 영혼 방출 시작 (각성 A 궁극기) | nspill | nec-spill | 84×84 | 0.6 | 뚜껑이 튀며 작은 영혼 12개 분수 |
| 영혼 방출 작은 영혼 | nmote | nec-mote 루프 | 26×14 | 0.3 루프 | 청백 머리 + 흔들리는 보라 꼬리 |
| 영혼 방출 닿음 | nmoteHit | nec-burst {radius:14, grow:0} | 120×116 | 1.6 (조각은 약 1초에 사라짐) | 작은 조각 방사 (가안) |
| 귀속 시작 (각성 B 궁극기) | nbind | nec-bind {n, d, ang} | 120×116 | 0.7 | 망령들이 줄에 감겨 오그라들며 등불로 → 번쩍 |
| 귀속 강화 중 | naura | nec-aura 루프 | 60×40 | 1.2 루프 | 발밑 보라 안개 + 영혼 불꽃 3개가 낮게 돎 |
| 넋 먹는 칼날 | neat | nec-sweep {radius:69, arc} | 150×150 | 0.3 | 보라 부채 궤적 + 바깥 날로 흐르는 청백 줄무늬 |
| 넋 먹는 칼날 벤 적 | nsip | nec-sip | 48×28 | 0.35 | 적 몸에서 청백 김이 뜯겨 칼날 쪽으로 |
| 넋 가르기 첫 긋기 | nrend | nec-rend | 48×32 | 0.32 | 보라 몸통 + 청백 날 테 짧은 칼자국 |
| 넋 가르기 넋 긋기 | nrendG | nec-rend {ghost:1} | 48×32 | 0.32 | 같은 자리 반투명 이중 자국 + 틈에서 안개 |
| 꿰뚫는 혼살 | narrow | nec-arrow 루프 | 52×16 | 0.3 루프 | 반투명 화살 + 안개 깃 + 긴 꼬리 |
| 혼살 지나간 적 | nshiver | nec-shiver {radius} | 36×36 | 0.4 | 적 몸 위 청백 물결 줄 3개 |
| 묘비 세움 | ngrave | nec-grave | 56×36 | 0.45 | 땅 파임 + 잿빛 흙먼지 + 밑동 청백 스밈 |
| 묘비 망령 일어남 | nriseG | nec-rise {ground:1} | 64×76 | 0.7 | 땅 흙빛 얼룩·틈에서 나선 연기 |
| 도깨비불 | nwisp | nec-wisp 루프 | 30×38 | 0.5 루프 | 화염구 모양 푸른 불꽃 + 떨어지는 불티 |
| 도깨비불 폭발 | nwboom | nec-wispboom {radius:44} | 104×104 | 0.45 | 푸른 불꽃 혀 12갈래가 피고 위로 말림 |
| 조종 | nbell | nec-bell {radius:112} | 240×230 | 0.9 | 머리 위 낡은 종 흔들림 '뎅' + 금 간 울림 조각 3겹 |
| 조종 망령 울부짖음 | nhowl | nec-howl {radius:48} | 108×108 | 0.45 | 지그재그 외침 줄기 8갈래 + 끝 안개 |
| 망자의 손 | nhand | nec-hands {radius, hold:0.5} | 64×56 | 0.65 | 땅구멍 3곳에서 잿빛 손이 솟아 발목을 쥠 + 청백 흡수 |

- 고리·원형 반복 방지: 둘레 표시는 조종(끊긴 울림 조각)만, 나머지는 나선·조각·불꽃 혀·줄기·궤적으로 구분
- 폭혼(눈물방울 조각이 꽂힘) / 도깨비불 폭발(불꽃 혀가 피어 말림) / 울부짖음(가는 지그재그 줄기) 모양 구분

## 3. 게임 연결 메모 (통합 대화용, src/h60-necromancer.js 기준)

| 키 | 발동 위치 (h60 함수) | 원점 | 따라감 | 방향·크기 | 층 | 옛 효과 숨김 대상 |
| --- | --- | --- | --- | --- | --- | --- |
| nsoul | dropSoul64 | 처치 자리 | 아니오 | — | 위 | 없음 (이후 바닥 영혼 그림 유지) |
| nrise | summon64 | 등불 (p.x+10, p.y-12) | 사령술사 따라감 | — | 위 | summon64 fx ring (follow) |
| nswipe·npeck | allyTick64 공격 (a.R 없음) | 맞은 적 | 아니오 | 각도 = a.face, 작은 망령(kind small)은 npeck | 위 | ghost hitT 3줄 할퀴기 그림 |
| nscytheS | allyTick64 공격 (a.R 있음, 강한 망령) | 망령 자리 | 아니오 | 각도 = a.face | 위 | booms sw 호 |
| nbeam | nLamp64 (lk 대상마다), 0.35초 안 유지 | 등불 | 등불·적 양끝 매 프레임 | 각도 = 등불→적, sx = 거리/136 또는 옵션 len | 위 | effect-art drawBasicBeams 영혼 등불 줄기 (summoner/lamp) |
| nbeamB | 귀속(A.bind > 0) 중 nbeam 대신 | 〃 | 〃 | 〃 | 위 | 〃 |
| nmaw | sealTick64 삼킨 적마다 | 적 발밑 (e.x, e.y+6) | 아니오 | radius = 적 반지름×1.3 | g | links eat 덩이(등불로 날아감) — 끌려 보이므로 숨김 권장 |
| nmawL | sealTick64 구멍 열림 | A.hole (hx, hy) | 사령술사 따라감 | — | 위 | A.hole 검은 타원·호 |
| nburst | onKill 폭혼 bombs push 시점 (1.2초 부풂 포함) | 적 자리 | 아니오 | radius = 60×area×0.8 | 위 | bombs 원·booms soul 원 |
| ngiant / ngiantB | ultGiant64 / giantTick64 끝 | 등불 | 사령술사 따라감 | 망령 자리 옵션 tx·ty | 위 | ultGiant64 fx ring, 끝 links home |
| nscythe | giantTick64 휘두를 때 | 사령술사 | 사령술사 따라감 | 각도 = Gt.a, radius = 130×0.8 | 위 | drawN64 거대 망령 호(sw) |
| nspill | ultRelease64 | 등불 | 사령술사 따라감 | — | 위 | 없음 |
| nmote | relTick64 rel 하나마다 | o.x, o.y | rel 따라감 | 각도 = atan2(vy, vx) | 위 | rel 원 2개 |
| nmoteHit | relTick64 닿음 | 적 | 아니오 | — | 위 | booms soul R 14 |
| nbind | ultBind64 | 등불 | 아니오 | 망령마다 n:1·ang·d (실제 위치) | 위 | links home |
| naura | A.bind > 0 동안 | 사령술사 발밑 | 따라감 | — | g | 귀속 원(arc 20) |
| neat | fEat64 | 사령술사 | 따라감 | 각도 = a0, arc = arc, sx = range/86 | 위 | fx arc (basicArt 대검 그림은 유지) |
| nsip | fEat64 맞은 적마다 | 적 | 아니오 | 각도 = 적→사령술사 | 위 | links blade 덩이 |
| nrend / nrendG | fRend64 첫 긋기 / later 0.2초 | 적 | 적 따라감 | 각도 임의(±0.5) | 위 | cut60 2번 |
| narrow | fPierce64 shoot (n64) | 화살 | 화살 따라감 | 각도 = ang | 위 | 화살 기본 그림 (n64 화살만) |
| nshiver | 혼살 맞은 적 | 적 | 적 따라감 | radius = 적 반지름 | 위 | 없음 |
| ngrave | fTomb64 | 묘비 밑동 | 아니오 | — | g | fx ring c1 |
| nriseG | tombKill64 망령 생성 | 묘비 밑동 | 아니오 | — | 위 | fx ring c3 |
| nwisp | wispTick64 동안 | o.x, o.y | 따라감 | — | 위 | wisps 원·불꽃 |
| nwboom | wispTick64 닿음 | 터진 자리 | 아니오 | radius = o.R×0.8 | 위 | booms wisp 원 |
| nbell | fKnell64 | 사령술사 발밑 (종 = 위 34칸) | 따라감 | radius = R×0.8 | 위 | booms ring bell |
| nhowl | fKnell64 망령마다 | 망령 자리 | 아니오 | radius = wR×0.8 | 위 | booms ring (망령) + a.howl 원 |
| nhand | fHand64 붙잡은 적마다 | 적 몸 | 적 따라감 | radius = 적 반지름, hold = C.root | 위 (손이 적 앞) | A.hands 잿빛 선 |

- 연성 효과(neat·nsip·nrend·narrow·nshiver·ngrave·nwisp·nwboom·nbell·nhowl·nhand)는 화면(+여유 10%) 안 적 대상 기준 (REWORK_MEETING 1-2, 연결 때 발동 조건에 적용)
- 반복 공격 옅게(r) 대상 제안: nbeam·nswipe·npeck·nrend·nmote·narrow (빈도 높음)
- 오래 가는 효과(keep) 제안: nburst(1.6초)·nbell
- '이펙트 강도' 옅게: naura는 0.7 이하로 내리면 거의 안 보이므로 제외 검토

## 4. Claude 판단 사항·가안

- 봉혼: 끌어당김 없이 적 발밑에서 열리는 '등불 창' 모양 구멍 (팔각 테 + 창살 3줄 + 등불 불빛 혀)으로 낡은 등불과 연결, 등불 앞 작은 구멍은 같은 파일 작게
- 소환 고리 → 나선 연기 두건, 묘비 망령도 같은 '일어남' 계열을 땅에서 스미는 판으로 (같은 동작이라 모양 공유, 바닥 얼룩으로 구분)
- 강한 망령 휘두르기 = 거대 망령 낫 궤적 작게 (같은 망령 낫 계열, 가안)
- 망령 할퀴기: 발톱 3줄(드루이드 대표 표현) 대신 휘어진 한 줄
- 조종 울림만 둘레 표시 허용 (반경이 기술 핵심), 끊기고 이지러진 잿빛 조각으로 광전사 고동·도적 파문과 구분
- 영혼 방출 닿음 nmoteHit = nec-burst 작게 (grow 0) — 실기기에서 과하면 생략
- 거대 망령 그림·낫 그림·묘비·망령·등불 그림은 게임 쪽 그대로(이펙트는 궤적·충격만)
- 확인 영상: /tmp 전용 (GitHub 저장 안 함), 18장면 57.6초
