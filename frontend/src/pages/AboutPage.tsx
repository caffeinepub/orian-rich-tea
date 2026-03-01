export default function AboutPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section
        className="relative w-full h-[420px] md:h-[520px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('/assets/generated/about-hero.dim_1440x600.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-tea-dark/60" />
        <div className="relative z-10 text-center px-4">
          <p className="font-sans text-tea-gold/80 text-xs tracking-[0.3em] uppercase mb-3">Our Story</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-tea-cream leading-tight mb-4">
            The Orian Rich Story
          </h1>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="block w-12 h-px bg-tea-gold/60" />
            <span className="text-tea-gold text-lg">🍃</span>
            <span className="block w-12 h-px bg-tea-gold/60" />
          </div>
        </div>
      </section>

      {/* Story Content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        {/* Opening */}
        <div className="text-center mb-14">
          <p className="font-serif text-2xl md:text-3xl text-tea-amber italic leading-relaxed">
            "Every great cup of tea begins with a story."
          </p>
        </div>

        <Divider />

        {/* Origin */}
        <StoryBlock>
          <p className="font-sans text-base md:text-lg text-foreground/80 leading-relaxed">
            Orian Rich Tea was born from a simple belief — that tea is more than just a beverage. It is warmth shared
            between family. It is the comfort of early mornings. It is the pause in a busy day. It is tradition,
            connection, and richness in every sense.
          </p>
        </StoryBlock>

        <Divider />

        {/* Craft */}
        <StoryBlock heading="Crafted with Passion">
          <p className="font-sans text-base md:text-lg text-foreground/80 leading-relaxed">
            Our journey began with a passion to create a tea that stands out — bold in flavor, rich in aroma, and
            consistent in quality. We carefully select premium tea leaves and craft blends that deliver a deep color
            and unforgettable taste in every cup.
          </p>
        </StoryBlock>

        <Divider />

        {/* Philosophy */}
        <StoryBlock heading="What 'Rich' Really Means">
          <p className="font-sans text-base md:text-lg text-foreground/80 leading-relaxed">
            At Orian Rich, "rich" does not only mean strong flavor. It means rich moments. Rich conversations. Rich
            memories.
          </p>
        </StoryBlock>

        <Divider />

        {/* Everyday Rituals */}
        <StoryBlock>
          <p className="font-sans text-base md:text-lg text-foreground/80 leading-relaxed">
            From the first sip in the morning to the last cup shared with loved ones, we are proud to be part of your
            everyday rituals.
          </p>
        </StoryBlock>

        <Divider />

        {/* Closing Philosophy */}
        <div className="text-center my-12 space-y-4">
          <p className="font-serif text-xl md:text-2xl text-tea-amber italic leading-relaxed">
            "Because tea is not just something you drink."
          </p>
          <p className="font-serif text-xl md:text-2xl text-tea-gold font-semibold italic leading-relaxed">
            "It is something you feel."
          </p>
        </div>

        <Divider />

        {/* Tagline */}
        <div className="text-center mt-14 mb-4">
          <div className="inline-block bg-tea-dark rounded-2xl px-8 py-8 shadow-tea">
            <p className="font-serif text-2xl md:text-3xl font-bold text-tea-gold leading-snug">
              Orian Rich Tea
            </p>
            <p className="font-sans text-tea-cream/80 text-base md:text-lg mt-2 tracking-wide">
              Taste the Richness. Feel the Warmth.
            </p>
            <div className="flex items-center justify-center gap-3 mt-5">
              <span className="block w-10 h-px bg-tea-gold/50" />
              <span className="text-tea-gold text-base">🍃</span>
              <span className="block w-10 h-px bg-tea-gold/50" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StoryBlock({ heading, children }: { heading?: string; children: React.ReactNode }) {
  return (
    <div className="my-10">
      {heading && (
        <h2 className="font-serif text-xl md:text-2xl font-semibold text-tea-amber mb-4">{heading}</h2>
      )}
      {children}
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 my-8">
      <span className="block flex-1 h-px bg-tea-gold/20" />
      <span className="text-tea-gold/50 text-sm">✦</span>
      <span className="block flex-1 h-px bg-tea-gold/20" />
    </div>
  );
}
