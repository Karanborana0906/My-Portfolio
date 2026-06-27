import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTerminal } from 'react-icons/fa';
import SpotlightCard from '../components/SpotlightCard';
import MagneticButton from '../components/MagneticButton';
import { portfolioData } from '../data/portfolioData';

const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.2, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error when user types
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setError('Please fill in all fields before submitting.');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const { name, email, subject, message } = formData;
    const whatsappNumber = portfolioData.personal.whatsapp;

    // Format message for WhatsApp
    const whatsappMessage = `
*New Contact Form Submission*

*Name:* ${name}
*Email:* ${email}
*Subject:* ${subject}

*Message:*
${message}
    `.trim();

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 pb-20">
      
      {/* Page Header */}
      <section className="pt-12 text-center max-w-3xl mx-auto">
        <FadeUp>
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Establish <span className="text-neon-primary">Connection</span>
          </h1>
          <p className="text-base md:text-lg text-slate-400 font-light">
            My inbox is open for new opportunities, technical discussions, or project inquiries.
          </p>
        </FadeUp>
      </section>

      {/* Contact Section */}
      <section>
        <SpotlightCard className="p-4 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">

            {/* Left Info Panel */}
            <FadeUp delay={0.1} className="lg:col-span-2 bg-[#0f0f0f] rounded-3xl p-6 md:p-10 text-white relative overflow-hidden h-full flex flex-col border border-white/5">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <h3 className="text-xl md:text-2xl font-bold mb-2">Network Info</h3>
              <p className="text-slate-400 font-light mb-8 md:mb-12 text-sm md:text-base">System will process your request within 24 hours.</p>

              <div className="space-y-8 flex-grow relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10 text-cyan-400">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Email</p>
                    <a href={`mailto:${portfolioData.personal.email}`} className="font-medium text-slate-300 hover:text-cyan-400 transition-colors break-all">
                      {portfolioData.personal.email}
                    </a>
                  </div>
                </div>
                

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10 text-cyan-400">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Location</p>
                    <span className="font-medium text-slate-300">{portfolioData.personal.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4 relative z-10">
                <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors border border-white/10">
                  <FaGithub />
                </a>
                <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors border border-white/10">
                  <FaLinkedin />
                </a>
              </div>
            </FadeUp>

            {/* Right Form Panel */}
            <div className="lg:col-span-3 p-4 md:p-8 h-full flex flex-col justify-center relative z-20">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 md:py-20"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl md:text-3xl shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                    ✓
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Transmission Successful</h3>
                  <p className="text-slate-400 font-light mb-8 text-base md:text-lg">Your data packet has been received.</p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                    className="px-6 py-3 bg-white/5 border border-white/10 text-white rounded-full font-medium hover:bg-white/10 transition-all text-sm"
                  >
                    Send Another Packet
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Identifier</label>
                      <input
                        type="text" name="name" value={formData.name} onChange={handleChange} required
                        className="w-full bg-[#0f0f0f] border border-white/10 rounded-xl px-3 md:px-4 py-2 md:py-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all font-light text-sm md:text-base"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Comms Address</label>
                      <input
                        type="email" name="email" value={formData.email} onChange={handleChange} required
                        className="w-full bg-[#0f0f0f] border border-white/10 rounded-xl px-3 md:px-4 py-2 md:py-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all font-light text-sm md:text-base"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Header</label>
                    <input
                      type="text" name="subject" value={formData.subject} onChange={handleChange} required
                      className="w-full bg-[#0f0f0f] border border-white/10 rounded-xl px-3 md:px-4 py-2 md:py-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all font-light text-sm md:text-base"
                      placeholder="Project Inquiry"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Payload</label>
                    <textarea
                      name="message" rows="4 md:rows-5" value={formData.message} onChange={handleChange} required
                      className="w-full bg-[#0f0f0f] border border-white/10 rounded-xl px-3 md:px-4 py-2 md:py-3 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none font-light text-sm md:text-base"
                      placeholder="Executing message protocol..."
                    />
                  </div>

                  <div className="pt-4 text-right">
                    <MagneticButton
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-white text-black rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-slate-200 transition-colors disabled:opacity-50 text-sm md:text-base"
                    >
                      {isSubmitting ? 'Transmitting...' : (<>Execute Request <FaTerminal className="text-sm" /></>)}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>

          </div>
        </SpotlightCard>
      </section>
    </div>
  );
};

export default Contact;
