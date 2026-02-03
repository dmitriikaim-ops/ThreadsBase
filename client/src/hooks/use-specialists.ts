import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type SpecialistInput } from "@shared/routes";

// GET /api/specialists - List with filters
export function useSpecialists(filters?: {
  search?: string;
  industry?: string;
  city?: string;
  isRemote?: boolean;
}) {
  const queryKey = [api.specialists.list.path, filters];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      // Build query string
      const params = new URLSearchParams();
      if (filters?.search) params.append("search", filters.search);
      if (filters?.industry && filters.industry !== "all") params.append("industry", filters.industry);
      if (filters?.city && filters.city !== "all") params.append("city", filters.city);
      if (filters?.isRemote) params.append("isRemote", "true");

      const url = `${api.specialists.list.path}?${params.toString()}`;
      
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch specialists");
      
      const data = await res.json();
      return api.specialists.list.responses[200].parse(data);
    },
  });
}

// POST /api/specialists - Create profile
export function useCreateSpecialist() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: SpecialistInput) => {
      const validated = api.specialists.create.input.parse(data);
      
      const res = await fetch(api.specialists.create.path, {
        method: api.specialists.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.specialists.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create profile");
      }
      
      return api.specialists.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.specialists.list.path] });
    },
  });
}
