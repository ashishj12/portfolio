import SectionLink from "@/ui/SectionLink";
import Headline from "@/ui/Headline";
import Orrery from "@/ui/Orrery";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
export default function Hero() {
  return (
    <section className="intro" aria-label="Introduction">
      <div className="lead">
        <p className="role">
          {profile.role} <span>/</span> {profile.specialty}
        </p>
        <Headline />
        <p className="summary">{profile.summary}</p>
        <div className="links">
          <SectionLink href="/work">
            Selected work <ArrowDown />
          </SectionLink>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer">
            Resume <ArrowUpRight />
          </a>
          <a href={profile.github}>
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="print">
        <Orrery />
      </div>
      <SectionLink href="/about" className="scroll">
        <ArrowDown />
        Scroll to explore
      </SectionLink>
    </section>
  );
}
