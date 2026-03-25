import { useState } from "react";
import { User, Phone, Calendar, MessageCircle } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { WHATSAPP_NUMBER, WHATSAPP_URL } from "../constants";

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [form, setForm] = useState({ name: "", phone: "", checkin: "", checkout: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hi, I want to book a room at Hotel Paradise Inn.%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0ACheck-in: ${form.checkin}%0ACheck-out: ${form.checkout}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <section id="contact" data-testid="contact-section" className="py-24 md:py-32 bg-[#0F172A] relative overflow-hidden">
      {/* Decoration */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: "radial-gradient(ellipse at center, #D4AF37 0%, transparent 60%)" }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Big CTA header */}
        <div
          ref={ref}
          className={`text-center mb-16 reveal ${isVisible ? "is-visible" : ""}`}
        >
          <p className="section-overline mb-4">Book Your Stay</p>
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-5">
            Ready to Book
            <span className="block text-[#D4AF37]">Your Stay?</span>
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-white/55 text-lg max-w-xl mx-auto mb-10">
            Fill in your details below and we'll confirm your booking via WhatsApp instantly.
          </p>

          {/* Direct WhatsApp CTA */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="cta-whatsapp-btn"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1ea855] text-white font-bold px-12 py-5 rounded-full text-xl transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_30px_rgba(37,211,102,0.35)] mb-4"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.118 1.526 5.845L.057 23.886a.5.5 0 0 0 .614.614l6.041-1.47A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.927 0-3.736-.519-5.284-1.424l-.379-.224-3.932.958.977-3.875-.246-.389A9.958 9.958 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Chat on WhatsApp
          </a>
          <p className="text-white/35 text-sm">Typically responds within 5 minutes</p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/5 border border-white/10 p-8 md:p-10 backdrop-blur-sm">
            <h3 className="font-playfair text-2xl font-semibold text-white mb-7 text-center">
              Or Send Us Your Details
            </h3>
            <form onSubmit={handleSubmit} data-testid="contact-form" className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60" />
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Full Name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    data-testid="contact-name-input"
                    className="w-full pl-11 pr-4 py-3.5 bg-white/8 border border-white/15 text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm"
                  />
                </div>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60" />
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    data-testid="contact-phone-input"
                    className="w-full pl-11 pr-4 py-3.5 bg-white/8 border border-white/15 text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm"
                  />
                </div>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60" />
                  <input
                    name="checkin"
                    type="date"
                    required
                    value={form.checkin}
                    onChange={handleChange}
                    data-testid="contact-checkin-input"
                    className="w-full pl-11 pr-4 py-3.5 bg-white/8 border border-white/15 text-white focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm [color-scheme:dark]"
                  />
                </div>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/60" />
                  <input
                    name="checkout"
                    type="date"
                    required
                    value={form.checkout}
                    onChange={handleChange}
                    data-testid="contact-checkout-input"
                    className="w-full pl-11 pr-4 py-3.5 bg-white/8 border border-white/15 text-white focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm [color-scheme:dark]"
                  />
                </div>
              </div>
              <button
                type="submit"
                data-testid="contact-submit-btn"
                className="w-full flex items-center justify-center gap-3 bg-[#D4AF37] hover:bg-[#B5952F] text-white font-bold py-4 rounded-full text-lg transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(212,175,55,0.3)] mt-2"
              >
                <MessageCircle size={20} />
                Send Booking Request via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
