# DDD (Domain-Driven Design)

* **DDD não é arquitetura** (como Clean Architecture ou Ports and Adapters).
* DDD é uma **etapa anterior à arquitetura**.
* É uma abordagem de **design orientada ao domínio do negócio**, não à tecnologia.
* Foca em entender o **problema real** antes de pensar em framework, banco de dados ou estrutura de pastas.

> Arquitetura = como organizar o código

> DDD = como entender e modelar o problema de negócio

## 1. O que é Domínio

**Domínio é o problema que você está resolvendo + seu contexto.**

Exemplo:
Se você está criando um e-commerce, o domínio é **todo o contexto do comércio eletrônico**.

O domínio:

* Não é código
* Não é tabela de banco
* Não é classe
* É o **problema de negócio**

## 2. Subdomínios

Domínios grandes são divididos em **subdomínios**.

Exemplo (e-commerce):

* Logística
* Pagamento
* Faturamento
* Estoque
* Compras

Subdomínios são **áreas específicas de entendimento dentro do domínio maior**.

Importante:

* Não confundir subdomínio com microserviço.
* Mesmo em aplicação monolítica, subdomínios existem.

## 3. Domain Experts

Para entender o domínio, você precisa conversar com especialistas do negócio.

Essas pessoas são chamadas de **Domain Experts**.

Eles ajudam a identificar:

* Entidades
* Casos de uso
* Regras de negócio

DDD nasce da conversa com quem entende do negócio.

## 4. Entidades

Entidades são:

* Conceitos importantes do domínio
* Algo que tem identidade própria
* Algo que “existe” no mundo real do negócio

Exemplo:

Se o especialista diz:

> “Nós pegamos as ordens de pedido e emitimos nota fiscal”

Você pode identificar:

* Ordem de pedido (entidade)
* Nota fiscal (entidade)
* Emitir nota (caso de uso)

## 5. Casos de Uso

Casos de uso são:

* Ações realizadas entre entidades
* Regras de negócio
* Comportamentos do sistema

Exemplo:

* Criar pedido
* Emitir nota fiscal
* Enviar entrega

Casos de uso representam **o que o sistema faz**, não o que ele é.

## 6. A importância da linguagem correta

Um dos pontos mais fortes do DDD:

> Dar o nome certo às coisas.

Exemplo importante:

Em um e-commerce quem faz um pedido:

* No subdomínio de compras → é um **Customer**
* No subdomínio de logística → é um **Recipient (Destinatário)**

Mesmo que no banco seja a mesma tabela, no código são conceitos diferentes.

Isso evita:

* Classes genéricas como `User`
* Código confuso
* Mistura de responsabilidades

## 7. O erro comum: começar pelo banco de dados

Erro comum:

1. Criar tabelas
2. Transformar cada tabela em uma entidade
3. Usar ORM
4. Modelar o sistema baseado no banco

DDD propõe o contrário:

* O banco é só uma **camada de persistência**
* O código não deve depender do banco
* As regras de negócio devem funcionar sem banco

Idealmente:

* Seu domínio deveria funcionar só com memória
* Testes deveriam validar regras sem banco ou framework

## 8. Exemplo prático

Estrutura sugerida:

```
domain/
   purchases/
   logistics/
use-cases/
```

### Subdomínio: Purchases

Entidades criadas:

* Customer
* Order

#### Customer

* name
* email
* document (CPF, por exemplo)

#### Order

* total
* createdAt
* customerDocument

Observação importante:
O Customer pode existir sem Order.
Logo, Order apenas referencia o cliente.

### Subdomínio: Logistics

Aqui o Customer vira:

* Recipient

E possui outros atributos:

* street
* number
* zipCode

Mesmo que no banco isso vire uma única tabela `customers`, no código são **entidades diferentes**, porque o papel no domínio é diferente.

## 9. Caso de Uso: SubmitOrder

Exemplo de caso de uso:

`SubmitOrder`

Responsável por:

* Receber dados do pedido
* Aplicar regras de negócio
* Criar entidade Order
* Persistir (opcionalmente)

Regras possíveis:

* Cliente só pode comprar se tiver endereço
* Validar total
* Validar existência do cliente

Casos de uso:

* Coordenam entidades
* Aplicam regras
* Não representam banco de dados

## 10. Mentalidade central do DDD

O software deve ser:

* Representação do mundo real
* Organizado por conceitos de negócio
* Independente de tecnologia
* Independente de banco de dados
* Independente de framework

O sistema deve funcionar conceitualmente mesmo:

* Sem rota
* Sem ORM
* Sem banco de dados
* Sem framework

## 💡 Essência

DDD muda a pergunta de:

> “Como eu vou modelar meu banco?”

para:

> “Como o negócio realmente funciona?”

E depois:

> “Como eu represento isso no código da forma mais fiel possível?”
