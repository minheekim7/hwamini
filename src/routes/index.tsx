import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Copy,
  ImagePlus,
  Link2,
  MapPin,
  Pause,
  Play,
  Share2,
} from "lucide-react";
import { toast } from "sonner";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { getRequestOrigin } from "@/lib/origin.functions";
import ogImage from "@/assets/og-image.jpg.asset.json";
import heroPhoto from "@/assets/wedding/hero-jeong-minhee.jpeg.asset.json";
import galleryPhoto01 from "@/assets/wedding/gallery-01.jpeg.asset.json";
import galleryPhoto02 from "@/assets/wedding/gallery-02.jpeg.asset.json";
import galleryPhoto03 from "@/assets/wedding/gallery-03.jpeg.asset.json";
import galleryPhoto04 from "@/assets/wedding/gallery-04.jpeg.asset.json";
import galleryPhoto05 from "@/assets/wedding/gallery-05.jpeg.asset.json";
import galleryPhoto06 from "@/assets/wedding/gallery-06.jpeg.asset.json";
import galleryPhoto07 from "@/assets/wedding/gallery-07.jpeg.asset.json";
import galleryPhoto08 from "@/assets/wedding/gallery-08.jpeg.asset.json";
import finalMessagePhoto from "@/assets/wedding/final-message-photo.jpeg.asset.json";
import handwritingLine01 from "@/assets/handwriting/line-01.png";
import handwritingLine02 from "@/assets/handwriting/line-02.png";
import weddingMusic from "@/assets/audio/Dear.mp4.asset.json";
import forestOpeningVideo from "@/assets/opening/forest-window-opening.mov.asset.json";

const WEDDING_DATE = new Date("2027-02-21T14:00:00+09:00");
const WEDDING_TIME_LABEL = "2:00 PM";
const IMAGE_SLOTS = {
  hero: heroPhoto.url,
  gallery: [
    galleryPhoto01.url,
    galleryPhoto02.url,
    galleryPhoto03.url,
    galleryPhoto04.url,
    galleryPhoto05.url,
    galleryPhoto06.url,
    galleryPhoto07.url,
    galleryPhoto08.url,
  ],
};
const PHOTOS_READY = true;
const MAP_EMBED_URL = "";
const KAKAO_MAP_URL = "https://kko.to/VgFo2pUNia";
const NAVER_MAP_URL = "https://naver.me/52a5YRdB";

