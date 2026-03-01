import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Product, BlogPost } from '../backend';

export function useInitializeData() {
  const { actor, isFetching } = useActor();
  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      await actor.initializeStableProductData();
    },
  });
}

export function useFeaturedProducts(section: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ['featured', section],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedProducts(section);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProductsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ['products', 'category', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(productId: number) {
  const { actor, isFetching } = useActor();
  return useQuery<Product>({
    queryKey: ['product', productId],
    queryFn: async () => {
      if (!actor) throw new Error('No actor');
      return actor.getProduct(productId);
    },
    enabled: !!actor && !isFetching && productId > 0,
  });
}

export function useBrowsingRecommendations(productId: number) {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ['recommendations', 'browsing', productId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBrowsingRecommendations(productId);
    },
    enabled: !!actor && !isFetching && productId > 0,
  });
}

export function usePersonalizedRecommendations() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ['recommendations', 'personalized'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPersonalizedRecommendations(BigInt(0));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<BlogPost[]>({
    queryKey: ['blog', 'posts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPost(postId: number) {
  const { actor, isFetching } = useActor();
  return useQuery<BlogPost>({
    queryKey: ['blog', 'post', postId],
    queryFn: async () => {
      if (!actor) throw new Error('No actor');
      return actor.getBlogPost(BigInt(postId));
    },
    enabled: !!actor && !isFetching && postId > 0,
  });
}

export function useCheckoutInfo() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ['checkout', 'info'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCheckoutInfo();
    },
    enabled: !!actor && !isFetching,
  });
}
