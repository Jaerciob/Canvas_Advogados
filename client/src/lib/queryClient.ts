import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

export async function apiRequest<T=any>(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<T> {
  console.log(`Making API request: ${method} ${url}`);
  
  // Ensure URL starts with a slash if it's a relative URL
  const finalUrl = url.startsWith("http") ? url : (url.startsWith("/") ? url : `/${url}`);
  
  try {
    const res = await fetch(finalUrl, {
      method,
      headers: data ? { "Content-Type": "application/json" } : {},
      body: data ? JSON.stringify(data) : undefined,
      credentials: "include",
    });
    
    console.log(`Response status: ${res.status} for ${method} ${url}`);
    await throwIfResNotOk(res);
    
    // Parse the response as JSON and return the data
    const responseData = await res.json();
    return responseData as T;
  } catch (error) {
    console.error(`Error in apiRequest for ${method} ${url}:`, error);
    throw error;
  }
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const url = queryKey[0] as string;
    console.log(`Making query request to: ${url}`);
    
    // Ensure URL starts with a slash if it's a relative URL
    const finalUrl = url.startsWith("http") ? url : (url.startsWith("/") ? url : `/${url}`);
    
    try {
      const res = await fetch(finalUrl, {
        credentials: "include",
      });
      
      console.log(`Query response status: ${res.status} for ${url}`);

      if (unauthorizedBehavior === "returnNull" && res.status === 401) {
        return null;
      }

      await throwIfResNotOk(res);
      const data = await res.json();
      console.log(`Query response data:`, data);
      return data;
    } catch (error) {
      console.error(`Error in query request for ${url}:`, error);
      throw error;
    }
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
