import { ArrowUp, ArrowUpRight } from "lucide-react";
import Hero from "@/sections/Hero";
import Architecture from "@/sections/Architecture";
import Work from "@/sections/Work";
import Navigation from "@/ui/Navigation";
import { profile, principles, experience, stack } from "@/content/profile";
export default function Home() {
  return (
    <div id="home">
      <a className="skip" href="#main">
        Skip navigation
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Architecture />
        <Work />
        <section className="thinking chapter">
          <div>
            <p className="label">How I think</p>
            <h2>
              The decisions
              <br />
              <em>behind the code.</em>
            </h2>
          </div>
          <ol>
            {principles.map(([title, body], i) => (
              <li key={title}>
                <small>0{i + 1}</small>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section id="experience" className="chapter record">
          <div className="sectionTitle">
            <h2>
              Experience <em>&amp; toolkit.</em>
            </h2>
            <a href={profile.resume} className="textLink">
              View resume <ArrowUpRight />
            </a>
          </div>
          <div className="columns">
            <div>
              <h3>{profile.name}</h3>
              {experience.map(([label, name, details]) => (
                <div key={label} className="entry">
                  <small>{label}</small>
                  <h4>{name}</h4>
                  {details && <p>{details}</p>}
                </div>
              ))}
            </div>
            <div id="stack">
              <h3>Technical toolkit</h3>
              <dl>
                {stack.map(([label, tools]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{tools}</dd>
                  </div>
                ))}
              </dl>
              <p className="learning">
                Currently studying distributed systems and cloud-native
                development.
              </p>
            </div>
          </div>
        </section>
        <section className="chapter contact" id="contact">
          <p className="label">The next chapter</p>
          <h2>
            Good systems begin
            <br />
            <em>
              with good questions<span>.</span>
            </em>
          </h2>
          <div className="closing">
            <p>{profile.contact}</p>
            <div>
              <a href={"mailto:" + profile.email} className="email">
                {profile.email} <ArrowUpRight />
              </a>
              <div className="links">
                {[
                  ["GitHub", profile.github],
                  ["LinkedIn", profile.linkedin],
                  ["Resume", profile.resume],
                ].map(([label, url]) => (
                  <a key={label} href={url}>
                    {label}
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <span>{profile.name} / Software Engineer</span>
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </div>
  );
}
