import { getIdea } from "@/lib/api";
import ExportPdfButton from "@/components/ExportPdfButton";

export default async function IdeaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const idea = await getIdea(id);
  const r = idea.report;

  if (!idea) return <div className="p-8">Idea not found</div>;

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/50 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <a href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors group print:hidden">
              <svg className="h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Portfolio Dashboard
            </a>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">{idea.title}</h1>
            <p className="text-xl text-black font-medium leading-relaxed italic">"{idea.description}"</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
             <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Analysis Date</p>
                <p className="font-bold text-slate-900">{new Date(idea.createdAt).toLocaleDateString()}</p>
             </div>
             <div className="h-10 w-px bg-slate-100"></div>
             <ExportPdfButton />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674a1 1 0 00.707-.293l4.133-4.133a1 1 0 000-1.414l-4.133-4.133a1 1 0 00-.707-.293H9.663a1 1 0 00-.707.293L4.823 11.293a1 1 0 000 1.414l4.133 4.133a1 1 0 00.707.293z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Core Concept</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">The Problem</h3>
                  <p className="text-lg text-slate-700 leading-relaxed font-medium">{r.problem}</p>
                </div>
                <div className="h-px bg-slate-50"></div>
                <div>
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Ideal Customer</h3>
                  <p className="text-lg text-slate-700 leading-relaxed font-medium">{r.customer}</p>
                </div>
              </div>
            </section>

            <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-50 p-2 rounded-lg text-purple-600">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Market & Competition</h2>
              </div>
              <div className="space-y-6">
                <div>
                   <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Market Landscape</h3>
                   <p className="text-lg text-slate-700 leading-relaxed font-medium">{r.market}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {r.competitor && Array.isArray(r.competitor) ? r.competitor.map((c: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                       <p className="text-sm font-bold text-slate-800 leading-tight">
                         {typeof c === 'object' && c !== null ? (
                           <>
                             <span className="block mb-1">{c.name}</span>
                             <span className="block text-xs font-normal text-slate-500">{c.differentiation}</span>
                           </>
                         ) : c}
                       </p>
                    </div>
                  )) : (
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 col-span-3 font-medium">
                      {typeof r.competitor === 'object' && r.competitor !== null ? (
                        <>
                          <span className="block font-bold">{r.competitor.name}</span>
                          <span className="block text-sm font-normal text-slate-500 mb-1">{r.competitor.differentiation}</span>
                        </>
                      ) : r.competitor}
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <section className="bg-blue-600 p-8 rounded-[2rem] shadow-2xl shadow-blue-200 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
               </div>
               <h2 className="text-sm font-black uppercase tracking-[0.2em] mb-8 opacity-80">Profitability Score</h2>
               <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-7xl font-black tracking-tighter">{r.profitability_score}</span>
                  <span className="text-2xl font-bold opacity-60">/100</span>
               </div>
               <div className="space-y-4 relative z-10">
                  <p className="font-bold leading-relaxed text-blue-50 italic">"{r.justification}"</p>
                  <div className="h-px bg-blue-400/30"></div>
                  <div className="flex items-center justify-between">
                     <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Risk Assessment</span>
                     <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        r.risk_level?.toLowerCase() === 'low' ? 'bg-green-400 text-green-900' : 
                        r.risk_level?.toLowerCase() === 'high' ? 'bg-red-400 text-red-900' : 'bg-orange-400 text-orange-900'
                     }`}>
                        {r.risk_level} Risk
                     </span>
                  </div>
               </div>
            </section>

            <section className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
               <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Recommended Stack</h2>
               <div className="flex flex-wrap gap-2">
                 {r.tech_stack && Array.isArray(r.tech_stack) ? r.tech_stack.map((t: string, idx: number) => (
                   <span key={idx} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold border border-slate-200/50">
                     {t}
                   </span>
                 )) : <span className="text-slate-700 font-bold">{r.tech_stack}</span>}
               </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
  }