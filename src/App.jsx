import './App.css'
import { About } from './Component/About/About';
import { Content } from './Component/Content/Content';
import { Carrusell } from './Component/Slider/Carrusell';
import { Curriculum } from './Component/Curriculum/Curriculum';
import { Cards } from './Component/Cards/Cards';
import { Volunteering } from './Component/Volunteering/Volunteering';
import { BugRunner } from './Component/Game/BugRunner';
import { Footer } from './Component/Footer/Footer';
import { SocialButtons } from './Component/SocialButtons/SocialButtons';

function App() {
  return (
    <div className="bg-ink min-h-screen">
      <About />
      <Content />
      <Curriculum />
      <div className="border-t border-line">
        <Carrusell />
      </div>
      <Cards />
      <Volunteering />
      <BugRunner />
      <SocialButtons />
      <Footer />
    </div>
  )
}

export default App
