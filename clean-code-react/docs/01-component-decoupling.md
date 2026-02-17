# Desacoplamento de componentes

Desacoplar componentes não é sobre estrutura de pastas.
É sobre:

* Separação de responsabilidades
* Organização da lógica
* Escopo bem definido
* Código mais legível e manutenível

## 🧩 Quando separar um componente?

### 1️⃣ Quando existe algo repetitivo

* Trechos repetidos podem virar componentes reutilizáveis.
* Porém, cuidado: **nem toda repetição justifica componentização**.
* Se for apenas HTML simples, sem lógica associada, pode não valer a pena separar.

> ⚠️ Componentizar apenas por repetição pode gerar excesso de abstração desnecessária.

### 2️⃣ Quando é possível isolar algo do contexto sem quebrar o comportamento (PONTO PRINCIPAL)

Esse é o critério mais importante.

Se parte do código:

* Possui variáveis, funções, hooks (`useState`, `useEffect`, etc.)
* Está associada **somente a uma parte específica da interface**
* Pode ser movida sem impactar o restante do componente

👉 Então esse é um ótimo momento para criar um novo componente.

## 🧠 Onde olhar para decidir se deve dividir?

O instrutor enfatiza:

> O problema não está no tamanho do HTML (JSX dentro do `return`),
> mas sim na **camada JavaScript acima do return**.

Sinais de alerta:

* Muitas variáveis
* Muitas funções
* Muitos hooks
* Código JS associado apenas a uma pequena parte da UI

Se isso estiver acontecendo, provavelmente o componente precisa ser dividido.

## 🧪 Exemplo apresentado

Foi usado um exemplo simples de uma homepage contendo:

* `Header`
* `Main`
* Lista de tarefas
* `Footer`

### Caso prático:

A variável `currentYear` era usada apenas no `Footer`.

✔ Melhor abordagem:

* Criar `Footer.tsx`
* Mover `currentYear` para dentro dele
* Manter o escopo do código próximo da interface que ele controla

Resultado:

* Código mais organizado
* Melhor separação de responsabilidades
* Menor acoplamento

## ⚖️ Evitar extremos

### ❌ Componentização excessiva

* Criar componentes para tudo
* Fragmentar demais a aplicação
* Piorar legibilidade

### ❌ Componentização insuficiente

* Arquivos gigantes
* Código difícil de manter
* Muitas responsabilidades no mesmo componente

O equilíbrio é fundamental.

## 🚀 Benefício extra: Performance

Ao dividir corretamente:

* Cada componente tem seu próprio ciclo de renderização
* O algoritmo de reconciliação do React trabalha com partes menores
* Pode haver ganhos de performance

## 📌 Regra prática

Sempre que estiver em dúvida se deve dividir:

👉 Olhe para a parte JavaScript do componente

👉 Pergunte: “Isso pertence somente a uma parte específica da interface?”

👉 Se sim, considere criar um subcomponente.
