# 궁수 이펙트 구성 (회차 110 C2, Claude) — 원본만, 게임 미적용

- 원본: `dev/pfx/game/arc-*.js` 24종 + 공용 색 `arc-pal.js` (도적 rog-*.js와 같은 meta + draw 형식, pixelfx @5294518)
- 확인 영상: 대화창 전달만 (저장소 저장 안 함), 1칸 = 3px·월드 1 = 2.4px(효과 1칸 ≈ 월드 1.25) 기준
- 확인: archer.md 1~4장, DESIGN 10장 궁수 3색, DOT_STYLE '이펙트' 장, REWORK_MEETING 1-1 아트·1-2 [한정: 이펙트]·[한정: 궁수], src/h60-archer.js 효과 발동 위치
- 전부 가안 (사용자 실기기 확인 전)

## 1. 기술·연성별 대응표

| 기술 | 효과 파일 (옵션) | 크기(칸) | 지속 | 모양 |
| --- | --- | --- | --- | --- |
| 장궁 화살 (기본·연사·꿰뚫기) | arc-shot (focus 0~3, silver, body, len) | 72×16 | 0.1 루프 | 가는 화살 + 연두 꼬리, 집중 단계마다 꼬리 길어짐·3단계 바람 줄 |
| 꽂힘 (전용·연성 공통) | arc-hit (big) | 28×24 | 0.18 | 흰빛 점 + 뒤로 튀는 연두 조각 3개(big 5개) |
| 움찔 (0.4초) · 우는살 멈칫 (0.2초) | arc-flinch (r) | 64×56 | 0.4 | 적 양옆 떨리는 꺾쇠 2쌍 + 발밑 미끄러진 자국 |
| 집중 (정지 공속) | arc-focus (level 1~3, r) | 72×72 | 0.6 루프 | 발밑 안쪽을 가리키는 깃 표식 2 → 4 → 8개 + 3단계 맥동 |
| 치고 빠지기 강화 첫 발동 | arc-fan (fan 0.25) | 80×64 | 0.22 | 부채꼴 3갈래 섬광 + 급정지 흙먼지 |
| 무기 각성 A 속사 연발 | arc-volley | 72×48 | 0.1 루프 (1.5초) | 은빛 시위 0.1초마다 튕김 + 앞으로 쏟아지는 빛줄, 화살은 arc-shot silver |
| 무기 각성 B 거대 화살 | arc-giant (len 168, w 12) | 196×64 | 0.45 | 굵은 흰빛·연두 줄기 + 양옆 바람 자국(밀쳐냄)·흙먼지 |
| 사냥 개시 쏘아 올림 | arc-up | 40×136 | 0.35 | 화면 위쪽으로 작아지는 화살 + 시위 번쩍임 |
| 사냥 개시 화살 1발 | arc-drop (r 22) | 56×64 | 0.32 | 그림자 좁혀짐 → 꽂힌 화살 깃 십자 + 흙먼지 덩이 6개 |
| 사냥 개시 5초 | arc-hunt | 56×72 | 1.0 루프 | 화살통에서 오르는 연두 깃털 빛 |
| 매의 시선 | arc-gaze | 320×320 | 1.2 | 큰 매 그림자가 화면을 비스듬히 가로지름 + 머리 위 매의 눈빛 |
| 화살 폭풍 | arc-storm | 112×112 | 0.5 루프 (3초) | 바깥으로 뻗는 빛살 12개 회전 + 발밑 흙먼지 소용돌이, 원 선 없음 |
| 초승달촉 화살 | arc-moon (R 20) | 48×64 | 0.3 | 날아온 방향에 가로 걸친 넓은 초승달 칼자국 |
| 사냥칼 비행 | arc-knife | 28×28 | 0.16 루프 | 회전하는 한쪽 날 사냥칼 + 갈색 손잡이 |
| 사냥칼 맞음 | arc-stuck (dy 12) | 40×48 | 0.45 | 상처 선 1줄 + 발밑 바닥에 꽂힌 칼 흐려짐 |
| 매 횃대 세움 | arc-perch | 48×48 | 0.35 | 흙먼지 덩이 + 나무 조각 + 깃털 2개 |
| 매 할퀴기 | arc-claw | 40×40 | 0.25 | 갈고리 발톱 2줄 + 깃 1개 |
| 불화살 폭발 | arc-fire (R 46) | 112×112 | 0.45 | 꽂힌 화살 → 호박빛 꽃잎 불덩이 + 그을음·불티 |
| 미늘 줄화살 줄 | arc-rope (len 112, reel) | 128×24 | 0.25 | 팽팽한 줄 1번 떨림 / reel = 지그재그로 되감김(0.2초) |
| 미늘 파고듦 | arc-bite | 28×24 | 0.25 | 미늘촉이 비틀려 들어감 + 연두 조각 2개 |
| 우는살 비행 | arc-whine (len) | 64×28 | 0.12 루프 | 우는살 통 달린 화살 + 꺾쇠 소리 자국 3개 깜빡임 |
| 우는살 소리 고리 | arc-howl (R 112) | 240×240 | 0.45 | 끊어진 톱니 소리 물결 3겹 + 떨리는 꽂힌 화살 |
| 가시줄 덩굴 뻗음 | arc-lash (len 48) | 64×32 | 0.3 | 꽂힌 적 → 곁의 적까지 휘는 가시 덩굴 1가닥 |
| 가시줄 묶임 | arc-wrap (r) | 64×56 | 0.55 | 발밑을 1.6바퀴 감아 조이는 갈색 덩굴 + 연두 가시 |

