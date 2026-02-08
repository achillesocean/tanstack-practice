import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./challenges/book-title.app";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./challenges/book-title-queryClient";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
