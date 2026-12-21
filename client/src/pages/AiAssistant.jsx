import { useState } from 'react';
import { Sparkles, Loader2, BookmarkPlus, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import api from '../services/api';
import { SUBJECTS, GRADES, AI_MODES } from '../constants/subjects';
import { StatusAlert } from '../components/UiStates';

const AiAssistant = () => {
  const [form, setForm] = useState({
    subject: SUBJECTS[0],
    grade: GRADES[3],
    topic: '',
    mode: 'explain',
    extraNotes: '',
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (form.topic.trim().length < 2) {
      setError('გთხოვთ მიუთითოთ თემა ან კითხვა (მინიმუმ 2 სიმბოლო).');
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post('/ai/assist', form);
      setResult(data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'AI პასუხის გენერირება ვერ მოხერხდა. შეამოწმეთ სერვერის კონფიგურაცია.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAsLesson = async () => {
    if (!result) return;
    try {
      setSaving(true);
      setError('');
      await api.post('/lessons', {
        title: `${result.topic}`,
        subject: result.subject,
        grade: result.grade,
        difficulty: 'საშუალო',
        status: 'დაგეგმილი',
        content: result.reply,
        aiGenerated: true,
      });
      setSuccessMsg('AI მასალა წარმატებით შეინახა „ჩემი გაკვეთილები“-ში!');
    } catch (err) {
      setError(err.response?.data?.message || 'გაკვეთილებში შენახვა ვერ მოხერხდა.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.reply) return;
    await navigator.clipboard.writeText(result.reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm">
          <Sparkles className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            სასკოლო საგნების AI ასისტენტი
          </h1>
          <p className="text-sm text-slate-500">
            Google Gemini-ის დახმარებით შექმენით ახსნა, ტესტი, კონსპექტი ან გაკვეთილის გეგმა
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleGenerate}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">საგანი</label>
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
            <label className="mb-1 block text-sm font-medium text-slate-700">კლასი / დონე</label>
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

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">დახმარების ტიპი</label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {AI_MODES.map((mode) => (
                <label
                  key={mode.id}
                  className={`flex cursor-pointer flex-col rounded-xl border p-3 transition ${
                    form.mode === mode.id
                      ? 'border-sky-500 bg-sky-50/70'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="mode"
                      value={mode.id}
                      checked={form.mode === mode.id}
                      onChange={handleChange}
                      className="accent-sky-600"
                    />
                    <span className="text-sm font-semibold text-slate-900">{mode.label}</span>
                  </div>
                  <span className="mt-0.5 pl-6 text-xs text-slate-500">{mode.description}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">თემა ან კითხვა *</label>
            <input
              type="text"
              name="topic"
              value={form.topic}
              onChange={handleChange}
              placeholder="მაგ: პითაგორას თეორემა, ნიუტონის კანონები..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              დამატებითი მითითება (არასავალდებულო)
            </label>
            <textarea
              name="extraNotes"
              rows={2}
              value={form.extraNotes}
              onChange={handleChange}
              placeholder="მაგ: მოიყვანე ყოველდღიური ცხოვრებიდან მაგალითები"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Gemini ამზადებს პასუხს...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                გენერირება
              </>
            )}
          </button>
        </form>

        {/* Result Panel */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          {error && (
            <div className="mb-4">
              <StatusAlert type="error" message={error} onClose={() => setError('')} />
            </div>
          )}
          {successMsg && (
            <div className="mb-4">
              <StatusAlert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />
            </div>
          )}

          {loading ? (
            <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
              <Loader2 className="h-10 w-10 animate-spin text-sky-600" />
              <p className="mt-3 text-sm font-medium text-slate-600">
                ხელოვნური ინტელექტი ამუშავებს თემას...
              </p>
            </div>
          ) : result ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-semibold text-sky-600">
                    {result.subject} • {result.grade}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">{result.topic}</h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'დაკოპირდა' : 'კოპირება'}
                  </button>
                  <button
                    onClick={handleSaveAsLesson}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                  >
                    {saving ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <BookmarkPlus className="h-4 w-4" />
                    )}
                    შეინახე გაკვეთილებში
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 overflow-y-auto text-sm leading-relaxed text-slate-700 space-y-3 [&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-1 [&_blockquote]:border-l-4 [&_blockquote]:border-sky-400 [&_blockquote]:bg-sky-50/60 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:rounded-r-lg [&_hr]:my-4 [&_hr]:border-slate-200 [&_strong]:font-semibold [&_strong]:text-slate-900">
                <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                  {result.reply}
                </ReactMarkdown>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">მზად ვარ დასახმარებლად</h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                აირჩიე საგანი, კლასი, ჩაწერე თემა და დააჭირე „გენერირება“-ს. შედეგის შენახვა
                პირდაპირ შენს გაკვეთილებში შეგეძლება.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AiAssistant;
