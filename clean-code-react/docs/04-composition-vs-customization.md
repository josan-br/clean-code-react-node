# Composição vs Customização

## 1. O Problema da Configuração (Customização via Props)

Tradicionalmente, cria-se um único componente que tenta prever todas as variações visuais por meio de propriedades (props).

* **Acúmulo de Props:** À medida que a aplicação cresce, o componente recebe dezenas de propriedades para lidar com labels, ícones, mensagens de erro e estados.
* **Inflexibilidade:** Se o posicionamento de um elemento muda (ex: um ícone que deve aparecer antes em vez de depois), é necessário criar novas propriedades, como `leftIcon` e `rightIcon`.
* **Dificuldade de Manutenção:** Para repassar atributos nativos (como um `id` ou `htmlFor` para uma label), o desenvolvedor acaba criando "props de props" (ex: `labelProps`), o que torna o código difícil de ler e manter.

## 2. O Padrão de Composição (Composition Pattern)

A composição propõe dividir um componente grande em vários **subcomponentes menores** que trabalham juntos.

* **Componente Root:** Atua como um container principal que recebe um `children` e aplica a estilização base.
* **Subcomponentes Específicos:** Em vez de propriedades, criam-se componentes como `Input.Label`, `Input.Icon` e `Input.ErrorMessage`.
* **Exportação Nomeada:** É comum exportar todos esses componentes juntos ou importá-los sob um único objeto (ex: `import * as Input from...`) para usar a sintaxe de ponto.

## 3. Vantagens da Composição

* **Controle Total do Layout:** O desenvolvedor que utiliza o componente decide a ordem exata dos elementos apenas movendo os subcomponentes de lugar.
* **Extensibilidade Natural:** Cada subcomponente pode receber suas próprias propriedades nativas (como atributos HTML) sem afetar o componente principal.
* **Legibilidade e Manutenção:** O código no arquivo onde o componente é usado torna-se muito mais descritivo e fácil de entender, assemelhando-se à estrutura do HTML.
