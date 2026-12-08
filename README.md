# Explicaí

Site estático do Explicaí: tecnologia explicada de um jeito descomplicado, sem hype e sem pressa.

## Rodar localmente

```bash
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000`.

## Release

A pasta `dist/` contém somente os arquivos públicos do site. Para gerá-la novamente:

```bash
python3 scripts/build-release.py
```

A branch `main` guarda o código-fonte e a `dist/` gerada. A branch `prod` carrega a pasta `dist/` pronta, e o GitHub Pages publica o conteúdo de `prod/dist/` pelo workflow `.github/workflows/pages.yml`.

Toda imagem do blog deve ter versões dia e noite, e as imagens binárias usadas pelo site devem ser versionadas no Git na `main` e em `prod`.
