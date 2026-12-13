import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  LayoutGrid,
  MapPin,
  Search,
  Sun,
  Table2,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  UI_COPY,
  type Language,
  type ProjectCategory,
  type ProjectItem,
} from '../data/hagerData';
import { filterProjects } from '../utils/estimator';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  lang: Language;
  onRequestSimilarSpec: (project: ProjectItem) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Water Treatment',
  'Solar Energy',
  'Water Supply',
  'Rehabilitation',
];

const CATEGORY_LABELS_AR: Record<'All' | ProjectCategory, string> = {
  All: 'الكل',
  'Water Treatment': 'معالجة المياه',
  'Solar Energy': 'الطاقة الشمسية',
  'Water Supply': 'إمدادات المياه',
  Rehabilitation: 'إعادة التأهيل',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  onRequestSimilarSpec,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  return (
    <section id="projects" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#0077B6]">
              {lang === 'en' ? 'PROVEN TRACK RECORD' : 'سجل المشاريع المنجزة'}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0B3C5D] tracking-tight">
              {UI_COPY.projects.title[lang]}
            </h2>
            <p className="mt-2 text-base text-slate-600 max-w-2xl">
              {UI_COPY.projects.subtitle[lang]}
            </p>
          </div>

          {/* View Switcher: Visual Card Grid vs Executive Reference Table */}
          <div className="inline-flex items-center p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#0B3C5D] text-white'
                  : 'text-slate-600 hover:text-[#0B3C5D]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Visual Card Grid' : 'عرض البطاقات'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#0B3C5D] text-white'
                  : 'text-slate-600 hover:text-[#0B3C5D]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Executive Reference Table' : 'الجدول التنفيذي'}</span>
            </button>
          </div>
        </div>

        {/* Filter Bar: Category Tabs + Search Input */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project categories">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B3C5D] text-white'
                      : 'bg-[#F8FAFC] text-slate-600 border border-slate-200 hover:border-[#0077B6] hover:text-[#0B3C5D]'
                  }`}
                >
                  {lang === 'en' ? category : CATEGORY_LABELS_AR[category]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={lang === 'en' ? 'Search projects by name, client, or location' : 'ابحث في المشاريع'}
              placeholder={
                lang === 'en'
                  ? 'Search project, client, or location...'
                  : 'ابحث بالمشروع أو العميل أو الموقع...'
              }
              className="w-full ps-10 pe-4 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0077B6]"
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-5 mb-6 flex items-center justify-between text-xs text-slate-500">
          <span>
            {lang === 'en'
              ? `Showing ${filteredProjects.length} of ${PROJECTS.length} verified projects`
              : `عرض ${filteredProjects.length} من أصل ${PROJECTS.length} مشروعاً موثقاً`}
          </span>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="font-semibold text-[#0077B6] hover:underline cursor-pointer"
            >
              {lang === 'en' ? 'Reset filters' : 'إعادة ضبط البحث'}
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <p className="text-base font-semibold text-[#0B3C5D]">
              {lang === 'en'
                ? 'No projects match your current filter.'
                : 'لا توجد مشاريع مطابقة لبحثك الحالي.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#0B3C5D] text-white text-xs font-semibold cursor-pointer"
            >
              {lang === 'en' ? 'Show All 12 Projects' : 'عرض جميع المشاريع (12)'}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Visual Card Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const isSolar = project.category === 'Solar Energy';
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="group text-start rounded-xl border border-slate-200 bg-white hover:border-[#0077B6] transition-colors overflow-hidden flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                      <SafeImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title[lang]}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061C2C]/70 via-transparent to-transparent" />
                      {isSolar && (
                        <span className="absolute top-3 start-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#F59E0B] text-[#0F172A] text-[11px] font-bold">
                          <Sun className="w-3 h-3" aria-hidden="true" />
                          <span>{lang === 'en' ? 'Solar Energy' : 'طاقة شمسية'}</span>
                        </span>
                      )}
                      <div className="absolute bottom-3 inset-x-4 text-xs font-mono font-semibold text-white">
                        {project.achievement[lang]}
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-[#0077B6]">
                          {lang === 'en' ? project.category : CATEGORY_LABELS_AR[project.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold text-[#0B3C5D] group-hover:text-[#0077B6] transition-colors leading-snug">
                        {project.title[lang]}
                      </h3>

                      <div className="mt-2 text-sm text-slate-600">
                        <span className="font-semibold text-[#0F172A]">{project.client}</span>
                        <span className="mx-1.5 text-slate-300">·</span>
                        <span>{project.location[lang]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B3C5D]">
                    <span>
                      {lang === 'en' ? 'View Case Study' : 'عرض دراسة الحالة'}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-[#0077B6] transition-transform group-hover:translate-x-1 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* Executive Reference Table */
          <div className="rounded-xl border border-slate-200 overflow-x-auto bg-white">
            <table className="w-full text-start border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#0B3C5D] text-white text-xs font-semibold">
                  <th className="py-3.5 px-4 text-start">
                    {lang === 'en' ? 'Project Name' : 'اسم المشروع'}
                  </th>
                  <th className="py-3.5 px-4 text-start">
                    {lang === 'en' ? 'Client / Authority' : 'العميل / الجهة'}
                  </th>
                  <th className="py-3.5 px-4 text-start">
                    {lang === 'en' ? 'Category' : 'التصنيف'}
                  </th>
                  <th className="py-3.5 px-4 text-start">
                    {lang === 'en' ? 'Capacity / Achievement' : 'السعة / الإنجاز'}
                  </th>
                  <th className="py-3.5 px-4 text-start">
                    {lang === 'en' ? 'Year' : 'السنة'}
                  </th>
                  <th className="py-3.5 px-4 text-end">
                    {lang === 'en' ? 'Specification' : 'التفاصيل'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#0B3C5D]">
                      <div>{project.title[lang]}</div>
                      <div className="text-xs font-normal text-slate-500">
                        {project.location[lang]}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#0F172A]">
                      {project.client}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">
                      {lang === 'en' ? project.category : CATEGORY_LABELS_AR[project.category]}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-xs font-semibold text-[#0077B6]">
                      {project.achievement[lang]}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-slate-600">
                      {project.year}
                    </td>
                    <td className="py-3.5 px-4 text-end">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="px-3 py-1.5 rounded-md border border-slate-200 hover:border-[#0077B6] text-xs font-semibold text-[#0B3C5D] cursor-pointer whitespace-nowrap"
                      >
                        {lang === 'en' ? 'Inspect' : 'عرض'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Executive Project Case Study Modal (Al-Salha Specification Layout) */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061C2C]/75 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Header */}
            <div className="bg-[#0B3C5D] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00A8E8]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeProject.location[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'en'
                      ? activeProject.category
                      : CATEGORY_LABELS_AR[activeProject.category]}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white"
                >
                  {activeProject.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="p-1.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
                aria-label="Close project case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* 2x2 Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-xs font-medium text-slate-500">
                    {lang === 'en' ? 'Treatment Capacity / Achievement' : 'السعة الإنتاجية / الإنجاز'}
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-lg font-bold text-[#0077B6]">
                    {activeProject.achievement[lang]}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-xs font-medium text-slate-500">
                    {lang === 'en' ? 'Project Duration' : 'مدة التنفيذ'}
                  </div>
                  <div className="mt-1 text-lg font-bold text-[#0F172A]">
                    {activeProject.duration[lang]}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0B3C5D]/5 border border-[#0077B6]/30">
                  <div className="text-xs font-semibold text-[#0077B6]">
                    {lang === 'en' ? 'Our Client' : 'العميل'}
                  </div>
                  <div className="mt-1 text-lg font-bold text-[#0B3C5D]">
                    {activeProject.client}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-xs font-medium text-slate-500">
                    {lang === 'en' ? 'Completion Year' : 'سنة الإنجاز'}
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-lg font-bold text-[#0F172A]">
                    {activeProject.year}
                  </div>
                </div>
              </div>

              {/* Project Overview & Scope of Work */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#0077B6] mb-2">
                    {lang === 'en' ? 'PROJECT OVERVIEW' : 'نظرة عامة على المشروع'}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {activeProject.overview[lang]}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#0B3C5D] mb-2">
                    {lang === 'en' ? 'SCOPE OF WORK' : 'نطاق العمل الهندسي'}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {activeProject.scopeOfWork[lang]}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:text-[#0B3C5D] cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'إغلاق'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = activeProject;
                    setActiveProject(null);
                    onRequestSimilarSpec(chosen);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B3C5D] hover:bg-[#0077B6] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'en'
                      ? 'Request Similar System Specification'
                      : 'اطلب مواصفة نظام مماثل'}
                  </span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
