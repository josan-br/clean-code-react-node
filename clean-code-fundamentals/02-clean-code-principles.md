# Princípios do Clean Code

Clean Code não é apenas sobre código bonito, é também sobre trabalhar bem em equipe, crescer o projeto com segurança, manter consistência, ter confiança nas mudanças e evoluir sem gerar caos.

Seguindo os cinco princípios:

> **Testes + Revisão + Refatoração + Simplicidade + Iterações Curtas**

A probabilidade de manter um código limpo e sustentável aumenta significativamente.

## 1. Testes Automatizados

* São fundamentais para garantir:

  * Confiança
  * Previsibilidade
  * Manutenibilidade
* Em projetos grandes, alterar código sem testes gera insegurança.
* Novos desenvolvedores levam muito mais tempo para evoluir a base sem testes.
* Clean Code vai muito além da estética — envolve segurança na evolução do sistema.

## 2. Revisão de Código (Code Review)

* Código sem revisão tende a perder qualidade rapidamente.
* Idealmente:

  * Pelo menos duas pessoas revisam.
  * Uma mais experiente e outra menos experiente.
* Revisões ajudam a:

  * Corrigir más práticas
  * Manter padrões
  * Disseminar conhecimento no time
* Sem revisão, o projeto se torna inconsistente.

## 3. Refatoração Contínua

* Código é um organismo vivo.
* Ele recebe “remendos” ao longo do tempo.
* Se não houver refatoração constante:

  * A qualidade se deteriora.
  * O código se torna difícil de manter.
* Muitas funcionalidades desenvolvidas nem são usadas (foi citado que 64% não são utilizadas).
* É preciso melhorar o que já existe, não apenas adicionar novas features.

## 4. Simplicidade (Princípio KISS)

**KISS = Keep It Simple and Stupid**

* Mantenha o código simples.
* Evite complexidade desnecessária.
* Não use tecnologias novas só porque são interessantes.
* Não resolva problemas que ainda não existem.
* Não antecipe otimizações futuras que complicam o presente.
* Complexidade só deve ser adicionada quando realmente necessária.

## 5. Iterações Curtas

* Evite pull requests gigantes.
* Pequenas entregas são:

  * Mais fáceis de revisar
  * Mais fáceis de testar
  * Mais fáceis de manter
* Uma feature grande pode (e deve) ser dividida em partes menores.
* PRs abertas por muitos dias indicam problemas no fluxo.
* Ninguém revisa bem “bombas de código”.
