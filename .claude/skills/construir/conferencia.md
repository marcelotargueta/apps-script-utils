# Conferência final e entrega

## Conferência

1. Confere o projeto contra os Standards: cada arquivo na pasta do seu prefixo (BACKEND §4 e §5),
   cada arquivo de código com o cabeçalho do CORE §6.5 e o diff de
   `node construir/modulo.js mostra <pasta do projeto>`: cada regra do §3 e, no Receptor, cada
   chamada e cada falha do §4 no código, e cada camada no seu papel (BACKEND §7 e §8).
2. Divergência: relata a quem pede o arquivo e a regra que ele contraria, e encerra; a correção
   volta como pedido de mudança (`/construir <nome de máquina> <correção>`).
3. Sem divergência, escreve a partir do código, nesta ordem, cada parte que ainda tem `PROJECT:` ou
   está diferente do código:
   - a implantação e o manifesto do §1 do `PROGRESS`, pelo perfil (BACKEND §14.2) e pelo
     `src/appsscript.json`, com o serviço avançado que o plano exige;
   - o §5 do `PROGRESS`, pelo `Utils_Env` e pelo `Server_Main`;
   - no Receptor, o `docs/CONTRACT.md`, pelo código e pelo §4 do `PROGRESS`, regenerado inteiro
     sobre `templates/receptor/docs/CONTRACT.md`, com o nome de máquina no lugar de
     `{{MACHINE_NAME}}` (CORE §11.4).

   As partes do `PROGRESS` seguem a forma do BACKEND §17.1; o `CONTRACT`, a do BACKEND §16. Para
   cada parte, mostra a quem pede, espera a aprovação e fecha com a mensagem da tabela abaixo.

4. Segue para a entrega.

> porquê: o build confere que o código compila, não que ele segue os Standards; a conferência pega o
> arquivo na pasta errada e a regra na camada errada. A correção volta como pedido de mudança para
> passar pelo plano aprovado.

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

| Parte do projeto            | Estado              | Mensagem                               |
| --------------------------- | ------------------- | -------------------------------------- |
| §1, implantação e manifesto | Com `PROJECT:`      | `docs: record deployment and manifest` |
| §1, implantação e manifesto | Diferente do código | `docs: update identity`                |
| §5                          | Com `PROJECT:`      | `docs: record operation`               |
| §5                          | Diferente do código | `docs: update operation`               |
| `CONTRACT`                  | Com `PROJECT:`      | `docs: record contract`                |
| `CONTRACT`                  | Diferente do código | `docs: regenerate contract`            |
