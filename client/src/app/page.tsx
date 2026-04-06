import IdeaForm from "@/components/IdeaForm";

export default function Home() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-100 mb-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Deep AI Analysis Active
          </div>
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-tight">
            Stop Guessing, <br />
            <span className="text-blue-600">Start Validating.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Get instant, AI-powered insights on your startup idea. We analyze market fit, 
            tech stacks, and risks so you can build with confidence.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-blue-100/50 p-8 sm:p-12 border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
             <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
             </svg>
          </div>
          <IdeaForm />
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="font-bold  text-lg">Market Analysis</h3>
            <p className="text-slate-500 text-sm">We find your competitors and identify your unique edge.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold  text-lg">Tech Blueprint</h3>
            <p className="text-slate-500 text-sm">Get a recommended tech stack tailored to your specific idea.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-lg">Risk Assessment</h3>
            <p className="text-slate-500 text-sm">Spot potential pitfalls before you write a single line of code.</p>
          </div>
        </div>
      </div>
    </div>
  );
}