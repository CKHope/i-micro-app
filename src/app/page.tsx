import Link from 'next/link'

export default function Home() {
  const microApps = [
    {
      name: 'Curl Runner',
      description: 'Execute and test HTTP requests with an easy-to-use interface',
      href: '/apps/curl-runner',
      icon: '🌐'
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">Welcome to i-Micro-App</h1>
        <p className="text-gray-600 text-center mb-12">
          A collection of useful micro applications built with Next.js 16
        </p>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {microApps.map((app) => (
            <Link
              key={app.name}
              href={app.href}
              className="block p-6 bg-white rounded-lg border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <div className="text-4xl mb-4">{app.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{app.name}</h2>
              <p className="text-gray-600">{app.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}