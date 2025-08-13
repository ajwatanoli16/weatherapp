
import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Weather from "./component/Weather";

const queryClient = new QueryClient();

function App() {
  return (
    
    <QueryClientProvider client={queryClient}>
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Weather />
      </div>
    </QueryClientProvider>
  );
}

export default App;