# Condicionais no render

Evite muitas operações JavaScript dentro do `render`. Isso facilita a leitura e a escalabilidade do seu projeto React.

## 1. O Problema: Lógica Complexa no Render

É muito comum desenvolvedores inserirem operações JavaScript diretamente dentro do JSX para exibir mensagens condicionais (como verificar se uma lista está vazia com `todos.length === 0`). No entanto, conforme o projeto cresce, isso pode tornar o código difícil de ler e manter.

## 2. A Recomendação: Mover a Lógica para Cima

A principal dica é **remover as operações lógicas de dentro do retorno do componente** e movê-las para a "camada JavaScript" (antes do `return`).

* **Menos Dependência:** Tente deixar a camada de renderização o menos dependente possível de operações lógicas complexas.
* **Centralização:** Mantenha o máximo de JavaScript na parte lógica que precede o HTML.