- 구분 점검: 고리 모양은 우는살 arc-howl 하나뿐(옛 사냥 개시·매의 시선·횃대 고리 제거), 원형 계열 3개는 모양이 다름 — 집중(끊긴 깃 표식·고정), 묶임(발밑 타원 덩굴·적 1마리), 소리 고리(끊긴 톱니·퍼짐)
- 다른 인물과 구분: 광전사 회오리·도적 통나무(원 궤적) ↔ 화살 폭풍(바깥 빛살), 드루이드 늑대 발톱 3줄 ↔ 매 발톱 2줄 갈고리, 드루이드 땅 덩굴 ↔ 화살에 감아 둔 갈색 덩굴

## 2. 색 단계 (arc-pal.js)

- 연두 LG: #22340f #36561a #577f26 #7aac36 #9bd94a #c2ec84 #e2f6bc (주색 #9BD94A, 짙은 3단은 테두리·그늘만)
- 활 나무 갈색 WD: #20160b #3a2814 #5a3e22 #7a5530 #9c7448 #bf9a6e #dcc39e (보조색 #7A5530, 흙먼지·나무·덩굴·줄)
- 화살 흰빛 AW: #7d8a66 #aab79a #d0dabe #e6eed6 #f2f7e6 (포인트색 #F2F7E6, 촉·번쩍임만)
- 불화살 호박불 EM: #3a2410 #6e3e14 #a86a1e #d89a2e #f2c65a #f8e6a0 (불화살 폭발 전용)
- 자홍·순수 흰색·검은색 없음, 반투명은 실제 반투명(바둑판 점무늬 없음)

## 3. 게임 연결 메모 (통합 대화용: src/pfx72.js 키 + src/h60-archer.js)

- 키 제안: a* 접두 (도적 r*와 같은 방식), entry.js에 arcXxx 24개 import 추가 후 `sh dev/pfx/build.sh`
- 반복 공격 표시(`r: 1`, 이펙트 강도 대상): ashot·ahit·aflinch·aknife·astuck·abite·arope·awhine

