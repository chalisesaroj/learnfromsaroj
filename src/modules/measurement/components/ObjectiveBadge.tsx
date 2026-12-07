import React from 'react';
import { ObjectiveId } from '../types';

export const OBJECTIVE_META: Record<
  ObjectiveId,
  { short: string; full: string; colorCls: string }
> = {
  O1: {
    short: 'O1 · Sensors & Transducers',
    full: 'Identify principles and types of sensors and transducers for various physical quantities.',
    colorCls: 'text-teal-700 dark:text-teal-300'
  },
  O2: {
    short: 'O2 · Force, Torque & Moment',
    full: 'Measure force, torque and moment using load cells and strain gauges.',
    colorCls: 'text-sky-700 dark:text-sky-300'
  },
  O3: {
    short: 'O3 · Pressure & Flow',
    full: 'Apply pressure and flow measurement tools (manometers, pitot tubes, flow meters).',
    colorCls: 'text-indigo-700 dark:text-indigo-300'
  },
  O4: {
    short: 'O4 · Flow Visualization',
    full: 'Employ visualization techniques (PIV, Schlieren, BOS).',
    colorCls: 'text-amber-700 dark:text-amber-300'
  },
  O5: {
    short: 'O5 · Thermal & Vibration',
    full: 'Utilize thermal and vibration sensors for specific applications.',
    colorCls: 'text-rose-700 dark:text-rose-300'
  }
};

export const ObjectiveBadge: React.FC<{ objectives: ObjectiveId[] }> = ({ objectives }) => {
  return (
    <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs font-mono font-semibold tabular-nums">
      {objectives.map((obj, idx) => {
        const meta = OBJECTIVE_META[obj];
        return (
          <React.Fragment key={obj}>
            {idx > 0 && (
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                ·
              </span>
            )}
            <span title={meta.full} className={meta.colorCls}>
              {meta.short}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
};
