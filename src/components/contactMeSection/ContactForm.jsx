import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiAlertCircle, FiCheckCircle, FiSend, FiX } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const inputClass =
  "w-full rounded-xl border border-line/15 bg-bg/60 px-4 py-3 text-ink placeholder:text-muted/70 outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent focus:ring-2 focus:ring-accent/25";

const labelClass = "text-sm font-medium";

const banners = {
  success: {
    icon: FiCheckCircle,
    tone: "text-cyan",
    title: "Message delivered",
    text: "Thanks for reaching out. I'll get back to you shortly.",
  },
  error: {
    icon: FiAlertCircle,
    tone: "text-accent",
    title: "Failed to send",
    text: "Something went wrong. Please try again or email me directly.",
  },
};

const Banner = ({ status, onClose }) => {
  const { icon: Icon, tone, title, text } = banners[status];

  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="fixed top-4 inset-x-0 z-[70] flex justify-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto card shadow-lift flex items-center gap-3 w-full max-w-[460px] px-4 py-3">
        <Icon className={`text-2xl flex-shrink-0 ${tone}`} />
        <div className="flex-1">
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-muted">{text}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="text-muted hover:text-ink transition-colors duration-200 flex-shrink-0"
        >
          <FiX className="text-xl" />
        </button>
      </div>
    </motion.div>
  );
};

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus(null);

    try {
      const data = new FormData(e.currentTarget);
      data.append("_subject", `Hire Request from ${form.name} — Portfolio`);
      data.append("_captcha", "false");
      data.append("_template", "table");

      const res = await fetch(
        "https://formsubmit.co/ajax/abdullahpkpk91@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        }
      );

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        throw new Error("Send failed");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {status && <Banner status={status} onClose={() => setStatus(null)} />}
      </AnimatePresence>

      <form onSubmit={sendEmail} className="flex flex-col gap-4">
        <input
          type="text"
          name="_honey"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className={labelClass}>
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              required
              className={inputClass}
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className={labelClass}>
              Your email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              className={inputClass}
              value={form.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className={labelClass}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            data-lenis-prevent
            className={`${inputClass} resize-none`}
            value={form.message}
            onChange={handleChange}
          />
        </div>

        <button type="submit" disabled={isSending} className="btn-primary w-full !py-3 disabled:opacity-60 disabled:cursor-not-allowed">
          {isSending ? (
            <>
              <AiOutlineLoading3Quarters className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send message <FiSend />
            </>
          )}
        </button>
      </form>
    </>
  );
};

export default ContactForm;
