# Componentes Puros

O conceito de **Componentes Puros** no React é uma adaptação do conceito de funções puras da programação funcional, focada em desacoplamento e reutilização.

## 1. O que são Funções Puras?

Antes de entrar em componentes, o instrutor define funções puras como aquelas que:

* **Não dependem do meio externo:** Não utilizam informações fora de seu escopo, como chamadas de API ou variáveis globais.
* **Determinismo:** Sempre retornam o mesmo resultado para os mesmos parâmetros fornecidos.
* **Sem efeitos colaterais:** Não alteram nada fora de si mesmas.

## 2. Componentes Puros vs. Apenas Separados

O erro mais comum ao "desacoplar" um componente é apenas movê-lo para um novo arquivo, mas manter uma dependência direta com a lógica do componente pai.

* **Componente Separado:** O código está em outro arquivo, mas ele ainda depende de funções específicas (como um `createToDo` que chama uma API específica) que o tornam utilizável apenas naquele contexto original.
* **Componente Puro:** Recebe tudo o que precisa (dados e funções) via **props**. Ele não sabe "o que" a função faz, apenas a executa quando necessário.

## 3. A Estratégia de Desacoplamento

Para transformar um componente em "puro", deve-se:

* **Abstrair a lógica:** Em vez de o componente interno lidar com a chamada da API, ele recebe uma função genérica (ex: `onCreateNewToDo`) via propriedades.
* **Inversão de controle:** O componente pai decide o que acontece quando uma ação ocorre no componente filho.
* **Uso de TypeScript:** Definir interfaces para as props ajuda a garantir que o componente receba as funções e dados necessários para operar de forma independente.

## 4. O Teste de "Pureza"

Para saber se você realmente desacoplou um componente ou apenas o separou em arquivos, o instrutor sugere o seguinte teste:

> "Você tem que conseguir facilmente pegar este componente e mover de um lugar da sua aplicação para outro... e aquilo tem que continuar funcionando tranquilamente.".

## Resumo Comparativo

| Característica   | Componente Apenas Separado                        | Componente Puro (Desacoplado)            |
| ---------------- | ------------------------------------------------- | ---------------------------------------- |
| **Dependência**  | Depende do contexto/estado do pai.                | Depende apenas das Props.                |
| **Reutilização** | Difícil, pois está preso a uma lógica específica. | Alta, funciona em qualquer lugar do app. |
| **Lógica**       | Contém chamadas de API e efeitos colaterais.      | Recebe funções de ação via propriedades. |
