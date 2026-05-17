"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Love",
          id: "features",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Dil Ki Shayari"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="दिल की दुनिया, शब्दों में"
      description="हर जज़्बात के लिए एक शायरी, जो सीधे दिल तक पहुँचती है।"
      kpis={[
        {
          value: "1000+",
          label: "शायरियाँ",
        },
        {
          value: "500k+",
          label: "पाठक",
        },
        {
          value: "5 स्टार",
          label: "रेटिंग",
        },
      ]}
      enableKpiAnimation={true}
      imageSrc="http://img.b2bpic.net/free-photo/young-woman-eyeglasses-reading-book-cozy-living-room_755757-5.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/sunlight-emotional-charming-elegance-wife_1304-3456.jpg",
          alt: "sunlight emotional charming elegance wife",
        },
        {
          src: "http://img.b2bpic.net/free-photo/still-life-sant-jordi-day-books-roses_23-2151197558.jpg",
          alt: "Still life of sant jordi for the day of books and roses",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-eyeglasses-reading-book-cozy-living-room_755757-8.jpg",
          alt: "Young woman in eyeglasses reading a book in a cozy living room",
        },
        {
          src: "http://img.b2bpic.net/free-photo/still-life-sant-jordi-day-books-roses_23-2151197565.jpg",
          alt: "Still life of sant jordi for the day of books and roses",
        },
        {
          src: "http://img.b2bpic.net/free-photo/watching-sunset_1048-1830.jpg",
          alt: "Watching the sunset",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "गहरा एहसास",
        },
        {
          type: "text",
          text: "मोहब्बत का नाम",
        },
        {
          type: "text",
          text: "दर्द भरी दास्ताँ",
        },
        {
          type: "text",
          text: "अंदाज़-ए-शायरी",
        },
        {
          type: "text",
          text: "दिल से रूबरू",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="हमारा सफ़र"
      description={[
        "दिल की शायरी एक छोटा सा प्रयास है उन जज़्बात को शब्दों में पिरोने का जो हम अक्सर कह नहीं पाते।",
        "हमारा उद्देश्य है शायरी को हर उस इंसान तक पहुँचाना जो अपने दिल के दर्द या खुशी को शब्दों में खोजना चाहता है।",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "इश्क़-ए-शायरी",
          description: "मोहब्बत के वो लफ्ज़ जो दिल की गहराई से निकले हैं।",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-black-model-posing-with-colorful-powder_23-2149339789.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/close-up-roses-books-with-spider-web_23-2148273535.jpg",
          buttonText: "और पढ़ें",
        },
        {
          title: "दर्द-ए-दिल",
          description: "वो खामोश दर्द जो शब्दों की शक्ल में बह रहा है।",
          imageSrc: "http://img.b2bpic.net/free-photo/silhouette-couple-holding-rose-hill-sunset-time-skyline-background_1150-7232.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/silhouettes-trees-people-wood_1232-291.jpg",
          buttonText: "और पढ़ें",
        },
        {
          title: "रौब-ओ-शायरी",
          description: "अंदाज़ और ख़ुद्दारी, शब्दों के साथ बेबाक अंदाज़ में।",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-person-with-wavy-texture_23-2150169246.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/portrait-brunette-curly-girl-jeans-jacket-with-black-umbrella-field_627829-9812.jpg",
          buttonText: "और पढ़ें",
        },
      ]}
      title="हमारे खज़ाने"
      description="दिल के हर कोने के लिए एक अंदाज़।"
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "आरव",
          handle: "@aarav_writer",
          testimonial: "यहाँ की शायरियां वाकई में दिल को छू लेने वाली हैं।",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-plus-sized-man-taking-care-plants_23-2150172416.jpg",
        },
        {
          id: "2",
          name: "मीरा",
          handle: "@meera_soul",
          testimonial: "दर्द भरी शायरी ने जैसे मेरे जज़्बात लिख दिए हों।",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/doubtful-young-blonde-girl-putting-hand-chin-looking-side_141793-130229.jpg",
        },
        {
          id: "3",
          name: "कबीर",
          handle: "@kabir_shayar",
          testimonial: "बेहतरीन कलेक्शन, हर अंदाज़ में कुछ खास है।",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-thinking-man-with-glasses_23-2147986147.jpg",
        },
        {
          id: "4",
          name: "स्नेहा",
          handle: "@sneha_reads",
          testimonial: "एक ऐसी जगह जहाँ हर पल के लिए शायरी है।",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-notebook_23-2148973420.jpg",
        },
        {
          id: "5",
          name: "रोहन",
          handle: "@rohan_mind",
          testimonial: "अल्टीमेट कलेक्शन, पढ़ने में मज़ा आ गया।",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-reading-book-blackout-reading-book-dark_169016-65823.jpg",
        },
      ]}
      showRating={true}
      title="शब्दों की दास्ताँ"
      description="हमारे पाठकों की राय, दिल के शब्दों के आईने में।"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1500+",
          title: "कुल पोस्ट",
          items: [
            "रोमांटिक",
            "सैड",
            "एटीट्यूड",
          ],
        },
        {
          id: "m2",
          value: "200+",
          title: "नए लेखक",
          items: [
            "नये शायर",
            "अनुभवी",
            "युवा",
          ],
        },
        {
          id: "m3",
          value: "80+",
          title: "शहर",
          items: [
            "दिल्ली",
            "लखनऊ",
            "मुंबई",
          ],
        },
      ]}
      title="हमारी पहुँच"
      description="शायरी का यह सिलसिला दूर-दूर तक फैला है।"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "क्या मैं अपनी शायरी यहाँ शेयर कर सकता हूँ?",
          content: "बिल्कुल, आप हमें ईमेल कर सकते हैं और हम उसे पब्लिश करेंगे।",
        },
        {
          id: "f2",
          title: "क्या यह मुफ्त है?",
          content: "हाँ, दिल की शायरी पर हर सेवा और सामग्री हमेशा मुफ्त रहेगी।",
        },
        {
          id: "f3",
          title: "क्या आप शायरी के लिए क्रेडिट देते हैं?",
          content: "ज़रूर, अगर आप अपनी लिखी शायरी भेजते हैं तो आपका नाम ज़रूर होगा।",
        },
      ]}
      title="अक्सर पूछे जाने वाले सवाल"
      description="आपकी उलझनें और शायरी से जुड़े जवाब यहाँ हैं।"
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/top-view-open-book-with-candle-red-flower-dark-wall_179666-40031.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="संपर्क"
      title="हमसे जुड़ें"
      description="नई शायरी के नोटिफिकेशन पाने के लिए आज ही ईमेल सब्सक्राइब करें।"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "शायरी",
          items: [
            {
              label: "Love Shayari",
              href: "#",
            },
            {
              label: "Sad Shayari",
              href: "#",
            },
            {
              label: "Attitude",
              href: "#",
            },
          ],
        },
        {
          title: "कंपनी",
          items: [
            {
              label: "हमारे बारे में",
              href: "#",
            },
            {
              label: "संपर्क करें",
              href: "#",
            },
            {
              label: "प्राइवेसी पॉलिसी",
              href: "#",
            },
          ],
        },
      ]}
      logoText="दिल की शायरी"
      copyrightText="© 2026 दिल की शायरी | सर्वाधिकार सुरक्षित"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
