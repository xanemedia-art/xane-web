import Image from "next/image";
import { Check, Heart, ShieldCheck, Smartphone } from "lucide-react";
import { BrandIcon, type BrandKey } from "@/components/BrandLogo";
import type { ScreenKind } from "@/content/media-groups";

/**
 * White product screens on the black site, one per service. Everything inside a
 * screen is sample content and is captioned as such: no speeds, results, ratings
 * or client names may appear here.
 */

const muted = "text-void/65";
const cell = "rounded-lg border border-void/10 bg-white";

function Screen({
  label,
  title,
  note = "Sample screen",
  children,
}: {
  label: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="w-full">
      <div role="img" aria-label={label} className="rounded-2xl border border-line bg-panel p-3 sm:p-5">
        <div aria-hidden="true" className="overflow-hidden rounded-xl bg-[#f4f4f4] text-void">
          <div className="flex items-center gap-3 border-b border-void/10 bg-white px-4 py-3">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-signal" />
              <span className="size-2.5 rounded-full bg-void/20" />
              <span className="size-2.5 rounded-full bg-void/20" />
            </span>
            <span className={`truncate text-xs ${muted}`}>{title}</span>
          </div>
          <div className="p-4 sm:p-5">{children}</div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-steel">{note}</figcaption>
    </figure>
  );
}

function Tile({ brand, size = 14 }: { brand: BrandKey; size?: number }) {
  return (
    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-void/10 bg-white">
      <BrandIcon brand={brand} size={size} />
    </span>
  );
}

const Row = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`${cell} flex items-center gap-3 px-3 py-2.5 ${className}`}>{children}</div>
);

const Title = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <div className="mb-4">
    <p className="font-display text-lg font-semibold tracking-[-0.02em]">{children}</p>
    {sub && <p className={`mt-0.5 text-xs ${muted}`}>{sub}</p>}
  </div>
);

