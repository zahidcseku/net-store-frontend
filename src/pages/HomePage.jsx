import { motion } from "framer-motion";

const EVENT_BANNER = {
  src: "/End of Year Babu/7.jpg",
  alt: "The Net Store End of Year Sale — 18 to 24 December 2026",
};

const OFFER_IMAGES = [
  { src: "/End of Year Babu/0.jpg", alt: "End of Year Sale — Surface Book 3 offer" },
  { src: "/End of Year Babu/1.jpg", alt: "End of Year Sale — refurbished iPhone SE offer" },
  { src: "/End of Year Babu/2.jpg", alt: "End of Year Sale — HP 800 G1 desktop bundle offer" },
  { src: "/End of Year Babu/3.jpg", alt: "End of Year Sale — HP ProOne 800 G3 all-in-one offer" },
  { src: "/End of Year Babu/4.jpg", alt: "End of Year Sale — iMac A1418 offer" },
  { src: "/End of Year Babu/5.jpg", alt: "End of Year Sale — HP EliteDesk 800 G3 mini offer" },
  { src: "/End of Year Babu/6.jpg", alt: "End of Year Sale — custom gaming PC offer" },
  { src: "/End of Year Babu/8.jpg", alt: "End of Year Sale — Samsung Galaxy Book Pro offer" },
  { src: "/End of Year Babu/9.jpg", alt: "End of Year Sale — Lenovo V145 laptop offer" },
];

const GIVEAWAY_BANNER = {
  src: "/End of Year Babu/End-of-Year iMac M1 Sale.png",
  alt: "End of Year iMac M1 sale — £200 off",
};

const SPEAKER_BANNER = {
  src: "/Neon End-of-Year Bluetooth Speaker Sale.png",
  alt: "End of Year Sale — Bluetooth speaker offer",
};

export default function HomePage() {
  return (
    <>
      <motion.section
        className="container banner-strip lead"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={EVENT_BANNER.src} alt={EVENT_BANNER.alt} />
      </motion.section>

      <section className="container ribbon" aria-label="Offers">
        {OFFER_IMAGES.map(({ src, alt }, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ribbon-card">
              <img src={src} alt={alt} loading="lazy" />
            </div>
          </motion.div>
        ))}
      </section>

      <motion.section
        className="container banner-strip banner-special"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={GIVEAWAY_BANNER.src} alt={GIVEAWAY_BANNER.alt} loading="lazy" />
      </motion.section>

      <motion.section
        className="container banner-strip"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={SPEAKER_BANNER.src} alt={SPEAKER_BANNER.alt} loading="lazy" />
      </motion.section>
    </>
  );
}
