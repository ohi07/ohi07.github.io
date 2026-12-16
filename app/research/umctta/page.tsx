import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav, Footer, ThesisChart } from "../../ui";
import { thesisTitle, thesisPath } from "../../data";
const description =
  "Our BRAC University undergraduate thesis compared three ways to handle unfamiliar images with CLIP and DINOv2. We found that updating a model at inference could hurt accuracy.";
export const metadata = {
  title: "When should a vision model adapt? — Abdur Rahman Ohi",
  description,
  alternates: { canonical: thesisPath },
  openGraph: { title: thesisTitle, description, images: ["/social.png"] },
  twitter: {
    title: thesisTitle,
    description,
    card: "summary_large_image",
    images: ["/social.png"],
  },
};
export default function Thesis() {
  return (
    <div id="top">
      <Nav />
      <main className="wrap detail paper">
        <a className="textlink" href="/#research">
          <ArrowLeft /> All research
        </a>
        <div className="meta">BSc thesis · BRAC University · June 2026</div>
        <h1>{thesisTitle}</h1>
        <p className="byline">
          Md. Abrar Ahsan Purno, Dipta Mazumder,{" "}
          <strong>Abdur Rahman Ohi</strong>, Hrithik Saha and Rashed Ul Islam
        </p>
        <h2>When should a model stop adapting?</h2>
        <p>
          Imagine a camera that sends a blurry image, then a noisy one, then a
          photo with both problems at once. A model can update itself as each
          image arrives. But without labels, how does it know whether those
          updates are helping?
        </p>
        <p>
          That question motivated our undergraduate thesis. We built UMCTTA to
          compare three ways of running the same vision model on unfamiliar
          images.
        </p>
        <h2>What we compared</h2>
        <p>
          We combined visual features from CLIP ViT-B/16 and DINOv2 ViT-B/14
          using lightweight adapters and an attention layer. We then changed how
          the model updated its parameters during inference.
        </p>
        <ol>
          <li>
            <strong>No adaptation.</strong> Keep the trained model fixed as new
            images arrive. This gives us a baseline.
          </li>
          <li>
            <strong>Fixed-rate adaptation.</strong> Update the model to make its
            predictions more confident, using a fixed learning rate. This can
            reinforce an incorrect prediction.
          </li>
          <li>
            <strong>Meta-learned rates.</strong> Use first-order MAML to learn a
            separate update rate for each layer. A layer can change very little
            if larger updates hurt performance.
          </li>
        </ol>
        <h2>What changed the outcome?</h2>
        <p>
          We tested one corruption at a time, a continuous sequence of
          corruptions without resetting the model, and six combinations of two
          distortions. Switch between the experiments below to compare the same
          three methods.
        </p>
        <ThesisChart />
        <p>
          The largest gap appeared in the continual stream. The model kept
          90.66% accuracy without updates, while fixed-rate adaptation reached
          only 10.87%. Errors could carry over from one batch to the next.
        </p>
        <p>
          Even when we reset the model between pairs of distortions, the gap
          persisted. On compound shifts, fixed-rate adaptation trailed the
          frozen model by 41.14 percentage points. The meta-learner chose rates
          near zero and finished just 0.01 points behind the frozen model.
        </p>
        <h2>What I took from the study</h2>
        <p>
          I now start an adaptation experiment by measuring how well the trained
          model handles the new data unchanged. In our setup, that simple
          comparison told us more than a comparison between two update rules
          would have.
        </p>
        <p>
          We used a single random seed and synthetic corruptions of CIFAR
          images. The study leaves open how the same approach would perform
          across seeds, on larger images or with naturally occurring changes in
          camera conditions.
        </p>
        <p className="source-note">
          Source · UMCTTA undergraduate thesis, Chapter 5, Tables 5.1–5.4.
          Accuracy is rounded to two decimal places.
        </p>
        <a className="textlink" href="/#retail">
          Next study · Retail product recognition <ArrowRight />
        </a>
      </main>
      <Footer />
    </div>
  );
}
