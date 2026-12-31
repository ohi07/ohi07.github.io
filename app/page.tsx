import { ArrowDown, ArrowUpRight, Download, ArrowRight } from "lucide-react";
import {
  Nav,
  Social,
  Work,
  Chart,
  DistillationChart,
  ThesisChart,
  Footer,
} from "./ui";
import Figure from "./figure";
import { cv, posts, github, thesisTitle, thesisPath } from "./data";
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
              I study when to trust a vision model’s predictions. I also build
              LaTeXuno for writing research papers and BanglaLens for searching
              Bengali and English documents.
            </p>
            <div className="actions">
              <a className="btn primary" href="#research">
                Explore research <ArrowRight />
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
          <div className="split study-block" id="crad-kd">
            <div>
              <div className="meta">CSE752 · Knowledge distillation</div>
              <h3>Can a model know when it’s wrong?</h3>
              <p>
                Avishek Sengupta and I trained smaller models to learn from a
                larger one. We checked how often the students were right and
                whether their confidence matched that accuracy.
              </p>
              <p>
                CRAD-KD reduced calibration error in all four settings. Standard
                distillation classified more images correctly on both imbalanced
                splits.
              </p>
              <a className="textlink" href="/research/crad-kd/">
                Compare the four experiments <ArrowRight />
              </a>
            </div>
            <DistillationChart />
          </div>
          <div className="split study-block" id="retail">
            <div>
              <div className="meta">CSE791 · Independent study</div>
              <h3>What happens when a product photo is blurry?</h3>
              <p>
                I tested EfficientNet-B0 on nine retail products. Under severe
                blur, targeted augmentation gave 13 more correct predictions
                than generic augmentation across three runs on the same 54 test
                images.
              </p>
              <p>
                On clear photos, the simplest training policy performed best.
              </p>
              <a className="textlink" href="/research/retail/">
                Explore the held-out results <ArrowRight />
              </a>
            </div>
            <Chart />
          </div>
          <div className="split thesis-feature last-study">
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
          <details>
            <summary>
              PrivacyLens <small>MSc team study · December 2026</small>
            </summary>
            <p>
              We checked 54 Google Play Data Safety entries against the privacy
              policies of five popular apps in Bangladesh. We found matching
              descriptions for 39 entries, unclear wording for seven and no
              specific explanation for eight.
            </p>
            <a className="textlink" href="/writing/privacy-labels/">
              How we interpreted the gaps <ArrowRight />
            </a>
          </details>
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
                I maintain <a href="/projects/LaTeXuno/">LaTeXuno</a> and{" "}
                <a href="/projects/BanglaLens/">BanglaLens</a>. Working with
                contributors on both has made me pay closer attention to details
                like a missing Bengali character in a PDF or a number that a
                search box overlooks.
              </p>
              <p>
                I founded <a href="https://vaytechlounge.github.io/">VAY Tech &amp; Lounge</a> and maintain{" "}
                <a href="https://github.com/vaytechlounge/VAY-Engine">VAY Engine</a>, a Rust editor for 2D games.
                In the experimental 3D editor,{" "}
                <a href="https://github.com/vaytechlounge/VAY-Engine/pull/9">Rashed</a> made it possible to edit
                two copies of the same mesh independently. I want to keep those
                edits intact when a scene is saved and reopened.{" "}
                <a href="https://github.com/vaytechlounge/VAY-Engine/pull/8">@Devesh-Yadav10</a> improved the
                launcher’s empty search results.
              </p>
              <p>
                For <a href="https://github.com/vaytechlounge/VAY-Compute">VAY Compute</a>, I built a terminal
                monitor and added job cancellation.{" "}
                <a href="https://github.com/vaytechlounge/VAY-Compute/pull/2">@pfrog2255</a> wrote the Linux
                setup guide. Separate credentials for each worker are on the{" "}
                <a href="https://vaytechlounge.github.io/#roadmap">roadmap</a>.{" "}
                <a href="https://vaytechlounge.github.io/#contributors">See project credits</a>.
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
