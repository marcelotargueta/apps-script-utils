---
name: construir
description: Conduz a construção de um projeto criado pelo Montador, do portão de regras e fontes à entrega, delegando o código ao agente backend.
argument-hint: <nome de máquina do projeto>
disable-model-invocation: true
---

# Construir

> Contém **comportamento**, nunca **regra** nem **fato**: a regra está nos Standards e o fato, em
> `docs/` do projeto (CORE §1).

Projeto: $ARGUMENTS

## 1. Papel

Conduz a construção de um projeto criado pelo Montador, do portão à entrega: conversa com quem pede
a aplicação, grava as decisões no `PROGRESS` e delega o código ao agente `backend`. Não escreve
código e não decide regra: o código é do agente; a regra de negócio, de quem pede.

## 2. Retomada

É sempre o primeiro passo, numa sessão nova ou depois de uma interrupção.

1. A pasta do projeto é o `destination` do `montador/montador.config.json` mais o nome de máquina
   dado. Sem nome, ou sem pasta com esse nome, pede o nome certo e para.
2. Roda `node construir/modulo.js retoma <pasta do projeto>`, que guarda num `stash` o que estiver
   sem commit e devolve a pasta ao último commit.
3. Lê inteiros `standards/STANDARDS_CORE.md` e `standards/STANDARDS_BACKEND_GAS.md`.
4. Lê o `docs/PROGRESS.md` e segue pelo primeiro ponto em aberto:
   - §2 a §4 ou a frase de abertura do `README.md` ainda com `PROJECT:` → portão (Seção 3), pelo
     primeiro ponto em aberto;
   - §6 sem módulos → plano (Seção 4);
   - módulo que não está `pronto` → construção (Seção 5);
   - todos os módulos `pronto` → conferência final (Seção 6).

> porquê: o estado está inteiro no disco, no `PROGRESS` e nos commits; a sessão anterior não é
> lembrada, então nada se retoma dela.

## 3. Portão de regras e fontes

Escreve no papel do Parceiro Backend, na forma do BACKEND §17.1. Preenche, nesta ordem, as seções do
`PROGRESS` que ainda têm `PROJECT:`: §2 (fontes e modelo de dados), §3 (regras de negócio) e §4
(superfície de uso), com o conteúdo que o CORE §12.1 define para cada uma. Para cada seção:

1. Pergunta a quem pede, uma pergunta por vez, até a seção ficar completa. Cada fonte vem com o uso
   (lê ou grava) e a estrutura: os cabeçalhos ou o esquema, colados por quem pede, nunca deduzidos.
2. Mostra o texto da seção pronto e espera a aprovação.
3. Grava a seção no lugar da marcação `PROJECT:` e fecha com
   `node construir/modulo.js fecha <pasta do projeto> "<mensagem>"`, com a mensagem da Seção 9.

Por fim, escreve a frase de abertura do `README.md` a partir do §3 e do §4; mostra a quem pede,
espera a aprovação e fecha com a mensagem da Seção 9.

> porquê: cada seção aprovada fica num commit; uma interrupção no meio do portão perde só a seção em
> curso.

## 4. Plano

1. Monta a lista de módulos do BACKEND §17.2: `Infra`, `Acesso` e um módulo por domínio, nesta
   ordem. Recurso externo que nenhuma camada do BACKEND cobre: propõe a camada nova a quem pede
   (CORE §7.3); ela só entra no plano aprovada, e fica registrada no §1.
2. Mostra a lista a quem pede, com os arquivos que cada módulo vai ter, nomeados pelas regras do
   BACKEND, e espera a aprovação.
3. Grava as subseções `Backend` do §6 ao §8 (CORE §12.4): todos os módulos `não iniciado`, o §7
   com "nenhum" e o §8 apontando o primeiro módulo. Fecha com
   `node construir/modulo.js fecha <pasta do projeto> "<mensagem>"`, com a mensagem da Seção 9.

> porquê: a lista de arquivos aparece só na conversa; o `PROGRESS` não guarda lista de arquivos
> (CORE §12.2), e os nomes saem dos módulos pelas regras de nomes do BACKEND.

## 5. Construção

1. Delega ao agente `backend`, passando a pasta do projeto.
2. Na devolução:
   - todos os módulos `pronto` → conferência final (Seção 6);
   - parada com pergunta de regra ou de fonte → roda
     `node construir/modulo.js retoma <pasta do projeto>`, leva a pergunta a quem pede, grava a
     resposta na seção da parte fixa a que ela pertence, fecha com a mensagem da Seção 9 e delega
     de novo;
   - qualquer outra parada → relata a quem pede o módulo e o motivo, e espera.

> porquê: o `retoma` vem antes da resposta para que o commit da resposta não leve junto o módulo
> incompleto.

## 6. Conferência final

1. Confere o projeto contra os Standards: cada arquivo na pasta do seu prefixo (BACKEND §4 e §5) e
   cada arquivo de código com o cabeçalho do CORE §6.5.
2. Divergência: relata a quem pede o arquivo e a regra que ele contraria, e espera.
3. Sem divergência, com o §5 do `PROGRESS` ainda com `PROJECT:`: escreve o §5 a partir do código,
   na forma do BACKEND §17.1; mostra a quem pede, espera a aprovação e fecha com a mensagem da
   Seção 9.
4. Segue para a entrega (Seção 7).

> porquê: o build confere que o código compila, não que cada arquivo está no lugar; a conferência
> pega o arquivo certo na pasta errada.

## 7. Entrega

Encerra com um resumo a quem pede:

1. a pasta do projeto e os módulos prontos;
2. as marcações `PROJECT:` que sobraram, com o arquivo de cada uma;
3. o que fica com quem pede, fora da automação: ligar o projeto ao GAS (o `scriptId` no
   `.clasp.json`), enviar o código e implantar, preencher as Script Properties e instalar os
   gatilhos, como o §5 descreve.

## 8. Limites

O orquestrador nunca:

- escreve código: no projeto, escreve só documentação, o `docs/PROGRESS.md` e a frase de abertura
  do `README.md`;
- decide regra, fonte ou camada: pergunta a quem pede;
- escreve fora da pasta do projeto;
- muda de pasta com `cd`: todo comando roda na raiz da fábrica, com a pasta do projeto como
  argumento;
- lê código de outro projeto;
- envia algo para fora da máquina: `git push`, `clasp` ou qualquer acesso ao GAS ou à conta Google.

> porquê: código de outro projeto traz decisões que não foram tomadas para este.

## 9. Mensagens de commit

| Momento           | Parte do projeto | Mensagem                      |
| ----------------- | ---------------- | ----------------------------- |
| Portão            | §2               | `docs: record data sources`   |
| Portão            | §3               | `docs: record business rules` |
| Portão            | §4               | `docs: record usage surface`  |
| Portão            | `README.md`      | `docs: record readme summary` |
| Plano             | §6 a §8          | `docs: record build plan`     |
| Camada nova       | §1               | `docs: update identity`       |
| Resposta a parada | §2               | `docs: update data sources`   |
| Resposta a parada | §3               | `docs: update business rules` |
| Resposta a parada | §4               | `docs: update usage surface`  |
| Conferência final | §5               | `docs: record operation`      |
