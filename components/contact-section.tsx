"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Linkedin, Github, Send } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  // Your Google Form URL
  const GOOGLE_FORM_URL = "https://forms.gle/KmFy3s31C8TANci5A"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Create the prefilled Google Form URL with the user's data
    const baseUrl = "https://docs.google.com/forms/d/e/1FAIpQLScYYDy7AzQKHbUlQek2zpL0hwyBPkhYQX9n8wgLbxT-VEngJg/viewform"
    // Real entry IDs from your Google Form
    const params = new URLSearchParams({
      'usp': 'pp_url',
      'entry.2005620554': formData.name,     // Name field (corrected)
      'entry.1045781291': formData.email,    // Email field
      'entry.1166974658': formData.subject,  // Subject field
      'entry.839337160': formData.message    // Message field
    })
    
    // Open Google Form in a new tab
    window.open(`${baseUrl}?${params.toString()}`, '_blank')
    
    // Show success message and reset form
    setSubmitStatus("success")
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setSubmitStatus("idle")
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "simranpggw@gmail.com",
      href: "mailto:simranpggw@gmail.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "United Kingdom",
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://linkedin.com/in/simran-g-97002291",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View my projects",
      href: "https://github.com/Mejorarsim",
    },
  ]

  return (
    <section id="contact" className="py-16 md:py-20 bg-green text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="text-[32px] leading-[1.1] md:text-[40px] font-bold tracking-[-0.02em] text-white">Get in touch</h2>
            <p className="mt-2 text-[15px] leading-6 text-white/90 max-w-xl">
              If you'd like to talk through a project, a data engineering role or a platform problem you're working
              on, I'd be glad to hear from you.
            </p>

            <ul className="mt-8 border-t border-white/25">
              {contactInfo.map((info) => {
                const IconComponent = info.icon
                const row = (
                  <span className="flex items-center gap-3 py-3">
                    <IconComponent size={18} strokeWidth={1.5} className="text-yellow shrink-0" />
                    <span className="w-20 text-[13px] leading-5 text-white/80">{info.label}</span>
                    <span className="text-[15px] leading-6 text-white">{info.value}</span>
                  </span>
                )
                return (
                  <li key={info.label} className="border-b border-white/25">
                    {info.href ? (
                      <a href={info.href} target="_blank" rel="noopener noreferrer" className="block transition-colors duration-150 hover:bg-white/10">
                        {row}
                      </a>
                    ) : (
                      row
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="pop rounded-2xl bg-card text-foreground p-6 space-y-4 self-start">
            <h3 className="text-[20px] leading-6 font-bold text-foreground">Send a message</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-[13px] leading-5 text-muted-foreground mb-2">Name</label>
                <Input id="contact-name" name="name" value={formData.name} onChange={handleChange} required className="h-10 rounded-lg border-2 border-foreground bg-white text-[15px] text-foreground shadow-none" />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-[13px] leading-5 text-muted-foreground mb-2">Email</label>
                <Input id="contact-email" name="email" type="email" value={formData.email} onChange={handleChange} required className="h-10 rounded-lg border-2 border-foreground bg-white text-[15px] text-foreground shadow-none" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" className="block text-[13px] leading-5 text-muted-foreground mb-2">Subject</label>
              <Input id="contact-subject" name="subject" value={formData.subject} onChange={handleChange} required className="h-10 rounded-lg border-2 border-foreground bg-white text-[15px] text-foreground shadow-none" />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-[13px] leading-5 text-muted-foreground mb-2">Message</label>
              <Textarea id="contact-message" name="message" rows={4} value={formData.message} onChange={handleChange} required className="rounded-lg border-2 border-foreground bg-white text-[15px] text-foreground shadow-none" />
            </div>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
              <Send size={18} strokeWidth={1.5} />
              Open contact form
            </button>
            <p className="text-[13px] leading-5 text-meta">This opens a Google Form in a new tab with your details filled in</p>
            {submitStatus === "success" && (
              <p role="status" className="rounded-lg border border-border bg-raised px-3 py-2 text-[13px] leading-5 text-muted-foreground">
                Contact form opened. Submit it in the new tab to send your message.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
