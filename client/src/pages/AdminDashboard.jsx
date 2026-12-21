import { useState, useEffect, useCallback } from 'react';
import { ShieldCheck, Users, BookOpen, Sparkles, Trash2 } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { LoadingState, ErrorState, StatusAlert } from '../components/UiStates';

const AdminDashboard = () => {
  const { user: currentUser } = useAuth();
  const [data, setData] = useState({
    stats: { totalUsers: 0, totalLessons: 0, aiLessonsCount: 0 },
    users: [],
    lessons: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ type: 'success', message: '' });
  const [activeTab, setActiveTab] = useState('users');

  const fetchOverview = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.get('/admin/overview');
      setData(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'ადმინ პანელის ჩატვირთვა ვერ მოხერხდა.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await api.patch(`/admin/users/${userId}/role`, { role: newRole });
      setData((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u._id === userId ? res.data.data : u)),
      }));
      setToast({ type: 'success', message: 'მომხმარებლის როლი განახლდა.' });
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'როლის შეცვლა ვერ მოხერხდა.',
      });
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('წაიშალოს მომხმარებელი და მისი ყველა გაკვეთილი?')) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      setData((prev) => {
        const remainingLessons = prev.lessons.filter((l) => l.user?._id !== userId);
        return {
          stats: {
            totalUsers: prev.users.length - 1,
            totalLessons: remainingLessons.length,
            aiLessonsCount: remainingLessons.filter((l) => l.aiGenerated).length,
          },
          users: prev.users.filter((u) => u._id !== userId),
          lessons: remainingLessons,
        };
      });
      setToast({ type: 'success', message: 'მომხმარებელი წაიშალა.' });
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'წაშლა ვერ მოხერხდა.',
      });
    }
  };

  const handleDeleteLesson = async (lessonId) => {
    if (!window.confirm('წაიშალოს ეს გაკვეთილი?')) return;
    try {
      await api.delete(`/admin/lessons/${lessonId}`);
      setData((prev) => {
        const remaining = prev.lessons.filter((l) => l._id !== lessonId);
        return {
          ...prev,
          stats: {
            ...prev.stats,
            totalLessons: remaining.length,
            aiLessonsCount: remaining.filter((l) => l.aiGenerated).length,
          },
          lessons: remaining,
        };
      });
      setToast({ type: 'success', message: 'გაკვეთილი წაიშალა.' });
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'წაშლა ვერ მოხერხდა.',
      });
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <LoadingState message="ადმინ პანელი იტვირთება..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ErrorState message={error} onRetry={fetchOverview} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">ადმინ პანელი</h1>
          <p className="text-sm text-slate-500">პლატფორმის მომხმარებლებისა და გაკვეთილების მართვა</p>
        </div>
      </div>

      {toast.message && (
        <div className="mt-5">
          <StatusAlert
            type={toast.type}
            message={toast.message}
            onClose={() => setToast({ type: 'success', message: '' })}
          />
        </div>
      )}

      {/* Stats */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">მომხმარებლები</span>
            <Users className="h-5 w-5 text-sky-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{data.stats.totalUsers}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">სულ გაკვეთილები</span>
            <BookOpen className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{data.stats.totalLessons}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">AI გენერირებული</span>
            <Sparkles className="h-5 w-5 text-violet-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{data.stats.aiLessonsCount}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
            activeTab === 'users'
              ? 'border-b-2 border-sky-600 text-sky-700'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          მომხმარებლები ({data.users.length})
        </button>
        <button
          onClick={() => setActiveTab('lessons')}
          className={`px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
            activeTab === 'lessons'
              ? 'border-b-2 border-sky-600 text-sky-700'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          ყველა გაკვეთილი ({data.lessons.length})
        </button>
      </div>

      {/* Tables */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        {activeTab === 'users' ? (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-4 py-3">სახელი</th>
                <th className="px-4 py-3">ელ-ფოსტა</th>
                <th className="px-4 py-3">როლი</th>
                <th className="px-4 py-3 text-right">მოქმედება</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-medium text-slate-900">{u.name}</td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role}
                      disabled={u._id === currentUser?._id}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium disabled:opacity-60"
                    >
                      <option value="student">მოსწავლე</option>
                      <option value="teacher">მასწავლებელი</option>
                      <option value="tutor">რეპეტიტორი</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {u._id !== currentUser?._id && (
                      <button
                        onClick={() => handleDeleteUser(u._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        წაშლა
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-4 py-3">სათაური</th>
                <th className="px-4 py-3">საგანი / კლასი</th>
                <th className="px-4 py-3">ავტორი</th>
                <th className="px-4 py-3 text-right">მოქმედება</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.lessons.map((l) => (
                <tr key={l._id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {l.title}
                    {l.aiGenerated && (
                      <span className="ml-2 rounded bg-violet-50 px-1.5 py-0.5 text-[11px] font-semibold text-violet-700">
                        AI
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {l.subject} • {l.grade}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{l.user?.name || 'უცნობი'}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDeleteLesson(l._id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      წაშლა
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
