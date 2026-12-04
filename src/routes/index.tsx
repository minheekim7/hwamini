import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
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
import { useInViewOnce } from "@/hooks/use-in-view";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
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
import groomMessage from "@/assets/handwriting/groom-message.png.asset.json";
import brideMessage from "@/assets/handwriting/bride-message-no-signature.png.asset.json";
import weddingMusic from "@/assets/audio/Dear.mp4.asset.json";
import venueMap from "@/assets/maps/herium-original-map.png.asset.json";
import groomGlyph0 from "@/assets/names/groom-0.png.asset.json";
import groomGlyph1 from "@/assets/names/groom-1.png.asset.json";
import groomGlyph2 from "@/assets/names/groom-2.png.asset.json";
import brideGlyph0 from "@/assets/names/bride-0.png.asset.json";
import brideGlyph1 from "@/assets/names/bride-1.png.asset.json";
import brideGlyph2 from "@/assets/names/bride-2.png.asset.json";
import directionsLabel from "@/assets/names/directions-label.png.asset.json";
import venueNameLabel from "@/assets/names/venue-name-label.png.asset.json";
import addressLabel from "@/assets/names/address-label.png.asset.json";
import accountLabel from "@/assets/names/account-label.png.asset.json";
import type { CarouselApi } from "@/components/ui/carousel";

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
const TMAP_URL = "https://tmap.life/4215b7fb";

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
  const { ref, inView } = useInViewOnce<HTMLDivElement>();
  return <header className="mb-7 text-center"><div ref={ref} aria-hidden="true" className={cn("section-rule mx-auto mb-8 flex w-40 items-center gap-3 text-primary/70", inView && "section-rule--in")}><span className="h-px flex-1 bg-primary/35" /><span className="text-[11px] leading-none">✤</span><span className="h-px flex-1 bg-primary/35" /></div><h2 className="font-typewriter text-2xl lowercase text-foreground">{title}</h2></header>;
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
    <img
      src={venueMap.url}
      alt="더샵 센트럴스타 헤리움웨딩 약도 — 원본 도로와 주변 건물, 전포역 및 범내골역 출구 표시"
      width={719}
      height={495}
      className="h-auto w-full object-contain"
    />
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] p-7 sm:p-10">
      <div aria-hidden="true" className="hero-name-layer pointer-events-none absolute inset-0 overflow-hidden text-hero-name">
        <p className="hero-background-name hero-background-name--groom absolute inset-x-[5%] flex justify-between leading-none">{[groomGlyph0, groomGlyph1, groomGlyph2].map(glyph => <span key={glyph.asset_id} className="hero-name-glyph" style={{ maskImage: `url(${glyph.url})` }} />)}</p>
        <p className="hero-background-name hero-background-name--bride absolute inset-x-[5%] flex justify-between leading-none">{[brideGlyph0, brideGlyph1, brideGlyph2].map(glyph => <span key={glyph.asset_id} className="hero-name-glyph" style={{ maskImage: `url(${glyph.url})` }} />)}</p>
      </div>
      <div className="relative z-10 flex h-[calc(100svh-3.5rem)] flex-col justify-between font-typewriter">
        <div className="flex justify-between text-[10px] uppercase leading-[1.45] text-primary">
          <p>Save Our<br />Date</p><p className="text-right">Herium<br />Busan</p>
        </div>
        <div className="absolute left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
          <p className="mb-3 text-[28px] leading-none text-primary">Jeong ganghwa</p>
          <div className="relative aspect-[813/603] w-[236px]">
            <div className="film-aperture film-aperture--playing absolute inset-x-[1.4%] bottom-[7%] top-[7%] overflow-hidden bg-card">
              <ImageSlot src={IMAGE_SLOTS.hero} label="대표 사진" className="film-photo film-photo-reveal h-full" />
            </div>
            <img src="/film-frame.png?v=2" alt="" className="film-frame film-frame-play pointer-events-none absolute inset-0 z-10 h-full w-full object-fill" />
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
      <div className="mt-7 text-sm"><p><span className="text-muted-foreground">정태호 · 최미영의 아들</span> 정강화</p><p className="mt-2"><span className="text-muted-foreground">김대중 · 김정화의 딸</span> 김민희</p></div>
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
      <p className="text-center text-sm">FEBRUARY 2027</p>
      <p className="mt-2 text-center text-sm">2027년 2월 21일</p>
      <p className="mt-3 text-center text-base text-primary">{WEDDING_TIME_LABEL}</p>
      <div className="mt-8 grid grid-cols-7 gap-y-2 text-center text-xs">
        {["S","M","T","W","T","F","S"].map((day, i) => <span key={`${day}-${i}`} className="text-muted-foreground">{day}</span>)}
        {Array.from({ length: 1 }, (_, i) => <span key={`empty-${i}`} />)}
        {days.map(day => <span key={day} className={cn("relative grid h-8 place-items-center", day === 21 && "font-bold text-primary")}>
          {day === 21 && <svg aria-hidden="true" viewBox="0 0 40 36" className="absolute left-1/2 top-1/2 h-9 w-10 -translate-x-1/2 -translate-y-[46%] rotate-[-4deg] text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M20 32.5C14 28 4.5 21.5 3.6 13.2 2.9 7.4 6.8 3.6 11.4 3.8c4 .2 6.6 3 8.4 6.4 1.9-3.6 4.7-6.4 8.9-6.3 4.6.2 8 4.3 7.3 9.7-1 8-10.4 14.6-16 18.9" stroke="currentColor" strokeOpacity=".8" strokeWidth="1.15" /><path d="M19.6 31.2c-5.2-4-13.8-10-14.4-17.6-.4-5 2.8-8.2 6.6-8 3.6.2 5.8 2.8 7.6 6.2 1.8-3.4 4.4-6 8.4-5.8 3.9.2 6.6 3.7 6 8.2-.9 7-9 12.9-14.4 17.2" stroke="currentColor" strokeOpacity=".4" strokeWidth=".75" strokeDasharray="5 1.4 9 1.2" /></svg>}
          <span className="relative z-10">{day}</span>
        </span>)}
      </div>
      <div className="mt-6 grid grid-cols-4 gap-2 text-center">{["DAY","HOUR","MIN","SEC"].map((label, i) => <div key={label}><p className="text-xl text-primary">{String(values[i]).padStart(2,"0")}</p><p className="text-[10px] text-muted-foreground">{label}</p></div>)}</div>
    </div></section>
  );
}

