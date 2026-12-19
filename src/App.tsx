import Header from './components/Header'
import Hero from './components/Hero'
import Offers from './components/Offers'
import Projects from './components/Projects'
import Process from './components/Process'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Offers />
        <Projects />
        <Process />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} Elias · Built with React and TypeScript
        </div>
      </footer>
    </>
  )
}
