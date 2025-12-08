import React from "react";

// Luumiyo Voice AI – Dealership Landing Page (PURE BLACK & WHITE)
//  Stable version
//  Live call visual on the right (phone mockup)
//  Direct phone demo CTA
//  Intelligent multi-step chatbot with lead capture
//  BOTH Chatbot + Contact Form send to Formspree (email delivery)

const FORMSPREE_URL = "https://formspree.io/f/xeoylezk";

export default function VoiceAIDealershipLandingPage() {
  //  Chatbot State
  const [chatOpen, setChatOpen] = React.useState(false);
  const [chatInput, setChatInput] = React.useState("");
  const [chatMessages, setChatMessages] = React.useState([
    { role: "agent", text: "Hi! I’m Luumiyo Support. Want a demo, pricing, or integrations?" }
  ]);

  //  Lead Capture State
  const [leadStep, setLeadStep] = React.useState(0); // 0=name,1=email,2=phone,3=intent,4=done
  const [lead, setLead] = React.useState({ name: "", email: "", phone: "", intent: "" });

  

  //  SEND CHATBOT LEAD TO FORMSPREE
  const sendChatLeadToFormspree = async (finalLead) => {
    try {
      await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...finalLead, source: "Chatbot" })
      });
      console.log(" Chatbot lead sent to email");
    } catch (err) {
      console.error("❌ Chatbot Formspree error:", err);
    }
  };

  //  Intelligent Chat Handler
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

      reply = ` Thanks! Here’s what I captured:\n\nName: ${finalLead.name}\nEmail: ${finalLead.email}\nPhone: ${finalLead.phone}\nInterest: ${finalLead.intent}\n\nOur team will follow up shortly. You can also call +1 437 559 1359.`;

      sendChatLeadToFormspree(finalLead);
      setLeadStep(4);
    }
    else {
      if (lower.includes("pricing")) reply = "Plans start at $149/month. Want me to schedule a demo?";
      else if (lower.includes("call") || lower.includes("voice")) reply = "You can call our live AI now at +1 437 559 1359.";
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
          <a href="tel:+14375591359" className="bg-black text-white px-4 py-2 rounded font-semibold">
            Call Now: +1 437 559 1359
          </a>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Turn Every Missed Call Into a Sold Appointment</h2>
            <p className="mt-2 text-lg opacity-80">24/7 Voice AI that answers, books, and converts calls into revenue.</p>
            <div className="mt-4 flex gap-3">
              <a href="tel:+14374765610" className="bg-black text-white px-6 py-3 rounded">Try Live Voice Demo — Call +1 437 476 5610</a>
              <a href="#contact" className="border border-black px-6 py-3 rounded">Book Demo</a>
            </div>

            {/* MONTHLY ROI EXAMPLE (CRISP) */}
            <div className="mt-6 border border-black/10 p-5 rounded-lg text-sm">
              <h4 className="font-semibold mb-2">Example Monthly ROI</h4>
              <ul className="space-y-1 opacity-90">
                <li>600 calls / month</li>
                <li>150 recovered (25% missed)</li>
                <li>23 new bookings (15% conversion)</li>
                <li>$1,500 avg gross per deal</li>
              </ul>
              <p className="mt-3 font-semibold">Added Gross Profit: ~$34,500 / month</p>
              <p className="mt-1 opacity-70">Luumiyo cost: $149–$349 / month</p>
            </div>
          </div>

          {/* RIGHT: LIVE CALL VISUAL */}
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

        {/* SOCIAL PROOF */}
        <section className="mt-10 border-t border-b border-black/10 py-8">
          <div className="text-center mb-6">
            <p className="text-sm uppercase tracking-wide opacity-70">Trusted by dealers across North America</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center mb-8">
            {["Auto Group One", "Midtown Motors", "Premier Auto", "Northstar Cars"].map((brand) => (
              <div key={brand} className="border border-black/10 py-3 px-4 text-center text-sm font-semibold">
                {brand}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="border border-black/10 p-6 rounded-lg">
              <p className="text-sm opacity-80">“We were missing 30% of our calls. With Luumiyo, we miss zero. Service bookings jumped immediately.”</p>
              <p className="mt-3 text-sm font-semibold">— GM, Ontario Dealership</p>
            </div>
            <div className="border border-black/10 p-6 rounded-lg">
              <p className="text-sm opacity-80">“The AI sounds incredibly human. Customers think it’s our receptionist.”</p>
              <p className="mt-3 text-sm font-semibold">— Sales Director, Midwest Auto Group</p>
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
        {/* PRICING */}
        <section id="pricing" className="mt-24">
          <h3 className="text-2xl font-bold">Simple, Transparent Pricing</h3>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-black/10 p-6 rounded-lg flex flex-col">
              <h4 className="font-semibold">Starter</h4>
              <div className="text-3xl font-bold mt-2">$149/mo</div>
              <ul className="text-sm mt-4 space-y-2 opacity-80">
                <li>250 voice minutes</li>
                <li>1 AI phone agent</li>
                <li>Sales and service call handling</li>
                <li>Appointment booking</li>
                <li>Call analytics and reporting</li>
                <li>Email lead capture</li>
              </ul>
              <a href="#contact" className="mt-6 inline-block bg-black text-white px-4 py-2 rounded text-center">Start Pilot</a>
            </div>

            <div className="bg-white border-2 border-black p-6 rounded-lg flex flex-col">
              <h4 className="font-semibold">Pro</h4>
              <div className="text-3xl font-bold mt-2">$349/mo</div>
              <ul className="text-sm mt-4 space-y-2 opacity-80">
                <li>750 voice minutes</li>
                <li>2–3 concurrent AI agents</li>
                <li>Full sales and service automation</li>
                <li>CRM integration</li>
                <li>Live agent warm transfers</li>
                <li>Call analytics and conversion tracking</li>
              </ul>
              <a href="#contact" className="mt-6 inline-block bg-black text-white px-4 py-2 rounded text-center">Start Trial</a>
            </div>

            <div className="bg-white border border-black/10 p-6 rounded-lg flex flex-col">
              <h4 className="font-semibold">Enterprise</h4>
              <div className="text-3xl font-bold mt-2">Custom</div>
              <ul className="text-sm mt-4 space-y-2 opacity-80">
                <li>Unlimited voice minutes</li>
                <li>Dedicated AI agents</li>
                <li>Advanced multi-location routing</li>
                <li>Custom CRM and inventory integrations</li>
                <li>Priority onboarding and support</li>
                <li>Advanced call analytics and dashboards</li>
              </ul>
              <a href="#contact" className="mt-6 inline-block bg-black text-white px-4 py-2 rounded text-center">Contact Sales</a>
            </div>
          </div>

          <p className="mt-8 text-sm opacity-70 max-w-3xl">
            All plans include real-time call tracking, booking reports, and performance analytics.
          </p>
        </section>

        

        {/* CONTACT FORM → FORMSPREE */}
        <section id="contact" className="mt-24 bg-white border border-black/10 p-8 rounded-lg">
          <h3 className="text-2xl font-bold">Start Your Free Pilot</h3>
          <form action={FORMSPREE_URL} method="POST" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="dealership" className="p-3 border" placeholder="Dealership Name" required />
            <input name="name" className="p-3 border" placeholder="Your Name" required />
            <input name="email" type="email" className="p-3 border" placeholder="Email" required />
            <input name="phone" className="p-3 border" placeholder="Phone" />
            <textarea name="goals" className="p-3 border md:col-span-2" placeholder="Your Goals"></textarea>
            <button type="submit" className="bg-black text-white px-6 py-3 md:col-span-2">Submit</button>
          </form>
        </section>

        <footer className="mt-24 py-8 text-sm opacity-70">© {new Date().getFullYear()} Luumiyo • Privacy • Terms</footer>
      </main>

      {/*  CHATBOT */}
      <div className="fixed bottom-5 right-5 z-50">
        {chatOpen && (
          <div className="mb-3 w-80 bg-white border rounded-xl shadow-lg flex flex-col overflow-hidden">
            <div className="bg-black text-white p-3 text-sm font-semibold flex justify-between">
              <span>Luumiyo Support</span>
              <button onClick={() => setChatOpen(false)}>✕</button>
            </div>
            <div className="flex-1 p-3 space-y-2 text-sm overflow-y-auto max-h-72">
              {chatMessages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                  <span className="inline-block border px-3 py-1">{m.text}</span>
                </div>
              ))}
            </div>
            <div className="flex border-t">
              <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendChatMessage()} className="flex-1 p-2" />
              <button onClick={sendChatMessage} className="bg-black text-white px-4">Send</button>
            </div>
          </div>
        )}
        <button onClick={() => setChatOpen(o => !o)} className="bg-black text-white px-5 py-3 rounded-full">Chat</button>
      </div>
    </div>
  );
}
