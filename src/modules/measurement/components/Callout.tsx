import React from 'react';
import { Lightbulb, AlertTriangle, GraduationCap } from 'lucide-react';
import { FormattedMathText } from '../../../components/FormattedMathText';

export const Callout: React.FC<{
  kind: 'tip' | 'warn' | 'exam';
  text: string;
}> = ({ kind, text }) => {
  const cfg =
    kind === 'exam'
      ? {
          label: 'Exam Note',
          Icon: GraduationCap,
          boxCls:
            'border-amber-300/80 dark:border-amber-500/40 bg-amber-50/80 dark:bg-amber-950/30 text-slate-900 dark:text-amber-100',
          iconCls: 'text-amber-600 dark:text-amber-400'
        }
      : kind === 'warn'
        ? {
            label: 'Limitation / Warning',
            Icon: AlertTriangle,
            boxCls:
              'border-rose-300/80 dark:border-rose-500/40 bg-rose-50/80 dark:bg-rose-950/30 text-slate-900 dark:text-rose-100',
            iconCls: 'text-rose-600 dark:text-rose-400'
          }
        : {
            label: 'Engineering Tip',
            Icon: Lightbulb,
            boxCls:
              'border-teal-300/80 dark:border-teal-500/40 bg-teal-50/80 dark:bg-teal-950/30 text-slate-900 dark:text-teal-100',
            iconCls: 'text-teal-600 dark:text-teal-400'
          };

  const { Icon } = cfg;

  return (
    <div className={`rounded-xl border p-4 flex items-start gap-3 ${cfg.boxCls}`}>
      <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${cfg.iconCls}`} aria-hidden="true" />
      <div className="space-y-1 text-base leading-relaxed">
        <div className={`text-xs font-bold uppercase tracking-wider ${cfg.iconCls}`}>
          {cfg.label}
        </div>
        <div>
          <FormattedMathText text={text} />
        </div>
      </div>
    </div>
  );
};
