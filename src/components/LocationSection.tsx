import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { wedding } from '../config/wedding';
import SectionHeader from './ui/SectionHeader';

const iconMap = { calendar: Calendar, clock: Clock, map: MapPin, pin: Navigation };

export default function LocationSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 section-ivory overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeader eyebrow="Find Us" title="The Venue" />

<motion.div
  className="relative rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] mb-8 md:mb-10 gold-border-frame"
  style={{
    border: '2px solid rgba(201,168,76,0.28)',
    boxShadow: '0 18px 44px rgba(61,52,40,0.1)',
  }}
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.75 }}
  viewport={{ once: true }}
>
  {/* Google Maps */}
  <iframe
    src={wedding.venue.embedUrl}
    title={`Location of ${wedding.venue.name}`}
    className="absolute inset-0 w-full h-full"
    style={{
      border: 0,
      filter: 'saturate(0.75) contrast(0.95)',
    }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
  />

  {/* Soft overlay */}
  <div
    className="absolute inset-0 pointer-events-none"
    style={{
      background:
        'linear-gradient(to bottom, rgba(61,52,40,0.04), rgba(61,52,40,0.16))',
    }}
  />

  {/* Location Card */}
  <motion.div
    className="absolute left-4 right-4 bottom-4 md:left-6 md:right-6 md:bottom-6"
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.25 }}
    viewport={{ once: true }}
  >
    <div
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl p-4 md:p-5"
      style={{
     background: 'rgba(255, 252, 246, 0.75)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(201,168,76,0.28)',
        boxShadow: '0 10px 30px rgba(61,52,40,0.15)',
      }}
    >
      {/* Location Info */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{
            background: 'rgba(201,168,76,0.12)',
          }}
        >
          <MapPin size={18} className="text-champagne" />
        </div>

        <div>
          <p className="font-display text-base md:text-lg text-text font-medium">
            {wedding.venue.name}
          </p>

          <p className="font-sans-elegant text-xs md:text-sm text-text-muted mt-0.5">
            {wedding.venue.fullAddress}
          </p>
        </div>
      </div>

      {/* Directions Button */}
<a
  href={wedding.venue.mapsUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-sans-elegant text-xs tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5"
  style={{
    background: '#C9A84C',
    color: '#fff',
    boxShadow: '0 6px 16px rgba(201,168,76,0.25)',
  }}
>
  <Navigation size={15} />
 View Location
</a>
    </div>
  </motion.div>
</motion.div>

        <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
          {wedding.details.map((detail, i) => {
            const Icon = iconMap[detail.icon];
            return (
              <motion.div
                key={detail.label}
                className="glass-card rounded-2xl p-6 md:p-8 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-champagne/10 group-hover:bg-champagne/15 transition-colors">
                    <Icon size={20} className="text-champagne" />
                  </div>
                  <div>
                    <p className="font-sans-elegant text-[10px] tracking-[0.32em] text-text-muted uppercase mb-1">
                      {detail.label}
                    </p>
                    <p className="font-display text-xl md:text-2xl text-text font-medium">{detail.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
