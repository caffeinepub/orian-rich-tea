import { SiInstagram } from 'react-icons/si';

const ugcImages = [
  { src: '/assets/generated/ugc-grid-1.dim_400x400.png', alt: 'Tea moment 1' },
  { src: '/assets/generated/ugc-grid-2.dim_400x400.png', alt: 'Tea moment 2' },
  { src: '/assets/generated/ugc-grid-1.dim_400x400.png', alt: 'Tea moment 3' },
  { src: '/assets/generated/ugc-grid-2.dim_400x400.png', alt: 'Tea moment 4' },
  { src: '/assets/generated/ugc-grid-1.dim_400x400.png', alt: 'Tea moment 5' },
  { src: '/assets/generated/ugc-grid-2.dim_400x400.png', alt: 'Tea moment 6' },
];

export default function SocialFeedGrid() {
  return (
    <section className="py-14 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <SiInstagram className="w-5 h-5 text-primary" />
            <span className="font-serif text-2xl font-bold text-foreground">#OrianRichTea</span>
          </div>
          <p className="text-muted-foreground text-sm">Join our community — share your tea moments</p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {ugcImages.map((img, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-tea-dark/0 group-hover:bg-tea-dark/40 transition-colors flex items-center justify-center">
                <SiInstagram className="w-6 h-6 text-tea-cream opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
