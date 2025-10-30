import { useQuery } from "@tanstack/react-query";

const urlTodo = "https://dummyjson.com/todos";

interface ITodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

interface ITodoResponse {
  todos: ITodo[];
}

const ListaTarefas = () => {
  const { data, isLoading, error, refetch } = useQuery({
    staleTime: 60 * 1000,
    queryKey: ["todos"],
    queryFn: () =>
      fetch(urlTodo).then((res) => res.json()) as Promise<ITodoResponse>,
    select: (data) => data.todos,
  });

  if (isLoading) return <div>Carregando...</div>;

  if (error) return <div>Erro ao carregar tarefas</div>;

  const recarregar = () => {
    refetch();
  };

  return (
    <div>
      <h1>Lista de Tarefas</h1>
      <button onClick={() => recarregar()}>Recarregar</button>
      <ul>
        {data?.map((todo) => (
          <li key={todo.id}>
            {todo.todo} {todo.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaTarefas;