const Pill = ({ children, tone = "black" }: { children: React.ReactNode; tone?: "black" | "red" | "line" }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
      tone === "black" ? "bg-void text-white" : tone === "red" ? "bg-signal text-void" : "border border-void/20"
    }`}
  >
    {children}
  </span>
);

const Field = ({ label }: { label: string }) => (
  <div className={`${cell} px-3 py-2.5 text-xs ${muted}`}>{label}</div>
);

function Website() {
  return (
    <Screen label="Sample business website on a computer and a phone, with a WhatsApp enquiry button" title="yourbusiness.in">
      <div className="relative overflow-hidden rounded-lg bg-void text-white">
        <Image
          src="/images/clients/kriday-room.jpg"
          alt=""
          width={800}
          height={532}
          sizes="(min-width: 1024px) 560px, 90vw"
          className="aspect-[4/3] w-full object-cover opacity-60 sm:aspect-[16/10]"
        />
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold">Your business</span>
            <span className="hidden gap-4 sm:flex">
              <span>Rooms</span>
              <span>Gallery</span>
              <span>Contact</span>
            </span>
          </div>
          <div className="max-w-[60%]">
            <p className="font-display text-xl font-semibold leading-tight sm:text-3xl">Stay in the hills, booked direct</p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-void">
              <BrandIcon brand="whatsapp" size={12} /> Enquire
            </span>
          </div>
        </div>
      </div>
      <div className="relative z-10 -mt-20 mr-1 ml-auto w-28 rounded-[1.1rem] border-4 border-void bg-white p-1.5 shadow-[0_18px_36px_-14px_rgb(0_0_0/0.6)] sm:-mt-28 sm:mr-3 sm:w-36">
        <Image
          src="/images/clients/kriday-attic.jpg"
          alt=""
          width={280}
          height={186}
          className="aspect-square w-full rounded-lg object-cover"
        />
        <p className="mt-2 px-1 text-xs font-semibold leading-tight">Rooms and dates</p>
        <span className="mt-2 mb-1 flex items-center justify-center gap-1 rounded-full bg-void py-1.5 text-[0.7rem] font-semibold text-white">
          <BrandIcon brand="whatsapp" size={10} monochrome /> Enquire
        </span>
      </div>
    </Screen>
  );
}

function Shop() {
  return (
    <Screen label="Sample online shop with a woollen shawl in the cart and a Razorpay checkout" title="shop.yourbrand.in">
      <div className="grid gap-4 sm:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-auto">
          <Image
            src="/images/services/ecommerce-hero.jpg"
            alt=""
            fill
            sizes="320px"
            className="origin-[72%_62%] scale-[1.9] object-cover object-[72%_60%]"
          />
        </div>
        <div>
          <Title sub="Handwoven, natural dye">Kullu wool shawl</Title>
          <div className="grid gap-2 text-xs">
            <Row className="justify-between"><span>Quantity</span><span className="font-semibold">1</span></Row>
            <Row className="justify-between"><span>Delivery</span><span className="font-semibold">Across India</span></Row>
            <Row><Tile brand="razorpay" /><span>UPI, card or netbanking</span></Row>
          </div>
          <span className="mt-3 block rounded-full bg-void py-2.5 text-center text-xs font-semibold text-white">Pay and place order</span>
        </div>
      </div>
      <Row className="mt-4 text-xs"><Tile brand="whatsapp" /><span>Order update sent to the customer</span><Check className="ml-auto size-4" /></Row>
    </Screen>
  );
}

function Landing() {
  return (
    <Screen label="Sample advert leading to a landing page with one short enquiry form" title="yourbusiness.in/offer">
      <div className="grid items-center gap-4 sm:grid-cols-[0.8fr_1.2fr]">
        <div className={`${cell} p-3`}>
          <div className="flex items-center gap-2 text-xs font-semibold"><Tile brand="meta" /> Your ad</div>
          <div className="mt-3 rounded-md bg-void p-4 font-display text-sm font-semibold leading-snug text-white">Winter batch: admissions open</div>
          <p className={`mt-2 text-xs ${muted}`}>Learn more</p>
        </div>
        <div className={`${cell} p-4`}>
          <Title sub="Same promise as the ad, one thing to do">Winter batch: admissions open</Title>
          <div className="grid gap-2">
            <Field label="Name" />
            <Field label="Phone number" />
            <span className="rounded-full bg-signal py-2.5 text-center text-xs font-semibold text-void">Request a call</span>
          </div>
        </div>
      </div>
    </Screen>
  );
}

function Care() {
  return (
    <Screen label="Sample website care list: backups, updates, security and fixes" title="Website care">
      <Title sub="yourbusiness.in">This month</Title>
      <div className="grid gap-2 text-sm">
        {["Backup saved", "Software updated", "Security certificate valid", "Contact form tested"].map((t) => (
          <Row key={t}><ShieldCheck className="size-4 shrink-0" />{t}<Check className="ml-auto size-4" /></Row>
        ))}
        <Row className="border-signal/60"><span className="size-2.5 shrink-0 rounded-full bg-signal" />Change requested: new opening hours<span className={`ml-auto text-xs ${muted}`}>In progress</span></Row>
      </div>
    </Screen>
  );
}

const stages: [string, [string, BrandKey][]][] = [
  ["New", [["Hotel enquiry", "whatsapp"], ["Bulk order", "meta"]]],
  ["Talking", [["Clinic website", "google"]]],
  ["Quoted", [["Café menu", "instagram"], ["Shop build", "google-maps"]]],
  ["Won", [["School CRM", "whatsapp"]]],
];

function Crm() {
  return (
    <Screen label="Sample CRM board with leads moving from new to won" title="Leads">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="font-display text-lg font-semibold tracking-[-0.02em]">Leads</p>
        <Pill tone="red">Follow up today</Pill>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {stages.map(([stage, leads]) => (
          <div key={stage}>
            <p className={`mb-2 border-b-2 pb-1.5 text-xs font-semibold ${stage === "Won" ? "border-signal" : "border-void/15"}`}>{stage}</p>
            <div className="grid gap-2">
              {leads.map(([name, brand]) => (
                <div key={name} className={`${cell} p-2.5`}>
                  <p className="text-xs font-semibold leading-snug">{name}</p>
                  <span className="mt-2 block"><BrandIcon brand={brand} size={14} /></span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Row className="mt-4 text-xs"><Tile brand="whatsapp" /><span>Reminder: call back about the hotel enquiry</span></Row>
    </Screen>
  );
}

function Data() {
  const rows = [
    ["Customer A", "Kullu", "Merged"],
    ["Customer B", "Manali", "Clean"],
    ["Customer C", "Mandi", "Clean"],
    ["Customer D", "Shimla", "Phone missing"],
  ];
  return (
    <Screen label="Sample customer database with duplicates merged and a missing phone number flagged" title="Customers">
      <Title sub="One record per person, one place to look">Customers</Title>
      <div className={`${cell} overflow-hidden text-xs sm:text-sm`}>
        {[["Name", "Town", "Status"], ...rows].map((r, i) => (
          <div key={r[0]} className={`grid grid-cols-[1.1fr_0.8fr_1fr] gap-2 px-3 py-2.5 ${i ? "border-t border-void/10" : `font-semibold ${muted}`}`}>
            <span>{r[0]}</span>
            <span>{r[1]}</span>
            <span className="flex items-center gap-2">
              {i > 0 && <span className={`size-2 shrink-0 rounded-full ${r[2] === "Phone missing" ? "bg-signal" : "bg-void"}`} />}
              {r[2]}
            </span>
          </div>
        ))}
      </div>
      <Row className="mt-3 text-xs"><Tile brand="google-sheets" /><span>Imported from your old sheets</span><Check className="ml-auto size-4" /></Row>
    </Screen>
  );
}

function App() {
  return (
    <Screen label="Sample staff app on two phones: a task list and a finished job" title="Your team app">
      <div className="grid grid-cols-2 gap-4 px-1 sm:gap-7 sm:px-6">
        <div className="rounded-[1.4rem] border-4 border-void bg-white p-3">
          <p className="font-display text-sm font-semibold">Today</p>
          <div className="mt-3 grid gap-2 text-xs">
            {["Room 4: check-in", "Restock linen", "Fix geyser"].map((t, i) => (
              <div key={t} className="flex items-start gap-2 rounded-lg bg-[#f4f4f4] px-2.5 py-2.5">
                <span className={`mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded border ${i === 0 ? "border-void bg-void text-white" : "border-void/40"}`}>
                  {i === 0 && <Check className="size-2.5" strokeWidth={3} />}
                </span>
                {t}
              </div>
            ))}
          </div>
          <span className="mt-3 block rounded-full bg-signal py-2 text-center text-xs font-semibold text-void">Add task</span>
        </div>
        <div className="mt-8 rounded-[1.4rem] border-4 border-void bg-void p-3 text-white">
          <Smartphone className="size-5" />
          <p className="mt-6 font-display text-base font-semibold leading-tight">Works without signal</p>
          <p className="mt-2 text-xs leading-relaxed text-white/75">Saves on the phone, then syncs when the network returns.</p>
        </div>
      </div>
    </Screen>
  );
}

function Chat() {
  return (
    <Screen label="Sample WhatsApp conversation answered automatically and saved to the CRM" title="WhatsApp Business">
      <div className="grid gap-3 text-sm">
        <p className={`${cell} mr-auto max-w-[82%] rounded-tl-none px-3.5 py-2.5`}>Hi, is a room free next weekend?</p>
        <p className="ml-auto max-w-[82%] rounded-lg rounded-tr-none bg-void px-3.5 py-2.5 text-white">
          Thanks for writing. Which dates, and how many guests? Our team will confirm shortly.
        </p>
        <p className={`${cell} mr-auto max-w-[82%] rounded-tl-none px-3.5 py-2.5`}>Friday to Sunday, two of us</p>
      </div>
      <div className="mt-5 grid gap-2 text-xs sm:grid-cols-3">
        <Row><Check className="size-4 shrink-0" />Saved as a lead</Row>
        <Row><Tile brand="razorpay" />Payment link</Row>
        <Row><Tile brand="google-sheets" />Sheet updated</Row>
      </div>
    </Screen>
  );
}

function Plan() {
  const cols: [string, string[]][] = [
    ["Do first", ["Fix the Google listing", "One enquiry number"]],
    ["Then", ["New website", "Lead tracking"]],
    ["Not yet", ["Mobile app", "Paid ads"]],
  ];
  return (
    <Screen label="Sample plan sorting work into do first, then, and not yet" title="Your plan">
      <Title sub="What to do, in what order, and what to skip">Digital plan</Title>
      <div className="grid gap-4 sm:grid-cols-3">
        {cols.map(([h, items], i) => (
          <div key={h}>
            <p className={`mb-2 border-b-2 pb-1.5 text-sm font-semibold ${i === 0 ? "border-signal" : "border-void/15"}`}>{h}</p>
            <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-1">
              {items.map((t) => (
                <div key={t} className={`${cell} px-3 py-3 ${i === 2 ? muted : "font-medium"}`}>{t}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}

function Search() {
  return (
    <Screen label="Sample Google search showing a business listing with call, directions and website buttons" title="Google Search">
      <div className="flex items-center gap-3 rounded-full border border-void/15 bg-white px-4 py-3 text-sm">
        <BrandIcon brand="google" size={16} />
        <span className="truncate">shops near me in Kullu</span>
      </div>
      <div className={`${cell} mt-4 overflow-hidden`}>
        <div className="relative h-28 bg-[#e6e6e6]">
          <svg viewBox="0 0 400 112" preserveAspectRatio="xMidYMid slice" className="size-full" fill="none">
            <path d="M-10 86C70 70 110 100 190 62S330 40 420 14" stroke="#fff" strokeWidth="13" />
            <path d="M120-10 158 122M270-10 244 122M-10 30 420 74" stroke="#fff" strokeWidth="6" />
            <path d="M206 28c-11 0-19 8-19 19 0 14 19 32 19 32s19-18 19-32c0-11-8-19-19-19Z" fill="var(--p-crimson-500)" />
            <circle cx="206" cy="47" r="7" fill="#fff" />
          </svg>
        </div>
        <div className="p-4">
          <p className="font-display text-lg font-semibold">Your business</p>
          <p className={`mt-0.5 text-xs ${muted}`}>Dhalpur, Kullu. Open now</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
            <span className="rounded-full bg-void py-2 text-white">Call</span>
            <span className="rounded-full border border-void/20 py-2">Directions</span>
            <span className="rounded-full border border-void/20 py-2">Website</span>
          </div>
        </div>
      </div>
    </Screen>
  );
}

function Ads() {
  return (
    <Screen label="Sample Meta advert whose enquiry form goes straight into the CRM and WhatsApp" title="Ad to enquiry">
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
        <div className={`${cell} overflow-hidden`}>
          <div className="flex items-center gap-2 p-3 text-xs font-semibold"><Tile brand="meta" /> Your business</div>
          <Image src="/images/clients/kriday-chai.jpg" alt="" width={420} height={280} className="aspect-[4/3] w-full object-cover" />
          <div className="flex items-center justify-between gap-2 p-3 text-xs"><span className="font-semibold">Mornings in the hills</span><Pill tone="line">Enquire</Pill></div>
        </div>
        <div className="grid content-center gap-2 text-xs">
          <p className="mb-1 font-display text-base font-semibold">What happens next</p>
          <Row><Tile brand="meta" />Form filled in the app</Row>
          <Row><Check className="mx-1.5 size-4 shrink-0" />Lead saved with its ad name</Row>
          <Row><Tile brand="whatsapp" />You get a message</Row>
        </div>
      </div>
    </Screen>
  );
}

function Social() {
  const posts = [
    ["Mon", "/images/clients/kriday-chai.jpg"],
    ["Wed", "/images/clients/kriday-exterior.jpg"],
    ["Fri", "/images/clients/kothi-kathkuni.jpg"],
    ["Sat", "/images/clients/fyra-hotel-aerial.jpg"],
    ["Sun", "/images/clients/kriday-attic.jpg"],
  ];
  return (
    <Screen label="Sample week of planned social media posts" title="Content week">
      <div className="mb-4 flex items-center justify-between"><p className="font-display text-lg font-semibold">This week</p><BrandIcon brand="instagram" size={20} /></div>
      <div className="grid grid-cols-3 gap-2.5 text-xs">
        {posts.map(([day, src]) => (
          <div key={day}>
            <Image src={src} alt="" width={200} height={200} className="aspect-square w-full rounded-lg object-cover" />
            <p className="mt-1.5 font-semibold">{day}</p>
          </div>
        ))}
        <div>
          <div className="flex aspect-square flex-col items-center justify-center gap-2 rounded-lg bg-void p-2 text-center text-white"><Heart className="size-4" />Reply to comments</div>
          <p className="mt-1.5 font-semibold">Daily</p>
        </div>
      </div>
    </Screen>
  );
}

/** Real photographs of a client property, not a mock screen. */
function Shoot() {
  return (
    <figure className="w-full">
      <div className="grid grid-cols-2 gap-3">
        <Image src="/images/clients/kriday-room.jpg" alt="Wood-panelled bedroom at Kriday Villa in warm window light" width={1000} height={665} sizes="(min-width: 1024px) 560px, 90vw" className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover" />
        <Image src="/images/clients/kriday-chai.jpg" alt="Two cups of chai on a tray at Kriday Villa" width={500} height={333} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        <Image src="/images/clients/kriday-attic.jpg" alt="Attic bedroom at Kriday Villa with a forest view" width={500} height={333} className="aspect-[4/3] w-full rounded-2xl object-cover" />
      </div>
      <figcaption className="mt-3 text-xs text-steel">Kriday Villa, Jagatsukh, Manali</figcaption>
    </figure>
  );
}

/** Our own identity: the supplied mark, untouched, with its three colours. */
function Identity() {
  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-2xl border border-line-strong">
        <div className="flex aspect-[16/10] items-center justify-center bg-black p-10">
          <Image src="/images/brand/xane-media-mark.png" alt="Xane Media logo" width={619} height={221} sizes="420px" className="h-auto w-full max-w-[24rem]" />
        </div>
        <div aria-hidden="true" className="grid grid-cols-3 text-xs font-medium">
          <span className="border-t border-line-strong bg-black p-4 text-white">Black</span>
          <span className="bg-white p-4 text-black">White</span>
          <span className="bg-[#ff3131] p-4 text-black">Red</span>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-steel">Our own mark and its three colours</figcaption>
    </figure>
  );
}

const screens: Record<ScreenKind, () => React.ReactElement> = {
  website: Website,
  shop: Shop,
  landing: Landing,
  care: Care,
  crm: Crm,
  data: Data,
  app: App,
  chat: Chat,
  plan: Plan,
  search: Search,
  ads: Ads,
  social: Social,
  shoot: Shoot,
  identity: Identity,
};

export function ServiceScreen({ kind }: { kind: ScreenKind }) {
  const View = screens[kind];
  return <View />;
}

/** Industry and location pages: a real photograph when there is one, else a screen. */
export function PageVisual({ visual }: { visual: { screen: ScreenKind } | { image: string; alt: string } }) {
  if ("screen" in visual) return <ServiceScreen kind={visual.screen} />;
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line-strong">
      <Image src={visual.image} alt={visual.alt} fill loading="eager" sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
    </div>
  );
}
