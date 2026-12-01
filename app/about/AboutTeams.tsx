import type { Entity } from "@/lib/site-config";
import { ENTITIES } from "@/lib/site-config";
import { EntityLockup } from "@/components/EntityLockup";
import { PersonAvatar } from "@/components/PersonAvatar";

interface Person {
  name: string;
  title: string;
  bio: string;
  meta: string[];
  link?: { label: string; href: string };
  imageSrc?: string;
}

const INDIA_TEAM: Person[] = [
  {
    name: "Alokesh Banerjee",
    title: "Co-Founder & COO",
    bio: "Alokesh has spent three decades building companies, not just running them. He founded Machhli Baba Foods and grew it into a familiar name across Kolkata, and served a term as President of the Calcutta Management Association. At QP Quintet, he runs operations: sourcing, structuring, and making sure the business functions on both sides of the ocean.",
    meta: ["Kolkata, IN", "MBA, IISWBM", "Executive Leadership, IIM Ahmedabad"],
    link: { label: "Check MBF out!", href: "https://machhlibabafries.com/" },
    imageSrc: "/team/alokesh-portrait.jpg",
  },
  {
    name: "Dr. Sareeha Abubaker",
    title: "Co-Founder & CEO",
    bio: "Sareeha is a practising Obstetrician and Gynecologist in Kolkata, consulting at Belle Vue, Woodlands, Motherhood and Medica. She leads QP Quintet alongside her medical practice, bringing the same attentiveness she gives her patients to how the company is run.",
    meta: [
      "Kolkata, IN",
      "Calcutta Medical College",
      "Obstetrics & Gynecology, Medical Oncology",
    ],
    link: {
      label: "Check Dr. Abubaker's website out!",
      href: "https://kolkatagynaecologist.com/",
    },
    imageSrc: "/team/sareeha-portrait.jpeg",
  },
  {
    name: "Sarnaz Abubaker",
    title: "Co-Founder & Chairperson",
    bio: "Sarnaz has spent two decades inside some of India's sharpest financial institutions, building a career on one skill: turning a single relationship into ten. That instinct for partnerships that compound is exactly what she brings to QP Quintet, where she sets the company's direction and leads its expansion into new markets, one durable relationship at a time.",
    meta: [
      "Gurugram, IN",
      "B.Pharm, Jadavpur University",
      "MBA (Finance), IISWBM, Kolkata",
    ],
    imageSrc: "/team/sarnaz-portrait.jpeg",
  },
  {
    name: "Sarveen Abubaker",
    title: "Co-Founder & Director",
    bio: "Sarveen spent 25 years as a journalist, 23 of them at The Telegraph in Kolkata, before two years at Hindustan Times in New Delhi ahead of her retirement in 2019. She holds an MS in Journalism from Columbia University and a BA/MA in English Literature from Presidency College, Calcutta. Based in Kolkata, she brings that same rigor and clarity to how QP Quintet tells its own story.",
    meta: [
      "Kolkata, IN",
      "MS Journalism, Columbia University",
      "BA/MA English Literature, Presidency College",
    ],
    imageSrc: "/team/sarveen-portrait.jpeg",
  },
];

const CANADA_TEAM: Person[] = [
  {
    name: "Sarshad Abubaker",
    title: "Co-Founder & President",
    bio: "Sarshad spent nearly a decade as a software developer at Latitude Geographics / VertiGis, building the flagship product for one of the company's core platforms. He holds a Master's in Computer Science from the University of Victoria and a Master's in IT from De Montfort University, and also founded Grinbuck Technologies. At QP Quintet, he leads the technical and operational build-out of the business.",
    meta: [
      "Victoria, CA",
      "MSc Computer Science, University of Victoria",
      "MSc IT, De Montfort University",
    ],
    link: { label: "Check Grinbuck out!", href: "https://grinbuck.com" },
    imageSrc: "/team/sarshad-portrait.jpeg",
  },
  {
    name: "Kavita Uttam",
    title: "Co-Founder & Director",
    bio: "Kavita built her career in healthcare operations: 17 years across clinical leadership and nuclear medicine safety, work that leaves no room for error. At QP Quintet, she leads research, marketing and client acquisition, and is usually the one turning a new relationship into a working partnership.",
    meta: ["Victoria, CA", "BSc Biology, UBC", "Honours Degree, BCIT"],
    imageSrc: "/team/kavita-portrait.jpeg",
  },
];

/** Small text link to a founder's external site or venture, opened in a new tab. */
function FounderLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="self-start font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent hover:text-accent-deep"
    >
      {label} ↗
    </a>
  );
}

/** One person's row: portrait, then name, title, bio, credential chips and an optional external link. */
function PersonRow({ person }: { person: Person }) {
  return (
    <article className="reveal grid grid-cols-1 items-start gap-8 border-b border-line py-12 md:grid-cols-[240px_1fr] md:gap-12">
      <div className="w-48 md:w-full">
        <PersonAvatar name={person.name} imageSrc={person.imageSrc} />
      </div>
      <div className="flex flex-col gap-4 md:pt-2">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-3xl font-semibold tracking-tight">{person.name}</h3>
          <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent">{person.title}</p>
        </div>
        <p className="max-w-[68ch] text-lg leading-relaxed text-ink-soft">{person.bio}</p>
        <ul className="flex flex-wrap gap-2">
          {person.meta.map((item) => (
            <li
              key={item}
              className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>
        {person.link && <FounderLink label={person.link.label} href={person.link.href} />}
      </div>
    </article>
  );
}

interface WingSectionProps {
  index: string;
  name: string;
  entity: Entity;
  team: Person[];
}

/** A numbered wing header with its entity lockup, followed by one row per person. */
function WingSection({ index, name, entity, team }: WingSectionProps) {
  return (
    <section className="pt-20 md:pt-28">
      <div className="reveal flex flex-wrap items-center justify-between gap-6 border-b-2 border-accent pb-7">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span className="font-mono text-sm text-accent">{index}</span>
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{name}</h2>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-soft">{entity.basedIn}</span>
        </div>
        <EntityLockup entity={entity} className="h-11" />
      </div>
      <div>
        {team.map((person) => (
          <PersonRow key={person.name} person={person} />
        ))}
      </div>
    </section>
  );
}

/** India and Canada wing sections for the About page, each headed by its entity's lockup. */
export function AboutTeams() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24">
      <WingSection index="01" name="India Wing" entity={ENTITIES.india} team={INDIA_TEAM} />
      <WingSection index="02" name="Canada Wing" entity={ENTITIES.canada} team={CANADA_TEAM} />
    </div>
  );
}
