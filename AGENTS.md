# Instruções do repositório Explicaí

- A branch `main` guarda o código-fonte do site e a pasta `dist/` gerada para release.
- A branch `prod` carrega a pasta `dist/` pronta. O GitHub Pages publica o conteúdo de `prod/dist/` pelo workflow `.github/workflows/pages.yml`.
- Antes de atualizar `prod`, rode `python3 scripts/build-release.py`, confira `dist/`, versione `main` e atualize `prod` para o mesmo conteúdo de release.
- Toda imagem do blog deve existir em duas versões: dia e noite.
- As imagens binárias usadas pelo site devem ser versionadas no Git, tanto na estrutura da `main` quanto no conteúdo publicado em `prod`. Não deixe imagem necessária somente em arquivo local.
- Não versione checklist, planejamento, manual de escrita, gabarito, páginas internas ou informações sensíveis.
- Mateus escreve e responde sozinho pelo blog. Fernanda e Valdisney fazem parte da vida e da história dele, sem coautoria ou responsabilidade pelo conteúdo.
