import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

const WEDDING_DATE = new Date("2027-05-15T13:00:00+09:00");
const WEDDING_TIME_LABEL = "1:00 PM";
const IMAGE_SLOTS = {
  hero: "/hero.jpg",
  middle: "/middle.jpg",
  gallery: ["/gallery-1.jpg", "/gallery-2.jpg", "/gallery-3.jpg"],
  map: "/map.jpg",
};
const PHOTOS_READY = false;
const MAP_EMBED_URL = "";

type GuestbookMessage = {
  id: string;
  author: string;
  content: string;
  color_index: number;
  created_at: string;
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "모던 모바일 청첩장 템플릿" },
      { name: "description", content: "사진과 예식 정보를 추가해 완성하는 공유용 모바일 청첩장입니다." },
      { property: "og:title", content: "모던 모바일 청첩장 템플릿" },
      { property: "og:description", content: "사진과 예식 정보를 추가해 완성하는 공유용 모바일 청첩장입니다." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

function SectionTitle({ title }: { title: string }) {
  return <header className="mb-7 text-center"><h2 className="font-typewriter text-2xl lowercase text-foreground">{title}</h2></header>;
}

function ImageSlot({ src, label, className = "aspect-[4/5]" }: { src: string; label: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!PHOTOS_READY || failed) {
    return (
      <div className={cn("grid w-full place-items-center overflow-hidden border border-dashed border-foreground/20 bg-secondary/50 text-center", className)}>
        <div className="grid place-items-center gap-2 p-4">
          <ImagePlus className="size-5 text-primary" />
          <span className="font-mono text-[10px]">{label}</span>
          <span className="text-[9px] text-muted-foreground">{src.replace("/", "")}</span>
        </div>
      </div>
    );
  }
  return <img src={src} alt={label} onError={() => setFailed(true)} className={cn("w-full object-cover", className)} />;
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] p-7 sm:p-10">
      <div className="relative z-10 flex h-[calc(100svh-3.5rem)] flex-col justify-between font-typewriter">
        <div className="flex justify-between text-[10px] uppercase leading-[1.45] text-primary">
          <p>Save Our<br />Date</p><p className="text-right">〈예식장〉<br />Seoul</p>
        </div>
        <div className="absolute left-1/2 top-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
          <p className="mb-3 text-[28px] leading-none text-primary">〈Groom〉</p>
          <div className="relative aspect-[813/603] w-[236px]">
            <div className="absolute inset-x-[1.4%] bottom-[7%] top-[7%] overflow-hidden bg-card">
              <ImageSlot src={IMAGE_SLOTS.hero} label="대표 사진" className="h-full" />
            </div>
            <img src="/film-frame.png?v=2" alt="" className="pointer-events-none absolute inset-0 z-10 h-full w-full object-fill" />
          </div>
          <p className="mt-3 text-[28px] leading-none text-primary">〈Bride〉</p>
        </div>
        <div className="flex items-end justify-between text-[10px] uppercase leading-[1.45] text-primary">
          <p>May 15,<br />2027 {WEDDING_TIME_LABEL}</p><p className="text-right">〈Groom〉<br />〈Bride〉</p>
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
      <audio ref={audioRef} src="/bgm.mp3" loop autoPlay preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <Button type="button" variant="ghost" size="icon" className="plain absolute right-7 top-7 z-10 size-10 border-0 bg-transparent p-0 text-primary" onClick={toggleMusic} aria-label={playing ? "배경음악 정지" : "배경음악 재생"}>
        {playing ? <Pause className="size-5 opacity-50" /> : <Play className="size-5 fill-current" />}
      </Button>
      <img src="/asterisk.png?v=2" alt="" className="mx-auto h-8 w-8 object-contain" />
      <div className="mt-7 text-sm"><p><span className="text-muted-foreground">〈신랑아버지〉 · 〈신랑어머니〉의 장남</span> 〈신랑이름〉</p><p className="mt-2"><span className="text-muted-foreground">〈신부아버지〉 · 〈신부어머니〉의 장녀</span> 〈신부이름〉</p></div>
      <div className="mx-auto mt-12 max-w-xs space-y-2 break-keep text-[14px] leading-7 text-foreground/85">
        <p className="pt-3">힘든 날에도 서로의 손을 놓지 않고<br />함께 걸어온 길이 저희의 답이었습니다.</p>
        <p className="pt-3">이 행복한 시작의 자리에<br />소중한 분들을 정중히 초대합니다.</p>
        <p className="pt-12 text-primary">〈신랑이름〉 · 〈신부이름〉 드림</p>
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
  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  return (
    <section className="bg-white/75 px-7 py-12"><SectionTitle title="the day" /><div className="mx-auto w-[88%] font-typewriter">
      <p className="text-center text-xs">MAY 2027</p><p className="mt-3 text-center text-[11px] text-primary">{WEDDING_TIME_LABEL}</p>
      <div className="mt-8 grid grid-cols-7 gap-y-2 text-center text-[10px]">
        {["S","M","T","W","T","F","S"].map((day, i) => <span key={`${day}-${i}`} className="text-muted-foreground">{day}</span>)}
        {Array.from({ length: 6 }, (_, i) => <span key={`empty-${i}`} />)}
        {days.map(day => <span key={day} className={cn("grid h-8 place-items-center", day === 15 && "font-bold text-primary underline decoration-primary underline-offset-4")}>{day}</span>)}
      </div>
      <div className="mt-6 grid grid-cols-4 gap-2 text-center">{["DAY","HOUR","MIN","SEC"].map((label, i) => <div key={label}><p className="text-lg text-primary">{String(values[i]).padStart(2,"0")}</p><p className="text-[8px] text-muted-foreground">{label}</p></div>)}</div>
    </div></section>
  );
}

