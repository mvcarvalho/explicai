# Instruções do repositório Explicaí

- A branch `main` guarda o código-fonte do site e a pasta `dist/` gerada para release.
- A branch `prod` deve espelhar somente o conteúdo de `dist/`, na raiz da branch. É dela que a hospedagem em AWS S3 + CloudFront busca o site.
- Antes de atualizar `prod`, rode `python3 scripts/build-release.py`, confira `dist/` e versione o resultado.
- Toda imagem do blog deve existir em duas versões: dia e noite.
- As imagens binárias usadas pelo site devem ser versionadas no Git, tanto na estrutura da `main` quanto no conteúdo publicado em `prod`. Não deixe imagem necessária somente em arquivo local.
- Não versione checklist, planejamento, manual de escrita, gabarito, páginas internas ou informações sensíveis.
- Mateus escreve e responde sozinho pelo blog. Fernanda e Valdisney fazem parte da vida e da história dele, sem coautoria ou responsabilidade pelo conteúdo.
