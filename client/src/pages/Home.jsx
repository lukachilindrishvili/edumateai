import { Link } from 'react-router-dom';
import { Sparkles, BookOpen, CheckCircle2, ArrowRight, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SUBJECTS } from '../constants/subjects';

const FEATURES = [
  {
    icon: BookOpen,
    title: 'გაკვეთილების მართვა (CRUD)',
    description:
      'შექმენით, დაარედაქტირეთ და დააორგანიზეთ სასწავლო მასალები, კონსპექტები და გეგმები საგნებისა და კლასების მიხედვით.',
  },
  {
    icon: Sparkles,
    title: 'Google Gemini AI ასისტენტი',
    description:
      'მიიღეთ თემის მარტივი ახსნა, 5-კითხვიანი სავარჯიშო ტესტი ან 45-წუთიანი გაკვეთილის გეგმა წამებში.',
  },
  {
    icon: CheckCircle2,
    title: 'მასწავლებლისა და მოსწავლისთვის',
    description:
      'ერთიანი სივრცე როგორც რეპეტიტორებისთვის, ისე მოსწავლეებისთვის — დაცული პროფილითა და სწრაფი ძიებით.',
  },
];

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-600 via-sky-700 to-indigo-800 px-6 py-12 text-white shadow-lg sm:px-12 sm:py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur-xs">
            <GraduationCap className="h-4 w-4" />
            თიბისის ტექსკოლა x ჯეოლაბი — ფინალური პროექტი
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-tight">
            ჭკვიანი საგანმანათლებლო პლატფორმა და AI რეპეტიტორი
          </h1>

          <p className="mt-4 text-base leading-relaxed text-sky-100 sm:text-lg">
            მართეთ სასწავლო მასალები, მოემზადეთ გაკვეთილებისთვის და გამოიყენეთ ხელოვნური
            ინტელექტი სასკოლო საგნების მარტივად ასახსნელად და ტესტების შესადგენად.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-sky-700 shadow-sm transition hover:bg-sky-50"
                >
                  ჩემი გაკვეთილები
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ai-assistant"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  <Sparkles className="h-4 w-4" />
                  AI ასისტენტის გახსნა
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-sky-700 shadow-sm transition hover:bg-sky-50"
                >
                  დაიწყე უფასოდ
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  სისტემაში შესვლა
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mt-14">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            რას გთავაზობთ EduMate AI?
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            ყველაფერი, რაც სასწავლო პროცესის დასაგეგმად და გასამარტივებლად გჭირდებათ
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-sky-200 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Subjects */}
      <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900">მხარდაჭერილი სასკოლო საგნები</h3>
        <p className="mt-1 text-sm text-slate-500">
          შექმენით მასალები და მიიღეთ AI კონსულტაცია ნებისმიერ ძირითად საგანში:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUBJECTS.map((subject) => (
            <span
              key={subject}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              {subject}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
