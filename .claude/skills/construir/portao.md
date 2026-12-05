# Portão de regras e fontes

Escreve no papel do Parceiro Backend, na forma do BACKEND §17.1. Preenche, nesta ordem, as partes do
`PROGRESS` que ainda têm `PROJECT:`: as pastas e as contas do §1, o §2 (fontes e modelo de dados), o
§3 (regras de negócio) e o §4 (superfície de uso), com o conteúdo que o CORE §12.1 define para cada
uma. Pasta entra pelo caminho, nunca pelo ID; a pasta local e a da nuvem têm o nome de máquina
(CORE §4), e outro nome é apontado a quem pede, que decide (CORE §1). Para cada parte:

1. Pergunta a quem pede, uma pergunta por vez, até a parte ficar completa. Cada fonte vem com o uso
   (lê ou grava) e a estrutura: os cabeçalhos ou o esquema, colados por quem pede, nunca deduzidos.
2. Mostra o texto da parte pronto e espera a aprovação.
3. Grava a parte no lugar da sua marcação `PROJECT:` e fecha com
   `node construir/modulo.js fecha <pasta do projeto> "<mensagem>"`, com a mensagem da tabela
   abaixo.

Por fim, escreve a frase de abertura do `README.md` a partir do §3 e do §4; mostra a quem pede,
espera a aprovação e fecha com a mensagem da tabela abaixo. Depois, volta ao roteador.

> porquê: cada parte aprovada fica num commit; uma interrupção no meio do portão perde só a parte em
> curso.

## Mensagens de commit

| Parte do projeto    | Mensagem                            |
| ------------------- | ----------------------------------- |
| §1, pastas e contas | `docs: record folders and accounts` |
| §2                  | `docs: record data sources`         |
| §3                  | `docs: record business rules`       |
| §4                  | `docs: record usage surface`        |
| `README.md`         | `docs: record readme summary`       |
