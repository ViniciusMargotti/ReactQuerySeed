import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ListaTarefas from "./ListaTarefas";
import ListaProdutos from "./ListaProdutos";
import { useState } from "react";

const queryClient = new QueryClient();

function App() {
  const [tab, setTab] = useState("tarefas");

  const handleTabChange = (tab: string) => {
    setTab(tab);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <button onClick={() => handleTabChange("tarefas")}>
        Visualizar tarefas
      </button>
      <button onClick={() => handleTabChange("produtos")}>
        Visualizar produtos
      </button>
      {tab === "tarefas" && <ListaTarefas />}
      {tab === "produtos" && <ListaProdutos />}
    </QueryClientProvider>
  );
}

export default App;
