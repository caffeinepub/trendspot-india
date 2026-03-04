import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { CatalogPage } from "./pages/CatalogPage";

export default function App() {
  return (
    <div className="min-h-screen bg-background grain-overlay">
      <CatalogPage />
      <Toaster position="bottom-right" />
    </div>
  );
}
