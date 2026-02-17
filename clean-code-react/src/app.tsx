import { useState } from "react";

import { Footer } from "./components/footer";
import { Header } from "./components/header";

import * as Input from "./components/input/compositable";
import { Input as CustomizableInput } from "./components/input/customizable";

export function App() {
  const [todos, setTodos] = useState<string[]>([]);

  function handleCreateNewTodo() {
    //
  }

  const isTodoListEmpty = todos.length === 0;

  return (
    <div>
      <Header onCreateNewTodo={handleCreateNewTodo} />

      {/* Customization */}
      <CustomizableInput
        label="Nome"
        errorMessage="Digite seu nome corretamente!"
        icon={<i />}
      />

      {/* Composition */}
      <Input.Root>
        <Input.Label htmlFor="name">Nome</Input.Label>

        <Input.Field id="name" />

        <Input.Icon>
          <i />
        </Input.Icon>

        <Input.ErrorMessage message="Digite seu nome corretamente!" />
      </Input.Root>

      <main>
        <h2>Advantages</h2>

        <section>
          <div>
            <h3>Blazing fast</h3>
            <p>This to-do list app is insanely fast.</p>
          </div>

          <div>
            <h3>No CSS</h3>
            <p>Clean and flat design with no CSS.</p>
          </div>
        </section>

        <ul>
          {todos.map((todo) => (
            <li key={todo}>{todo}</li>
          ))}
        </ul>

        {isTodoListEmpty && <p>Nenhum todo cadastrada</p>}
      </main>

      <Footer />
    </div>
  );
}
