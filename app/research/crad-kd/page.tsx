import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Nav, Footer, DistillationChart } from "../../ui";
import { course, github } from "../../data";
export const metadata = {
  title: "CRAD-KD and confidence under class imbalance — Abdur Rahman Ohi",
  description:
    "CSE752 course research with Avishek Sengupta at BRAC University. Compare accuracy and calibration on four CIFAR settings.",
  alternates: { canonical: "/research/crad-kd/" },
};
export default function Study() {
  return (
    <div id="top">
      <Nav />
      <main className="wrap detail paper">
        <a className="textlink" href="/#research">
          <ArrowLeft />
          All research
        </a>
        <div className="meta">
          CSE752 · MSc course project · BRAC University
        </div>
        <h1>
          When a better confidence estimate comes with fewer correct answers
        </h1>
        <p className="byline">
          <strong>Abdur Rahman Ohi</strong> and Avishek Sengupta · CRAD-KD
        </p>
        <h2>How much should a student trust its teacher?</h2>
        <p>
          Imagine a model that says it is 90% confident on a hundred images. If
          it gets only sixty right, that confidence is misleading. When a
          smaller model learns from a larger one, it can pick up the teacher’s
          mistakes along with its useful predictions.
        </p>
        <p>
          We trained a ResNet-34 teacher and compared MobileNetV2 students using
          the same training views. Alongside supervised training and two
          existing distillation methods, we tested CRAD-KD, which adjusts how
          much the student relies on the teacher.
        </p>
        <h2>Accuracy and confidence tell different stories</h2>
        <p>
          We tested balanced CIFAR-10 and CIFAR-100, then made some classes much
          rarer in CIFAR-100. At IR50, training counts ranged from nine images
          for the rarest class to 450 for the most common. At nominal IR100, the
          rarest class had just four.
        </p>
        <DistillationChart />
        <p>
          On IR50, CRAD-KD cut expected calibration error by 10.40 percentage
          points compared with standard distillation. Top-1 accuracy fell by
          2.51 points. On IR100, the two methods had identical rare-class recall
          of 8.09%, even though CRAD-KD reduced calibration error by 10.20
          points.
        </p>
        <h2>What remains open</h2>
        <p>
          Every run used seed 42. Making the classes more uneven also reduced
          the total amount of training data. We cannot isolate the effect of
          imbalance from that change. I’d like to repeat the comparison with
          several seeds and calibrate each student separately on validation
          data.
        </p>
        <p>
          The figures here come from our course report. I’m also working on a
          separate{" "}
          <a className="textlink" href={github + "/CRAD-KD"}>
            CRAD-KD implementation <ArrowUpRight />
          </a>{" "}
          with an additional ShuffleNetV2 student. Its results are pending.
        </p>
        <div className="actions">
          <a
            className="btn primary"
            href={course + "/blob/main/docs/CRAD-KD-IEEE.pdf"}
          >
            Course report <ArrowUpRight />
          </a>
          <a
            className="btn"
            href={course + "/blob/main/docs/CRAD-KD-Poster.pdf"}
          >
            Poster <ArrowUpRight />
          </a>
          <a className="btn" href={course}>
            Experiment code <ArrowUpRight />
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
