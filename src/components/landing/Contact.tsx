import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 text-xs tracking-[0.4em] text-gold uppercase">— Book Your Visit</div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
            Let's find your <span className="italic shimmer-text">next address</span>.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Map card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl glass min-h-[500px]"
          >
            <div className="absolute inset-0">
              {/* Stylized map */}
              <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(233,196,106,0.06)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="400" height="500" fill="#0a0a12" />
                <rect width="400" height="500" fill="url(#grid)" />
                {/* roads */}
                <path d="M0 250 Q 100 220 200 260 T 400 240" stroke="rgba(233,196,106,0.25)" strokeWidth="2" fill="none" />
                <path d="M180 0 Q 200 200 220 300 T 240 500" stroke="rgba(233,196,106,0.2)" strokeWidth="1.5" fill="none" />
                <path d="M0 380 L 400 360" stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none" />
                {/* districts */}
                <circle cx="120" cy="180" r="55" fill="rgba(233,196,106,0.05)" stroke="rgba(233,196,106,0.15)" />
                <circle cx="280" cy="320" r="70" fill="rgba(233,196,106,0.05)" stroke="rgba(233,196,106,0.15)" />
                {/* Marker */}
                <g>
                  <circle cx="210" cy="255" r="30" fill="#E9C46A" opacity="0.15">
                    <animate attributeName="r" values="20;50;20" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="210" cy="255" r="8" fill="#E9C46A" />
                  <circle cx="210" cy="255" r="3" fill="#0a0a12" />
                </g>
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass-gold rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs text-gold tracking-wider">
                <MapPin size={12} /> HEAD OFFICE
              </div>
              <div className="mt-2 font-display text-2xl">Uttarakhand Properties</div>
              <div className="text-xs text-muted-foreground">A-14, Rajpur Road, Dehradun · 248001</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="tel:+911140000000" className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs text-background">
                  <Phone size={12} /> Call
                </a>
                <a href="https://wa.me/919999999999" className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-foreground">
                  <MessageCircle size={12} /> WhatsApp
                </a>
                <a href="mailto:concierge@uttarakhandproperties.com" className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-foreground">
                  <Mail size={12} /> Email
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="rounded-3xl glass p-8 md:p-10 space-y-5"
          >
            <Field label="Full Name" name="name" placeholder="Aarav Malhotra" />
            <div className="grid md:grid-cols-2 gap-5">
              <Field label="Phone" name="phone" placeholder="+91 98••• •••••" />
              <Field label="Email" name="email" type="email" placeholder="you@company.com" />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Interest</label>
              <select className="mt-2 w-full rounded-xl glass px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-gold border border-white/10">
                <option className="bg-background">Luxury Villa</option>
                <option className="bg-background">Premium Flat</option>
                <option className="bg-background">Plot / Land</option>
                <option className="bg-background">Farmhouse</option>
                <option className="bg-background">Commercial</option>
                <option className="bg-background">Hill Property</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Preferred Visit Date</label>
              <input type="date" className="mt-2 w-full rounded-xl glass px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-gold border border-white/10" />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Notes</label>
              <textarea rows={3} placeholder="Tell us about your ideal home..." className="mt-2 w-full rounded-xl glass px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-gold border border-white/10 resize-none" />
            </div>
            <button type="submit" className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-6 py-4 text-sm text-background gold-glow transition-transform hover:scale-[1.02]">
              {sent ? "Request Sent — We'll be in touch" : "Request Site Visit"}
              <Send size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{label}</label>
      <input type={type} name={name} placeholder={placeholder} className="mt-2 w-full rounded-xl glass px-4 py-3 text-sm bg-transparent focus:outline-none focus:border-gold border border-white/10 placeholder:text-muted-foreground/50" />
    </div>
  );
}
