import React, { useCallback, useEffect, useState } from 'react';
import { AlertCircle, Brain, CheckCircle2, Loader2, RefreshCw, Sparkles } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useEmployees } from '../hooks/useEmployees';
import {
  analyzeEmployeePerformance,
  getOllamaModels,
  PerformanceAnalysis,
} from '../services/ollama';

const preferredModel = import.meta.env.VITE_OLLAMA_MODEL || 'llama3.2:1b';

export const EmployeePerformanceInsights: React.FC = () => {
  const { isDarkMode } = useTheme();
  const { employees } = useEmployees();
  const [models, setModels] = useState<string[]>([]);
  const [selectedModel, setSelectedModel] = useState('');
  const [isLoadingModels, setIsLoadingModels] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [connectionError, setConnectionError] = useState('');
  const [analysisError, setAnalysisError] = useState('');
  const [analysis, setAnalysis] = useState<PerformanceAnalysis | null>(null);

  const loadModels = useCallback(async () => {
    setIsLoadingModels(true);
    setConnectionError('');
    try {
      const availableModels = await getOllamaModels();
      setModels(availableModels);
      setSelectedModel(current =>
        availableModels.includes(current)
          ? current
          : availableModels.includes(preferredModel)
            ? preferredModel
            : availableModels[0] || '',
      );
    } catch (error) {
      setModels([]);
      setSelectedModel('');
      setConnectionError(error instanceof Error ? error.message : 'Unable to load Ollama models.');
    } finally {
      setIsLoadingModels(false);
    }
  }, []);

  useEffect(() => {
    void loadModels();
  }, [loadModels]);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisError('');
    setAnalysis(null);
    try {
      const result = await analyzeEmployeePerformance(employees, selectedModel);
      setAnalysis(result);
    } catch (error) {
      setAnalysisError(error instanceof Error ? error.message : 'Unable to analyze employee performance.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const employeeByReference = new Map(
    employees.map((employee, index) => [`employee-${index + 1}`, employee]),
  );
  const cardClass = isDarkMode
    ? 'bg-slate-800/50 border-slate-700'
    : 'bg-white border-gray-200 shadow-sm';
  const textClass = isDarkMode ? 'text-white' : 'text-gray-900';
  const secondaryTextClass = isDarkMode ? 'text-gray-300' : 'text-gray-600';
  const inputClass = isDarkMode
    ? 'bg-slate-700 border-slate-600 text-white'
    : 'bg-white border-gray-300 text-gray-900';

  return (
    <section className={`${cardClass} border rounded-xl p-6 space-y-5`}>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className={`text-xl font-bold ${textClass} flex items-center gap-2`}>
            <Brain className="text-purple-500" size={24} />
            Ollama Employee Performance Analysis
          </h2>
          <p className={`${secondaryTextClass} text-sm mt-1`}>
            Local-model insights based on your saved employee performance records.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="sr-only" htmlFor="ollama-model">Ollama model</label>
          <select
            id="ollama-model"
            value={selectedModel}
            onChange={event => setSelectedModel(event.target.value)}
            disabled={isLoadingModels || models.length === 0 || isAnalyzing}
            className={`${inputClass} border rounded-lg px-3 py-2`}
          >
            {models.length === 0 && <option value="">No Ollama models available</option>}
            {models.map(model => <option key={model} value={model}>{model}</option>)}
          </select>
          <button
            type="button"
            onClick={() => void loadModels()}
            disabled={isLoadingModels || isAnalyzing}
            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border ${inputClass} disabled:opacity-50`}
            aria-label="Refresh Ollama models"
          >
            <RefreshCw size={16} className={isLoadingModels ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void runAnalysis()}
            disabled={isAnalyzing || isLoadingModels || !selectedModel || employees.length === 0}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? <Loader2 size={17} className="animate-spin" /> : <Sparkles size={17} />}
            {isAnalyzing ? 'Analyzing...' : 'Analyze performance'}
          </button>
        </div>
      </div>

      <div className={`${isDarkMode ? 'bg-slate-900/60' : 'bg-gray-50'} rounded-lg p-4`}>
        {isLoadingModels ? (
          <p className={`${secondaryTextClass} text-sm flex items-center gap-2`}>
            <Loader2 size={16} className="animate-spin" /> Checking local Ollama models...
          </p>
        ) : connectionError ? (
          <div className="text-sm space-y-2">
            <p className="text-amber-500 flex items-center gap-2">
              <AlertCircle size={16} /> {connectionError}
            </p>
            <p className={secondaryTextClass}>
              Start Ollama, then install a model with <code className="font-mono">ollama pull llama3.2:1b</code>.
              For remote or custom browser origins, allow this app in Ollama&apos;s <code className="font-mono">OLLAMA_ORIGINS</code>.
            </p>
          </div>
        ) : models.length ? (
          <p className="text-sm text-green-500 flex items-center gap-2">
            <CheckCircle2 size={16} /> Connected to Ollama · {models.length} model{models.length === 1 ? '' : 's'} available
          </p>
        ) : (
          <p className={`${secondaryTextClass} text-sm`}>
            No models are installed. Run <code className="font-mono">ollama pull llama3.2:1b</code>, then refresh.
          </p>
        )}
      </div>

      {employees.length === 0 && (
        <p className={`${secondaryTextClass} text-sm`}>
          Add employee records with performance scores before running an analysis.
        </p>
      )}

      {analysisError && (
        <p role="alert" className="text-sm text-red-500 flex items-center gap-2">
          <AlertCircle size={16} /> {analysisError}
        </p>
      )}

      {analysis && (
        <div className="space-y-4" aria-live="polite">
          <div className={`${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50'} rounded-lg p-4`}>
            <h3 className={`font-semibold ${textClass} mb-1`}>Team overview</h3>
            <p className={`${secondaryTextClass} text-sm`}>{analysis.summary}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className={`${isDarkMode ? 'bg-green-500/10' : 'bg-green-50'} rounded-lg p-4`}>
              <h3 className={`font-semibold ${textClass} mb-2`}>Scores above 85/100</h3>
              <ul className={`${secondaryTextClass} text-sm list-disc pl-5 space-y-1`}>
                {analysis.strengths.map((strength, index) => <li key={`${index}-${strength}`}>{strength}</li>)}
              </ul>
            </div>
            <div className={`${isDarkMode ? 'bg-amber-500/10' : 'bg-amber-50'} rounded-lg p-4`}>
              <h3 className={`font-semibold ${textClass} mb-2`}>Other score bands</h3>
              <ul className={`${secondaryTextClass} text-sm list-disc pl-5 space-y-1`}>
                {analysis.opportunities.map((opportunity, index) => <li key={`${index}-${opportunity}`}>{opportunity}</li>)}
              </ul>
            </div>
          </div>

          <div>
            <h3 className={`font-semibold ${textClass} mb-3`}>Evidence-based coaching recommendations</h3>
            {analysis.recommendations.length ? (
              <div className="grid md:grid-cols-2 gap-3">
                {analysis.recommendations.map((item, index) => {
                  const employee = employeeByReference.get(item.employeeRef);
                  return (
                    <article key={`${item.employeeRef}-${index}`} className={`${isDarkMode ? 'bg-slate-900/60' : 'bg-gray-50'} rounded-lg p-4`}>
                      <h4 className={`font-medium ${textClass}`}>
                        {employee ? `${employee.name} · ${employee.position}` : 'Team recommendation'}
                      </h4>
                      <p className={`${secondaryTextClass} text-xs mt-1`}>
                        {item.source === 'ollama' ? 'Ollama suggestion' : 'Local neutral suggestion'}
                      </p>
                      <p className={`${secondaryTextClass} text-sm mt-2`}>{item.recommendation}</p>
                      <p className={`${secondaryTextClass} text-xs mt-2`}>
                        <span className="font-medium">Data considered:</span> {item.evidence}
                      </p>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className={`${secondaryTextClass} text-sm`}>No individual recommendations were returned for this dataset.</p>
            )}
          </div>

          <p className={`${secondaryTextClass} text-xs border-t ${isDarkMode ? 'border-slate-700' : 'border-gray-200'} pt-3`}>
            {analysis.caveats} Treat this as decision support, verify context with employees and managers, and do not use it as the sole basis for employment decisions.
          </p>
        </div>
      )}
    </section>
  );
};
