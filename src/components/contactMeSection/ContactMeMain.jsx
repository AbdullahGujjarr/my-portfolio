import { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { FiCheck, FiCopy, FiGithub, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import ContactForm from "./ContactForm";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const EMAIL = "abdullahpkpk91@gmail.com";

const rowClass = "flex items-center gap-3 text-sm";
const iconClass =
  "h-10 w-10 flex-shrink-0 flex items-center justify-center rounded-xl bg-raised border border-line/10 text-accent";

const ContactMeMain = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="max-w-[1200px] mx-auto px-4 py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <SectionHeading eyebrow="Contact" title="Let's work together">
            Have a project in mind or want to hire me? Send a message and I&apos;ll get back
            to you as soon as I can.
          </SectionHeading>

          <Reveal delay={0.1} className="mt-8 space-y-4">
            <div className={rowClass}>
              <span className={iconClass}>
                <FiMail />
              </span>
              <a href={`mailto:${EMAIL}`} className="min-w-0 break-all hover:text-accent transition-colors duration-200">
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="flex-shrink-0 h-8 w-8 flex items-center justify-center rounded-full text-muted hover:text-ink hover:bg-line/10 transition-colors duration-200"
              >
                {copied ? <FiCheck className="text-cyan" /> : <FiCopy />}
              </button>
            </div>
            <div className={rowClass}>
              <span className={iconClass}>
                <FiPhone />
              </span>
              <a href="tel:+923117735098" className="hover:text-accent transition-colors duration-200">
                +92 311 7735098
              </a>
            </div>
            <div className={rowClass}>
              <span className={iconClass}>
                <FiMapPin />
              </span>
              Shakargarh, Pakistan
            </div>

            <div className="flex gap-2 pt-2">
              <a
                href="https://www.linkedin.com/in/abd-ullah-pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FaLinkedinIn /> LinkedIn
              </a>
              <a
                href="https://github.com/AbdullahGujjarr"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FiGithub /> GitHub
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="card p-5 md:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactMeMain;
