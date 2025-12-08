import React from "react";

// ✅ GUARANTEED BUILD-SAFE VERSION FOR NETLIFY + VITE
// - Black & white theme
// - Features + Pricing restored
// - Contact form via Formspree
// - Floating chatbot also sends to Formspree
// - NO conditional JSX around the form (prevents build errors)

const FORMSPREE_URL = "https://formspree.io/f/xeoylezk";

export default function VoiceAIDealershipLandingPage() {
  const [chatOpen, setChatOpen] = React.useState(false);
  const [chatInput, setChatInput] = React.useState("");
  const [chatMessages, setChatMessages] = React.useState([
    { role: "agent", text: "Hi! I’m Luumiyo Support. Want a demo, pricing, or integrations?" }
  ]);

  const [lead, setLead] = React.useState({ name: "", email: "", phone: "", intent: "" });

  // ✅ Send chatbot lead to Formspree
  const sendChatLeadToFormspree = async (finalLead) => {
    try {
      await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalLead)
      });
      console.log("✅ Chat lead sent to Formspree", finalLead);
    } catch (err) {
      console.error("❌ Chat Formspree error", err);
    }
  };

  const sendChatMessage = () => {
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    const lower = userText.toLowerCase();
    const userMsg = { role: "user", text: userText };

    let reply = "Thanks! Can I get your name, email, phone, and what you’re interested in?";

    const updatedLead = { ...lead };

    if (!updatedLead.name) updatedLead.name = userText;
    else if (!updatedLead.email && userText.includes("@")) updatedLead.email = userText;
    else if (!updatedLead.phone && userText.replace(/\D/g, "").length >= 10) updatedLead.phone = userText;
    else if (!updatedLead.intent) updatedLead.intent = userText;

    if (updatedLead.name && updatedLead.email && updatedLead.phone && updatedLead.intent) {
      reply = "✅ Thanks! A Luumiyo specialist will contact you shortly. You can also call +1 437 559 1359 now.";
      sendChatLeadToFormspree(updatedLead);
    }

    setLead(updatedLead);
    setChatMessages(prev => [...prev, userMsg, { role: "agent", text: reply }]);
    setChatInput("");
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* HEADER */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex justify-between border-b border-black/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-bold">L</div>
          <div>
            <h1 className="font-semibold">Luumiyo</h1>
            <p className="text-sm opacity-70">Voice AI for Dealerships</p>
          </div>
        </div>
        <a href="tel:+14375591359" className="bg-black text-white px-4 py-2 rounded">Call +1 437 559 1359</a>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold">Turn Every Missed Call Into a Sold Appointment</h2>
            <p className="mt-4 opacity-80">24/7 Voice AI for bookings, service, and lead capture.</p>
            <div className="mt-6">
              <a href="tel:+14374765610" className="bg-black text-white px-6 py-3 rounded">Try Live Voice Demo</a>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="mt-20 grid md:grid-cols-3 gap-6">
          {["24/7 Call Answering","Service & Sales Booking","Live Agent Transfers","CRM Integrations","Realistic Voices","Multilingual Support"].map((f) => (
            <div key={f} className="border border-black/10 p-6 rounded">
              <h3 className="font-semibold">{f}</h3>
            </div>
          ))}
        </section>

        {/* PRICING */}
        <section className="mt-20 grid md:grid-cols-3 gap-6">
          <div className="border p-6"><h4>Starter</h4><p>$149/mo</p></div>
          <div className="border-2 p-6 font-bold"><h4>Pro</h4><p>$349/mo</p></div>
          <div className="border p-6"><h4>Enterprise</h4><p>Custom</p></div>
        </section>

        {/* CONTACT FORM (FORMSPREE) */}
        <section className="mt-20 border p-8 rounded">
          <h3 className="text-2xl font-bold mb-6">Start Your Free Pilot</h3>
          <form action={FORMSPREE_URL} method="POST" className="grid md:grid-cols-2 gap-4">
            <input name="dealership" placeholder="Dealership Name" className="border p-3" required />
            <input name="name" placeholder="Your Name" className="border p-3" required />
            <input name="email" type="email" placeholder="Email" className="border p-3" required />
            <input name="phone" placeholder="Phone" className="border p-3" />
            <textarea name="goals" placeholder="Your Goals" className="border p-3 md:col-span-2"></textarea>
            <button type="submit" className="bg-black text-white px-6 py-3 md:col-span-2">Submit</button>
          </form>
        </section>

        <footer className="mt-24 opacity-70">© {new Date().getFullYear()} Luumiyo</footer>
      </main>

      {/* CHATBOT */}
      <div className="fixed bottom-5 right-5 z-50">
        {chatOpen && (
          <div className="bg-white border w-80 rounded shadow-lg flex flex-col">
            <div className="bg-black text-white p-3 font-semibold">Luumiyo Chat</div>
            <div className="p-3 flex-1 text-sm overflow-y-auto">
              {chatMessages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                  <span className="inline-block border p-2 my-1">{m.text}</span>
                </div>
              ))}
            </div>
            <div className="flex border-t">
              <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 p-2" />
              <button onClick={sendChatMessage} className="bg-black text-white px-4">Send</button>
            </div>
          </div>
        )}
        <button onClick={() => setChatOpen(o => !o)} className="bg-black text-white px-5 py-3 rounded-full">Chat</button>
      </div>
    </div>
  );
}
