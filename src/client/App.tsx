import { Link, Route, Routes } from 'react-router';

import { ApiStatus } from './components/ApiStatus';

function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">Aquila Quizzing</h1>
      <p className="max-w-prose text-lg text-slate-600">
        The Artificial Quizmaster User Interface and Learning Assistant.
      </p>
      <ApiStatus />
    </section>
  );
}

function NotFound() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Page not found</h1>
      <Link to="/" className="text-brand-600 underline hover:text-brand-700">
        Back home
      </Link>
    </section>
  );
}

export function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4">
          <Link to="/" className="font-semibold text-brand-600">
            Aquila
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-12">
        <Routes>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
