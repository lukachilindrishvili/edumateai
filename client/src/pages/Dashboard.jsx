import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Sparkles, X } from 'lucide-react';
import api from '../services/api';
import { SUBJECTS, STATUSES } from '../constants/subjects';
import LessonCard from '../components/LessonCard';
import LessonModal from '../components/LessonModal';
import { LoadingState, ErrorState, EmptyState, StatusAlert } from '../components/UiStates';

const Dashboard = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ type: 'success', message: '' });

  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('ყველა');
  const [statusFilter, setStatusFilter] = useState('ყველა');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [viewingLesson, setViewingLesson] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchLessons = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (subjectFilter !== 'ყველა') params.subject = subjectFilter;
      if (statusFilter !== 'ყველა') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();

      const { data } = await api.get('/lessons', { params });
      setLessons(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'გაკვეთილების ჩატვირთვა ვერ მოხერხდა.');
    } finally {
      setLoading(false);
    }
  }, [subjectFilter, statusFilter, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLessons();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchLessons]);

  const handleOpenCreate = () => {
    setEditingLesson(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (lesson) => {
    setEditingLesson(lesson);
    setModalOpen(true);
  };

  const handleSaveLesson = async (formData) => {
    try {
      setSubmitting(true);
      if (editingLesson) {
        const { data } = await api.put(`/lessons/${editingLesson._id}`, formData);
        setLessons((prev) => prev.map((l) => (l._id === editingLesson._id ? data.data : l)));
        setToast({ type: 'success', message: 'გაკვეთილი წარმატებით განახლდა.' });
      } else {
        const { data } = await api.post('/lessons', formData);
        setLessons((prev) => [data.data, ...prev]);
        setToast({ type: 'success', message: 'ახალი გაკვეთილი წარმატებით შეიქმნა.' });
      }
      setModalOpen(false);
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'ოპერაციის შესრულება ვერ მოხერხდა.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteLesson = async (id) => {
    if (!window.confirm('ნამდვილად გსურთ ამ გაკვეთილის წაშლა?')) return;
    try {
      await api.delete(`/lessons/${id}`);
      setLessons((prev) => prev.filter((l) => l._id !== id));
      setToast({ type: 'success', message: 'გაკვეთილი წაიშალა.' });
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'წაშლა ვერ მოხერხდა.',
      });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">ჩემი გაკვეთილები</h1>
          <p className="mt-1 text-sm text-slate-500">
            მართეთ სასწავლო მასალები, კონსპექტები და გაკვეთილის გეგმები
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/ai-assistant"
            className="inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
          >
            <Sparkles className="h-4 w-4" />
            AI გენერაცია
          </Link>
          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            ახალი გაკვეთილი
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toast.message && (
        <div className="mt-5">
          <StatusAlert
            type={toast.type}
            message={toast.message}
            onClose={() => setToast({ type: 'success', message: '' })}
          />
        </div>
      )}

      {/* Filters */}
      <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ძიება სათაურით ან შინაარსით..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pr-3.5 pl-10 text-sm focus:border-sky-500 focus:outline-none"
          />
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
        >
          <option value="ყველა">ყველა საგანი</option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
        >
          <option value="ყველა">ყველა სტატუსი</option>
          {STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Content States */}
      <div className="mt-6">
        {loading ? (
          <LoadingState message="გაკვეთილები იტვირთება..." />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchLessons} />
        ) : lessons.length === 0 ? (
          <EmptyState
            title="გაკვეთილები ჯერ არ გაქვს"
            description="დაამატე შენი პირველი სასწავლო მასალა ან შექმენი იგი Gemini AI ასისტენტის დახმარებით."
            action={
              <button
                onClick={handleOpenCreate}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                პირველი გაკვეთილის შექმნა
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson) => (
              <LessonCard
                key={lesson._id}
                lesson={lesson}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteLesson}
                onView={setViewingLesson}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      <LessonModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSaveLesson}
        initialData={editingLesson}
        submitting={submitting}
      />

      {/* Full View Modal */}
      {viewingLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-semibold text-sky-600">
                  {viewingLesson.subject} • {viewingLesson.grade}
                </span>
                <h2 className="mt-1 text-xl font-bold text-slate-900">{viewingLesson.title}</h2>
              </div>
              <button
                onClick={() => setViewingLesson(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {viewingLesson.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
