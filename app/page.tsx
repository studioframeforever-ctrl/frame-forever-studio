"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "917767880224"; // Replace with your WhatsApp number, including country code.

export default function Home() {
  const [form, setForm] = useState({
    name: "", phone: "", event: "Wedding Photography", date: "", location: "", message: ""
  });

  function submitBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = [
      "Hello Frame & Forever Studio! I'd like to enquire about a booking.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.event}`,
      `Event date: ${form.date || "Not decided"}`,
      `Location: ${form.location || "Not provided"}`,
      `Message: ${form.message || "—"}`
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home"><span className="brand-mark">F<span>&</span>F</span><span>FRAME & FOREVER<small>STUDIO</small></span></a>
        <div className="navlinks"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a className="nav-cta" href="#booking">Enquire Now ↗</a></div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">WEDDING · PRE-WEDDING · PORTRAITS</p>
          <h1>Moments fade.<br/><em>Stories</em> stay forever.</h1>
          <p className="hero-copy">We turn your once-in-a-lifetime moments into timeless frames.</p>
          <a className="button button-light" href="#booking">LET’S CREATE YOUR STORY <span>↗</span></a>
        </div>
        <div className="hero-foot"><span>BASED IN MAHARASHTRA</span><span>01 — 04</span></div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow dark">THE ART OF PRESERVING FEELINGS</p>
        <h2>Not just photographs.<br/><em>Forever memories.</em></h2>
        <p className="intro-copy">From the quiet glances to the grand celebrations, we capture the emotion behind every frame — naturally, beautifully, forever.</p>
      </section>

      <section className="work section" id="work">
        <div className="section-head"><div><p className="eyebrow dark">SELECTED STORIES</p><h2>Frames that <em>feel.</em></h2></div><p>Every love story has its own light.<br/>Here’s where yours begins.</p></div>
        <div className="gallery">
          <div className="gallery-card g1"><span>01 / WEDDINGS</span></div>
          <div className="gallery-card g2"><span>02 / PRE-WEDDINGS</span></div>
          <div className="gallery-card g3"><span>03 / PORTRAITS</span></div>
        </div>
      </section>

      <section className="services section" id="services">
        <p className="eyebrow">WHAT WE CAPTURE</p><h2>Made to be <em>remembered.</em></h2>
        <div className="service-list">
          <div><span>01</span><h3>Wedding Photography</h3><p>The rituals, the laughter, the beautiful in-between.</p><b>↗</b></div>
          <div><span>02</span><h3>Pre-Wedding Films & Photos</h3><p>Your story, captured before the big day.</p><b>↗</b></div>
          <div><span>03</span><h3>Portrait Photography</h3><p>Authentic portraits with a timeless finish.</p><b>↗</b></div>
          <div><span>04</span><h3>Events & Celebrations</h3><p>Every detail, every emotion, thoughtfully framed.</p><b>↗</b></div>
        </div>
      </section>

      <section className="booking section" id="booking">
        <div className="booking-copy"><p className="eyebrow">YOUR STORY STARTS HERE</p><h2>Let’s make it <em>forever.</em></h2><p>Tell us a little about your celebration. We’ll connect with you on WhatsApp to discuss the details.</p><div className="contact-note">FRAME & FOREVER STUDIO<br/><span>Photography with feeling.</span></div></div>
        <form className="booking-form" onSubmit={submitBooking}>
          <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></label>
          <label>Mobile number<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91"/></label>
          <label>Service<select value={form.event} onChange={e=>setForm({...form,event:e.target.value})}><option>Wedding Photography</option><option>Pre-Wedding Shoot</option><option>Portrait Photography</option><option>Event Photography</option><option>Other</option></select></label>
          <label>Event date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label>
          <label className="full">Event location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="City / venue"/></label>
          <label className="full">A little more about your plans<textarea rows={3} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Share any details you’d like us to know"/></label>
          <button className="button button-dark full" type="submit">SEND ENQUIRY ON WHATSAPP <span>↗</span></button>
          <small className="full form-note">This form opens WhatsApp with your enquiry pre-filled. Your booking is confirmed only after our team contacts you.</small>
        </form>
      </section>

      <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">F<span>&</span>F</span><span>FRAME & FOREVER<small>STUDIO</small></span></a><p>REAL MOMENTS. TIMELESS FRAMES.</p><a href="#booking">BOOK YOUR DATE ↗</a><small>© {new Date().getFullYear()} Frame & Forever Studio. All rights reserved.</small></footer>
    </main>
  );<p className="eyebrow dark">FOUNDED BY</p>
<h3>Dhruv Sapate</h3>
<p>Founder & Creative Photographer</p>
}
