import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/services/api.service';

export function useCatalog() {
  return useQuery({
    queryKey: ['catalog'],
    queryFn:  catalogApi.getFullCatalog,
    staleTime: 1000 * 60 * 10, // 10 min
  });
}
