import { useState } from 'react'
import { Copy, Check } from './icons'

type PackageManager = 'npm' | 'yarn' | 'pnpm' | 'bun'

const packageManagers: { id: PackageManager; name: string; command: string }[] = [
  { id: 'npm', name: 'npm', command: 'npm install your-package' },
  { id: 'yarn', name: 'yarn', command: 'yarn add your-package' },
  { id: 'pnpm', name: 'pnpm', command: 'pnpm add your-package' },
  { id: 'bun', name: 'bun', command: 'bun add your-package' },
]

const trustedByLogos = [
  { name: 'Company A', alt: 'Company A logo' },
  { name: 'Company B', alt: 'Company B logo' },
  { name: 'Company C', alt: 'Company C logo' },
  { name: 'Company D', alt: 'Company D logo' },
  { name: 'Company E', alt: 'Company E logo' },
]

function Hero() {
  const [selectedPM, setSelectedPM] = useState<PackageManager>('npm')
  const [copied, setCopied] = useState(false)

  const currentCommand = packageManagers.find((pm) => pm.id === selectedPM)?.command || ''

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCommand)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Build Faster with Modern Development Tools
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
            A powerful, lightweight toolkit designed to accelerate your development workflow.
            Get started in seconds with your favorite package manager.
          </p>

          <div className="mb-12">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <div className="flex border-b border-gray-200">
                {packageManagers.map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setSelectedPM(pm.id)}
                    className={`flex-1 px-4 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 ${
                      selectedPM === pm.id
                        ? 'bg-gray-50 text-gray-900 border-b-2 border-blue-500'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                    role="tab"
                    aria-selected={selectedPM === pm.id}
                    aria-controls={`panel-${pm.id}`}
                  >
                    {pm.name}
                  </button>
                ))}
              </div>

              <div
                className="flex items-center justify-between p-4 bg-gray-900"
                role="tabpanel"
                id={`panel-${selectedPM}`}
                aria-labelledby={`tab-${selectedPM}`}
              >
                <code className="text-sm md:text-base text-green-400 font-mono flex-1">
                  {currentCommand}
                </code>
                <button
                  onClick={handleCopy}
                  className="ml-4 p-2 text-gray-400 hover:text-white transition-colors rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                  aria-label={copied ? 'Copied to clipboard' : 'Copy to clipboard'}
                >
                  {copied ? <Check /> : <Copy />}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              Trusted by
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 items-center">
              {trustedByLogos.map((logo, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center h-12 px-4 bg-gray-100 rounded-lg transition-all hover:bg-gray-200 hover:shadow-md"
                  role="img"
                  aria-label={logo.alt}
                >
                  <span className="text-xs md:text-sm font-semibold text-gray-600">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
