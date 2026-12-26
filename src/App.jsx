import Header from './components/layout/Header';
import Presentation from './components/sections/Presentation';
import Experiencia from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Technologies from './components/sections/Technologies';
import Footer from './components/layout/Footer';
import { LanguageProvider } from './hooks/LanguageProvider';

function App() {
  return (
    <>
      <LanguageProvider>
        <Header />
        <Presentation />
        <Experiencia />
        <Projects />
        <Technologies />
        <Footer />
      </LanguageProvider>
    </>
  )
}

export default App;
