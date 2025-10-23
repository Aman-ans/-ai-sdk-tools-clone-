import Header from './components/Header'
import Hero from './components/Hero'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <div className="container mx-auto px-4 py-16">
        <section className="mb-16">
          <h1 className="text-4xl font-bold mb-8">Welcome</h1>
          <p className="text-lg text-gray-700 mb-4">
            This is a demo page to showcase the responsive header navigation with sticky behavior.
            Scroll down to see the header transform with a shadow effect.
          </p>
        </section>

        {Array.from({ length: 10 }).map((_, i) => (
          <section key={i} className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Section {i + 1}</h2>
            <p className="text-gray-700 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-gray-700">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
              qui officia deserunt mollit anim id est laborum.
            </p>
          </section>
        ))}
        </div>
      </main>
    </div>
  )
}

export default App
