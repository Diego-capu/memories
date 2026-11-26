import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Compass,
  Sparkles,
  ZoomIn,
  X,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';
import { CHAPTERS, type Chapter } from '../data/memories';
import {
  fetchRemoteChapters,
  saveChapterToSupabase,
  deleteChapterFromSupabase,
  type RemoteChapter,
} from '../lib/supabase';
import { ChapterModal } from './ChapterModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';

export const Chapters: React.FC = () => {
  const [chapters, setChapters] = useState<Chapter[]>(() => {
    try {
      const cached = localStorage.getItem('squad_local_chapters');
      if (cached) return JSON.parse(cached);
    } catch {
      // fallback
    }
    return CHAPTERS;
  });
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [chapterToEdit, setChapterToEdit] = useState<Chapter | null>(null);
  const [chapterToDelete, setChapterToDelete] = useState<Chapter | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Sync with Supabase on mount
  useEffect(() => {
    let isMounted = true;
    fetchRemoteChapters().then((remotes: RemoteChapter[]) => {
      if (!isMounted || remotes.length === 0) return;
      const mapped: Chapter[] = remotes.map((r) => ({
        id: r.id,
        tag: r.tag,
        location: r.location,
        date: r.date,
        title: r.title,
        story: r.story,
        quote: r.quote,
        imageUrl: r.image_url,
        isRemote: true,
      }));

      setChapters((prev) => {
        const remoteMap = new Map(mapped.map((c) => [c.id, c]));
        const merged = prev.map((c) => remoteMap.get(c.id) || c);
        mapped.forEach((c) => {
          if (!prev.some((p) => p.id === c.id)) {
            merged.push(c);
          }
        });
        try {
          localStorage.setItem('squad_local_chapters', JSON.stringify(merged));
        } catch {}
        return merged;
      });
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenAdd = () => {
    setChapterToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (chapter: Chapter, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setChapterToEdit(chapter);
    setIsModalOpen(true);
  };

  const handleOpenDelete = (chapter: Chapter, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setChapterToDelete(chapter);
    setIsDeleteModalOpen(true);
  };

  const handleSaveChapter = async (saved: Chapter, isEdit: boolean) => {
    await saveChapterToSupabase(saved, isEdit);
    setChapters((prev) => {
      const next = isEdit
        ? prev.map((c) => (c.id === saved.id ? saved : c))
        : [...prev, saved];
      try {
        localStorage.setItem('squad_local_chapters', JSON.stringify(next));
      } catch {}
      return next;
    });
    if (selectedChapter?.id === saved.id) {
      setSelectedChapter(saved);
    }
  };

  const handleConfirmDelete = async () => {
    if (!chapterToDelete) return;
    await deleteChapterFromSupabase(chapterToDelete.id);
    setChapters((prev) => {
      const next = prev.filter((c) => c.id !== chapterToDelete.id);
      try {
        localStorage.setItem('squad_local_chapters', JSON.stringify(next));
      } catch {}
      return next;
    });
    if (selectedChapter?.id === chapterToDelete.id) {
      setSelectedChapter(null);
    }
  };

  return (
    <section id="capitulos" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 dark:bg-white/10 border border-sky-200/70 dark:border-white/10 text-sm font-hand text-sky-800 dark:text-sky-300 shadow-xs mb-4">
          <Compass className="w-4 h-4 text-[#0284c7] dark:text-[#38bdf8]" />
          <span>línea de tiempo</span>
        </div>
        <h2 className="font-serif font-medium text-[clamp(2rem,4vw,3.25rem)] text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-4">
          Capítulos que Nos Marcaron
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-base font-normal leading-relaxed mb-6">
          Momentos que resumen por qué este grupo de amigos es irrepetible.
        </p>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-500/10 hover:bg-sky-500/18 text-[#0284c7] dark:text-[#38bdf8] border border-sky-300/40 dark:border-sky-500/30 font-semibold text-sm transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Agregar nuevo capítulo</span>
        </button>
      </div>

      {/* Alternating rows */}
      <div className="flex flex-col gap-20 md:gap-28">
        {chapters.map((chapter, idx) => {
          const isReverse = idx % 2 !== 0;

          return (
            <div
              key={chapter.id}
              className={`flex flex-col items-center gap-10 lg:gap-16 ${
                isReverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              {/* Media Glass Card — Clean unobstructed photo */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  ease: [0.23, 1, 0.32, 1],
                }}
                onClick={() => setSelectedChapter(chapter)}
                className="w-full lg:w-1/2 relative group cursor-pointer"
              >
                <div className="relative rounded-2xl md:rounded-3xl overflow-hidden liquid-glass p-3.5 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:border-sky-300 dark:group-hover:border-sky-400/50 group-hover:shadow-xl">
                  {/* Top metadata bar (outside photo) */}
                  <div className="flex items-center justify-between gap-2 pb-3 px-1 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38bdf8]" />
                        {chapter.location}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {chapter.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => handleOpenEdit(chapter, e)}
                        title="Editar capítulo"
                        aria-label={`Editar capítulo ${chapter.title}`}
                        className="p-1.5 rounded-full hover:bg-[#0284c7] hover:text-white dark:hover:bg-[#38bdf8] dark:hover:text-slate-900 text-slate-500 dark:text-slate-400 transition-colors duration-150 cursor-pointer active:scale-[0.95]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleOpenDelete(chapter, e)}
                        title="Eliminar capítulo"
                        aria-label={`Eliminar capítulo ${chapter.title}`}
                        className="p-1.5 rounded-full hover:bg-red-600 hover:text-white dark:hover:bg-red-500 dark:hover:text-white text-slate-500 dark:text-slate-400 transition-colors duration-150 cursor-pointer active:scale-[0.95]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Pure Image container with fixed aspect-ratio (zero CLS) */}
                  <div className="relative aspect-[4/3] w-full rounded-xl md:rounded-2xl overflow-hidden bg-stone-100 dark:bg-slate-900">
                    <img
                      src={chapter.imageUrl}
                      alt={chapter.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                    />

                    {/* Subtle hover zoom cue */}
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <div className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-medium shadow-md flex items-center gap-1.5">
                        <ZoomIn className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38bdf8]" />
                        <span>Abrir captura</span>
                      </div>
                    </div>
                  </div>

                  {/* Handwritten Quote caption below image */}
                  {chapter.quote && (
                    <p className="pt-3 px-1 font-hand text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-snug">
                      {chapter.quote}
                    </p>
                  )}
                </div>
              </motion.div>

              {/* Story Content */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  delay: prefersReducedMotion ? 0 : 0.08,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="w-full lg:w-1/2 flex flex-col items-start"
              >
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold tracking-wider text-[#0284c7] dark:text-[#38bdf8] uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38bdf8]" />
                  <span>{chapter.tag}</span>
                </div>

                <h3 className="font-serif font-medium text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-[1.18] mb-4">
                  {chapter.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-normal leading-relaxed mb-6">
                  {chapter.story}
                </p>

                <div className="flex items-center gap-3 text-sm font-hand text-[#0284c7] dark:text-[#38bdf8]">
                  <span className="h-px w-8 bg-sky-200 dark:bg-sky-900/60" />
                  <span>guardado en la memoria colectiva</span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Chapter Lightbox Modal */}
      <AnimatePresence>
        {selectedChapter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={() => setSelectedChapter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-white dark:bg-[#0b1526] border border-sky-100 dark:border-white/10 shadow-2xl p-5 sm:p-7 cursor-default max-h-[90vh] flex flex-col origin-center"
            >
              <div className="absolute top-5 right-5 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleOpenEdit(selectedChapter);
                  }}
                  className="p-2 rounded-full bg-slate-100 hover:bg-[#0284c7] hover:text-white dark:bg-white/10 dark:hover:bg-[#38bdf8] dark:hover:text-slate-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shadow-xs"
                  title="Editar capítulo"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenDelete(selectedChapter);
                  }}
                  className="p-2 rounded-full bg-slate-100 hover:bg-red-600 hover:text-white dark:bg-white/10 dark:hover:bg-red-500 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors cursor-pointer shadow-xs"
                  title="Eliminar capítulo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChapter(null)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shadow-xs"
                  title="Cerrar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto pr-1 flex-1 flex flex-col gap-5">
                <div className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-900/60 border border-sky-100 dark:border-white/10 flex items-center justify-center p-2 shadow-inner">
                  <img
                    src={selectedChapter.imageUrl}
                    alt={selectedChapter.title}
                    className="max-h-[55vh] w-auto object-contain rounded-xl"
                  />
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#f8fbfe] dark:bg-[#0e1b30] border border-sky-100 dark:border-white/10 shadow-xs">
                  <div className="flex items-center gap-2 mb-2 text-xs text-[#0284c7] dark:text-[#38bdf8]">
                    <span>{selectedChapter.tag}</span>
                    <span>•</span>
                    <span>{selectedChapter.location}</span>
                    <span>•</span>
                    <span>{selectedChapter.date}</span>
                  </div>
                  <h3 className="font-serif font-medium text-2xl sm:text-3xl text-slate-900 dark:text-white mb-2">
                    {selectedChapter.title}
                  </h3>
                  <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    {selectedChapter.story}
                  </p>
                  <blockquote className="font-hand p-3.5 bg-white dark:bg-[#0b1526] rounded-xl border border-sky-100 dark:border-white/10 text-slate-800 dark:text-slate-200 text-lg">
                    {selectedChapter.quote}
                  </blockquote>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <ChapterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveChapter}
        chapterToEdit={chapterToEdit}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setChapterToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar Capítulo"
        itemName={chapterToDelete?.title || 'este capítulo'}
        itemType="capítulo"
      />
    </section>
  );
};
