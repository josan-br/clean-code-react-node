# Funções e Eventos no React

É importante estabelecer e manter **padrões de nomenclatura** para funções e eventos em componentes React, utilizando os prefixos `handle` e `on`, por exemplo.

## 1. O Prefixo `handle`

Utilizado para funções criadas **dentro do próprio componente** que são disparadas por uma ação do usuário.

* **Finalidade:** Identificar facilmente funções ligadas a eventos (clique, submit, etc.) e diferenciá-las de funções auxiliares de cálculo, operações ou chamadas de API.
*  **Exemplo:** `handleCreateNewTodo`.

## 2. O Prefixo `on`

Aplicado a **propriedades (props)** que o componente recebe. Refere-se a uma função que será disparada quando algo acontecer dentro daquele componente.

* **Finalidade:** Seguir a lógica dos eventos nativos do HTML (como `onClick` ou `onFocus`) para avisar ao componente pai que um evento específico ocorreu.
* **Exemplo:** `onCreateNewTodo`.

## 3. Consistência no Desenvolvimento

Embora esses prefixos sejam uma sugestão, o ponto mais importante é a **padronização**.

* Manter um padrão ajuda a equipe a ler e entender o código mais rapidamente.
* Uma vez escolhido um padrão (seja este ou outro), ele deve ser seguido por todo o time que trabalha nos componentes.

## Tabela Comparativa de Padrões

| Prefixo    | Quando usar                                         | Contexto                       |
| ---------- | --------------------------------------------------- | ------------------------------ |
| **handle** | Ao definir a função que executa a lógica do evento. | Interno ao componente.         |
| **on**     | Ao nomear a prop que recebe a função vinda do pai.  | Comunicação entre componentes. |
