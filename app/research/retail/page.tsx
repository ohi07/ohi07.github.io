import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Nav, Footer, Chart } from "../../ui";
import { study } from "../../data";
export const metadata = {
  title: "Recognizing retail products under blur — Abdur Rahman Ohi",
  description:
    "An independent CSE791 study of EfficientNet-B0 on nine products under blur, low light and occlusion. Results across three seeds and 54 held-out images.",
  alternates: { canonical: "/research/retail/" },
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
          CSE791 · Independent MSc study · BRAC University
        </div>
        <h1>What happens when a product photo is blurry?</h1>
        <p className="byline">
          <strong>Abdur Rahman Ohi</strong> · Retail product recognition
        </p>
        <h2>One classifier, three ways to train it</h2>
        <p>
          A blurry photograph can hide the detail that separates two similar
          products. I wanted to know whether adding blur, low light and partial
          obstructions during training would help a classifier recognize
          products in those conditions.
        </p>
        <p>
          I kept the classifier fixed at EfficientNet-B0 and varied the image
          transformations during training. I compared a basic policy, a
          general-purpose policy and one targeted at the three types of
          degradation.
        </p>
        <h2>Where targeted training helped</h2>
        <Chart />
        <p>
          Under severe blur, targeted training won on all three seeds. Across
          the same 54 photos per seed, it gave 138 correct decisions out of 162,
          compared with 125 for generic augmentation. That’s a gain of 8.02
          percentage points using the unrounded counts.
        </p>
        <p>
          One product accounted for seven of the thirteen extra correct
          predictions. Under severe occlusion the gap was only one prediction.
          On clean images the basic policy led, with 94.44% accuracy.
        </p>
        <h2>What the test covers</h2>
        <p>
          I started with 734 images from a community-hosted version of
          Products-10K. After checking for duplicates and excluding ambiguous
          examples, the final split had 404 training images, 100 validation
          images and 54 test images covering nine products.
        </p>
        <p>
          I selected checkpoints before evaluating the test set. Changing the
          random seed gave me three training runs, but the same test photographs
          appeared each time. The results describe this small pilot. A larger
          set of real shop photographs would help establish how well the pattern
          holds.
        </p>
        <a className="textlink" href="/writing/duplicate-images/">
          How I checked for duplicates <ArrowRight />
        </a>
        <div className="actions">
          <a
            className="btn primary"
            href={study + "/blob/main/docs/FINDINGS.md"}
          >
            All results and charts <ArrowUpRight />
          </a>
          <a className="btn" href={study}>
            Code and run logs <ArrowUpRight />
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
