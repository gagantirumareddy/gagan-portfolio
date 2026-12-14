import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, Send, Info } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROFILE } from '../data/profile';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [notice, setNotice] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setNotice('Please fill in your name, email, and message.');
      return;
    }

    setNotice(
      'Frontend form ready — no backend email service is connected yet. Please reach out directly via email, phone, LinkedIn, or GitHub on the left.'
    );
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          label="Get In Touch"
          title="Have an Idea? Let's Build It."
          subtitle="I'm always interested in learning, collaborating and exploring opportunities across Embedded Systems, Electronics, IoT and Software Development."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Verified Links Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel-neon rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[#F5F5F0]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm text-[#858B83]">
                Reach out directly via email, phone, LinkedIn, or GitHub.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080A09]/85 p-4 transition-all hover:border-[#B7FF4A]/50 hover:text-[#B7FF4A]"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-5 w-5 shrink-0 text-[#B7FF4A]" />
                    <div className="min-w-0">
                      <span className="block font-display text-sm font-semibold text-[#F5F5F0]">
                        Email
                      </span>
                      <span className="block truncate font-mono text-xs text-[#858B83]">
                        {PROFILE.links.email}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#B7FF4A]">MAIL →</span>
                </a>

                <a
                  href={PROFILE.links.phoneHref}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080A09]/85 p-4 transition-all hover:border-[#B7FF4A]/50 hover:text-[#B7FF4A]"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#B7FF4A]" />
                    <div>
                      <span className="block font-display text-sm font-semibold text-[#F5F5F0]">
                        Phone
                      </span>
                      <span className="font-mono text-xs text-[#858B83]">
                        {PROFILE.links.phone}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#B7FF4A]">CALL →</span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080A09]/85 p-4 transition-all hover:border-[#B7FF4A]/50 hover:text-[#B7FF4A]"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Linkedin className="h-5 w-5 shrink-0 text-[#B7FF4A]" />
                    <div className="min-w-0">
                      <span className="block font-display text-sm font-semibold text-[#F5F5F0]">
                        LinkedIn
                      </span>
                      <span className="block truncate font-mono text-xs text-[#858B83]">
                        in/gagan-tirumareddy-a08020301
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#B7FF4A]">OPEN →</span>
                </a>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080A09]/85 p-4 transition-all hover:border-[#B7FF4A]/50 hover:text-[#B7FF4A]"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 shrink-0 text-[#B7FF4A]" />
                    <div>
                      <span className="block font-display text-sm font-semibold text-[#F5F5F0]">
                        GitHub
                      </span>
                      <span className="font-mono text-xs text-[#858B83]">
                        github.com/gagantirumareddy
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#B7FF4A]">OPEN →</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[#858B83]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#080A09] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#858B83]/60 outline-none transition-colors focus:border-[#B7FF4A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-[#858B83]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#080A09] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#858B83]/60 outline-none transition-colors focus:border-[#B7FF4A]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-[#858B83]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, embedded systems, or software"
                  className="w-full rounded-xl border border-white/10 bg-[#080A09] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#858B83]/60 outline-none transition-colors focus:border-[#B7FF4A]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[#858B83]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about what you're building..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080A09] px-4 py-3 text-sm text-[#F5F5F0] placeholder-[#858B83]/60 outline-none transition-colors focus:border-[#B7FF4A]"
                />
              </div>

              {notice && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#B7FF4A]/30 bg-[#B7FF4A]/10 p-3.5 text-xs text-[#F5F5F0]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B7FF4A]" />
                  <span>{notice}</span>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B7FF4A] px-6 py-3.5 font-display text-sm font-bold text-[#080A09] shadow-neon transition-all hover:-translate-y-0.5 hover:shadow-neon-strong sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
