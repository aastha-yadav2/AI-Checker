import { useState } from 'react';
import { Play, Loader2, CheckCircle2, XCircle, ChevronRight, X } from 'lucide-react';
import { api } from '../services/api';

interface DemoStep {
  step: string;
  status: 'completed' | 'failed' | 'warning';
  error?: string;
  time?: number;
}

export default function DemoMode() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState<DemoStep[]>([]);
  const [totalTime, setTotalTime] = useState<number | null>(null);
  const [error, setError] = useState('');

  const runDemo = async () => {
    setIsRunning(true);
    setSteps([]);
    setTotalTime(null);
    setError('');

    try {
      // Simulate real-time progress for the UI by showing pending steps
      const pendingSteps = [
        'Load Job Description',
        'Gemini Job Analysis',
        'Semantic Embeddings & FAISS Index',
        'Hybrid AI Ranking',
        'Submission Generation',
        'Submission Validation'
      ];
      
      const response = await api.post('/api/v1/demo/run');
      
      if (response.data) {
        setSteps(response.data.steps || []);
        if (response.data.total_time) {
          setTotalTime(response.data.total_time);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Demo failed to execute');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 gradient-primary text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-blue-500/25 transition-all flex items-center gap-3 group animate-slide-in-left"
      >
        <div className="bg-white/20 p-2 rounded-full group-hover:scale-110 transition-transform">
          <Play className="w-5 h-5 fill-current" />
        </div>
        <span className="font-bold tracking-wide">Run Demo Pipeline</span>
      </button>

      {/* Overlay Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass-card max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl border-primary-500/30">
            
            {/* Header */}
            <div className="p-6 border-b th-border flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold th-heading flex items-center gap-2">
                  <Play className="w-5 h-5 text-blue-500 fill-current" />
                  End-to-End Demo
                </h2>
                <p className="text-sm th-muted mt-1">Executes the complete AI screening pipeline.</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                disabled={isRunning}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors disabled:opacity-50"
              >
                <X className="w-5 h-5 th-muted" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              
              {!isRunning && steps.length === 0 && !error && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className="th-muted text-sm mb-6 max-w-xs mx-auto">
                    This will process the loaded Job Description against all 100+ candidates using Gemini and FAISS.
                  </p>
                  <button
                    onClick={runDemo}
                    className="gradient-primary text-white font-bold py-3 px-8 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-blue-500/20"
                  >
                    Start Pipeline
                  </button>
                </div>
              )}

              {isRunning && steps.length === 0 && (
                <div className="text-center py-12 space-y-4">
                  <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
                  <p className="font-medium animate-pulse th-heading">Running complete AI pipeline...</p>
                  <p className="text-xs th-muted">This may take 10-30 seconds depending on API limits.</p>
                </div>
              )}

              {(steps.length > 0 || error) && (
                <div className="space-y-4">
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border th-border">
                      <div className="mt-0.5">
                        {step.status === 'completed' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                        {step.status === 'failed' && <XCircle className="w-5 h-5 text-red-500" />}
                        {step.status === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-500" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold th-heading text-sm">{step.step}</h4>
                        {step.error && <p className="text-xs text-red-500 mt-1">{step.error}</p>}
                      </div>
                      {step.time !== undefined && (
                        <div className="text-xs th-muted font-mono">{step.time}s</div>
                      )}
                    </div>
                  ))}
                  
                  {isRunning && steps.length > 0 && (
                     <div className="flex items-center gap-3 p-4 th-muted text-sm">
                       <Loader2 className="w-4 h-4 animate-spin" />
                       Processing next step...
                     </div>
                  )}

                  {error && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-start gap-3">
                      <XCircle className="w-5 h-5 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Footer */}
            {(steps.length > 0 && !isRunning) && (
              <div className="p-6 border-t th-border bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between">
                <div>
                  <p className="text-xs th-muted font-semibold uppercase tracking-wider">Total Time</p>
                  <p className="text-lg font-bold th-heading">{totalTime ? `${totalTime}s` : '--'}</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-white dark:bg-slate-800 border th-border px-6 py-2 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Close
                </button>
              </div>
            )}
            
          </div>
        </div>
      )}
    </>
  );
}
