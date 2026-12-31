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
              <span>BRAC University · Dhaka, Bangladesh</span>
            </div>
            <h1>
              Abdur
              <br />
              Rahman <em>Ohi.</em>
            </h1>
            <p className="role">CSE Graduate &amp; MSc Student</p>
            <p className="lede">
              I enjoy building practical tools like{" "}
              <a href="/projects/LaTeXuno/">LaTeXuno</a> and helping people
              solve technical problems. I’m looking for internships, trainee
              positions and entry level roles in software development or
              technical support.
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
          <h3 className="studygroup">MSc course research</h3>
          <p className="studyintro">
            These three studies are part of my MSc coursework at BRAC
            University. I plan to begin my MSc thesis soon.
          </p>
          <div className="split study-block" id="crad-kd">
            <div>
              <div className="meta">CSE752 · Knowledge distillation</div>
              <h3>Can a model know when it’s wrong?</h3>
              <p>
                In a joint course project, I trained smaller models to learn
                from a larger one. We checked how often the students were right
                and whether their confidence matched that accuracy.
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
          <div className="split study-block">
            <div>
              <div className="meta">CSE772 · Secure programming</div>
              <h3>Do privacy policies explain what apps say they collect?</h3>
              <p>
                I helped review 54 Google Play disclosures across five apps. We
                looked for a passage in each privacy policy describing the same
                use of data. The review covered written disclosures only.
              </p>
              <a className="textlink" href="/writing/privacy-labels/">
                Read the PrivacyLens findings <ArrowRight />
              </a>
            </div>
            <div className="chart">
              <div className="meta">54 disclosures · 5 apps</div>
              {[
                ["Matching description", 39],
                ["Ambiguous wording", 7],
                ["No specific explanation", 8],
              ].map(([label, n]) => (
                <div key={label} className="metric" style={{ marginTop: 18 }}>
                  <div>
                    {label}
                    <b>{n}</b>
                  </div>
                  <div className="track">
                    <div style={{ width: (Number(n) / 54) * 100 + "%" }} />
                  </div>
                </div>
              ))}
              <a className="textlink" href={github + "/PrivacyLens"}>
                Report and review data <ArrowRight />
              </a>
            </div>
          </div>
          <h3 className="studygroup">Undergraduate research</h3>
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
          <div className="study-note">
            <div className="meta">CSE425 · Neural networks</div>
            <h3>Learning musical patterns from MIDI</h3>
            <p>
              I explored how different neural networks represent rhythm and note
              sequences. I compared an LSTM autoencoder, a variational
              autoencoder and a Transformer decoder against random and Markov
              baselines. The project also used human ratings to guide further
              training.
            </p>
            <a
              className="textlink"
              href={github + "/UNN-for-Multi-Genre-Music-Generation"}
            >
              Music generation project <ArrowRight />
            </a>
          </div>
          <h3 className="studygroup">Other research and experiments</h3>
          <details open>
            <summary>Obesity and lifestyle data</summary>
            <p>
              I explored the distributions of age and body mass index, compared
              lifestyle variables and trained a Random Forest classifier to
              predict obesity categories. I used feature rankings to see which
              variables the model relied on.
            </p>
            <a className="textlink" href={github + "/Obesity-Analysis"}>
              Analysis and visualizations <ArrowRight />
            </a>
          </details>
          <details id="endoscopy" open>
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
                I earned my BSc in Computer Science and Engineering at BRAC
                University, where I’m now pursuing my MSc. I enjoy learning new
                technologies by solving everyday problems, from tracking down a
                missing character in a PDF to making Bengali scans searchable.
              </p>
              <p>
                I’m looking for a team where I can help users solve problems,
                contribute to software projects and learn from experienced
                colleagues. I’m also open to related technology roles.
              </p>
              <p>
                My undergraduate thesis explored when a vision model should
                adapt to new images. That question led me to test how blur
                affects product recognition and how closely a model’s confidence
                matches its accuracy.
              </p>
              <p>
                <a href={github + "/Shooting-Arena"}>Shooting Arena</a> was my
                first Python game. I learned how movement, collisions and camera
                controls fit together in a 3D scene. I continued that work in{" "}
                <a href={github + "/Shooting-Arena-2.0"}>Shooting Arena 2.0</a>{" "}
                with improved controls and enemy movement.
              </p>
              <p>
                I founded{" "}
                <a href="https://vaytechlounge.github.io/">
                  VAY Tech &amp; Lounge
                </a>
                . I maintain{" "}
                <a href="https://github.com/vaytechlounge/VAY-Engine">
                  VAY Engine
                </a>
                , a Rust game editor, and built a terminal monitor and job
                cancellation for{" "}
                <a href="https://github.com/vaytechlounge/VAY-Compute">
                  VAY Compute
                </a>
                .
              </p>
              <a className="textlink" href={cv} download>
                Download my CV <Download />
              </a>
            </div>
            <div className="timeline">
              <div>
                <small>Oct 2026 to Present</small>
                <h3>MSc in Computer Science and Engineering</h3>
                <p>BRAC University</p>
              </div>
              <div>
                <small>May 2022 to May 2026</small>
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
