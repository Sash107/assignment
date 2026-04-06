"use client";

export default function ExportPdfButton() {
  return (
    <button
      onClick={() => window.print()}
      className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors print:hidden"
    >
      Export PDF
    </button>
  );
}
