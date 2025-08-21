import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';
import { emailjsConfig } from '../config/emailjs';
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import ScrollReveal from "../components/ui/ScrollReveal";
import FloatingParticles from "../components/ui/FloatingParticles";
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "zainskhan587@gmail.com",
    href: "mailto:zainskhan587@gmail.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8088989442",
    href: "tel:+918088989442"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Aligarh, India",
    href: "#"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/mudassir-alladatkhan-1599b434a"
  }
];

export default function Contact() {
  const form = useRef();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusType, setStatusType] = useState(''); // 'success' or 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('');

    // EmailJS configuration
    emailjs.sendForm(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      form.current,
      emailjsConfig.publicKey
    )
    .then((result) => {
      console.log('Email sent successfully:', result.text);
      setStatus('Message sent successfully! I\'ll get back to you soon.');
      setStatusType('success');
      setFormData({ name: '', email: '', message: '' });
      setIsLoading(false);
      setTimeout(() => {
        setStatus('');
        setStatusType('');
      }, 5000);
    })
    .catch((error) => {
      console.error('Email sending failed:', error.text);
      setStatus('Failed to send message. Please try again or contact me directly.');
      setStatusType('error');
      setIsLoading(false);
      setTimeout(() => {
        setStatus('');
        setStatusType('');
      }, 5000);
    });
  };

  return (
    <div className="min-h-screen py-20 relative overflow-hidden">
      <FloatingParticles count={30} />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <ScrollReveal direction="scale" className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif">Contact Me</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have a project in mind or just want to connect? Feel free to reach out.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <ScrollReveal direction="left" delay={0.2}>
            <h2 className="text-3xl font-bold text-white mb-8 font-serif">Get in Touch</h2>
            <div className="space-y-8">
              {contactInfo.map((item, index) => (
                <ScrollReveal key={item.label} direction="up" delay={0.4 + index * 0.1}>
                  <div className="flex items-start gap-6 group hover:transform hover:scale-105 transition-all duration-300">
                    <div className="p-4 bg-gray-800/50 text-purple-400 rounded-xl group-hover:bg-purple-500/20 transition-all duration-300">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{item.label}</h3>
                      <a href={item.href} className="text-gray-400 hover:text-purple-400 transition-colors">
                        {item.value}
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="right" delay={0.4}>
            <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 backdrop-blur-sm">
              <h2 className="text-3xl font-bold text-white mb-8 font-serif">Send a Message</h2>
              <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <Input 
                    id="name" 
                    name="user_name" 
                    type="text" 
                    placeholder="Your Name" 
                    required 
                    value={formData.name} 
                    onChange={handleChange}
                    className="transition-all duration-300 focus:scale-105"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <Input 
                    id="email" 
                    name="user_email" 
                    type="email" 
                    placeholder="Your Email" 
                    required 
                    value={formData.email} 
                    onChange={handleChange}
                    className="transition-all duration-300 focus:scale-105"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Your Message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="flex w-full rounded-md border border-gray-600 bg-gray-800/50 py-3 px-4 text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:border-transparent transition-all duration-300 focus:scale-105 resize-none"
                  ></textarea>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="flex flex-col gap-4"
                >
                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                  {status && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`flex items-center gap-2 p-3 rounded-lg ${
                        statusType === 'success' 
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {statusType === 'success' ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <AlertCircle className="w-5 h-5" />
                      )}
                      <p className="text-sm">{status}</p>
                    </motion.div>
                  )}
                </motion.div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
