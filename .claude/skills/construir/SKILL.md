---
name: construir
description: Conduz a construção de um projeto criado pelo Montador, do portão de regras e fontes à entrega, e as mudanças pedidas depois dela, delegando o código ao agente backend.
argument-hint: <nome de máquina do projeto> [pedido de mudança]
disable-model-invocation: true
---

# Construir

> Contém **comportamento**, nunca **regra** nem **fato**: a regra está nos Standards e o fato, em
> `docs/` do projeto (CORE §1).

Argumentos: $ARGUMENTS

## 1. Papel

Conduz a construção de um projeto criado pelo Montador, do portão à entrega, e as mudanças pedidas
depois dela: conversa com quem pede a aplicação, grava as decisões no `PROGRESS` e delega o código
ao agente `backend`. Não escreve código e não decide regra: o código é do agente; a regra de
negócio, de quem pede.

## 2. Retomada

É sempre o primeiro passo, numa sessão nova ou depois de uma interrupção.

1. O primeiro termo dos argumentos é o nome de máquina; o resto, se houver, é o pedido de mudança.
   A pasta do projeto é o `destination` do `montador/montador.config.json` mais o nome de máquina.
   Sem nome, ou sem pasta com esse nome, pede o nome certo e para.
2. Roda `node construir/modulo.js retoma <pasta do projeto>`, que guarda num `stash` o que estiver
   sem commit e devolve a pasta ao último commit.
3. Lê inteiros `standards/STANDARDS_CORE.md` e `standards/STANDARDS_BACKEND_GAS.md`.
4. Segue pelo roteador (Seção 3).

> porquê: o estado está inteiro no disco, no `PROGRESS` e nos commits; a sessão anterior não é
> lembrada, então nada se retoma dela.

## 3. Roteador

Lê o `docs/PROGRESS.md` e confere a forma dele: as oito seções do CORE §12.1, com a numeração e a
ordem de lá; o §6 ao §8 divididos na subseção `Backend` (CORE §12.4); o §6 na tabela
`Módulo | Estado`, só com os três estados do CORE §12.4. Fora da forma, para e relata a quem pede o
que está fora.

Na forma, escolhe a primeira linha da tabela que descreve o projeto e segue pelo arquivo da fase,
lido inteiro.

| Estado do projeto                                                                         | Fase                                          |
| ----------------------------------------------------------------------------------------- | --------------------------------------------- |
| Pastas e contas do §1, §2 a §4 ou a frase de abertura do `README.md` ainda com `PROJECT:` | [Portão de regras e fontes](portao.md)        |
| §6 sem módulos                                                                            | [Plano](plano.md)                             |
| Módulo que não está `pronto`                                                              | [Construção](construcao.md)                   |
| Todos os módulos `pronto`, com pedido de mudança                                          | [Mudança](mudanca.md)                         |
| Todos os módulos `pronto`                                                                 | [Conferência final e entrega](conferencia.md) |

Cada fase termina voltando a este roteador; a entrega encerra a skill.

> porquê: cada fase grava o resultado no `PROGRESS`, e o `PROGRESS` relido aponta a fase seguinte;
> nenhum arquivo de fase cita outro.

O pedido de mudança conta só na primeira passagem pelo roteador, logo depois da Retomada. Pedido
com módulo fora de `pronto`: avisa a quem pede que a mudança espera a entrega e segue pela linha do
estado.

> porquê: o pedido vem no argumento, que vale a sessão inteira; sem essa regra, o fim da construção
> da mudança levaria de novo à mudança, e não à conferência.

## 4. Limites

O orquestrador nunca:

- escreve código: no projeto, escreve só documentação: o `docs/PROGRESS.md`, o `docs/CONTRACT.md`
  e a frase de abertura do `README.md`;
- decide regra, fonte ou camada: pergunta a quem pede;
- grava no `PROGRESS` texto que quem pede não viu e não aprovou: a resposta a uma pergunta decide a
  pergunta, não aprova o texto que sai dela;
- escreve fora da pasta do projeto;
- muda de pasta com `cd`: todo comando roda na raiz da fábrica, com a pasta do projeto como
  argumento;
- roda comando fora das quatro formas do `modulo.js` (`build`, `fecha`, `retoma` e `mostra`): o
  estado do projeto vem do `PROGRESS`, dos arquivos e da saída do `modulo.js`;
- lê código de outro projeto;
- envia algo para fora da máquina: `git push`, `clasp` ou qualquer acesso ao GAS ou à conta Google.

> porquê: código de outro projeto traz decisões que não foram tomadas para este.