| 키(제안) | 모듈·옵션 | 발동 위치 (h60-archer.js) | 따라감 | 방향·속도 | 층 | 옛 효과 숨김 |
| --- | --- | --- | --- | --- | --- | --- |
| ashot0~3 | arcShot focus 0~3 | arrow63 생성 (aBow63·volleyTick63·stormTick63·연성 화살) | vx·vy = pr.vx·vy, life = L/sp | rot = 날아가는 각도, focus = stillBonus63 단계(0 이동·1 ~1초·2 ~2초·3 매의 눈 최대) | 위 | drawArrow63 기본 화살(arrow·long·quick) |
| ashotS | arcShot silver 1 | 무기 각성(w.aw) 화살·속사·폭풍 | 위와 같음 | | 위 | 같음 |
| ahit / ahitB | arcHit (big) | arTick63 맞음(damageEnemy 직전), big = 거대·치고 빠지기 | 아님 | rot = 화살 각도 | 위 | 없음 |
| aflinch | arcFlinch r = e.r/1.25 | onHit 움찔(e.fl63 갱신), 우는살 pass·onEnd stun60 | 적 (e) | 다시 맞으면 같은 적 기존 인스턴스 지우고 새로 | 위 | 없음(기존 피격 반짝임 유지) |
| afocus1~3 | arcFocus level | tick: 정지 중 stillBonus63 비율 1/3·2/3·최대 넘을 때 교체 | 궁수 fol | 움직이면 즉시 끔 | 바닥 | 없음 |
| afan | arcFan | aBow63 hb 분기 | 궁수 fol | rot = a0Of63(tg) | 위 | fx kind 'arc' 2개 |
| avolley | arcVolley | aBow63 속사 연발 시작, life 1.5 | 궁수 fol | rot = 가장 가까운 적 방향 매 프레임 | 위 | 없음 |
| agiant | arcGiant | aBow63 거대 화살 | 아님 | rot = a0, sx = 화면 대각선 ÷ (168×1.25) | 위 | drawArrow63 giant |
| aup / adrop / ahunt | arcUp / arcDrop / arcHunt | ultHunt63 / uLater 각 발 / A.hunt 동안 | 궁수 fol / 아님 / 궁수 fol | adrop s = C.r ÷ (22×1.25) | 위 / 바닥 / 위 | A.lines up, booms rain, fx ring |
| agaze | arcGaze | ultGaze63 | 궁수 fol | s = 화면 폭 ÷ 320칸 기준 맞춤 | 위 | fx ring (follow) |
| astorm | arcStorm | ultStorm63, life 3 | 궁수 fol | | 위 | 없음 |
| amoon | arcMoon | fMoon63 onHit | 아님 | rot = 화살 각도 + π (원점 = 맞은 적) | 위 | booms moon |
| aknife / astuck | arcKnife / arcStuck | fKnife63 발사 / G.later 맞음 | vx·vy / 적 | rot = 날아온 각도 | 위 | knives 그리기 |
| aperch / aclaw | arcPerch / arcClaw | fPerch63 / perchTick63 h.hit | 아님 | aclaw rot = 횃대 → 적 각도 + π | 바닥 / 위 | fx ring, 3줄 할퀸 자국 |
| afire | arcFire | fFire63 onEnd | 아님 | s = R ÷ (46×1.25) | 위 (그을음 바닥 분리 검토) | booms fire |
| arope / areel / abite | arcRope / arcRope reel / arcBite | fBarb63 'tick'·'start' / 되감기 / 'tick' | 궁수 위치에서 / 아님 / 적 | rot = 궁수 → 적, sx = 거리 ÷ (112×1.25) | 위 | lk63 줄 선, lines reel |
| awhine / ahowl | arcWhine / arcHowl | fWhistle63 발사 / onEnd | vx·vy / 아님 | ahowl s = R ÷ (112×1.25) | 위 / 바닥 | drawArrow63 whistle, rings |
| alash / awrap | arcLash / arcWrap | fVine63 onHit (곁 적마다 / 묶인 적마다) | 아님 / 적 | alash rot·sx = 적 → 곁 적 | 위 / 바닥 | F.vines, lines vine |

- 연성 공통: 화면(+10%) 안 적만 노림(REWORK_MEETING 1-2) — 우는살 '가장 먼 적'·불화살 '가장 큰 무리' 검색 범위를 화면 안으로 제한 필요
- 그림 쪽 대상(이펙트 아님): 횃대·매·화살 몸체는 GPT 도트 대상, 그 전까지 drawA63 임시 도형 유지 가능

## 4. 판단해서 정한 것 (가안)

- 집중 표시: 발밑 깃 표식 3단계(고리 대신 끊긴 표식) + 화살 꼬리 길이 — 단계 기준 = 정지 공속 비율 1/3·2/3·최대
- 움찔 표시: 피격 반짝임 대신 양옆 꺾쇠(적 그림을 가리지 않는 바깥), 우는살 멈칫도 같은 상태라 같은 효과
- 불화살 색: 호박·노랑(EM) — 불 개연성 + 광전사 붉은색·화염술사 밝은 주황과 구분, 궁수 연두는 깃·불티 끝만
- 매의 시선: 화면 전체 고리 대신 매 그림자 가로지름(매사냥 개연성)
- 사냥칼·덩굴·미늘 줄·우는살 화살: 옛 임시 도형 대체로 이펙트에 포함 (무기 그림이 따로 생기면 궤적·충격만 남김)
- 사냥 개시 화살비: 하늘 화살 장면은 이 궁극기에만 (archer.md 3장)

## 5. 실기기에서 볼 것

- 화살 꼬리 굵기 1칸이 휴대폰에서 보이는지, 집중 3단계 차이가 체감되는지
- 거대 화살 줄기 밝기(화면 가림 정도), 매의 시선 그림자가 풀밭에서 너무 흐린지
- 움찔 꺾쇠가 적 많을 때 지저분한지 (이펙트 강도 '옅게'에서 끄기 후보)
- 미늘 줄 0.25초 떨림 반복이 거슬리는지