function Album() {
  return <section className="py-12"><div className="px-7"><SectionTitle title="album" /></div><Carousel opts={{ align: "start", loop: false }}><CarouselContent className="ml-3">{IMAGE_SLOTS.gallery.map((src, i) => <CarouselItem key={src} className="basis-[78%] pl-3"><ImageSlot src={src} label={`앨범 사진 ${i + 1}`} /></CarouselItem>)}</CarouselContent></Carousel></section>;
}

function Location() {
  const linkNotice = () => toast("길찾기 링크를 추가해 주세요.");
  return <section className="px-7 pb-24"><SectionTitle title="location" />
    {MAP_EMBED_URL ? <div className="aspect-[16/10] w-full overflow-hidden border border-primary/20"><iframe src={MAP_EMBED_URL} title="예식장 약도" loading="lazy" allowFullScreen className="h-full w-full touch-pan-x touch-pan-y" style={{ border: 0 }} /></div> : <ImageSlot src={IMAGE_SLOTS.map} label="예식장 약도" className="aspect-[16/10]" />}
    <div className="mt-5"><p className="font-medium">〈예식장 이름〉</p><p className="mt-1 text-xs leading-5 text-muted-foreground">〈식장 주소〉<br />〈층·홀 정보〉</p></div>
    <div className="mt-5 grid grid-cols-2 gap-2"><Button type="button" onClick={linkNotice}><MapPin />카카오 길찾기</Button><Button type="button" onClick={linkNotice}><MapPin />네이버 길찾기</Button></div>
    <div className="mt-6 space-y-4 border-t border-border pt-5 text-xs leading-5"><p><span className="mr-3 font-mono text-primary">PARKING</span>〈주차 안내를 입력해 주세요〉</p><p><span className="mr-3 font-mono text-primary">TRANSIT</span>〈대중교통 안내를 입력해 주세요〉</p></div>
  </section>;
}

function Notice() {
  return <section className="px-7 pb-24 text-center"><SectionTitle title="notice" /><div className="mx-auto mt-10 flex h-28 flex-col items-center text-primary"><span className="text-3xl leading-none">✤</span><span className="h-20 w-px bg-primary/60" /></div><div className="mx-auto mt-10 max-w-xs break-keep text-[14px] leading-8 text-foreground/85"><p>축하해 주시는 따뜻한 마음만<br />감사히 받겠습니다.</p><p className="mt-8">예식장 공간이 협소하여<br />화환은 정중히 사양하오니<br />너그러운 양해 부탁드립니다.</p></div></section>;
}

function Account() {
  const copy = async () => { await navigator.clipboard.writeText("〈은행명〉 〈계좌번호〉"); toast("계좌번호를 복사했어요."); };
  return <section className="px-7 pb-24"><SectionTitle title="account" /><Accordion type="single" collapsible>{["신랑측 계좌번호", "신부측 계좌번호"].map((title, i) => <AccordionItem key={title} value={`account-${i}`} className="border-0"><AccordionTrigger className="px-4">{title}</AccordionTrigger><AccordionContent className="px-4"><div className="flex items-center justify-between gap-6 py-4"><div className="text-xs"><p>〈은행명〉 〈계좌번호〉</p><p className="mt-1 text-muted-foreground">예금주 〈이름〉</p></div><Button type="button" variant="ghost" size="icon" onClick={copy} aria-label="계좌번호 복사"><Copy /></Button></div></AccordionContent></AccordionItem>)}</Accordion></section>;
}

