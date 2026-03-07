import { Search } from "lucide-react";

export const EmptyState = ({ query }) => (
  <div className="text-center py-20 backdrop-blur-sm bg-white/5 rounded-2xl border border-white/10">
    <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
    <p className="text-white font-semibold mb-1">No results for "{query}"</p>
    <p className="text-slate-500 text-sm">Try "IoT", "website", or "sensor"</p>
  </div>
);