import React from 'react';
import {
  Umbrella,
  Shirt,
  Sun,
  Wind,
  Sparkles,
  AlertTriangle,
  Snowflake,
  LucideProps,
} from 'lucide-react';
import { PlanningRecommendation } from '../types/weather';

interface PlanningRecommendationsProps {
  recommendations: PlanningRecommendation[];
}

const ICON_MAP: Record<string, React.FC<LucideProps>> = {
  Umbrella,
  Shirt,
  Sun,
  Wind,
  Sparkles,
  AlertTriangle,
  Snowflake,
};

export const PlanningRecommendations: React.FC<PlanningRecommendationsProps> = ({
  recommendations,
}) => {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-slate-200">
        <Sparkles className="w-5 h-5 text-amber-400" />
        <h3 className="text-lg font-bold tracking-tight text-white">
          Planning Recommendations
        </h3>
        <span className="text-xs text-slate-400 font-normal">
          (Derived from today's forecast)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recommendations.map((rec) => {
          const Icon = ICON_MAP[rec.iconName] || Sparkles;

          let cardStyle = 'bg-slate-800/80 border-slate-700/80 hover:border-slate-600';
          let iconBg = 'bg-blue-500/10 text-blue-400 border-blue-500/20';

          if (rec.type === 'warning') {
            cardStyle = 'bg-amber-950/30 border-amber-500/30 hover:border-amber-500/50';
            iconBg = 'bg-amber-500/20 text-amber-400 border-amber-500/30';
          } else if (rec.type === 'alert') {
            cardStyle = 'bg-rose-950/30 border-rose-500/30 hover:border-rose-500/50';
            iconBg = 'bg-rose-500/20 text-rose-400 border-rose-500/30';
          } else if (rec.type === 'success') {
            cardStyle = 'bg-emerald-950/30 border-emerald-500/30 hover:border-emerald-500/50';
            iconBg = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
          }

          return (
            <div
              key={rec.id}
              className={`p-4 rounded-2xl border ${cardStyle} transition-all duration-200 shadow-md flex items-start gap-3.5`}
            >
              <div className={`p-2.5 rounded-xl border ${iconBg} shrink-0 mt-0.5`}>
                <Icon className="w-5 h-5" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-100">
                    {rec.title}
                  </h4>
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-slate-900/60 border border-slate-700 text-slate-400">
                    {rec.category}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {rec.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
