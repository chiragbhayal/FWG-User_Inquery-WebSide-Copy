import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HealthPackages from './components/HealthPackages';
import StatsStrip from './components/StatsStrip';
import WhatsIncluded from './components/WhatsIncluded';
import HowItWorks from './components/HowItWorks';
import ReportCardBreakdown from './components/ReportCardBreakdown';
import WhoIsItFor from './components/WhoIsItFor';
import BookingWizard from './components/BookingWizard';
import Branches from './components/Branches';
import FAQ from './components/FAQ';
import BottomCTA from './components/BottomCTA';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  const [packagePeople, setPackagePeople] = useState(1);
  const [bookingRequestKey, setBookingRequestKey] = useState(0);

  function selectPackage(people) {
    setPackagePeople(people);
    setBookingRequestKey((previous) => previous + 1);
  }

  return (
    <div className="app-container">
      <Header />
      <main id="content">
        <Hero />
        <HealthPackages onSelect={selectPackage} />
        <StatsStrip />
        <WhatsIncluded />
        <HowItWorks />
        <ReportCardBreakdown />
        <WhoIsItFor />
        <BookingWizard key={bookingRequestKey} packagePeople={packagePeople} setPackagePeople={setPackagePeople} />
        <Branches />
        <FAQ />
        <BottomCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CookieConsent />
    </div>
  );
}
