# Plano

1. Monta a lista de módulos do BACKEND §17.2: `Infra`, `Acesso` e um módulo por domínio, nesta
   ordem. Recurso externo que nenhuma camada do BACKEND cobre: propõe a camada nova a quem pede
   (CORE §7.3); ela só entra no plano aprovada, e fica registrada no §1.
2. Mostra a lista a quem pede, com os arquivos que cada módulo vai ter, nomeados pelas regras do
   BACKEND, e espera a aprovação.
3. Grava as subseções `Backend` do §6 ao §8 (CORE §12.4): todos os módulos `não iniciado`, o §7
   com "nenhum" e o §8 apontando o primeiro módulo. Fecha com
   `node construir/modulo.js fecha <pasta do projeto> "<mensagem>"`, com a mensagem da tabela
   abaixo.
4. Volta ao roteador.

> porquê: a lista de arquivos aparece só na conversa; o `PROGRESS` não guarda lista de arquivos
> (CORE §12.2), e os nomes saem dos módulos pelas regras de nomes do BACKEND.

## Mensagens de commit

| Momento     | Parte do projeto | Mensagem                  |
| ----------- | ---------------- | ------------------------- |
| Camada nova | §1               | `docs: update identity`   |
| Plano       | §6 a §8          | `docs: record build plan` |
