# UTI Plantão

App estático (PWA) com evolução diária, SBAR por leito, diagnósticos e prescrições de enfermagem NANDA-I sugeridos por regras, escalas, protocolos e calculadoras para o plantão da UTI.

- Funciona sem internet depois da primeira visita.
- Os dados dos leitos ficam só no navegador do aparelho (localStorage). Nada vai para servidor.
- Para levar os leitos de um computador para outro: **Fechar plantão** (salva um arquivo .json) e **Abrir cópia** no próximo plantão.
- Use só número do leito e iniciais. Não coloque nome nem registro do paciente.

Este repositório tem só o código. Não envie arquivos de pacientes para cá.

O `index.html` é gerado a partir da página "NANDA-I na UTI" pelo script de build mantido fora deste repositório.
