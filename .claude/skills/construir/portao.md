# Portão de regras e fontes

Escreve no papel do Parceiro Backend, na forma do BACKEND §17.1. Preenche, nesta ordem, as seções do
`PROGRESS` que ainda têm `PROJECT:`: §2 (fontes e modelo de dados), §3 (regras de negócio) e §4
(superfície de uso), com o conteúdo que o CORE §12.1 define para cada uma. Para cada seção:

1. Pergunta a quem pede, uma pergunta por vez, até a seção ficar completa. Cada fonte vem com o uso
   (lê ou grava) e a estrutura: os cabeçalhos ou o esquema, colados por quem pede, nunca deduzidos.
2. Mostra o texto da seção pronto e espera a aprovação.
3. Grava a seção no lugar da marcação `PROJECT:` e fecha com
   `node construir/modulo.js fecha <pasta do projeto> "<mensagem>"`, com a mensagem da tabela
   abaixo.

Por fim, escreve a frase de abertura do `README.md` a partir do §3 e do §4; mostra a quem pede,
espera a aprovação e fecha com a mensagem da tabela abaixo. Depois, volta ao roteador.

> porquê: cada seção aprovada fica num commit; uma interrupção no meio do portão perde só a seção em
> curso.

## Mensagens de commit

| Parte do projeto | Mensagem                      |
| ---------------- | ----------------------------- |
| §2               | `docs: record data sources`   |
| §3               | `docs: record business rules` |
| §4               | `docs: record usage surface`  |
| `README.md`      | `docs: record readme summary` |
