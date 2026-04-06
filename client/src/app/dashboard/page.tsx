import { getIdeas } from "@/lib/api";

export default async function Dashboard() {
  const ideas = await getIdeas();

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight">Your Portfolio</h1>
            <p className="text-slate-500 mt-2 font-medium">Tracking and validating {ideas.length} startup ideas.</p>
          </div>
          <a 
            href="/" 
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-100"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            New Analysis
          </a>
        </div>

        {ideas.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-16 text-center border-2 border-dashed border-slate-100">
            <div className="bg-blue-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
               <svg className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674a1 1 0 00.707-.293l4.133-4.133a1 1 0 000-1.414l-4.133-4.133a1 1 0 00-.707-.293H9.663a1 1 0 00-.707.293L4.823 11.293a1 1 0 000 1.414l4.133 4.133a1 1 0 00.707.293z" />
               </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No ideas analyzed yet</h2>
            <p className="text-slate-500 text-lg mb-8 max-w-sm mx-auto">Start by submitting your first startup idea for a deep AI dive.</p>
            <a href="/" className="text-blue-600 font-bold text-lg hover:underline decoration-2 underline-offset-4">Get started now →</a>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {ideas.map((i: any) => (
              <a 
                key={i._id} 
                href={`/idea/${i._id}`}
                className="group bg-white p-8 rounded-3xl shadow-sm border-2 border-slate-50 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                     <span className="bg-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md">
                        {new Date(i.createdAt).toLocaleDateString()}
                     </span>
                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${
                        i.report?.profitability_score > 70 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                     }`}>
                        {i.report?.profitability_score || '??'}
                     </div>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight mb-3">
                    {i.title}
                  </h2>
                  <p className="text-slate-500 line-clamp-2 font-medium leading-relaxed">
                    {i.description}
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                   <span className="text-sm font-bold text-slate-400 group-hover:text-blue-500 transition-colors">View Deep Analysis</span>
                   <svg className="h-5 w-5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                   </svg>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}