function AlbumViewer({ start, onClose }: { start: number | null; onClose: () => void }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!api) return;
    const sync = () => setCurrent(api.selectedScrollSnap());
    sync(); api.on("select", sync);
    return () => { api.off("select", sync); };
  }, [api, start]);
  const total = IMAGE_SLOTS.gallery.length;
  return <Dialog open={start !== null} onOpenChange={v => { if (!v) onClose(); }}><DialogContent className="max-w-[440px] border-0 bg-transparent p-2 shadow-none [&>button]:z-20 [&>button]:rounded-none [&>button]:bg-background/75 [&>button]:text-primary"><DialogTitle className="sr-only">사진 크게 보기</DialogTitle>
    {start !== null && <div className="relative px-2 py-4"><Carousel key={start} setApi={setApi} opts={{ startIndex: start, loop: false }}><CarouselContent>{IMAGE_SLOTS.gallery.map((src, i) => <CarouselItem key={src} className="grid place-items-center px-2 pt-5"><figure className={cn("album-viewer-print relative w-[92%] bg-primary-foreground p-3 pb-9", i === current && "album-viewer-print--active")}>
      <div className="relative overflow-hidden bg-secondary/25"><img src={src} alt={`앨범 사진 ${i + 1}`} draggable={false} className={cn("max-h-[72svh] w-full touch-pan-y select-none object-contain", i === current && "album-viewer-photo--active")} /></div>
      <figcaption aria-hidden={i !== current} className="absolute bottom-2 right-3 font-typewriter text-xs text-primary">{i + 1} / {total}</figcaption>
    </figure></CarouselItem>)}</CarouselContent></Carousel></div>}
  </DialogContent></Dialog>;
}