export const Route = createFileRoute("/")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { title: "정강화 · 김민희 결혼식에 초대합니다" },
      { name: "description", content: "2027년 2월 21일 오후 2시, 서면 헤리움에서 정강화와 김민희의 결혼식이 열립니다." },
      { property: "og:title", content: "강화🤍민희 Happy wedding day" },
      { property: "og:description", content: "2027년 2월 21일 헤리움 웨딩홀" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${loaderData?.origin ?? ""}${ogImage.url}` },
      { property: "og:url", content: `${loaderData?.origin ?? ""}/` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "강화🤍민희 Happy wedding day" },
      { name: "twitter:description", content: "2027년 2월 21일 헤리움 웨딩홀" },
      { name: "twitter:image", content: `${loaderData?.origin ?? ""}${ogImage.url}` },
    ],
  }),
  component: Invitation,
});

function SectionTitle({ title }: { title: string }) {
  return <header className="mb-7 text-center"><h2 className="font-typewriter text-2xl lowercase text-foreground">{title}</h2></header>;
}

function ImageSlot({ src, label, className = "aspect-[4/5]" }: { src: string; label: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!PHOTOS_READY || !src || failed) {
    return (
      <div className={cn("grid w-full place-items-center overflow-hidden border border-dashed border-foreground/20 bg-secondary/50 text-center", className)}>
        <div className="grid place-items-center gap-2 p-4">
          <ImagePlus className="size-5 text-primary" />
          <span className="font-mono text-[10px]">{label}</span>
          {src && <span className="text-[9px] text-muted-foreground">{src.split("/").pop()}</span>}
        </div>
      </div>
    );
  }
  return <img src={src} alt={label} onError={() => setFailed(true)} className={cn("w-full object-cover", className)} />;
}

function VenueMap() {
  return (
    <svg viewBox="0 0 720 450" role="img" aria-labelledby="venue-map-title venue-map-description" className="h-auto w-full text-foreground">
      <title id="venue-map-title">서면 헤리움 약도</title>
      <desc id="venue-map-description">전포역과 범내골역에서 서면 헤리움까지 찾아오는 길</desc>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        <path d="M28 86H346L422 137L672 58" />
        <path d="M28 330H672" />
        <path d="M62 52V330M174 52V330M286 52V330" />
        <path d="M346 86L472 170L672 330" />
        <path d="M422 42L453 96L472 170L505 330" />
        <path d="M346 164H454M346 248H492" />
      </g>
      <g fill="var(--color-background)" stroke="var(--color-primary)" strokeWidth="2">
        <circle cx="346" cy="86" r="34" />
        <circle cx="646" cy="330" r="34" />
        <path d="M288 185h142v94H288z" />
      </g>
      <g fill="currentColor" fontFamily="var(--font-sans)" fontSize="13" textAnchor="middle">
        <text x="346" y="82">2호선</text><text x="346" y="100">전포역</text>
        <text x="303" y="130">3번 출구</text><text x="397" y="130">1번 출구</text>
        <text x="118" y="153">경남공고</text><text x="559" y="157">지오플레이스</text>
        <text x="118" y="253">쥬디스 태화 신관</text><text x="394" y="320">교보생명 · 버스</text>
        <text x="86" y="365">서면로터리</text><text x="477" y="365">S-OIL 주유소</text>
        <text x="646" y="326">1호선</text><text x="646" y="344">범내골역</text>
        <text x="590" y="311">8번 출구</text><text x="565" y="58">황령터널</text>
      </g>
      <g fill="var(--color-primary)" fontFamily="var(--font-sans)" textAnchor="middle">
        <text x="359" y="215" fontSize="13">더샵 센트럴스타 E동 2층</text>
        <text x="359" y="246" fontSize="22" fontWeight="600">헤리움웨딩홀</text>
        <path d="M322 280l7 11h-14zM394 280l7 11h-14z" />
      </g>
    </svg>
  );
}

function Hero({ playFilm }: { playFilm: boolean }) {
  return (
    <section className="relative min-h-[100svh] p-7 sm:p-10">
      <div className="relative z-10 flex h-[calc(100svh-3.5rem)] flex-col justify-between font-typewriter">
        <div className="flex justify-between text-[10px] uppercase leading-[1.45] text-primary">
          <p>Save Our<br />Date</p><p className="text-right">Herium<br />Busan</p>
        </div>
        <div className="absolute left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
          <p className="mb-3 text-[28px] leading-none text-primary">Jeong ganghwa</p>
          <div className="relative aspect-[813/603] w-[236px]">
            <div className={cn("film-aperture absolute inset-x-[1.4%] bottom-[7%] top-[7%] overflow-hidden bg-card", playFilm && "film-aperture--playing")}>
              <ImageSlot src={IMAGE_SLOTS.hero} label="대표 사진" className={cn("film-photo h-full", playFilm && "film-photo-reveal")} />
            </div>
            <img src="/film-frame.png?v=2" alt="" className={cn("film-frame pointer-events-none absolute inset-0 z-10 h-full w-full object-fill", playFilm && "film-frame-play")} />
          </div>
          <p className="mt-3 text-[28px] leading-none text-primary">Kim minhee</p>
        </div>
        <div className="flex items-end justify-between text-[10px] uppercase leading-[1.45] text-primary">
          <p>Feb 21,<br />2027 {WEDDING_TIME_LABEL}</p><p className="text-right">Jeong ganghwa<br />Kim minhee</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-2 z-20 text-center"><ChevronDown className="scroll-bounce mx-auto size-4 text-primary/65" /><span className="sr-only">아래로 스크롤</span></div>
    </section>
  );
}

function ForestOpening({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      onComplete();
      return;
    }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      document.documentElement.style.overflow = previousOverflow;
      setVisible(false);
      onComplete();
    }, 3800);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="forest-opening" aria-hidden="true">
      <div className="forest-opening__light" />
      <div className="forest-opening__panel forest-opening__panel--left">
        <video src={forestOpeningVideo.url} autoPlay muted playsInline preload="auto" className="forest-opening__image forest-opening__image--left" />
        <span className="forest-opening__handle forest-opening__handle--left" />
      </div>
      <div className="forest-opening__panel forest-opening__panel--right">
        <video src={forestOpeningVideo.url} autoPlay muted playsInline preload="auto" className="forest-opening__image forest-opening__image--right" />
        <span className="forest-opening__handle forest-opening__handle--right" />
      </div>
    </div>
  );
}

function InvitationText() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const retry = () => void audio.play().catch(() => undefined);
    void audio.play().catch(() => {
      window.addEventListener("pointerdown", retry, { once: true });
      window.addEventListener("keydown", retry, { once: true });
    });
    return () => { window.removeEventListener("pointerdown", retry); window.removeEventListener("keydown", retry); };
  }, []);
  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => undefined); else audio.pause();
  };
  return (
    <section className="rise relative px-7 pb-24 pt-40 text-center">
      <audio ref={audioRef} loop autoPlay preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src={weddingMusic.url} type="audio/mp4" />
      </audio>
      <Button type="button" variant="ghost" size="icon" className="plain absolute right-7 top-7 z-10 size-10 border-0 bg-transparent p-0 text-primary" onClick={toggleMusic} aria-label={playing ? "배경음악 정지" : "배경음악 재생"}>
        {playing ? <Pause className="size-5 opacity-50" /> : <Play className="size-5 fill-current" />}
      </Button>
      <img src="/asterisk.png?v=2" alt="" className="mx-auto h-8 w-8 object-contain" />
      <div className="mt-7 text-sm"><p><span className="text-muted-foreground">김아빠 · 최엄마의 장남</span> 정강화</p><p className="mt-2"><span className="text-muted-foreground">김대중 · 김정화의 장녀</span> 김민희</p></div>
      <div className="mx-auto mt-12 max-w-xs break-keep text-[14px] leading-7 text-foreground/85">
        <p className="pt-3">함께 숨 쉬는 매 순간이 삶의 이유가 되고,<br />서로를 꼭 안아줄 때 가장 깊은 평화를 느낍니다.</p>
        <p className="pt-7">서로에게 가장 완벽한 안식처가 되어줄 두 사람이<br />평생을 함께 걸어가고자 합니다.</p>
        <p className="pt-7">이 행복한 시작의 자리에<br />소중한 분들을 정중히 초대합니다.</p>
        <p className="pt-12 text-primary">정강화 · 김민희 드림</p>
      </div>
    </section>
  );
}

function TheDay() {
  const initial = Math.max(0, WEDDING_DATE.getTime() - WEDDING_DATE.getTime());
  const [distance, setDistance] = useState(initial);
  useEffect(() => {
    const update = () => setDistance(Math.max(0, WEDDING_DATE.getTime() - Date.now()));
    update(); const timer = window.setInterval(update, 1000); return () => window.clearInterval(timer);
  }, []);
  const values = [Math.floor(distance / 86400000), Math.floor(distance / 3600000) % 24, Math.floor(distance / 60000) % 60, Math.floor(distance / 1000) % 60];
  const days = Array.from({ length: 28 }, (_, index) => index + 1);
  return (
    <section className="bg-white/75 px-7 py-12"><SectionTitle title="the day" /><div className="mx-auto w-[88%] font-typewriter">
      <p className="text-center text-xs">FEBRUARY 2027</p>
      <p className="mt-2 text-center font-sans text-xl font-medium text-primary">2027년 2월</p>
      <p className="mt-3 text-center text-sm text-primary">{WEDDING_TIME_LABEL}</p>
      <div className="mt-8 grid grid-cols-7 gap-y-2 text-center text-[10px]">
        {["S","M","T","W","T","F","S"].map((day, i) => <span key={`${day}-${i}`} className="text-muted-foreground">{day}</span>)}
        {Array.from({ length: 1 }, (_, i) => <span key={`empty-${i}`} />)}
        {days.map(day => <span key={day} className={cn("relative grid h-8 place-items-center", day === 21 && "font-bold text-primary")}>
          {day === 21 && <><span aria-hidden="true" className="absolute left-1/2 top-1/2 h-7 w-8 -translate-x-1/2 -translate-y-1/2 rotate-[-7deg] rounded-[48%] border border-primary/80" /><span aria-hidden="true" className="absolute left-1/2 top-1/2 h-[1.65rem] w-[2.1rem] -translate-x-1/2 -translate-y-1/2 rotate-[5deg] rounded-[46%] border border-primary/45" /></>}
          <span className="relative z-10">{day}</span>
        </span>)}
      </div>
      <div className="mt-6 grid grid-cols-4 gap-2 text-center">{["DAY","HOUR","MIN","SEC"].map((label, i) => <div key={label}><p className="text-lg text-primary">{String(values[i]).padStart(2,"0")}</p><p className="text-[8px] text-muted-foreground">{label}</p></div>)}</div>
    </div></section>
  );
}

function Album() {
  const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
  return <section className="overflow-hidden py-12"><div className="px-7"><SectionTitle title="album" /></div><Carousel opts={{ align: "start", loop: false }}><CarouselContent className="ml-1 py-5">{IMAGE_SLOTS.gallery.map((src, i) => <CarouselItem key={src} className="basis-[82%] pl-5"><figure className={cn("polaroid-frame", rotations[i % rotations.length], i % 2 === 1 && "mt-7")}><ImageSlot src={src} label={`앨범 사진 ${i + 1}`} className="aspect-[4/5]" /><figcaption className="mt-4 flex items-center justify-between font-typewriter text-[9px] text-primary/65"><span>G &amp; M</span><span>{String(i + 1).padStart(2, "0")}</span></figcaption></figure></CarouselItem>)}</CarouselContent></Carousel></section>;
}

function Location() {
  return <section className="px-7 pb-24"><SectionTitle title="location" />
    {MAP_EMBED_URL ? <div className="aspect-[16/10] w-full overflow-hidden border border-primary/20"><iframe src={MAP_EMBED_URL} title="예식장 약도" loading="lazy" allowFullScreen className="h-full w-full touch-pan-x touch-pan-y" style={{ border: 0 }} /></div> : <VenueMap />}
    <div className="mt-5"><p className="font-medium">서면 헤리움</p><p className="mt-1 text-xs leading-5 text-muted-foreground">부산 부산진구 중앙대로666번길 50</p></div>
    <div className="mt-5 grid grid-cols-2 gap-2"><Button type="button" onClick={() => window.open(KAKAO_MAP_URL, "_blank", "noopener,noreferrer")}><MapPin />카카오 길찾기</Button><Button type="button" onClick={() => window.open(NAVER_MAP_URL, "_blank", "noopener,noreferrer")}><MapPin />네이버 길찾기</Button></div>
    <div className="mt-6 space-y-2 border-t border-border pt-5 text-xs leading-5">
      <div className="grid grid-cols-[4.5rem_1fr] gap-3"><span className="font-mono text-primary">PARKING</span><p>건물 내 지하주차장 이용 / 하객 3시간 가능</p></div>
      <div className="grid grid-cols-[4.5rem_1fr] gap-3"><span className="font-mono text-primary">SUBWAY</span><div><p>1호선 범내골역 8번 출구에서 도보 5분</p><p>2호선 전포역 1·3번 출구에서 도보 7분</p></div></div>
    </div>
  </section>;
}

function Notice() {
  return <section className="px-7 pb-24 text-center"><SectionTitle title="notice" /><div className="mx-auto mt-10 flex h-28 flex-col items-center text-primary"><span className="text-3xl leading-none">✤</span><span className="h-20 w-px bg-primary/60" /></div><div className="mx-auto mt-10 max-w-xs break-keep text-[14px] leading-8 text-foreground/85"><p>우리의 새로운 계절이 시작되는 날,<br />소중한 분들과 그 순간을 함께하고 싶습니다.</p><p className="mt-8">바쁜 걸음에도 찾아와 주시는 마음,<br />오래도록 감사히 간직하겠습니다.</p></div></section>;
}

function Account() {
  const copy = async () => { await navigator.clipboard.writeText("〈은행명〉 〈계좌번호〉"); toast("계좌번호를 복사했어요."); };
  return <section className="px-7 pb-24"><SectionTitle title="account" /><Accordion type="single" collapsible>{["신랑측 계좌번호", "신부측 계좌번호"].map((title, i) => <AccordionItem key={title} value={`account-${i}`} className="border-0"><AccordionTrigger className="px-4">{title}</AccordionTrigger><AccordionContent className="px-4"><div className="flex items-center justify-between gap-6 py-4"><div className="text-xs"><p>〈은행명〉 〈계좌번호〉</p><p className="mt-1 text-muted-foreground">예금주 〈이름〉</p></div><Button type="button" variant="ghost" size="icon" onClick={copy} aria-label="계좌번호 복사"><Copy /></Button></div></AccordionContent></AccordionItem>)}</Accordion></section>;
}

function FinalMessage() {
  return (
    <section className="px-7 pb-24">
      <div className="final-message relative mx-auto aspect-[3/4] max-w-sm overflow-hidden bg-paper">
        <img src={finalMessagePhoto.url} alt="나란히 앉아 손을 맞잡은 정강화와 김민희" className="h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-wash" />
        <img src={handwritingLine01} alt="민희와 행복하게 잘 살겠습니다! 아들" className="absolute left-[5%] top-[16%] w-[88%] -rotate-2" />
        <img src={handwritingLine02} alt="축하해주셔서 다들 감사합니다." className="absolute bottom-[16%] right-[3%] w-[88%] rotate-2" />
      </div>
    </section>
  );
}

function Footer() {
  const copyLink = async () => { await navigator.clipboard.writeText(window.location.href); toast("링크를 복사했어요."); };
  const share = async () => { if (navigator.share) await navigator.share({ title: "정강화 · 김민희 결혼식에 초대합니다", url: window.location.href }); else await copyLink(); };
  return <footer className="border-t border-border px-7 py-12"><p className="text-center font-mono text-[10px] text-muted-foreground">SHARE THE INVITATION</p><div className="mt-5 grid grid-cols-2 gap-2"><Button type="button" onClick={() => void share()}><Share2 />공유하기</Button><Button type="button" onClick={() => void copyLink()}><Link2 />링크 복사</Button></div><p className="mt-12 text-center font-mono text-[9px] text-muted-foreground">정강화 · 김민희</p></footer>;
}

function Invitation() {
  const [openingComplete, setOpeningComplete] = useState(false);
  const finishOpening = useCallback(() => setOpeningComplete(true), []);

  return <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground antialiased [&_button]:!rounded-none [&_button]:!text-primary [&_button]:!shadow-none [&_button:not(.plain)]:!border [&_button:not(.plain)]:!border-primary [&_button:not(.plain)]:!bg-white/20">
    <ForestOpening onComplete={finishOpening} />
    <img src="/paper-texture.jpg?v=2" alt="" className="pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover" onError={event => { event.currentTarget.hidden = true; }} /><div className="pointer-events-none fixed inset-0 -z-[5] bg-wash" />
    <div className="relative mx-auto min-h-screen max-w-[480px] overflow-hidden border-x border-primary/10 bg-background/35 shadow-[0_0_60px_color-mix(in_oklab,var(--foreground)_8%,transparent)]">
      <Hero playFilm={openingComplete} /><InvitationText /><TheDay /><Album /><Location /><Notice /><Account /><FinalMessage /><Footer />
    </div>
  </main>;
}