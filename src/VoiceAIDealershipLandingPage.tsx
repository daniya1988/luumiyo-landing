import React from "react";

export default function VoiceAIDealershipLandingPage() {
  const [chatOpen, setChatOpen] = React.useState(false);
  const [chatInput, setChatInput] = React.useState("");
  const [chatMessages, setChatMessages] = React.useState([
    { role: "agent", text: "Hi! I’m Luumiyo Support. Want a demo, pricing, or integrations?" }
  ]);

  const [leadStep, setLeadStep] = React.useState(0);
  const [lead, setLead] = React.useState({ name: "", email: "", phone: "", intent: "" });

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
    } else if (leadStep === 1) {
      if (!/@/.test(userText)) {
        reply = "Please enter a valid email address.";
      } else {
        setLead(prev => ({ ...prev, email: userText }));
        reply = "Great! What’s the best phone number to reach you at?";
        setLeadStep(2);
      }
    } else if (leadStep === 2) {
      const digits = userText.replace(/\D/g, "");
      if (digits.length < 10) {
        reply = "Please enter a valid phone number (at least 10 digits).";
      } else {
        setLead(prev => ({ ...prev, phone: userText }));
        reply = "Are you interested in a demo, pricing, or integrations?";
        setLeadStep(3);
      }
    } else if (leadStep === 3) {
      let intent = "General";
      if (lower.includes("demo")) intent = "Demo";
      else if (lower.includes("price") || lower.includes("pricing")) intent = "Pricing";
      else if (lower.includes("integr")) intent = "Integrations";

      const finalLead = { ...lead, intent };
      setLead(finalLead);

      reply = `✅ Thanks! Here’s what I captured:\n\nName: ${finalLead.name}\nEmail: ${finalLead.email}\nPhone: ${finalLead.phone}\nInterest: ${finalLead.intent}\n\nOur team will follow up shortly. You can also try the live voice demo at +1 437 476 5610.`;
      console.log("✅ Lead captured:", finalLead);
      setLeadStep(4);
    } else {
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
                  <span className={m.role === "user"
                    ? "inline-block bg-black text-white px-3 py-1 rounded"
                    : "inline-block border border-black/20 px-3 py-1 rounded"}
                  >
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