function Album() {
  const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
  const [open, setOpen] = useState<number | null>(null);
  return <section className="overflow-hidden py-12"><div className="px-7"><SectionTitle title="album" /></div>
    <AlbumViewer start={open} onClose={() => setOpen(null)} /><Carousel opts={{ align: "start", loop: false }}><CarouselContent className="ml-1 py-5">{IMAGE_SLOTS.gallery.map((src, i) => <CarouselItem key={src} className="basis-[82%] pl-5"><figure className={cn("polaroid-frame", rotations[i % rotations.length], i % 2 === 1 && "mt-7")}><button type="button" className="plain block w-full cursor-zoom-in" onClick={() => setOpen(i)} aria-label={`앨범 사진 ${i + 1} 크게 보기`}><ImageSlot src={src} label={`앨범 사진 ${i + 1}`} className="aspect-[4/5]" /></button><figcaption className="mt-4 flex items-center justify-between font-typewriter text-[9px] text-primary/65"><span>G &amp; M</span><span>{String(i + 1).padStart(2, "0")}</span></figcaption></figure></CarouselItem>)}</CarouselContent></Carousel></section>;
}

function Location() {
  return <section className="px-7 pb-24"><SectionTitle title="location" /><p className="-mt-4 mb-6 flex justify-center text-primary"><span role="img" aria-label="오시는 길" className="block h-6 aspect-[162/57] bg-current" style={{ maskImage: `url(${directionsLabel.url})`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }} /></p>
    {MAP_EMBED_URL ? <div className="aspect-[16/10] w-full overflow-hidden border border-primary/20"><iframe src={MAP_EMBED_URL} title="예식장 약도" loading="lazy" allowFullScreen className="h-full w-full touch-pan-x touch-pan-y" style={{ border: 0 }} /></div> : <VenueMap />}
    <div className="mt-7 flex flex-col items-center text-center"><p role="img" aria-label="서면 헤리움웨딩홀" className="block h-[1.625rem] w-full bg-foreground" style={{ maskImage: `url(${venueNameLabel.url})`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }} /><p role="img" aria-label="부산 부산진구 중앙대로666번길 50" className="mt-2.5 block h-[1.2rem] w-full bg-foreground" style={{ maskImage: `url(${addressLabel.url})`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }} /><button type="button" className="plain mt-3 inline-flex items-center gap-1.5 text-xs text-primary" onClick={async () => { await navigator.clipboard.writeText("부산 부산진구 중앙대로666번길 50"); toast("주소를 복사했어요."); }}><Copy className="size-3.5" />주소 복사</button></div>
    <div className="mt-5 grid grid-cols-3 gap-2 [&_button]:px-1 [&_button]:text-xs"><Button type="button" onClick={() => window.open(KAKAO_MAP_URL, "_blank", "noopener,noreferrer")}><MapPin />카카오 길찾기</Button><Button type="button" onClick={() => window.open(NAVER_MAP_URL, "_blank", "noopener,noreferrer")}><MapPin />네이버 길찾기</Button><Button type="button" onClick={() => window.open(TMAP_URL, "_blank", "noopener,noreferrer")}><MapPin />TMAP 길찾기</Button></div>
    <div className="mt-6 space-y-2 border-t border-border pt-5 text-xs leading-5">
      <div className="grid grid-cols-[4.5rem_1fr] gap-3"><span className="font-mono text-primary">PARKING</span><p>건물 내 지하주차장 이용 / 하객 2시간 가능</p></div>
      <div className="grid grid-cols-[4.5rem_1fr] gap-3"><span className="font-mono text-primary">SUBWAY</span><div><p>1호선 범내골역 8번 출구에서 도보 5분</p><p>2호선 전포역 1·3번 출구에서 도보 7분</p></div></div>
    </div>
  </section>;
}

