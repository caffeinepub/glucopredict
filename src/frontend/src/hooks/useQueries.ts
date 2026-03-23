import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Prediction } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllPredictions() {
  const { actor, isFetching } = useActor();
  return useQuery<Prediction[]>({
    queryKey: ["predictions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPredictions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSummaryStats() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["summaryStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSummaryStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTotalCount() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["totalCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getTotalCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitPrediction() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (p: Prediction) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitPrediction(p);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["predictions"] });
      queryClient.invalidateQueries({ queryKey: ["summaryStats"] });
      queryClient.invalidateQueries({ queryKey: ["totalCount"] });
    },
  });
}
