import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MapPin,
  Terminal,
} from "lucide-react";
import { Nav, Social, Work, Chart, Footer } from "./ui";
import Figure from "./figure";
import { cv, study, posts, github } from "./data";
export default function Home() {
  return (
    <div id="top">
      <Nav />
      <main className="wrap">
        <div className="hero">
          <div className="intro">
            <div className="eyebrow">
              <Terminal /> <span>hello, world</span>
              <b />
            </div>
            <h1>
              Abdur
              <br />
              Rahman <em>Ohi.</em>
            </h1>
            <p className="role">Software Developer &amp; ML Researcher</p>
            <p className="lede">
              I build open-source tools and study how computer vision models
              handle real-world images.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <a className="btn" href={cv} download>
                Download CV <Download />
              </a>
            </div>
            <div className="social">
              <Social />
              <span className="divider" />
              <span className="place">
                <MapPin />
                Dhaka, Bangladesh
              </span>
            </div>
          </div>
          <Figure />
        </div>
        <Work />
        <section id="research">
          <h2>
            Research<span>.</span>
          </h2>
          <div className="split">
            <div>
              <div className="meta">
                Computer vision &nbsp; / &nbsp; MSc group study
              </div>
              <h3>What happens when a product photo is blurry?</h3>
              <p>
                We trained EfficientNet-B0 to recognize nine products. Targeted
                augmentation improved accuracy under severe blur by 18.73
                percentage points over basic augmentation, but it didn’t improve
                accuracy on clean images.
              </p>
              <p>
                These are preliminary validation results. We kept 54 test images
                aside for the final evaluation.
              </p>
              <a className="textlink" href={study}>
                Study and methodology <ArrowUpRight />
              </a>
            </div>
            <Chart />
          </div>
          <details>
            <summary>
              Self-supervised learning on Hyper-Kvasir{" "}
              <small>In progress</small>
            </summary>
            <p>
              I’m comparing two ways to learn from endoscopy images. A masked
              autoencoder reconstructs missing image patches, while a
              contrastive objective brings related views closer together. The
              next question is how a joint objective compares with each method
              on its own.
            </p>
          </details>
        </section>
        <section id="writing">
          <h2>
            Writing<span>.</span>
          </h2>
          {posts.map((p) => (
            <a className="post" href={"/writing/" + p.slug + "/"} key={p.slug}>
              <span className="meta">{p.tag}</span>
              <h3>{p.title}</h3>
              <ArrowUpRight />
            </a>
          ))}
        </section>
        <section id="about">
          <h2>
            About me<span>.</span>
          </h2>
          <div className="split">
            <div>
              <p>
                I’m Ohi, a software developer based in Dhaka. I enjoy working on
                the small frustrations that interrupt research, from tracking
                down a citation to getting a figure into a LaTeX document.
              </p>
              <p>
                Those problems became{" "}
                <a href="/projects/ResearchVault/">ResearchVault</a> and{" "}
                <a href="/projects/LaTeXuno/">LaTeXuno</a>. I work mostly with
                Python, PyTorch, TypeScript and React.
              </p>
              <a className="textlink" href={cv} download>
                Download my CV <Download />
              </a>
            </div>
            <div className="timeline">
              <div>
                <small>Oct 2026 — Present</small>
                <h3>MSc in Computer Science and Engineering</h3>
                <p>BRAC University</p>
              </div>
              <div>
                <small>May 2022 — May 2026</small>
                <h3>BSc in Computer Science and Engineering</h3>
                <p>BRAC University</p>
              </div>
              <a className="textlink" href={github}>
                Open-source contributions <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