function Guestbook() {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [author, setAuthor] = useState(""); const [content, setContent] = useState(""); const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    void supabase.from("guestbook_messages").select("*").order("created_at", { ascending: false }).limit(30).then(({ data }) => { if (data) setMessages(data); });
    const channel = supabase.channel("guestbook-messages").on("postgres_changes", { event: "INSERT", schema: "public", table: "guestbook_messages" }, payload => setMessages(current => [payload.new as GuestbookMessage, ...current.filter(item => item.id !== payload.new["id"])].slice(0, 30))).subscribe();
    return () => { void supabase.removeChannel(channel); };
  }, []);
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setSubmitting(true);
    const { data, error } = await supabase.from("guestbook_messages").insert({ author: author.trim(), content: content.trim(), color_index: Math.floor(Math.random() * 6) }).select().single();
    setSubmitting(false);
    if (error) { toast("메시지를 남기지 못했습니다."); return; }
    setAuthor(""); setContent(""); setMessages(current => [data, ...current.filter(item => item.id !== data.id)].slice(0, 30)); toast("축하 메시지를 남겼어요.");
  };
  const noteColors = ["bg-note-1", "bg-note-2", "bg-note-3", "bg-note-4", "bg-note-5", "bg-note-6"];
  const rotations = ["-rotate-1", "rotate-1", "rotate-0"];
  return <section className="px-7 pb-24"><SectionTitle title="guestbook" /><form onSubmit={submit} className="space-y-3"><Input value={author} onChange={e => setAuthor(e.target.value)} placeholder="이름" maxLength={30} required /><Textarea value={content} onChange={e => setContent(e.target.value)} placeholder="축하 메시지를 남겨주세요" maxLength={300} required /><Button type="submit" className="w-full" disabled={submitting}>메시지 남기기</Button></form>
    {messages.length ? <div className="mt-8 columns-2 gap-3">{messages.map((message, index) => <article key={message.id} className={cn("mb-3 inline-block w-full break-inside-avoid p-4 text-ink shadow-sm", noteColors[message.color_index], rotations[index % 3])}><p className="break-words text-xs leading-5">{message.content}</p><p className="mt-3 font-mono text-[9px] text-ink/60">— {message.author}</p></article>)}</div> : <div className="mt-8 border border-dashed border-border py-10 text-center text-xs text-muted-foreground">첫 번째 축하 메시지를 남겨주세요.</div>}
  </section>;
}

function Footer() {
  const copyLink = async () => { await navigator.clipboard.writeText(window.location.href); toast("링크를 복사했어요."); };
  const share = async () => { if (navigator.share) await navigator.share({ title: "모던 모바일 청첩장 템플릿", url: window.location.href }); else await copyLink(); };
  return <footer className="border-t border-border px-7 py-12"><p className="text-center font-mono text-[10px] text-muted-foreground">SHARE THE INVITATION</p><div className="mt-5 grid grid-cols-2 gap-2"><Button type="button" onClick={() => void share()}><Share2 />공유하기</Button><Button type="button" onClick={() => void copyLink()}><Link2 />링크 복사</Button></div><p className="mt-12 text-center font-mono text-[9px] text-muted-foreground">〈신랑이름〉 · 〈신부이름〉</p></footer>;
}

function Invitation() {
  return <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground antialiased [&_button]:!rounded-none [&_button]:!text-primary [&_button]:!shadow-none [&_button:not(.plain)]:!border [&_button:not(.plain)]:!border-primary [&_button:not(.plain)]:!bg-white/20">
    <img src="/paper-texture.jpg?v=2" alt="" className="pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover" onError={event => { event.currentTarget.hidden = true; }} /><div className="pointer-events-none fixed inset-0 -z-[5] bg-wash" />
    <div className="relative mx-auto min-h-screen max-w-[480px] overflow-hidden border-x border-primary/10 bg-background/35 shadow-[0_0_60px_color-mix(in_oklab,var(--foreground)_8%,transparent)]">
      <Hero /><InvitationText /><section className="w-full"><ImageSlot src={IMAGE_SLOTS.middle} label="중간 사진" className="aspect-square" /></section><TheDay /><Album /><Location /><Notice /><Account /><Guestbook /><Footer />
    </div>
  </main>;
}