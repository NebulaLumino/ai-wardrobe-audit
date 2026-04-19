"use client";
import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface FormData { [key: string]: string; }

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const appTitle = "AI Wardrobe Audit";
  const accent = "from-blue-500 via-indigo-500 to-purple-500";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const filled = `Conduct a wardrobe audit. Inventory: {inventory}. Missing: {missing}. Current style: {style}. Goals: {goals}. Provide: keep or donate breakdown, gaps analysis, outfit combinations from existing pieces, and a shopping list.`.replace(/\{\{(inventory|missing|style|goals)\}\}/g, (_, k) => form[k] || "");
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: filled, ...form })
      });
      const data = await res.json();
      setResult(data.result || "No result generated.");
    } catch { setResult("Error generating result."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className={`text-center mb-10 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
          <h1 className="text-4xl font-bold mb-2">{appTitle}</h1>
          <p className="text-gray-400">AI-powered fashion assistant</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div key="inventory">
            <label className="block text-sm font-medium text-gray-300 mb-1">Current Wardrobe Summary</label>
            <input type="text" value={form["inventory"] || ""} onChange={e => setForm({...form, "inventory": e.target.value})}
              placeholder="e.g. 40 tops, 25 pants, 10 dresses" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="missing">
            <label className="block text-sm font-medium text-gray-300 mb-1">Missing Essentials</label>
            <input type="text" value={form["missing"] || ""} onChange={e => setForm({...form, "missing": e.target.value})}
              placeholder="e.g. quality winter coat" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="style">
            <label className="block text-sm font-medium text-gray-300 mb-1">Current Style</label>
            <input type="text" value={form["style"] || ""} onChange={e => setForm({...form, "style": e.target.value})}
              placeholder="e.g. business casual" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="goals">
            <label className="block text-sm font-medium text-gray-300 mb-1">Wardrobe Goals</label>
            <input type="text" value={form["goals"] || ""} onChange={e => setForm({...form, "goals": e.target.value})}
              placeholder="e.g. more versatile" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <button type="submit" disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${accent} text-white hover:opacity-90 disabled:opacity-50 transition`}>
            {loading ? <><Loader2 className="animate-spin w-5 h-5"/>Generating...</> : <><Sparkles className="w-5 h-5"/>Generate</>}
          </button>
        </form>
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-pink-400">Result</h3>
            <div className="prose prose-invert prose-pink max-w-none whitespace-pre-wrap text-gray-300">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
