import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Search, BrainCircuit, Database, GitBranch, 
  Sparkles, Layers, UserCheck, CheckCircle2, FileText, ShieldCheck 
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const CountUp: React.FC<{ end: number; suffix?: string; duration?: number; prefix?: string }> = ({ end, suffix = '', duration = 2, prefix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{prefix}{count}{suffix}</span>;
};

const Home: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className={`flex flex-col min-h-screen font-body ${isDark ? 'bg-surface-950 text-white' : 'bg-surface-50 text-surface-900'}`}>
      
      {/* 2. Hero Section */}
      <section className="relative pt-40 pb-24 lg:pt-48 lg:pb-24 overflow-hidden animate-fade-in flex flex-col items-center justify-center text-center">
        
        {/* Background Gradients */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-8 w-full flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-600 dark:text-blue-400 font-medium text-sm mb-10">
            <Sparkles size={16} />
            <span>National-Level AI Hackathon Winner</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold font-heading tracking-tight mb-8 max-w-4xl">
            Hire Beyond Keywords with <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
              Explainable AI
            </span>
          </h1>
          
          <p className={`text-lg lg:text-xl max-w-2xl mb-12 ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>
            TalentSense AI intelligently understands job descriptions, analyzes candidate profiles, performs semantic search, and generates transparent AI-powered candidate rankings.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/dashboard"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 rounded-[20px] bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg hover:-translate-y-1"
            >
              Start AI Ranking
              <ArrowRight size={20} />
            </Link>
            <a 
              href="#workflow"
              className={`flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 rounded-[20px] font-semibold text-lg transition-all border ${isDark ? 'border-surface-700 bg-surface-800/50 hover:bg-surface-700 text-white' : 'border-surface-200 bg-white hover:bg-surface-100 text-surface-900'} shadow-sm`}
            >
              View Architecture
            </a>
          </div>

        </div>
      </section>

      {/* 3. Statistics Section */}
      <section className={`py-24 border-y ${isDark ? 'border-surface-800 bg-surface-900/30' : 'border-surface-200 bg-surface-100/50'}`}>
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 100, suffix: 'K+', label: 'Candidate Profiles' },
              { value: 95, suffix: '%', label: 'Ranking Accuracy' },
              { value: 100, suffix: '', label: 'Top AI Ranked Candidates' },
              { value: 2, suffix: 's', label: 'Semantic Retrieval', prefix: '< ' }
            ].map((stat, i) => (
              <div key={i} className="text-center animate-fade-in flex flex-col items-center" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-5xl lg:text-6xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
                  <CountUp end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <div className={`text-base font-semibold ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Features Section */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-8 w-full flex flex-col items-center">
          <div className="text-center max-w-3xl mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-heading mb-6">Premium AI Capabilities</h2>
            <p className={`text-xl ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>
              Our intelligent pipeline leverages state-of-the-art models to bring you the best candidates with full transparency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {[
              { icon: BrainCircuit, title: "Gemini Job Intelligence", desc: "Extracts core requirements, must-have skills, and latent context from complex job descriptions automatically.", color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/20" },
              { icon: Database, title: "Candidate Intelligence Engine", desc: "Processes unstructured resumes into highly structured, queryable profiles maintaining deep semantic meaning.", color: "text-purple-500", bg: "bg-purple-500/10 border-purple-500/20" },
              { icon: Search, title: "Semantic Search", desc: "FAISS-powered vector search finds candidates who match the meaning of your requirements, not just exact keywords.", color: "text-emerald-500", bg: "bg-emerald-500/10 border-emerald-500/20" },
              { icon: Layers, title: "Hybrid AI Ranking", desc: "Combines dense embeddings with sparse keyword matching to deliver the most accurate, balanced candidate rankings.", color: "text-orange-500", bg: "bg-orange-500/10 border-orange-500/20" },
              { icon: ShieldCheck, title: "Explainable AI", desc: "Provides transparent reasoning for every candidate score, highlighting matched skills and identifying skill gaps.", color: "text-rose-500", bg: "bg-rose-500/10 border-rose-500/20" },
              { icon: FileText, title: "Submission Generator", desc: "Auto-generates perfectly formatted candidate summaries ready for client submission with one click.", color: "text-cyan-500", bg: "bg-cyan-500/10 border-cyan-500/20" }
            ].map((feature, i) => (
              <div 
                key={i}
                className={`flex flex-col h-full p-8 rounded-[20px] transition-all duration-300 hover:-translate-y-2 border ${isDark ? 'border-surface-800 bg-surface-900/50 hover:bg-surface-800' : 'border-surface-200 bg-white hover:shadow-xl'}`}
              >
                <div className={`w-14 h-14 rounded-[20px] ${feature.bg} flex items-center justify-center border mb-6`}>
                  <feature.icon className={feature.color} size={28} />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4">{feature.title}</h3>
                <p className={`text-base leading-relaxed flex-1 ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Workflow Section */}
      <section id="workflow" className={`py-24 border-y ${isDark ? 'border-surface-800 bg-surface-900/30' : 'border-surface-200 bg-surface-100/50'}`}>
        <div className="max-w-7xl mx-auto px-8 w-full flex flex-col items-center">
          <div className="text-center max-w-3xl mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-heading mb-6">Automated Workflow</h2>
            <p className={`text-xl ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>
              From job description to final candidate submission in seconds.
            </p>
          </div>

          <div className="relative w-full max-w-5xl">
            <div className={`p-8 lg:p-12 rounded-[20px] border shadow-xl backdrop-blur-sm ${isDark ? 'border-surface-800 bg-surface-900/50' : 'border-surface-200 bg-white/80'}`}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                {[
                  { icon: FileText, label: "Job Description" },
                  { icon: BrainCircuit, label: "Gemini AI" },
                  { icon: Search, label: "Semantic Search" },
                  { icon: Layers, label: "Hybrid Ranking" },
                  { icon: UserCheck, label: "Top Candidates" }
                ].map((step, i) => (
                  <React.Fragment key={i}>
                    <div className="flex flex-col items-center gap-4 group text-center flex-1">
                      <div className={`w-20 h-20 rounded-[20px] flex items-center justify-center border shadow-sm transition-transform group-hover:-translate-y-2 ${isDark ? 'border-surface-700 bg-surface-800' : 'border-surface-100 bg-surface-50'}`}>
                        <step.icon className="text-blue-500" size={32} />
                      </div>
                      <span className="text-sm font-semibold">{step.label}</span>
                    </div>
                    {i < 4 && (
                      <ArrowRight className="hidden md:block text-surface-400 shrink-0" size={24} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technology Stack */}
      <section id="architecture" className="py-24">
        <div className="max-w-7xl mx-auto px-8 w-full flex flex-col items-center text-center">
          <h2 className="text-4xl lg:text-5xl font-bold font-heading mb-16">Powered by Modern Tech</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl">
            {[
              { category: "Frontend", tech: "React, TypeScript, Tailwind" },
              { category: "Backend", tech: "FastAPI, Python" },
              { category: "AI Models", tech: "Gemini, Sentence Transformers" },
              { category: "Vector DB", tech: "FAISS, PostgreSQL" }
            ].map((stack, i) => (
              <div key={i} className={`flex flex-col items-center justify-center h-full p-8 rounded-[20px] border ${isDark ? 'border-surface-800 bg-surface-900/50' : 'border-surface-200 bg-white shadow-sm'} transition-all hover:-translate-y-2 hover:shadow-xl`}>
                <div className={`text-sm font-bold uppercase tracking-wider mb-3 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{stack.category}</div>
                <div className={`text-lg font-medium ${isDark ? 'text-surface-200' : 'text-surface-800'}`}>{stack.tech}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* 7. Footer */}
      <footer className={`py-12 border-t ${isDark ? 'border-surface-800 bg-surface-950' : 'border-surface-200 bg-white'}`}>
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm font-medium gap-4 text-center md:text-left">
            <div className="flex items-center gap-3">
              <Sparkles className="text-blue-500" size={16} />
              <span className={`font-bold text-lg font-heading tracking-tight ${isDark ? 'text-white' : 'text-surface-900'}`}>TalentSense AI</span>
            </div>
            <p className={isDark ? 'text-surface-500' : 'text-surface-400'}>
              &copy; {new Date().getFullYear()} Built for the National AI Hackathon.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
