# Our Love Story

한국어 **모바일 청첩장 원페이지**를 만들어줘. 아래 명세를 한 글자도 바꾸지 말고 그대로 구현해. 이미지 생성은 하지 말고, 사진은 나중에 파일만 넣으면 되도록 자리표시자로 처리해줘.

**0. 기술 스택 / 백엔드**

- Lovable Cloud(백엔드) 활성화.
- 테이블 guestbook_messages: id uuid pk default gen_random_uuid(), author text not null check (char_length(author) <= 30), content text not null check (char_length(content) <= 300), color_index int not null check (color_index between 0 and 5), created_at timestamptz not null default now().
    - GRANT SELECT, INSERT ON public.guestbook_messages TO anon, authenticated; GRANT ALL TO service_role;
    - RLS 활성화 + 누구나 SELECT / 누구나 INSERT 정책.
    - ALTER PUBLICATION supabase_realtime ADD TABLE public.guestbook_messages; (방명록 Realtime 즉시 반영)
- 페이지는 라우트 / 하나. <html lang="ko">.
- head: title 모던 모바일 청첩장 템플릿, description 사진과 예식 정보를 추가해 완성하는 공유용 모바일 청첩장입니다., 동일 문구로 og:title/og:description, og:type=website, twitter:card=summary_large_image.

**1. 디자인 토큰 (전역 CSS, 전부 oklch)**

- -radius: 0.125rem; /* 거의 직각 */
- -background: oklch(0.972 0.012 88); /* 밝은 종이 */
- -foreground: oklch(0.255 0.014 55); /* 진한 잉크 브라운 */
- -card: oklch(0.985 0.008 88);
- -primary: oklch(0.405 0.105 18); /* 탁한 버건디 = 유일한 악센트 */
- -primary-foreground: oklch(0.985 0.008 88);
- -secondary/--muted: oklch(0.925 0.015 85);
- -muted-foreground: oklch(0.53 0.025 45);
- -accent: oklch(0.405 0.105 18); /* primary와 동일 */
- -border: oklch(0.405 0.04 35 / 20%);
- -input: oklch(0.405 0.04 35 / 28%);
- -ring: oklch(0.405 0.105 18);
- -ink: oklch(0.255 0.014 55);
- -paper: oklch(0.985 0.008 88);
- -wash: oklch(1 0 0 / 10%); /* 전체 화이트 오버레이 */
- -note-1..6: oklch(1 0 0 / 40%), 50%, 60%, 70%, 80%, 90% /* 포스트잇: 화이트 + 랜덤 투명도 */

폰트 (Google Fonts를 <link>로 로드, CSS @import 금지):

- -font-sans: "Rubik", system-ui, sans-serif /* 본문 한글/기본 */
- -font-mono: "Space Mono", ui-monospace, monospace
- -font-typewriter: "Special Elite", "Courier New", monospace /* 모든 영문 제목·숫자 */
- -font-script: "Pinyon Script", cursive

커스텀 유틸리티:

@keyframes rise { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

@keyframes scroll-bounce { 0%,100%{transform:translateY(0);opacity:.45} 50%{transform:translateY(10px);opacity:1} }

.rise           -> animation: rise 700ms cubic-bezier(.32,.72,0,1) both;

.scroll-bounce  -> animation: scroll-bounce 1.5s ease-in-out infinite;

.font-typewriter / .font-script -> 해당 폰트 패밀리

@media (prefers-reduced-motion: reduce) { .rise,.scroll-bounce { animation:none } }

**사진 필터 금지**: 세피아/흑백/채도 조절 등 어떤 CSS filter도 사진에 적용하지 마. 첨부된 사진은 원본 색감 그대로 보여야 함.

body: background-color: var(--background); color: var(--foreground); font-family: var(--font-sans); letter-spacing: 0; — 다크모드는 쓰지 않음.

**2. 전체 골격**

- <main>: relative isolate min-h-screen overflow-hidden bg-background text-foreground antialiased
    - 추가 전역 버튼 스타일(main에 직접): [&_button]:!rounded-none [&_button:not(.plain)]:!border [&_button:not(.plain)]:!border-primary [&_button:not(.plain)]:!bg-white/20 [&_button]:!text-primary [&_button]:!shadow-none → 모든 클릭 요소는 **직각 + 버건디 1px 테두리 + 화이트 20% 배경 + 그림자 없음**. .plain 클래스가 붙은 버튼은 테두리/배경 없음.
    - shadcn Button variants(default/outline/secondary/ghost)는 모두 bg-transparent text-primary shadow-none hover:bg-transparent hover:text-primary/75로 덮어쓰기.
- 배경: 종이 질감 사진을 <img>로 pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover (없으면 밝은 크림 종이 질감 유지). 그 위에 pointer-events-none fixed inset-0 -z-[5] bg-wash 화이트 10% 오버레이.
- 내용 컨테이너: relative mx-auto min-h-screen max-w-[480px] overflow-hidden border-x border-primary/10 bg-background/35 shadow-[0_0_60px_color-mix(in_oklab,var(--foreground)_8%,transparent)]
- 상수:WEDDING_DATE = new Date("2027-05-15T13:00:00+09:00")
- WEDDING_TIME_LABEL = "1:00 PM" // 히어로 하단 좌측 날짜 뒤에 표시
- IMAGE_SLOTS = { hero:"/hero.jpg", middle:"/middle.jpg",
- gallery:["/gallery-1.jpg","/gallery-2.jpg","/gallery-3.jpg"], map:"/map.jpg" }
- PHOTOS_READY = false
- MAP_EMBED_URL = "" // 네이버/카카오 지도 embed 주소를 넣으면 지도 렌더링
- 
- 공통 ImageSlot(src,label,className="aspect-[4/5]"): PHOTOS_READY가 false거나 로드 실패면 자리표시자 — grid w-full place-items-center border border-dashed border-foreground/20 bg-secondary/50 text-center + lucide ImagePlus(size-5, text-primary) + font-mono text-[10px] 라벨 + text-[9px] text-muted-foreground 파일명. 정상 로드 시 w-full object-cover 이미지(**필터 없음 = 원본 색감**). object-cover + 부모의 overflow-hidden으로 프레임 밖으로 나온 부분은 잘라냄.
- 공통 SectionTitle(title): <header class="mb-7 text-center"><h2 class="font-typewriter text-2xl lowercase text-foreground">. 제목은 **전부 영문 소문자**, 번호 표기 없음.

**3. 섹션 순서와 상세 (위→아래)**

**① 히어로** — relative min-h-[100svh] p-7 sm:p-10, 내부 relative z-10 flex h-[calc(100svh-3.5rem)] flex-col justify-between font-typewriter. 빈티지 레터프레스 카드 구성:

- 상단 좌: Save Our / Date, 상단 우(오른쪽 정렬): 〈예식장〉 / Seoul — 둘 다 text-[10px] uppercase leading-[1.45] text-primary
- 정중앙(absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex w-full flex-col items-center text-center): 〈Groom〉(mb-3 text-[28px] leading-none text-primary) → 필름 네거티브 프레임 사진 → 〈Bride〉(mt-3 동일 스타일)
    - 프레임: relative aspect-[813/603] w-[236px]; 안쪽 사진은 absolute inset-x-[1.4%] bottom-[7%] top-[7%] overflow-hidden bg-card에 hero ImageSlot(h-full) — **어떤 비율의 사진을 넣어도 프레임 안쪽에 꽉 차게 채우고 넘치는 부분은 잘림**(object-cover + overflow-hidden); 그 위에 **검은 35mm 필름 프레임 투명 PNG**를 absolute inset-0 z-10 h-full w-full object-fill로 오버레이
- 하단 좌: May 15, / 2027 1:00 PM (날짜 뒤에 예식 시간을 0:00 PM 형식으로 이어서), 하단 우: 〈Groom〉 / 〈Bride〉 (상단과 동일 타이포)
- 최하단: absolute inset-x-0 bottom-2 z-20 text-center에 lucide ChevronDown scroll-bounce mx-auto size-4 text-primary/65 + sr-only "아래로 스크롤"

**② 초대장** — rise relative px-7 pt-40 pb-24 text-center

- 오른쪽 위 배경음악 버튼: plain absolute right-7 top-7 z-10 size-10 text-primary, lucide Play(size-5 fill-current, 재생중 opacity-50) — **테두리/배경 없는 삼각형만**.
- 배경음악: <audio src="/bgm.mp3" loop autoPlay preload="auto"> — **사이트 진입 시 자동 재생**. 마운트 시 audio.play()를 시도하고, 브라우저가 자동재생을 막으면 첫 pointerdown/keydown에서 한 번 더 재생 시도(이후 리스너 제거). 버튼으로 언제든 정지/재생, onPlay/onPause로 아이콘 상태 동기화.
- 상단 장식: 버건디 단색 **별표(asterisk) 투명 PNG** mx-auto h-8 w-8 object-contain
- mt-7 text-sm: 〈신랑아버지〉 · 〈신랑어머니〉의 장남(muted-foreground) + 〈신랑이름〉 / mt-2 동일 구조로 신부
- 인사문 mx-auto mt-12 max-w-xs space-y-2 break-keep text-[14px] leading-7 text-foreground/85: 힘든 날에도 서로의 손을 놓지 않고 함께 걸어온 길이 저희의 답이었습니다.(pt-3) · 이 행복한 시작의 자리에 / 소중한 분들을 정중히 초대합니다.(pt-3) · 〈신랑이름〉 · 〈신부이름〉 드림(pt-12 text-primary)

**③ 정사각형 이미지** — w-full 섹션에 middle ImageSlot aspect-square w-full (좌우 여백 없이 화면 폭 전체, 원본 색감, 넘치는 부분은 잘림)

**④ the day** — bg-white/75 px-7 py-12, 제목 the day

- mx-auto w-[88%] font-typewriter 안에: MAY 2027(text-center text-xs) → 그 아래 mt-3 text-center text-[11px] text-primary로 **예식 시간 WEDDING_TIME_LABEL**(예: 1:00 PM) 표시 → 달력과는 간격을 넓혀 mt-8로 배치
- 달력 mt-8 grid grid-cols-7 gap-y-2 text-center text-[10px]: 요일 S M T W T F S(muted-foreground) → 빈칸 6개 → 1~31일, 각 칸 grid h-8 place-items-center, **15일만** font-bold text-primary underline decoration-primary underline-offset-4
- 카운트다운 mt-6 grid grid-cols-4 gap-2: DAY/HOUR/MIN/SEC, 값 text-lg text-primary 2자리 zero-pad, 라벨 text-[8px] text-muted-foreground. **테두리·배경 박스 없음.** 1초 간격 갱신(하이드레이션 불일치 방지: 초기값은 예식 시각, 마운트 후 실시간)

**⑤ album** — py-12, 제목만 px-7. shadcn Carousel(align:"start", loop:false), CarouselContent ml-3, 각 아이템 basis-[78%] pl-3에 gallery ImageSlot(기본 4/5 비율, 원본 색감)

**⑥ location** — px-7 pb-24, 제목 location

- 지도 영역: MAP_EMBED_URL이 있으면 **인터랙티브 지도**를 렌더링 — <div class="aspect-[16/10] w-full overflow-hidden border border-primary/20"> 안에 <iframe src={MAP_EMBED_URL} title="예식장 약도" loading="lazy" allowFullScreen class="h-full w-full touch-pan-x touch-pan-y" style="border:0">. 지도 안에서 **드래그 이동·핀치 확대·축소가 그대로 동작**해야 하고, 위에 클릭을 막는 오버레이를 절대 씌우지 마. 값이 비어 있으면 약도 ImageSlot aspect-16/10.
- mt-5: 〈예식장 이름〉(font-medium) + 〈식장 주소〉 / 〈층·홀 정보〉(text-xs leading-5 text-muted-foreground)
- mt-5 grid grid-cols-2 gap-2: MapPin + 카카오 길찾기 / 네이버 길찾기 버튼(각각 링크 추가 안내 토스트)
- mt-6 space-y-4 border-t border-border pt-5 text-xs leading-5: PARKING/TRANSIT 라벨(mr-3 font-mono text-primary) + 안내 자리표시자

**⑦ notice** — px-7 pb-24 text-center, 제목 notice

- 장식: mx-auto mt-10 flex h-28 flex-col items-center text-primary — ✤(text-3xl leading-none) + h-20 w-px bg-primary/60 수직선
- 문구 mx-auto mt-10 max-w-xs break-keep text-[14px] leading-8 text-foreground/85: 축하해 주시는 따뜻한 마음만 / 감사히 받겠습니다. , mt-8 예식장 공간이 협소하여 / 화환은 정중히 사양하오니 / 너그러운 양해 부탁드립니다.

**⑧ account** — px-7 pb-24, 제목 account. shadcn Accordion(single, collapsible), 아이템 2개 신랑측 계좌번호 / 신부측 계좌번호, border-0, 트리거 px-4. 내용 행: flex items-center justify-between gap-6 py-4 — 왼쪽 text-xs에 〈은행명〉 〈계좌번호〉 + 예금주 〈이름〉(muted), 오른쪽 lucide Copy 아이콘 버튼(클립보드 복사 + 성공 토스트). 텍스트와 아이콘이 테두리에 붙지 않게 여유 있게.

**⑨ guestbook** — px-7 pb-24, 제목 guestbook

- 폼 space-y-3: Input(이름, maxLength 30, required), Textarea(축하 메시지를 남겨주세요, maxLength 300, required), 메시지 남기기 버튼 w-full. 제출 시 color_index = Math.floor(Math.random()*6)로 insert, 성공 "축하 메시지를 남겼어요." / 실패 "메시지를 남기지 못했습니다."
- 목록: created_at desc limit 30 + Realtime INSERT 구독으로 즉시 앞에 추가
- 2열 메이슨리 mt-8 columns-2 gap-3; 카드 mb-3 inline-block w-full break-inside-avoid p-4 text-ink shadow-sm + bg-note-{1..6}(color_index) + 회전 index%3 → -1deg / 1deg / 0; 본문 break-words text-xs leading-5, 작성자 mt-3 font-mono text-[9px] text-ink/60 — {author}
- 비어 있으면 mt-8 border border-dashed border-border py-10 text-center text-xs text-muted-foreground "첫 번째 축하 메시지를 남겨주세요."

**⑩ footer** — border-t border-border px-7 py-12

- SHARE THE INVITATION (text-center font-mono text-[10px] text-muted-foreground)
- mt-5 grid grid-cols-2 gap-2: Share2 + 공유하기(Web Share API navigator.share로 카카오톡·문자 등 기기 공유 시트 열기, 미지원 시 링크 복사) / Link2 + 링크 복사
- mt-12 text-center font-mono text-[9px] text-muted-foreground 〈신랑이름〉 · 〈신부이름〉

**4. 절대 규칙**

- 악센트 색은 버건디 oklch(0.405 0.105 18) **하나만**. 다른 색 추가 금지.
- 모든 영문 제목·숫자·모서리 정보는 타자기체(Special Elite), 한글 본문은 Rubik.
- 섹션 제목에 번호(No. 01 등) 표기 금지, 전부 소문자 영문 중앙 정렬 text-2xl.
- 둥근 모서리 금지(radius 0.125rem), 버튼은 직각 + 버건디 테두리 + 화이트 20% 배경.
- 인트로 팝업, RSVP 섹션, 연락처(contact) 섹션, 베뉴 가이드 섹션 **없음**.
- 사진에는 어떤 색 보정 필터도 넣지 말고(원본 색감 유지), 프레임/슬롯을 벗어난 부분만 잘라내기.
- 배경음악은 진입 시 자동 재생(차단 시 첫 터치에 재생), 지도는 iframe으로 이동·확대 가능.
- 실제 사진/이름/주소/계좌는 넣지 말고 〈 〉 각괄호 자리표시자 유지(코드에서는 유니코드 각괄호 U+3008/U+3009 사용 — JSX 파싱 오류 방지).
- 사진은 public/에 hero.jpg, middle.jpg, gallery-1~3.jpg, map.jpg, 음악은 bgm.mp3를 넣으면 자동 표시/재생되도록.
- 필요 에셋 3종: 종이 질감 배경 사진, 검은 35mm 필름 프레임 투명 PNG, 버건디 별표(asterisk) 투명 PNG.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://hwamini.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b580d716-d206-47cf-bea0-d2ede72dceb8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
