# Conferência final e entrega

## Conferência

1. Confere o projeto contra os Standards: cada arquivo na pasta do seu prefixo (BACKEND §4 e §5) e
   cada arquivo de código com o cabeçalho do CORE §6.5.
2. Divergência: relata a quem pede o arquivo e a regra que ele contraria, e espera.
3. Sem divergência, com o §5 do `PROGRESS` ainda com `PROJECT:` ou diferente do código (o
   `Utils_Env` e o `Server_Main`): escreve o §5 a partir do código, na forma do BACKEND §17.1;
   mostra a quem pede, espera a aprovação e fecha com a mensagem da tabela abaixo.
4. Segue para a entrega.

> porquê: o build confere que o código compila, não que cada arquivo está no lugar; a conferência
> pega o arquivo certo na pasta errada.

## Entrega

Encerra com um resumo a quem pede:

1. a pasta do projeto e os módulos prontos; com pedido de mudança, o que ela mudou em cada módulo;
2. as marcações `PROJECT:` que sobraram, com o arquivo de cada uma;
3. o que fica com quem pede, fora da automação, nesta ordem:
   - ligar o projeto ao GAS (o `scriptId` no `.clasp.json`);
   - com serviço avançado no plano: ligá-lo no editor do GAS, copiar o manifesto para
     `src/appsscript.json` e fazer o commit `build: sync manifest from the GAS editor`;
   - enviar o código (`npm run push`);
   - implantar, só no WebApp e no Receptor (BACKEND §14.2);
   - preencher as Script Properties e instalar os gatilhos, como o §5 descreve.

   Com pedido de mudança, só o que ela exige.

> porquê: o `npm run push` envia o manifesto do disco; enviado antes da cópia, ele desliga o serviço
> que acabou de ser ligado no editor.

## Mensagens de commit

| §5 no `PROGRESS`    | Mensagem                 |
| ------------------- | ------------------------ |
| Com `PROJECT:`      | `docs: record operation` |
| Diferente do código | `docs: update operation` |
