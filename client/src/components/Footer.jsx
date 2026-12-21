import { Download, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-slate-800">
            EduMate AI — თიბისის ტექსკოლა x ჯეოლაბი
          </p>
          <p className="text-xs text-slate-500">
            Full Stack დეველოპმენტი ხელოვნური ინტელექტის დახმარებით
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://www.tbceducation.ge/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 transition hover:border-sky-300 hover:bg-sky-50"
            title="თიბისის განათლების ვებგვერდი"
          >
            <img src="/tbc-logo.svg" alt="თიბისის განათლება" className="h-7 w-auto" />
            <ExternalLink className="h-3.5 w-3.5 text-slate-400 transition group-hover:text-sky-600" />
          </a>

          <a
            href="/tbc-logo.svg"
            download="tbc-education-logo.svg"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 underline-offset-4 hover:text-sky-600 hover:underline"
          >
            <Download className="h-3.5 w-3.5" />
            ლოგოს ჩამოტვირთვა
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
