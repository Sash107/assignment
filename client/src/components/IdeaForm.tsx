"use client";
import { useState } from "react";
import { createIdea } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function IdeaForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return alert("Please fill all fields");
    
    setLoading(true);
    try {
      const res = await createIdea({ title, description });
      if (res && res._id) {
        router.push(`/idea/${res._id}`);
      } else {
        alert("Something went wrong");
      }
    } catch (err) {
      alert("Error submitting idea");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form suppressHydrationWarning onSubmit={handleSubmit} className="space-y-8 relative z-10">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2 uppercase tracking-wider">
            Project Title
          </label>
          <input 
            suppressHydrationWarning
            placeholder="e.g. AI-Powered Sustainable Fashion Marketplace" 
            value={title}
            onChange={e=>setTitle(e.target.value)} 
            className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-lg text-black font-medium placeholder:text-slate-400"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2 uppercase tracking-wider">
            Tell us about your idea
          </label>
          <textarea 
            suppressHydrationWarning
            placeholder="What problem are you solving? Who are your customers? How does it work? Be as detailed as you like..." 
            rows={6}
            value={description}
            onChange={e=>setDescription(e.target.value)} 
            className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all text-lg text-black font-medium placeholder:text-slate-400 resize-none"
          />
        </div>
      </div>
      
      <div className="pt-4">
        <button 
          suppressHydrationWarning
          type="submit"
          disabled={loading}
          className={`w-full py-5 rounded-2xl font-black text-xl text-white shadow-2xl transition-all relative overflow-hidden group/btn ${
            loading 
            ? 'bg-slate-400 cursor-not-allowed shadow-none' 
            : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-blue-200'
          }`}
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            {loading ? (
              <>
                <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                AI is crunching the numbers...
              </>
            ) : (
              <>
                Validate My Startup
                <svg className="h-6 w-6 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </span>
          {!loading && (
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-white/20 to-blue-400/0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]"></div>
          )}
        </button>
        <p className="text-center text-slate-400 text-sm mt-6 font-medium">
          Free analysis powered by HuggingFace's API
        </p>
      </div>
    </form>
  );
}