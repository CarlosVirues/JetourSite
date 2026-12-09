"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const WHATSAPP_NUMBER = "593997001986"; // mismo número que WhatsAppInfoButton

function trackCta(cta, model) {
  // GTM lee este evento; el tag GA4 se configura en GTM (hero_cta_click)
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "hero_cta_click", cta, model });
}

function scrollToQuote() {
  const target =
    document.getElementById("quote-form-up") ||
    document.getElementById("quote-form-down");
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function VehicleHero({
  showCtas = false,
  backgroundImage,
  backgroundVideo,
  vehicleName,
  vehicleDescription,
  height,
  logoImage,
  logoAlt,
  highlights,
  // Solo /vehiculos/[model] y /f700 lo activan: el logo del modelo es el <h1> de la página.
  // Las landings de campaña que reusan este hero ya tienen su propio <h1>.
  asH1 = false,
}) {
  const LogoWrapper = asH1 ? motion.h1 : motion.div;
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`relative ${height || 'h-screen'} w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800`}
    >
      {/* Background Video/Image */}
      <div className="absolute inset-0">
        {backgroundVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
            {/* Fallback to image if video fails */}
            {backgroundImage && (
              <Image
                src={backgroundImage}
                alt={`${vehicleName} Background`}
                fill
                className="object-cover"
              />
            )}
          </video>
        ) : backgroundImage ? (
          <Image
            src={backgroundImage}
            alt={`${vehicleName} Background`}
            fill
            className="object-cover"
          />
        ) : null}
        {/* Lighter overlay to keep video visible */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Main Content */}
      <div
        className="relative z-20 flex flex-col items-center justify-center h-full px-6 lg:px-12"
      >
        {/* Vehicle Logo - Centered */}
        {logoImage && (
          <LogoWrapper
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto"
          >
            <Image
              src={logoImage}
              alt={asH1 ? `JETOUR ${vehicleName}` : logoAlt || `${vehicleName} Logo`}
              width={400}
              height={400}
              className="object-contain object-center w-[250px] md:w-[350px] lg:w-[400px] h-auto"
              priority
            />
          </LogoWrapper>
        )}

        {showCtas && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => {
                trackCta("cotizar", vehicleName);
                scrollToQuote();
              }}
              className="w-56 py-3 bg-white text-black text-sm font-semibold uppercase tracking-wider hover:bg-white/85 transition-colors"
            >
              Cotizar
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `¡Hola! Estoy interesado en agendar un test drive del JETOUR ${vehicleName}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCta("test_drive", vehicleName)}
              className="w-56 py-3 border border-white text-white text-center text-sm font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              Agendar test drive
            </a>
          </motion.div>
        )}

        {/* Vehicle Description - Hidden but available */}
        {vehicleDescription && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 text-center max-w-3xl mx-auto hidden"
          >
            <p className="text-lg md:text-2xl lg:text-3xl text-white/90 leading-relaxed font-light">
              {vehicleDescription}
            </p>
          </motion.div>
        )}
      </div>

      {/* Highlights Section - Bottom of screen */}
      {highlights && highlights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-0 left-0 right-0 z-30 pb-12 px-4"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 min-[480px]:grid-cols-1 min-[800px]:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 items-stretch">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                  className="flex items-center relative"
                >
                  <div className={`
                    min-h-full flex flex-col justify-center w-full py-3 px-4
                    ${/* Mobile small (2 cols): left border for 2nd and 4th items */''}
                    ${index === 1 || index === 3 ? 'border-l pl-4 min-[480px]:border-l-0 min-[480px]:pl-0' : 'pl-0'}
                    ${/* Tablet (800px - 2 cols): left border for 2nd and 4th items */''}
                    ${index === 1 || index === 3 ? 'min-[800px]:border-l min-[800px]:pl-4' : 'min-[800px]:pl-0'}
                    ${/* Desktop (4 cols): left border for all except first */''}
                    ${index !== 0 ? 'lg:border-l lg:pl-4' : 'lg:pl-0'}
                    border-white/60
                  `}>
                    <p className="text-white text-base md:text-lg lg:text-xl font-light leading-snug text-center">
                      {highlight.text || highlight.title}
                    </p>
                    {highlight.subtitle && (
                      <p className="text-white/70 text-xs md:text-sm uppercase tracking-wider mt-1 text-center">
                        {highlight.subtitle}
                      </p>
                    )}
                  </div>
                  {/* Mobile 480px-800px: short bottom line for single column */}
                  {index !== highlights.length - 1 && (
                    <div className="hidden min-[480px]:block min-[800px]:hidden absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-20 h-[2px] bg-white/60" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Vehicle-specific decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 opacity-20">
        {/* Speed lines or vehicle-inspired shapes */}
        <div className="absolute bottom-0 left-0 w-full h-full">
          <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-t from-white/10 to-transparent transform skew-x-12" />
          <div className="absolute bottom-0 left-1/4 w-1/4 h-1/3 bg-gradient-to-t from-white/5 to-transparent transform -skew-x-6" />
          <div className="absolute bottom-0 left-1/2 w-1/5 h-2/5 bg-gradient-to-t from-white/8 to-transparent" />
        </div>
      </div>

      {/* Right side decorative elements */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-15">
        <div className="absolute bottom-0 right-0 w-full h-full">
          <div className="absolute bottom-0 right-0 w-1/2 h-3/4 bg-gradient-to-t from-white/10 to-transparent transform skew-x-12" />
          <div className="absolute bottom-0 right-1/4 w-1/3 h-1/2 bg-gradient-to-t from-white/5 to-transparent transform -skew-x-6" />
        </div>
      </div>
    </motion.section>
  );
}