function Notice() {
  return <section className="px-7 pb-24 text-center"><SectionTitle title="information" /><div className="mx-auto mt-10 flex h-28 flex-col items-center text-primary"><span className="text-3xl leading-none">✤</span><span className="h-20 w-px bg-primary/60" /></div><div className="mx-auto mt-10 max-w-xs break-keep text-[14px] leading-8 text-foreground/85"><p>우리의 새로운 계절이 시작되는 날,<br />소중한 분들과 그 순간을 함께하고 싶습니다.</p><p className="mt-8">바쁜 걸음에도 찾아와 주시는 마음,<br />오래도록 감사히 간직하겠습니다.</p></div></section>;
}

function Account() {
  const copy = async () => { await navigator.clipboard.writeText("〈은행명〉 〈계좌번호〉"); toast("계좌번호를 복사했어요."); };
  return <section className="px-7 pb-24"><SectionTitle title="account" /><p className="-mt-4 mb-6 flex justify-center text-primary"><span role="img" aria-label="마음 전하실 곳" className="block h-6 aspect-[833/174] bg-current" style={{ maskImage: `url(${accountLabel.url})`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }} /></p><p className="mx-auto mb-8 max-w-xs break-keep text-center text-[14px] leading-8 text-foreground/85">참석이 어려우신 분들을 위해 비대면으로나마<br />마음을 전하실 수 있도록 안내드립니다.<br />보내주신 마음 소중히 간직하겠습니다.</p><Accordion type="single" collapsible>{["신랑측 계좌번호", "신부측 계좌번호"].map((title, i) => <AccordionItem key={title} value={`account-${i}`} className="border-0"><AccordionTrigger className="px-4">{title}</AccordionTrigger><AccordionContent className="px-4"><div className="flex items-center justify-between gap-6 py-4"><div className="text-xs"><p>〈은행명〉 〈계좌번호〉</p><p className="mt-1 text-muted-foreground">예금주 〈이름〉</p></div><Button type="button" variant="ghost" size="icon" onClick={copy} aria-label="계좌번호 복사"><Copy /></Button></div></AccordionContent></AccordionItem>)}</Accordion></section>;
}

function FinalMessage() {
  return (
    <section className="w-full pb-24">
      <div className="final-message relative aspect-[3/4] w-full overflow-hidden bg-paper">
        <div className="absolute inset-x-0 top-0 h-[111.111%]">
          <img src={finalMessagePhoto.url} alt="나란히 앉아 손을 맞잡은 정강화와 김민희" className="h-full w-full object-cover object-top opacity-55" />
          <div className="absolute inset-0 bg-wash" />
        </div>
        <div className="absolute inset-x-0 top-[22%] z-10 flex flex-col items-center gap-24">
          <img src={groomMessage.url} alt="민희를 만난 건 제 삶의 가장 큰 행운입니다." className="w-[86%] -rotate-1 object-contain" />
          <img src={brideMessage.url} alt="강화와 함께 사랑도 행복도 매일매일 강화하겠습니다!" className="w-[84%] rotate-1 object-contain" />
        </div>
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
  return <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground antialiased [&_button]:!rounded-none [&_button]:!text-primary [&_button]:!shadow-none [&_button:not(.plain)]:!border [&_button:not(.plain)]:!border-primary [&_button:not(.plain)]:!bg-white/20">
    <img src="/paper-texture.jpg?v=2" alt="" className="pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover" onError={event => { event.currentTarget.hidden = true; }} /><div className="pointer-events-none fixed inset-0 -z-[5] bg-wash" />
    <div className="relative mx-auto min-h-screen max-w-[480px] overflow-hidden border-x border-primary/10 bg-background/35 shadow-[0_0_60px_color-mix(in_oklab,var(--foreground)_8%,transparent)]">
      <Hero /><InvitationText /><TheDay /><Album /><Location /><Notice /><Account /><FinalMessage /><Footer />
    </div>
  </main>;
}