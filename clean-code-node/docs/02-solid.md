# SOLID

SOLID é um conjunto de **5 princípios da programação orientada a objetos**, mas que podem ser aplicados mesmo fora de linguagens puramente OOP.

Os princípios **não devem ser estudados isoladamente**, pois:

* Eles se **conectam fortemente**
* Muitas vezes o mesmo trecho de código atende a **mais de um princípio**
* Na prática, eles funcionam como um conjunto

Outro ponto importante:

> SOLID ajuda a escrever código mais limpo e manutenível, mas não deve causar paralisia.
> É mais importante entregar software funcionando do que travar tentando aplicar tudo perfeitamente.

## `S`ingle Responsibility Principle (SRP)

**Princípio da Responsabilidade Única**

Uma classe (ou função, serviço, caso de uso, etc.) deve ter **apenas uma responsabilidade**.

### Como identificar violação:

Se ao explicar o que a classe faz você usar “e”.

Exemplo errado:

* “Essa classe cria usuário **e** envia e-mail.”

Está fazendo duas coisas.

### Exemplo correto:

* Classe `CalculateOrderDiscount` → apenas calcula desconto.
* Classe `SubmitOrderInvoice` → apenas emite nota fiscal.

Separar responsabilidades:

* Facilita manutenção
* Reduz impacto de mudanças
* Torna o código mais previsível

## `O`pen/Closed Principle (OCP)

**Aberto para extensão, fechado para modificação**

Uma classe deve permitir que seu comportamento seja estendido sem que seja necessário modificá-la.

### Problema:

Uso excessivo de `if` para tratar variações.

Exemplo:
Cálculo de desconto baseado no método de pagamento:

```js
if (paymentMethod === 'billet') { ... }
if (paymentMethod === 'credit') { ... }
if (paymentMethod === 'debit') { ... }
```

Se surgir um novo método (Pix), será necessário modificar a classe.

➡ Isso viola OCP.

### Solução:

Criar:

* Interface `PaymentMethod`
* Classes específicas:

  * `Billet`
  * `Credit`
  * `Debit`
  * (futuramente `Pix`)

Cada classe implementa `getDiscountAmount()`.

Agora, `CalculateOrderDiscount` apenas chama:

```js
paymentMethod.getDiscountAmount(amount)
```

Para adicionar um novo meio de pagamento:

* Criar nova classe
* Não alterar a classe original

✔ Aberto para extensão
✔ Fechado para modificação

## `L`iskov Substitution Principle (LSP)

Uma classe filha deve poder substituir a classe base sem quebrar o comportamento do sistema.

No exemplo:

Todas as classes (`Billet`, `Credit`, `Debit`, `Pix`) implementam `PaymentMethod`.

A classe `CalculateOrderDiscount` aceita qualquer implementação de `PaymentMethod`.

Ou seja:

```js
new Credit()
new Debit()
new Billet()
new Pix()
```

Todas funcionam sem alterar a classe de cálculo.

Isso demonstra substituição segura.

## `I`nterface Segregation Principle (DIP)

Interfaces devem ser específicas e pequenas.
Uma classe não deve ser forçada a implementar métodos que não usa.

### Problema:

Se `PaymentMethod` tivesse:

```ts
cardNumber
cvv
expirationDate
```

Boleto e Pix seriam obrigados a implementar dados de cartão — o que não faz sentido.

### Solução:

Separar interfaces:

* `PaymentMethod` → apenas comportamento de desconto
* `Card` → informações de cartão

Agora:

* `Credit` e `Debit` implementam `PaymentMethod` + `Card`
* `Billet` implementa apenas `PaymentMethod`

✔ Interfaces menores
✔ Menos acoplamento
✔ Código mais claro

## `D`ependency Inversion Principle (ISP)

Classes não devem depender de implementações concretas, mas de abstrações.

Além disso, dependências devem ser **injetadas**, não criadas internamente.

### Errado:

Classe cria ou importa diretamente sua dependência.

### Correto:

Dependência é passada como parâmetro ou via construtor.

No exemplo:

```js
const discount = new CalculateOrderDiscount(new Credit(6))
discount.execute(2000)
```

A classe `CalculateOrderDiscount`:

* Não sabe qual método de pagamento está sendo usado
* Não importa `Credit`, `Debit`, etc.
* Apenas depende da interface `PaymentMethod`

Isso:

* Reduz acoplamento
* Facilita testes
* Permite substituição
* Conecta com LSP e OCP

## 🧠 Conexão Entre os Princípios

> SOLID não são cinco regras isoladas.
> São princípios interligados.

No exemplo de desconto:

* SRP → Classe só calcula desconto
* OCP → Novos métodos de pagamento sem alterar classe
* LSP → Substituição segura entre implementações
* DIP → Dependência injetada
* ISP → Interfaces separadas (PaymentMethod vs Card)

Um único design resolveu múltiplos princípios ao mesmo tempo.

## ⚠ Observações Importantes

* SOLID não define arquitetura
* Não define estrutura de pastas
* Não define banco de dados
* Não substitui Clean Architecture
* É um guia para design de código

Arquitetura é um assunto maior.
SOLID é sobre **como organizar responsabilidades e dependências no código**.

## 🎯 Conclusão Geral

* SOLID melhora manutenção e extensibilidade
* Evita acoplamento excessivo
* Facilita testes
* Reduz necessidade de modificar código existente
* Deve ser aplicado com maturidade

E principalmente:

> Código simples, bem separado e com responsabilidades claras já resolve grande parte dos problemas.
