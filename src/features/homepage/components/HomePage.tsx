import { useTranslation } from 'react-i18next'

export const HomePage = () => {
  const { t } = useTranslation(['home', 'common'])

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-800">
          {t('home:welcome')}
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          {t('home:description')}
        </p>
      </section>

      {/* Tech Stack Card */}
      <section className="bg-white p-8 rounded-xl shadow-xs border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          {t('home:techStackTitle')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'React 19', desc: 'UI Framework' },
            { name: 'TypeScript', desc: 'Type Safety' },
            { name: 'Vite', desc: 'Build Tool' },
            { name: 'Tailwind CSS v4', desc: 'Styling' },
            { name: 'React Router v6', desc: 'Routing' },
            { name: 'TanStack Query', desc: 'Server State' },
            { name: 'Zustand', desc: 'Client State' },
            { name: 'Axios', desc: 'HTTP Client' },
            { name: 'i18next', desc: 'i18n' },
          ].map((tech) => (
            <div
              key={tech.name}
              className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg"
            >
              <h3 className="font-semibold text-slate-900">{tech.name}</h3>
              <span className="text-sm text-slate-500">{tech.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Structure Card */}
      <section className="bg-white p-8 rounded-xl shadow-xs border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          {t('home:structureTitle')}
        </h2>
        <pre className="text-xs bg-slate-50 p-4 rounded-lg border border-slate-200 overflow-x-auto text-left">
{`src/
├── api/          # Axios singleton
├── components/   # Shared UI components
├── features/     # Feature-based modules
├── hooks/        # Shared custom hooks
├── i18n/         # Internationalization
├── layouts/      # Page layouts
├── router/       # React Router
├── stores/       # Zustand stores
├── types/        # Shared TypeScript types
├── utils/        # Pure helper functions
├── main.tsx      # Entry point
└── index.css     # Global styles (Tailwind v4)`}
        </pre>
      </section>
    </div>
  )
}
