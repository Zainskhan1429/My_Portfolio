import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  Send,
  Terminal,
  Shield,
  MessageSquare,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import confetti from "canvas-confetti";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." }),
});

const Contact: React.FC = () => {
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "initializing_contact_protocol...",
    "mudassir@portfolio:~$ connect",
    "ESTABLISH CONNECTION:",
    "Email: zainskhan587@gmail.com",
    "GitHub: github.com/mudassiralladatkhan",
    "LinkedIn: linkedin.com/in/mudassir-alladatkhan-113b12313",
    "Waiting for input...",
  ]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // Simulate terminal log
    setTerminalOutput((prev) => [
      ...prev,
      `> sending_message_from: ${values.name}`,
      "connecting_to_smtp_relay...",
      "encrypting_payload...",
    ]);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setTerminalOutput((prev) => [
      ...prev,
      "status: 200 OK",
      "MESSAGE_SENT_SUCCESSFULLY.",
    ]);

    // Particle explosion
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#00F0FF", "#39FF14", "#FF6B35", "#9D4EDD"],
    });

    setIsSubmitted(true);
    form.reset();
  };

  const socialLinks = [
    {
      icon: <Github size={24} />,
      url: "https://github.com/mudassiralladatkhan",
      color: "#00F0FF",
      label: "GitHub",
    },
    {
      icon: <Linkedin size={24} />,
      url: "https://www.linkedin.com/in/mudassir-alladatkhan-113b12313",
      color: "#0077B5",
      label: "LinkedIn",
    },
    {
      icon: <Mail size={24} />,
      url: "mailto:zainskhan587@gmail.com",
      color: "#FF6B35",
      label: "Email",
    },
    {
      icon: <Instagram size={24} />,
      url: "https://www.instagram.com/mudassir__.017",
      color: "#E4405F",
      label: "Instagram",
    },
  ];

  return (
    <div className="relative py-24 bg-background">
      {/* Background Cyber-Constellation */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter">
            ESTABLISH <span className="text-accent">CONNECTION</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-8" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Terminal Display */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col h-full"
          >
            <div className="relative flex-1 bg-black/80 rounded-t-xl border-x border-t border-white/10 overflow-hidden font-jetbrains p-6 text-sm text-primary shadow-[0_0_50px_rgba(0,0,0,0.5)] min-h-[400px]">
              {/* Terminal Header */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-muted/30 border-b border-white/5 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="ml-4 text-[10px] text-muted-foreground uppercase tracking-widest">
                  v1.0.0@contact_protocol
                </span>
              </div>

              <div className="mt-8 space-y-2">
                {terminalOutput.map((line, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-muted-foreground select-none">
                      [{i + 1}]
                    </span>
                    <span
                      className={
                        line.startsWith(">")
                          ? "text-secondary"
                          : line.includes("SUCCESSFULLY")
                            ? "text-secondary font-bold"
                            : ""
                      }
                    >
                      {line}
                    </span>
                  </div>
                ))}
                {!isSubmitted && (
                  <div className="flex gap-2 animate-pulse">
                    <span className="text-muted-foreground select-none">
                      [{terminalOutput.length + 1}]
                    </span>
                    <span className="text-primary tracking-tighter">_</span>
                  </div>
                )}
              </div>

              {/* Scan Line Effect */}
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />
            </div>

            {/* Terminal Bottom Controls */}
            <div className="bg-muted/30 rounded-b-xl border border-white/10 p-4 flex justify-between items-center">
              <div className="flex gap-4">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ scale: 1.2, rotate: 12 }}
                    className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                    style={{ "--hover-color": social.color } as any}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
              <div className="text-[10px] font-jetbrains text-muted-foreground uppercase tracking-widest">
                Port: 8080 // Status: Secure
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-jetbrains uppercase tracking-widest text-muted-foreground">
                        Name: &gt; Enter your name: _
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="MUDASSIR"
                          {...field}
                          className="bg-muted/10 border-white/5 focus-visible:ring-accent focus-visible:border-accent text-lg py-6 font-orbitron"
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-red-500 font-jetbrains" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-jetbrains uppercase tracking-widest text-muted-foreground">
                        Email: &gt; Enter your email: _
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="mudassir@domain.com"
                          {...field}
                          className="bg-muted/10 border-white/5 focus-visible:ring-accent focus-visible:border-accent text-lg py-6 font-orbitron"
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-red-500 font-jetbrains" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-jetbrains uppercase tracking-widest text-muted-foreground">
                        Message: &gt; Enter your message: _
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Let's build something futuristic..."
                          {...field}
                          className="bg-muted/10 border-white/5 focus-visible:ring-accent focus-visible:border-accent text-lg min-h-[150px] font-orbitron"
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-red-500 font-jetbrains" />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isSubmitted}
                  className="w-full bg-accent hover:bg-accent/80 text-white font-bold h-14 text-lg font-orbitron tracking-widest glow-orange transition-all active:scale-95 group"
                >
                  <span className="flex items-center gap-2">
                    {isSubmitted ? "MESSAGE_SENT" : "SEND_MESSAGE"}
                    {!isSubmitted && (
                      <Send
                        size={20}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    )}
                  </span>
                </Button>
              </form>
            </Form>

            <div className="mt-8 flex items-center justify-between text-[10px] font-jetbrains text-muted-foreground uppercase tracking-widest p-4 border border-white/5 rounded-lg bg-muted/5">
              <div className="flex items-center gap-2">
                <Shield size={12} className="text-secondary" /> Secure
                Connection Established
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare size={12} className="text-primary" /> Multi-modal
                Input Supported
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
