export default function Home() {

  return (

    <div className="flex h-screen collor-[black]">

      <h1 className="text-[white] itens-center">kanban</h1>

      <div className="h-[500px] w-[250px] bg-[white] m-auto rounded-[10px] text-center">

        <h3 className="text-[black]">tarefas</h3>


      </div>

      <div className="h-[500px] w-[250px] bg-[white] m-auto rounded-[10px] text-center">

        <h3 className="text-[black]">fazendo</h3>


      </div>

      <div className="h-[500px] w-[250px] bg-[white] m-auto rounded-[10px] text-center">

        <h3 className="text-[black]">concluídas</h3>


      </div>

    </div>

  );

} 