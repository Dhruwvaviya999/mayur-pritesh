import { useEffect, useMemo } from 'react';
import { BlessingsSection } from '../components/details/BlessingsSection';
import { ContactSection } from '../components/details/ContactSection';
import { DatesSection } from '../components/details/DatesSection';
import { Dock } from '../components/details/Dock';
import { EventsSection } from '../components/details/EventsSection';
import { FamiliesSection } from '../components/details/FamiliesSection';
import { FamilyListSection } from '../components/details/FamilyListSection';
import { Footer } from '../components/details/Footer';
import { GallerySection } from '../components/details/GallerySection';
import { Hero } from '../components/details/Hero';
import { InvitationSection } from '../components/details/InvitationSection';
import { MameruSection } from '../components/details/MameruSection';
import { VenueSection } from '../components/details/VenueSection';
import { wedding } from '../data/wedding';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { useScrollSpy } from '../hooks/useScrollSpy';
import type { SectionId } from '../i18n/types';
import { readGuest } from '../lib/guest';
import { useMusic } from '../lib/music';

const showList = (n: number) => n > 0 || import.meta.env.DEV;

/** Route "/details": the full invitation, one well-paced scroll of dark and paper bands. */
export default function DetailsPage() {
  const guest = useMemo(() => readGuest(), []);

  // Music is heard only on this route: fade in on arrival, fade out on leaving.
  const music = useMusic();
  useEffect(() => {
    music.enter();
    return () => music.leave();
    // Mount/unmount only: enter and leave are stable callbacks from the provider.
  }, []);

  const sections = useMemo<SectionId[]>(
    () => [
      'hero',
      'invitation',
      'dates',
      'events',
      'families',
      ...(wedding.mameru.length > 0 ? (['mameru'] as const) : []),
      ...(showList(wedding.blessings.length) ? (['blessings'] as const) : []),
      ...(showList(wedding.hosts.length + wedding.welcomers.length) ? (['family'] as const) : []),
      ...(wedding.gallery.length > 0 ? (['gallery'] as const) : []),
      'venue',
      'contact',
    ],
    [],
  );
  const active = useScrollSpy(sections);
  // On arrival the page reads itself down to the end; any touch hands control back.
  useAutoScroll(sections);

  return (
    <>
      <main id="main">
        <Hero />
        <InvitationSection guest={guest} />
        <DatesSection />
        <EventsSection />
        <FamiliesSection />
        <MameruSection />
        <BlessingsSection />
        <FamilyListSection />
        <GallerySection />
        <VenueSection />
        <ContactSection />
      </main>
      <Footer />
      <Dock active={active} />
    </>
  );
}
