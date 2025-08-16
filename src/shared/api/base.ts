// export const API_BASE_URL =
//   import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api";

// export const createApiClient = () => {
//   // Ici on pourrait configurer Axios avec interceptors
//   const client = {
//     get: async <T>(url: string): Promise<T> => {
//       const response = await fetch(`${API_BASE_URL}${url}`);
//       if (!response.ok) throw new Error("API Error");
//       return response.json();
//     },
//     post: async <T>(url: string, data: any): Promise<T> => {
//       const response = await fetch(`${API_BASE_URL}${url}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       if (!response.ok) throw new Error("API Error");
//       return response.json();
//     },
//     put: async <T>(url: string, data: any): Promise<T> => {
//       const response = await fetch(`${API_BASE_URL}${url}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       if (!response.ok) throw new Error("API Error");
//       return response.json();
//     },
//     delete: async (url: string): Promise<void> => {
//       const response = await fetch(`${API_BASE_URL}${url}`, {
//         method: "DELETE",
//       });
//       if (!response.ok) throw new Error("API Error");
//     },
//   };

//   return client;
// };
