# Construção

1. Delega ao agente `backend`, passando a pasta do projeto.
2. Na devolução:
   - todos os módulos `pronto` → volta ao roteador;
   - parada com pergunta de regra ou de fonte → roda
     `node construir/modulo.js retoma <pasta do projeto>`, leva a pergunta a quem pede, grava a
     resposta na seção da parte fixa a que ela pertence, fecha com a mensagem da tabela abaixo e
     delega de novo;
   - qualquer outra parada → relata a quem pede o módulo e o motivo, e espera.

> porquê: o `retoma` vem antes da resposta para que o commit da resposta não leve junto o módulo
> incompleto.

## Mensagens de commit

| Parte do projeto | Mensagem                      |
| ---------------- | ----------------------------- |
| §2               | `docs: update data sources`   |
| §3               | `docs: update business rules` |
| §4               | `docs: update usage surface`  |
