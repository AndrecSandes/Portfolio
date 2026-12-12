import BackgroundBlur from './components/background-blur';
import Header from './components/header';
import Hero from './components/hero';
import Skills from './components/skills';
import Projects from './components/projects';
import Certificates from './components/certificates';
import Contact from './components/contact';
import './styles/styles.css';

function App() {
  return (
    <>
      <BackgroundBlur />
      <Header />
      <Hero />
      <Skills />
      <Projects /> 
      <Certificates /> 
      <Contact />
    </>
  );
}

export default App;