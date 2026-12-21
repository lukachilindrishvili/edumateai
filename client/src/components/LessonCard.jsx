import { Pencil, Trash2, Sparkles, BookMarked } from 'lucide-react';

const STATUS_BADGE = {
  დაგეგმილი: 'bg-amber-50 text-amber-700 border-amber-200',
  მიმდინარე: 'bg-sky-50 text-sky-700 border-sky-200',
  დასრულებული: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const LessonCard = ({ lesson, onEdit, onDelete, onView }) => {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-200 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
            <BookMarked className="h-3.5 w-3.5" />
            {lesson.subject}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
              STATUS_BADGE[lesson.status] || 'bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            {lesson.status}
          </span>
        </div>

        <h3
          onClick={() => onView(lesson)}
          className="mt-3 cursor-pointer text-lg font-bold text-slate-900 line-clamp-2 hover:text-sky-700"
        >
          {lesson.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            {lesson.grade}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
            {lesson.difficulty}
          </span>
          {lesson.aiGenerated && (
            <span className="inline-flex items-center gap-1 rounded-md bg-violet-50 px-2 py-0.5 font-medium text-violet-700">
              <Sparkles className="h-3 w-3" />
              AI მასალა
            </span>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3 whitespace-pre-line">
          {lesson.content}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <button
          onClick={() => onView(lesson)}
          className="text-xs font-semibold text-sky-600 hover:text-sky-700 cursor-pointer"
        >
          სრულად ნახვა
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(lesson)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
            შეცვლა
          </button>
          <button
            onClick={() => onDelete(lesson._id)}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            წაშლა
          </button>
        </div>
      </div>
    </article>
  );
};

export default LessonCard;
