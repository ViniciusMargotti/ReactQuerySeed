import { useQueryClient } from "@tanstack/react-query";

const ListaProdutos = () => {
  const queryClient = useQueryClient();

  const handleInvalidarCache = () => {
    queryClient.invalidateQueries({
      queryKey: ["todos"],
    });
  };

  return (
    <div>
      {" "}
      <h1>Lista de produtos</h1>
      <button onClick={handleInvalidarCache}>Invalidar Cache</button>
    </div>
  );
};

export default ListaProdutos;
