import React from "react";

// Luumiyo Voice AI – Dealership Landing Page (PURE BLACK & WHITE)
// ✅ Stable version
// ✅ Live call visual on the right (phone mockup)
// ✅ Direct phone demo CTA
// ✅ Intelligent multi-step chatbot with lead capture (frontend only)

export default function VoiceAIDealershipLandingPage() {
  const [formSubmitted, setFormSubmitted] = React.useState(false);

  // ✅ Handle Formspree submission with in-page success state
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await fetch("https://formspree.io/f/xeoylezk", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: formData,
      });

      setFormSubmitted(true);
      form.reset();
    } catch (err) {
      alert("Submission failed. Please try again or call us directly.");
      console.error("Formspree error:", err);
    }
  };
  // ✅ Send chatbot lead to Formspree
  const sendChatLeadToFormspree = async (lead) => {
    try {
      await fetch("https://formspree.io/f/xeoylezk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Chatbot",
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          intent: lead.intent,
        })
      });

      console.log("✅ Chat lead sent to Formspree");
    } catch (err) {
      console.error("❌ Formspree chat error:", err);
    }
  };
  // ✅ Netlify-safe contact form submit (prevents 404 redirect)
  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as any).toString(),
      });

      alert("✅ Thanks! Your request was submitted successfully.");
      form.reset();
    } catch (err) {
      console.error("❌ Netlify form error:", err);
      alert("❌ Submission failed. Please try again or call us directly.");
    }
  };
  // ✅ Chatbot State
  const [chatOpen, setChatOpen] = React.useState(false);
  const [chatInput, setChatInput] = React.useState("");
  const [chatMessages, setChatMessages] = React.useState([
    { role: "agent", text: "Hi! I’m Luumiyo Support. Want a demo, pricing, or integrations?" }
  ]);

  // ✅ Lead Capture State
  const [leadStep, setLeadStep] = React.useState(0); // 0=name,1=email,2=phone,3=intent,4=done
  const [lead, setLead] = React.useState({ name: "", email: "", phone: "", intent: "" });

  // ✅ Intelligent Chat Handler (No API yet — safe & error-free)
  const sendChatMessage = () => {
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const lower = userText.toLowerCase();

    const userMsg = { role: "user", text: userText };
    let reply = "";

    if (leadStep === 0) {
      setLead(prev => ({ ...prev, name: userText }));
      reply = `Nice to meet you, ${userText}! What’s the best email to reach you at?`;
      setLeadStep(1);
    }
    else if (leadStep === 1) {
      if (!/@/.test(userText)) {
        reply = "Please enter a valid email address.";
      } else {
        setLead(prev => ({ ...prev, email: userText }));
        reply = "Great! What’s the best phone number to reach you at?";
        setLeadStep(2);
      }
    }
    else if (leadStep === 2) {
      const digits = userText.replace(/\D/g, "");
      if (digits.length < 10) {
        reply = "Please enter a valid phone number (at least 10 digits).";
      } else {
        setLead(prev => ({ ...prev, phone: userText }));
        reply = "Are you interested in a demo, pricing, or integrations?";
        setLeadStep(3);
      }
    }
    else if (leadStep === 3) {
      let intent = "General";
      if (lower.includes("demo")) intent = "Demo";
      else if (lower.includes("price") || lower.includes("pricing")) intent = "Pricing";
      else if (lower.includes("integr")) intent = "Integrations";

      const finalLead = { ...lead, intent };
      setLead(finalLead);

      reply = `✅ Thanks! Here’s what I captured:

Name: ${finalLead.name}
Email: ${finalLead.email}
Phone: ${finalLead.phone}
Interest: ${finalLead.intent}

Our team will follow up shortly. You can also try the live voice demo at +1 437 476 5610.`;

      sendChatLeadToFormspree(finalLead);
      setLeadStep(4);
    }
    else {
      if (lower.includes("pricing")) reply = "Plans start at $149/month. Want me to schedule a demo?";
      else if (lower.includes("call") || lower.includes("voice")) reply = "You can call our live AI now at +1 437 476 5610.";
      else if (lower.includes("crm") || lower.includes("integration")) reply = "We integrate with DealerSocket, HubSpot, VinSolutions and more.";
      else reply = "Thanks! A Luumiyo specialist will reach out shortly.";
    }

    setChatMessages(prev => [...prev, userMsg, { role: "agent", text: reply }]);
    setChatInput("");
  };

  return (
    <div className="min-h-screen bg-white text-black antialiased">
      {/* HEADER */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-black/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-black rounded flex items-center justify-center text-white font-bold text-xl">L</div>
          <div>
            <h1 className="text-lg font-semibold">Luumiyo</h1>
            <p className="text-sm opacity-70">Voice AI for car dealerships</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a className="hover:underline" href="#features">Features</a>
          <a className="hover:underline" href="#pricing">Pricing</a>
          <a className="hover:underline" href="#contact">Get a demo</a>
          <a
            href="tel:+14375591359"
            className="bg-black text-white px-4 py-2 rounded font-semibold"
          >
            Call Now: +1 437 559 1359
          </a>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* HERO WITH LIVE CALL VISUAL */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Turn Every Missed Call Into a Sold Appointment</h2>
            <p className="mt-4 text-lg opacity-80">
              Your 24/7 Voice AI agent that answers calls, books appointments, handles service inquiries, and nurtures leads.
            </p>

            <ul className="mt-6 space-y-3 text-sm opacity-90">
              <li>✓ Never miss another lead</li>
              <li>✓ Automated test drives & service bookings</li>
              <li>✓ Costs 90% less than a receptionist</li>
            </ul>

            <div className="mt-8 flex gap-3">
              <a
                href="tel:+14374765610"
                className="bg-black text-white px-6 py-3 rounded inline-flex items-center justify-center font-semibold"
              >
                ▶ Try Live Voice Demo — Call +1 437 476 5610
              </a>

              <a href="#contact" className="border border-black px-6 py-3 rounded">
                Book Demo
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white border border-black/10 shadow-lg rounded-2xl p-6 max-w-md mx-auto">
              <div className="w-full h-96 bg-white border border-black/10 rounded-lg flex items-center justify-center">
                <div className="w-48 h-96 bg-black rounded-xl overflow-hidden flex items-center justify-center">
                  <div className="w-40 h-80 bg-white rounded-lg flex flex-col p-4 gap-3">
                    <div className="h-5 bg-black/10 rounded w-3/4"></div>
                    <div className="flex-1 border border-black/10 p-2 text-xs opacity-80">
                      Incoming call…
                      <br /><br />
                      “Thanks for calling Midtown Auto. Are you calling about sales or service today?”
                    </div>
                    <div className="h-10 bg-black rounded text-white flex items-center justify-center text-xs">Live Call</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[ 
            { title: '24/7 Call Answering', desc: 'Never miss a lead. AI picks up every call instantly.' },
            { title: 'Service & Sales Booking', desc: 'Books test drives and service appointments automatically.' },
            { title: 'Live Agent Transfer', desc: 'Warm transfer to your real staff when needed.' },
            { title: 'CRM Integrations', desc: 'DealerSocket, HubSpot, VinSolutions & more.' },
            { title: 'Realistic AI Voices', desc: 'Natural, human-sounding voices.' },
            { title: 'Multilingual Support', desc: 'English, Spanish, and more.' }
          ].map((f) => (
            <div key={f.title} className="bg-white border border-black/10 p-6 rounded-lg">
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm opacity-80">{f.desc}</p>
            </div>
          ))}
        </section>

        {/* PRICING */}
        <section id="pricing" className="mt-24">
          <h3 className="text-2xl font-bold">Simple Pricing</h3>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-black/10 p-6 rounded-lg">
              <h4 className="font-semibold">Starter</h4>
              <div className="text-3xl font-bold mt-2">$149/mo</div>
              <p className="text-sm mt-2 opacity-70">250 minutes</p>
              <a href="#contact" className="mt-4 inline-block bg-black text-white px-4 py-2 rounded">Start Pilot</a>
            </div>

            <div className="bg-white border-2 border-black p-6 rounded-lg">
              <h4 className="font-semibold">Pro</h4>
              <div className="text-3xl font-bold mt-2">$349/mo</div>
              <p className="text-sm mt-2 opacity-70">750 minutes + CRM</p>
              <a href="#contact" className="mt-4 inline-block bg-black text-white px-4 py-2 rounded">Start Trial</a>
            </div>

            <div className="bg-white border border-black/10 p-6 rounded-lg">
              <h4 className="font-semibold">Enterprise</h4>
              <div className="text-3xl font-bold mt-2">Custom</div>
              <p className="text-sm mt-2 opacity-70">Unlimited</p>
              <a href="#contact" className="mt-4 inline-block bg-black text-white px-4 py-2 rounded">Contact Sales</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-24 bg-white border border-black/10 p-8 rounded-lg">
          <h3 className="text-2xl font-bold">Start Your Free Pilot</h3>

          {!formSubmitted ? (
          <form
            action="https://formspree.io/f/xeoylezk"
            method="POST"
            onSubmit={handleFormSubmit}
            className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
          >
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="bot-field" />
            <input type="hidden" name="subject" value="New Luumiyo Demo Request" />
            <input type="hidden" name="bot-field" />

            <input
              className="p-3 rounded border border-black/20"
              name="dealership"
              placeholder="Dealership name"
              required
            />
            <input
              className="p-3 rounded border border-black/20"
              name="name"
              placeholder="Contact name"
              required
            />
            <input
              className="p-3 rounded border border-black/20"
              name="email"
              type="email"
              placeholder="Email"
              required
            />
            <input
              className="p-3 rounded border border-black/20"
              name="phone"
              placeholder="Phone number"
            />
            <textarea
              className="p-3 rounded border border-black/20 md:col-span-2"
              name="goals"
              placeholder="Goals"
            ></textarea>
            <button type="submit" className="bg-black text-white px-6 py-3 rounded md:col-span-2">
              Request Pilot
            </button>
                      {/* ✅ Netlify static fallback for detection */}
            <noscript>
              <form name="contact" method="POST" data-netlify="true">
                <input type="hidden" name="form-name" value="contact" />
                        </form>
        ) : (
          <div className="mt-8 border border-black p-8 rounded-lg text-center">
            <h4 className="text-2xl font-bold mb-2">✅ Thank you!</h4>
            <p className="opacity-80">Your request has been received. A Luumiyo specialist will contact you shortly.</p>
            <p className="mt-4 font-semibold">Or call us directly:</p>
            <a href="tel:+14375591359" className="inline-block mt-2 bg-black text-white px-6 py-3 rounded">+1 437 559 1359</a>
          </div>
        )
            </noscript>
          </form>
        </section>

        <footer className="mt-24 py-8 text-sm opacity-70">
          © {new Date().getFullYear()} Luumiyo • Privacy • Terms
        </footer>
      </main>

      {/* ✅ INTELLIGENT CHATBOT */}
      <div className="fixed bottom-5 right-5 z-50">
        {chatOpen && (
          <div className="mb-3 w-80 bg-white border border-black/20 rounded-xl shadow-lg flex flex-col overflow-hidden">
            <div className="bg-black text-white p-3 text-sm font-semibold flex items-center justify-between">
              <span>Luumiyo Support</span>
              <button onClick={() => setChatOpen(false)} className="text-xs">✕</button>
            </div>

            <div className="flex-1 p-3 space-y-2 text-sm overflow-y-auto max-h-72">
              {chatMessages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                  <span className={m.role === "user" ? "inline-block bg-black text-white px-3 py-1 rounded" : "inline-block border border-black/20 px-3 py-1 rounded"}>
                    {m.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex border-t border-black/20">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
                className="flex-1 p-2 text-sm outline-none"
                placeholder="Type here…"
              />
              <button onClick={sendChatMessage} className="bg-black text-white px-4 text-sm">Send</button>
            </div>
          </div>
        )}

        <button
          onClick={() => setChatOpen(o => !o)}
          className="bg-black text-white px-5 py-3 rounded-full shadow-lg font-semibold"
        >
          {chatOpen ? "Close Chat" : "Chat"}
        </button>
      </div>
    </div>
  );
}

// ✅ Dev-time sanity check
if (typeof process !== "undefined" && process.env?.NODE_ENV !== "production") {
  console.assert(typeof VoiceAIDealershipLandingPage === "function", "Component must be a function");
}
