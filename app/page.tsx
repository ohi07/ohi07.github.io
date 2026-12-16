import { ArrowDown, ArrowUpRight, Download, ArrowRight } from "lucide-react";
import { Nav, Social, Work, Chart, ThesisChart, Footer } from "./ui";
import Figure from "./figure";
import { cv, study, posts, github, thesisTitle, thesisPath } from "./data";
export default function Home() {
  return (
    <div id="top">
      <Nav />
      <main className="wrap">
        <div className="hero">
          <div className="intro">
            <div className="eyebrow">
              <span>MSc in CSE · BRAC University</span>
            </div>
            <h1>
              Abdur
              <br />
              Rahman <em>Ohi.</em>
            </h1>
            <p className="role">Software Developer &amp; ML Researcher</p>
            <p className="lede">
              I study when vision models should adapt to unfamiliar images. I
              build open-source tools for analyzing data, searching papers and
              writing in LaTeX.
            </p>
            <div className="actions">
              <a className="btn primary" href={thesisPath}>
                Explore thesis <ArrowRight />
              </a>
              <a className="btn" href="#projects">
                View projects <ArrowDown />
              </a>
            </div>
            <div className="social">
              <Social />
              <span className="divider" />
              <a className="place" href={cv} download>
                <Download /> Download CV
              </a>
            </div>
          </div>
          <Figure />
        </div>
        <section id="research">
          <h2>
            Research<span>.</span>
          </h2>
          <div className="split thesis-feature">
            <div>
              <div className="meta">Undergraduate thesis · 2026</div>
              <h3>
                <a href={thesisPath}>{thesisTitle}</a>
              </h3>
              <p>
                When we combined two types of image distortion, our model
                classified 81.74% of images correctly with no updates. Updating
                at a fixed learning rate cut accuracy to 40.60%. A meta-learner
                chose rates close to zero and recovered nearly all of the lost
                accuracy.
              </p>
              <a className="textlink" href={thesisPath}>
                Read the thesis overview <ArrowRight />
              </a>
            </div>
            <ThesisChart />
          </div>
          <div className="split" id="retail">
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
        <Work />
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
                I’m based in Dhaka, Bangladesh. I earned my BSc in Computer
                Science and Engineering at BRAC University and stayed on for my
                MSc. My thesis on model adaptation led me to study how blur, low
                light and occlusion affect product recognition.
              </p>
              <p>
                I also build software around the way I work. I made{" "}
                <a href="/projects/ResearchVault/">ResearchVault</a> to trace a
                search result back to a specific page and{" "}
                <a href="/projects/LaTeXuno/">LaTeXuno</a> to put figures into
                papers without hand-writing the markup.
              </p>
              <p>
                I work mainly with Python, PyTorch, Django, React and SQL. My
                other projects range from a freelance marketplace to music
                generation and 3D graphics.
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
              <a className="textlink" href={thesisPath}>
                Undergraduate thesis <ArrowRight />
              </a>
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
