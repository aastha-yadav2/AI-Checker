import { useState, useEffect } from 'react';
import { FileDown, FileCheck, CheckCircle2, XCircle, AlertTriangle, FileSpreadsheet } from 'lucide-react';
import { submissionService } from '../services/submissionService';

export default function Submission() {
  const [status, setStatus] = useState<any>(null);
  const [generating, setGenerating] = useState(false);
  const [validating, setValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    checkStatus();
  }, []);

  const checkStatus = async () => {
    try {
      const data = await submissionService.getStatus();
      setStatus(data);
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setError('');
    setValidationResult(null);
    try {
      await submissionService.generateSubmission();
      await checkStatus();
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to generate submission. Have you run the AI Ranking Engine?');
    } finally {
      setGenerating(false);
    }
  };

  const handleValidate = async () => {
    setValidating(true);
    try {
      const result = await submissionService.validateSubmission();
      setValidationResult(result);
    } catch (err: any) {
      setValidationResult({ valid: false, errors: [err.message] });
    } finally {
      setValidating(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold th-heading flex items-center gap-3">
          <FileSpreadsheet className="w-8 h-8 text-blue-500" />
          Final Submission Engine
        </h1>
        <p className="th-muted mt-1">Generate, validate, and download the challenge submission CSV.</p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="glass-card p-6 md:p-10 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b th-border">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl font-bold th-heading">1. Generate Submission</h2>
            <p className="text-sm th-muted max-w-md">Creates the final top-100 ranked candidates in the exact format required by the challenge.</p>
          </div>
          <button 
            onClick={handleGenerate}
            disabled={generating}
            className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 min-w-[200px] justify-center"
          >
            {generating ? 'Generating...' : 'Generate CSV'}
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b th-border">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl font-bold th-heading">2. Validate Output</h2>
            <p className="text-sm th-muted max-w-md">Runs the official validation script against the generated CSV to ensure format compliance.</p>
          </div>
          <button 
            onClick={handleValidate}
            disabled={validating || !status?.exists}
            className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border th-border px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all min-w-[200px] justify-center disabled:opacity-50"
          >
            <FileCheck className="w-5 h-5" />
            {validating ? 'Validating...' : 'Validate CSV'}
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl font-bold th-heading">3. Download Submission</h2>
            <p className="text-sm th-muted max-w-md">Download the validated submission file ready for upload.</p>
          </div>
          {status?.exists ? (
            <a 
              href={submissionService.getDownloadUrl()}
              download
              className="bg-green-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-green-600 transition-all shadow-lg hover:shadow-green-500/25 min-w-[200px] justify-center"
            >
              <FileDown className="w-5 h-5" />
              Download team_ai.csv
            </a>
          ) : (
            <div className="text-sm th-muted italic">Not generated yet</div>
          )}
        </div>
        
      </div>

      {validationResult && (
        <div className={`glass-card p-6 border-l-4 ${validationResult.valid ? 'border-green-500' : 'border-red-500'} animate-slide-in-left`}>
          <div className="flex items-center gap-3 mb-4">
            {validationResult.valid ? (
              <>
                <CheckCircle2 className="w-8 h-8 text-green-500" />
                <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Validation Passed</h3>
              </>
            ) : (
              <>
                <XCircle className="w-8 h-8 text-red-500" />
                <h3 className="text-xl font-bold text-red-700 dark:text-red-400">Validation Failed</h3>
              </>
            )}
          </div>
          
          {!validationResult.valid && validationResult.errors?.length > 0 && (
            <div className="bg-slate-100 dark:bg-slate-900 rounded-lg p-4 font-mono text-sm text-red-600 dark:text-red-400 overflow-x-auto">
              <ul className="list-disc pl-4 space-y-1">
                {validationResult.errors.map((err: string, i: number) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}
          {validationResult.valid && (
            <p className="text-sm th-muted">The generated CSV strictly matches the required format and rankings are properly ordered.</p>
          )}
        </div>
      )}

    </div>
  );
}
