import { Hero } from '../sections/Hero'
import { OurStory } from '../sections/OurStory'
import { Accommodation } from '../sections/Accommodation'
import { SignaturePause } from '../sections/SignaturePause'
import { Highlights } from '../sections/Highlights'
import { GalleryPreview } from '../sections/GalleryPreview'
import { Destinations } from '../sections/Destinations'
import { Testimonials } from '../sections/Testimonials'
import { ContactSection } from '../sections/ContactSection'
import { FinalCTA } from '../sections/FinalCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="xl:pt-16" />
      <OurStory />
      <Accommodation />
      <SignaturePause />
      <Highlights />
      <GalleryPreview />
      <Destinations />
      <Testimonials />
      <ContactSection />
      <FinalCTA />
    </>
  )
}
