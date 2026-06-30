export default function LoadingSkeleton() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="space-y-3">
        <div className="h-8 w-64 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse" />
        <div className="h-4 w-96 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="glass-card p-6 h-32 animate-pulse bg-slate-200/50 dark:bg-slate-800/50" />
        ))}
      </div>
      
      <div className="glass-card p-6 h-96 animate-pulse bg-slate-200/50 dark:bg-slate-800/50" />
    </div>
  );
}
