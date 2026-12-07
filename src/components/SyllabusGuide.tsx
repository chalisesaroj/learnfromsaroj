import React, { useState } from 'react';
import { OFFICIAL_MEC232_SYLLABUS, OfficialUnitSyllabus } from '../data/syllabusData';
import { ChapterConfig } from '../data/chaptersData';
import {
  ChevronDown,
  ChevronUp,
  Presentation,
  BookOpen,
  Calculator
} from 'lucide-react';

export interface SyllabusGuideProps {
  currentChapterId?: string;
  activeChapterConfig?: ChapterConfig;
  availableChapters?: ChapterConfig[];
  onChapterChange?: (id: any) => void;
  onOpenDeck?: (chapterId: string) => void;
  onOpenBook?: (chapterId: string) => void;
  onOpenTutorial?: (chapterId: string) => void;
}

type SyllabusFilter = 'all' | 'units' | 'practicals' | 'evaluation';

export const SyllabusGuide: React.FC<SyllabusGuideProps> = ({
  onOpenDeck,
  onOpenBook,
  onOpenTutorial
}) => {
  const [filter, setFilter] = useState<SyllabusFilter>('all');
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>({
    'Unit I': true,
    'Unit II': true,
    'Unit III': true,
    'Unit IV': true,
    'Unit V': true,
    'Unit VI': true
  });

  const s = OFFICIAL_MEC232_SYLLABUS;

  const toggleUnit = (unitNumber: string) => {
    setExpandedUnits((prev) => ({
      ...prev,
      [unitNumber]: !prev[unitNumber]
    }));
  };

  const expandAllUnits = (open: boolean) => {
    const next: Record<string, boolean> = {};
    s.units.forEach((u) => {
      next[u.unitNumber] = open;
    });
    setExpandedUnits(next);
  };

  const renderUnitTopics = (unit: OfficialUnitSyllabus) => (
    <ol className="space-y-2 text-sm text-slate-800">
      {unit.topics.map((topic) => (
        <li key={`${unit.unitNumber}-${topic.code}`} className="leading-relaxed">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-semibold text-indigo-700 tabular-nums shrink-0 min-w-[2.5rem]">
              {topic.code}
            </span>
            <span className="font-medium text-slate-900">{topic.title}</span>
          </div>
          {topic.subtopics && topic.subtopics.length > 0 && (
            <ul className="mt-1.5 ml-10 space-y-1 border-l border-slate-200 pl-3.5">
              {topic.subtopics.map((sub) => (
                <li
                  key={`${unit.unitNumber}-${sub.code}`}
                  className="flex items-baseline gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0 min-w-[2.75rem]">
                    {sub.code}
                  </span>
                  <span>{sub.title}</span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );

  return (
    <section className="space-y-8 py-2">
      {/* Official Course Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs sm:text-sm text-indigo-700 font-semibold">
            <span>{s.university}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>{s.faculty}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-600 font-medium">{s.program} ({s.level})</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            {s.courseCode}: {s.courseTitle} ({s.creditStructure})
          </h1>

          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600 pt-1 tabular-nums">
            <span>
              <strong className="text-slate-900 font-semibold">Credits:</strong> {s.credits}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>
              <strong className="text-slate-900 font-semibold">Nature:</strong> {s.natureOfCourse}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>
              <strong className="text-slate-900 font-semibold">Total Lectures:</strong> {s.totalLectures}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>
              <strong className="text-slate-900 font-semibold">Full Marks:</strong> {s.fullMarks}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>
              <strong className="text-slate-900 font-semibold">Pass Marks:</strong> {s.passMarks}
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 flex-wrap">
            {(
              [
                { id: 'all', label: 'Complete Syllabus' },
                { id: 'units', label: 'Units I–VI (45 hrs)' },
                { id: 'practicals', label: 'Tutorials & Practicals' },
                { id: 'evaluation', label: 'Evaluation & Books' }
              ] as { id: SyllabusFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(filter === 'all' || filter === 'units') && (
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => expandAllUnits(true)}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                Expand All Units
              </button>
              <button
                type="button"
                onClick={() => expandAllUnits(false)}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                Collapse All
              </button>
            </div>
          )}
        </div>

        {/* 1. Course Description, 2. General Objectives, 3. Methods of Instruction */}
        {filter === 'all' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  1. Course Description
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {s.courseDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-1.5">
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  3. Methods of Instruction
                </h2>
                <p className="text-sm text-slate-700 font-medium">
                  {s.methodsOfInstruction}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                2. General Objectives
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                The general objective of this course is to equip students with essential skills in experimental techniques and real-life problem-solving methods for a wide range of engineering challenges. Specifically, the course aims to enable students to:
              </p>
              <ul className="space-y-2 text-sm text-slate-800 list-disc pl-5 leading-relaxed">
                {s.generalObjectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* 4. Contents in Detail (Specific Objectives + Unit Topics) */}
      {(filter === 'all' || filter === 'units') && (
        <div className="space-y-4">
          <div className="border-b border-slate-200 pb-3 flex items-baseline justify-between gap-4 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              4. Contents in Detail
            </h2>
            <span className="text-xs sm:text-sm text-slate-500 font-mono tabular-nums">
              6 Units · Total {s.totalLectures}
            </span>
          </div>

          <div className="space-y-4">
            {s.units.map((unit) => {
              const isOpen = !!expandedUnits[unit.unitNumber];
              return (
                <div
                  key={unit.unitNumber}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleUnit(unit.unitNumber)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500 font-medium tabular-nums">
                        <span className="font-mono font-bold text-indigo-700">
                          {unit.unitNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{unit.hours}</span>
                        {!unit.chapterId && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-500">Syllabus specification</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                        {unit.unitNumber}: {unit.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-indigo-700" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-slate-200 space-y-5">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Specific Objectives */}
                        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-2.5">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                            Specific Objectives
                          </h4>
                          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-4 leading-relaxed">
                            {unit.specificObjectives.map((obj, idx) => (
                              <li key={idx}>{obj}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Contents */}
                        <div className="lg:col-span-7 space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                            Contents ({unit.hours})
                          </h4>
                          {renderUnitTopics(unit)}
                        </div>
                      </div>

                      {unit.chapterId && (onOpenDeck || onOpenBook) && (
                        <div className="pt-3 border-t border-slate-200 flex items-center flex-wrap gap-2.5">
                          {onOpenDeck && (
                            <button
                              type="button"
                              onClick={() => onOpenDeck(unit.chapterId!)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                            >
                              <Presentation className="w-3.5 h-3.5" />
                              <span>Open {unit.unitNumber} Deck</span>
                            </button>
                          )}
                          {onOpenBook && (
                            <button
                              type="button"
                              onClick={() => onOpenBook(unit.chapterId!)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-rose-600" />
                              <span>Read {unit.unitNumber} Book</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. List of Tutorials & 6. Practical Works */}
      {(filter === 'all' || filter === 'practicals') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tutorials Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="border-b border-slate-200 pb-3 flex items-baseline justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                5. List of Tutorials
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {s.tutorials.length} Tutorials
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 pr-3 font-semibold w-14">S.N.</th>
                    <th className="py-2.5 px-2 font-semibold">Tutorials</th>
                    {onOpenTutorial && (
                      <th className="py-2.5 pl-2 font-semibold text-right">Sheet</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 tabular-nums">
                  {s.tutorials.map((tut) => (
                    <tr key={tut.sn}>
                      <td className="py-3 pr-3 font-mono font-semibold text-slate-600 align-top">
                        {tut.sn}
                      </td>
                      <td className="py-3 px-2 text-slate-800 align-top leading-relaxed">
                        {tut.title}
                      </td>
                      {onOpenTutorial && (
                        <td className="py-3 pl-2 text-right align-top">
                          {tut.chapterId && (
                            <button
                              type="button"
                              onClick={() => onOpenTutorial(tut.chapterId!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0"
                            >
                              <Calculator className="w-3 h-3" />
                              <span>Open</span>
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Practical Works Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="border-b border-slate-200 pb-3 flex items-baseline justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                6. Practical Works
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {s.practicals.length} Experiments
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 pr-3 font-semibold w-14">S.N.</th>
                    <th className="py-2.5 pl-2 font-semibold">List of Practical</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 tabular-nums">
                  {s.practicals.map((prac) => (
                    <tr key={prac.sn}>
                      <td className="py-3 pr-3 font-mono font-semibold text-slate-600 align-top">
                        {prac.sn}
                      </td>
                      <td className="py-3 pl-2 text-slate-800 align-top leading-relaxed">
                        {prac.title}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 7. Evaluation System & 8. Prescribed Books and References */}
      {(filter === 'all' || filter === 'evaluation') && (
        <div className="space-y-6">
          {/* 7. Evaluation System */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
            <div className="border-b border-slate-200 pb-3 flex items-baseline justify-between gap-4 flex-wrap">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                7. Evaluation System
              </h2>
              <span className="text-xs sm:text-sm font-mono font-semibold text-indigo-700 tabular-nums">
                Full Marks: {s.evaluation.fullMarks}
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {s.evaluation.intro}
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
                    <th className="py-3 px-4 border-r border-slate-200">Internal Evaluation</th>
                    <th className="py-3 px-4 border-r border-slate-200">Weight</th>
                    <th className="py-3 px-4 border-r border-slate-200">Marks</th>
                    <th className="py-3 px-4 border-r border-slate-200">External Evaluation</th>
                    <th className="py-3 px-4">Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="bg-slate-50/70 font-semibold text-slate-900">
                    <td className="py-2.5 px-4 border-r border-slate-200">Theory</td>
                    <td className="py-2.5 px-4 border-r border-slate-200 text-slate-500">—</td>
                    <td className="py-2.5 px-4 border-r border-slate-200 font-mono">{s.evaluation.theoryTotal}</td>
                    <td rowSpan={9} className="py-4 px-4 border-r border-slate-200 align-middle font-semibold text-slate-900">
                      {s.evaluation.externalExam}
                    </td>
                    <td rowSpan={9} className="py-4 px-4 align-middle font-mono font-bold text-slate-900 text-base">
                      {s.evaluation.totalExternal}
                    </td>
                  </tr>
                  {s.evaluation.theoryBreakdown.map((item) => (
                    <tr key={item.component}>
                      <td className="py-2 px-4 pl-8 border-r border-slate-200 text-slate-700">
                        {item.component}
                      </td>
                      <td className="py-2 px-4 border-r border-slate-200 font-mono text-slate-800">
                        {item.weight}
                      </td>
                      <td className="py-2 px-4 border-r border-slate-200 text-slate-400">—</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50/70 font-semibold text-slate-900">
                    <td className="py-2.5 px-4 border-r border-slate-200">Practical</td>
                    <td className="py-2.5 px-4 border-r border-slate-200 text-slate-500">—</td>
                    <td className="py-2.5 px-4 border-r border-slate-200 font-mono">{s.evaluation.practicalTotal}</td>
                  </tr>
                  {s.evaluation.practicalBreakdown.map((item) => (
                    <tr key={item.component}>
                      <td className="py-2 px-4 pl-8 border-r border-slate-200 text-slate-700">
                        {item.component}
                      </td>
                      <td className="py-2 px-4 border-r border-slate-200 font-mono text-slate-800">
                        {item.weight}
                      </td>
                      <td className="py-2 px-4 border-r border-slate-200 text-slate-400">—</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-100 font-bold text-slate-900">
                    <td className="py-3 px-4 border-r border-slate-200">Total Internal</td>
                    <td className="py-3 px-4 border-r border-slate-200 text-slate-500">—</td>
                    <td className="py-3 px-4 border-r border-slate-200 font-mono">{s.evaluation.totalInternal}</td>
                    <td className="py-3 px-4 border-r border-slate-200">Full Marks</td>
                    <td className="py-3 px-4 font-mono">{s.evaluation.fullMarks}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5 space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900">
                Students&rsquo; Responsibilities
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {s.evaluation.studentsResponsibilities}
              </p>
            </div>
          </div>

          {/* 8. Prescribed Books and References */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-200 pb-3">
              8. Prescribed Books and References
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-indigo-700">
                  Prescribed Textbooks
                </h3>
                <ol className="space-y-2 text-sm text-slate-800 list-decimal pl-5 leading-relaxed">
                  {s.prescribedTextbooks.map((book, idx) => (
                    <li key={idx}>{book}</li>
                  ))}
                </ol>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900">
                  Reference Books
                </h3>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
                  {s.referenceBooks.map((book, idx) => (
                    <li key={idx}>{book}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
