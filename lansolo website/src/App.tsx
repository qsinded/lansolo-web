import { Faq } from './sections/Faq'
import { Services } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Nav } from './sections/Nav'
import { Steps } from './sections/Steps'
import { Statement } from './sections/Promises'
import { Work } from './sections/Work'

// Service page, one section per screen: hero, services, work, how it works,
// the banner's promise, questions, then the close and the footer.
export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Steps />
        <Statement />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
