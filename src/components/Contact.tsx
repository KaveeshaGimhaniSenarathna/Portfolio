import { useState, useRef, FormEvent } from 'react';
import { motion } from 'motion/react';
import { PortfolioData } from '../types';
import { Mail, Linkedin, Github, Send, MessageCircle, Instagram, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface ContactProps {
  contact: PortfolioData['contact'];
}

export default function Contact({ contact }: ContactProps) {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sendEmail = (e: FormEvent) => {
    e.preventDefault();
    
    if (!form.current) return;
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    emailjs.sendForm(
      'service_k264327', 
      'template_cq63cif', 
      form.current, 
      'uaBxugGSlzkFISaK_'
    )
    .then(() => {
      setSubmitStatus('success');
      form.current?.reset();
    })
    .catch((error) => {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    })
    .finally(() => {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    });
  };

  const contactItems = [
    {
      icon: <Mail className="text-blue-600" size={20} />,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      color: "bg-blue-50"
    },
    {
      icon: <MessageCircle className="text-green-500" size={20} />,
      label: "WhatsApp",
      value: contact.whatsapp,
      href: `https://wa.me/${contact.whatsapp.replace('+', '')}`,
      color: "bg-green-50"
    },
    {
      icon: <Linkedin className="text-blue-700" size={20} />,
      label: "LinkedIn",
      value: "Kaveesha Senarathna",
      href: `https://${contact.linkedin}`,
      color: "bg-blue-100"
    },
    {
      icon: <Github className="text-slate-900" size={20} />,
      label: "GitHub",
      value: "KaveeshaGimhaniSenarathna",
      href: contact.github,
      color: "bg-slate-50"
    },
    {
      icon: <Instagram className="text-pink-600" size={20} />,
      label: "Instagram",
      value: "@kaveesha_gs",
      href: contact.instagram,
      color: "bg-pink-50"
    }
  ];

  return (
    <section id="contact" className="section-padding transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">Let's Connect</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-12 leading-relaxed">
              I'm currently looking for new opportunities, internships, and collaborations. My inbox is always open!
            </p>

            <div className="space-y-6">
              {contactItems.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{item.label}</p>
                    <p className="text-slate-900 dark:text-slate-200 font-bold group-hover:text-accent transition-colors">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[40px] shadow-xl border border-slate-100 dark:border-slate-800"
          >
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    name="from_name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Your Email</label>
                  <input 
                    type="email" 
                    name="from_email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                  placeholder="How can I help you?"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                  placeholder="Write your message here..."
                />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-accent text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-accent/90 transition-all shadow-lg shadow-accent/20 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">Sending...</span>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
              
              {submitStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 rounded-xl flex items-center gap-3 text-sm font-medium"
                >
                  <CheckCircle2 size={18} />
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
              
              {submitStatus === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-3 text-sm font-medium"
                >
                  <AlertCircle size={18} />
                  Failed to send message. Please try again or email me directly.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>

        <div className="mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Kaveesha Senarathna. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
