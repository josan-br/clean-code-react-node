# Unindo DDD ao SOLID 

## 1. Conectando DDD com SOLID

Aplicando princípios do **SOLID** dentro de uma modelagem orientada a **DDD (Domain-Driven Design)**, principalmente para resolver um ponto crítico:

> Como a aplicação se conecta com o mundo externo (banco de dados, APIs, frameworks) sem se tornar acoplada a ele.

Os princípios mais destacados são:

* **Dependency Inversion Principle (DIP)**
* **Open/Closed Principle (OCP)**
* **Liskov Substitution Principle (LSP)**

## 2. Separação entre Domínio e Infraestrutura

Um dos pontos centrais é a distinção entre:

### 🔹 Camada de Domínio

* Entidades
* Regras de negócio
* Casos de uso
* Subdomínios
* Lógica pura

Essa parte deve ser **independente de banco de dados, frameworks ou APIs externas**.

### 🔹 Camada de Infraestrutura

* Banco de dados
* ORM (ex: Prisma)
* APIs externas
* Frameworks
* Qualquer coisa que está fora do seu controle

Infraestrutura é tudo aquilo que “pode dar problema” e que não faz parte da regra de negócio.

## 3. Uso de Repositories

Uma abordagem para desacoplar domínio da infraestrutura é usar **Repository**, nesse caso para desacoplar o domínio da camada de persistência.

A ideia:

* Criar uma **interface** (ex: `OrdersRepository`)
* Definir nela os métodos necessários (ex: `create(order)`)
* O domínio depende apenas dessa interface

Isso permite que o domínio não saiba:

* Se está usando Postgres
* Se está usando Arquivo
* Se está usando memória

Ele apenas sabe que existe algo capaz de “persistir pedidos”.

## 4. Aplicando Dependency Inversion (DIP)

O caso de uso (ex: `SubmitOrder`) **não cria o repositório**.

Em vez disso:

* Ele recebe o repositório pelo construtor (injeção de dependência).
* Depende de uma **abstração**, não de uma implementação concreta.

Exemplo conceitual:

```ts
constructor(private ordersRepository: OrdersRepository) {}
```

Assim:

* O domínio depende da interface.
* A implementação concreta é decidida na camada externa (ex: no servidor HTTP).

## 5. Múltiplas Implementações (OCP + LSP)

Como o repositório é uma interface, podemos ter várias implementações:

* `PostgresOrdersRepository`
* `InMemoryOrdersRepository`
* `FileOrdersRepository`

Isso respeita:

### 🔹 Open/Closed Principle

O sistema está:

* Aberto para extensão (novos tipos de repositório)
* Fechado para modificação (não precisa alterar o caso de uso)

### 🔹 Liskov Substitution Principle

Qualquer implementação do `OrdersRepository` pode substituir outra sem quebrar o sistema.

## 6. Composição na Camada Externa

Na hora de rodar a aplicação:

* Instanciamos o `PostgresOrdersRepository`
* Injetamos no `SubmitOrder`
* Conectamos o domínio à infraestrutura

Isso mantém o domínio puro e independente.

## 7. Desenvolver Software Sem Banco de Dados

> Tentar desenvolver o software inteiro sem pensar no banco de dados.

Desenvolva primeiro:

* Entidades
* Casos de uso
* Regras de negócio
* Fluxos do sistema

Só depois conecte à infraestrutura.

Isso traz:

* Mais testabilidade
* Mais confiança no código
* Menos acoplamento
* Mais previsibilidade
* Melhor manutenção em sistemas grandes

## 8. Problema do Acoplamento

A maioria dos desenvolvedores aprende a programar:

* Totalmente acoplada ao banco
* Dependendo diretamente de frameworks
* Misturando regra de negócio com persistência

Isso funciona em sistemas pequenos, mas se torna:

* Difícil de manter
* Difícil de testar
* Difícil de evoluir
* Arriscado ao modificar

## 9. Mentalidade

* Pensar no software como algo independente da infraestrutura.
* Tratar banco de dados como detalhe de implementação.
* Construir primeiro o domínio.
* Usar SOLID para proteger o domínio.

> DDD organiza o pensamento sobre o negócio.

> SOLID protege esse design contra acoplamento e rigidez.
