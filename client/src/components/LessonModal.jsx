import { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { SUBJECTS, GRADES, DIFFICULTIES, STATUSES } from '../constants/subjects';
import { StatusAlert } from './UiStates';

const INITIAL_FORM = {
  title: '',
  subject: SUBJECTS[0],
  grade: GRADES[3],
  difficulty: 'საშუალო',
  status: 'დაგეგმილი',
  content: '',
};

const LessonModal = ({ isOpen, onClose, onSubmit, initialData, submitting }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        subject: initialData.subject || SUBJECTS[0],
        grade: initialData.grade || GRADES[3],
        difficulty: initialData.difficulty || 'საშუალო',
        status: initialData.status || 'დაგეგმილი',
        content: initialData.content || '',
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setFormError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setFormError('სათაური უნდა შეიცავდეს მინიმუმ 3 სიმბოლოს.');
      return;
    }
    if (form.content.trim().length < 5) {
      setFormError('გაკვეთილის შინაარსი უნდა შეიცავდეს მინიმუმ 5 სიმბოლოს.');
      return;
    }
    setFormError('');
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">
            {initialData ? 'გაკვეთილის რედაქტირება' : 'ახალი გაკვეთილის დამატება'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {formError && <StatusAlert type="error" message={formError} />}

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">სათაური *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="მაგ: კვადრატული განტოლებების ამოხსნა"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">საგანი *</label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">კლასი / დონე *</label>
              <select
                name="grade"
                value={form.grade}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">სირთულე</label>
              <select
                name="difficulty"
                value={form.difficulty}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">სტატუსი</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              შინაარსი / კონსპექტი *
            </label>
            <textarea
              name="content"
              rows={6}
              value={form.content}
              onChange={handleChange}
              placeholder="ჩაწერეთ გაკვეთილის გეგმა, თემის აღწერა ან სავარჯიშოები..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              გაუქმება
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:opacity-60 cursor-pointer"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {initialData ? 'ცვლილებების შენახვა' : 'შექმნა'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LessonModal;
