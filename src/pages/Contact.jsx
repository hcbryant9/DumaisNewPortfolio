import { useState } from "react";
import Layout from "../components/Layout";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "fionadumais@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  return (
    <Layout>
      <div className="text-page">
        <h1>Contact</h1>

        <div className="contact-info">
          <div>
            Email:{" "}
            <button type="button" className="inline-copy-button" onClick={copyEmail}>
              {email}
            </button>
            <span className={`tooltip ${copied ? "visible" : ""}`}>Copied!</span>
          </div>

          <div>
            Instagram:{" "}
            <a
              href="https://instagram.com/sleeptodream.fi"
              target="_blank"
              rel="noreferrer"
            >
              @sleeptodream.fi
            </a>
          </div>
        </div>

        <br />
        <img src="/assets/images/email-me-gif.gif" alt="Email Me" className="email-gif" />
      </div>
    </Layout>
  );
}