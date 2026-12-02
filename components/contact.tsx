import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { Label } from "./navigation";
import { github } from "../lib/content";
export default function Contact() {
  return (
    <section className="scene story" id="contact">
      <Label n="06">Contact</Label>
      <div className="contact-body">
        <h2>
          The next
          <br />
          thing we build
          <br />
          <span>starts here.</span>
        </h2>
        <div className="contact-links">
          <a href={github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
          <a
            href="https://www.linkedin.com/search/results/people/?keywords=Shaurya%20Vishwakarma"
            target="_blank"
            rel="noreferrer"
          >
            Find me on LinkedIn <ArrowUpRight />
          </a>
          <span>
            Email <small>NOT LISTED</small>
          </span>
          <a href="/shaurya-vishwakarma.pdf" download>
            Download résumé <Download />
          </a>
        </div>
      </div>
      <footer>
        <small>© SHAURYA VISHWAKARMA</small>
        <a href="#index">
          Back to index <ArrowUp size={15} />
        </a>
      </footer>
    </section>
  );
}
