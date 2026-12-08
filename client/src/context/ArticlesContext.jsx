import { createContext, useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const ArticlesContext = createContext(null);

export function ArticlesProvider({ children }) {
  const queryClient = useQueryClient();

  const { data: articles = [] } = useQuery({
    queryKey: ["/api/articles"],
  });

  async function createArticle(data) {
    const result = await apiRequest("POST", "/api/articles", data);
    await queryClient.invalidateQueries({ queryKey: ["/api/articles"] });
    return result;
  }

  async function updateArticle(id, data) {
    await apiRequest("PUT", `/api/articles/${id}`, data);
    await queryClient.invalidateQueries({ queryKey: ["/api/articles"] });
  }

  async function deleteArticle(id) {
    await apiRequest("DELETE", `/api/articles/${id}`);
    await queryClient.invalidateQueries({ queryKey: ["/api/articles"] });
  }

  return (
    <ArticlesContext.Provider value={{ articles, createArticle, updateArticle, deleteArticle }}>
      {children}
    </ArticlesContext.Provider>
  );
}

export function useArticles() {
  const ctx = useContext(ArticlesContext);
  if (!ctx) throw new Error("useArticles must be used within ArticlesProvider");
  return ctx;
}
