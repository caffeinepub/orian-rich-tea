import { Link } from '@tanstack/react-router';
import { Calendar, ArrowRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useBlogPosts } from '../hooks/useQueries';
import { BlogPost } from '../backend';

const blogCovers: Record<number, string> = {
  1: '/assets/generated/blog-benefits.dim_800x400.png',
  2: '/assets/generated/blog-brew.dim_800x400.png',
  3: '/assets/generated/blog-pairing.dim_800x400.png',
};

const blogExcerpts: Record<number, string> = {
  1: 'Discover the incredible health benefits of drinking rich tea daily — from antioxidants to improved focus and digestion.',
  2: 'Master the art of brewing the perfect cup of tea with our step-by-step guide to water temperature, steeping time, and more.',
  3: 'Explore the world of tea pairings — from classic biscuits to exotic spices — and elevate your tea experience.',
};

function BlogCard({ post }: { post: BlogPost }) {
  const id = Number(post.id);
  const coverSrc = post.coverImage ? post.coverImage.getDirectURL() : (blogCovers[id] ?? blogCovers[1]);
  const excerpt = blogExcerpts[id] ?? post.content.slice(0, 120) + '...';

  return (
    <Link
      to="/blog/$postId"
      params={{ postId: String(id) }}
      className="group bg-card rounded-xl overflow-hidden border border-border hover:border-tea-gold/30 hover:shadow-tea transition-all duration-300"
    >
      <div className="aspect-[2/1] overflow-hidden">
        <img
          src={coverSrc}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Calendar className="w-3 h-3" />
          <span>March 2026</span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground" />
          <span>5 min read</span>
        </div>
        <h2 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
          {post.title}
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{excerpt}</p>
        <div className="flex items-center gap-1 text-primary text-sm font-semibold">
          Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

export default function BlogIndexPage() {
  const { data: posts, isLoading } = useBlogPosts();

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-tea-dark py-14 text-center">
        <p className="text-tea-gold/70 text-xs tracking-widest uppercase mb-3">Tea Stories & Tips</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-tea-cream mb-3">The Orian Tea Journal</h1>
        <p className="text-tea-cream/60 max-w-xl mx-auto text-sm">
          Brewing wisdom, health insights, and the art of tea — curated for true tea lovers.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[2/1] rounded-xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        ) : posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map(post => (
              <BlogCard key={Number(post.id)} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-16 font-serif text-xl">No posts yet. Check back soon!</p>
        )}
      </div>
    </div>
  );
}
