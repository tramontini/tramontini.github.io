# Matheus Tramontini

Com Node 24 e pnpm 11.25.0, execute `pnpm install` e `pnpm dev`. Confira a versão estática com `pnpm build`.

Para publicar, copie src/pages/blog/contexto.md para um novo nome na mesma pasta, mantenha layout, edite title, description e date (AAAA-MM-DD entre aspas) e substitua o texto. Todo Markdown nessa pasta vai ao ar no push para main com Pages configurado para GitHub Actions.

For English Markdown articles, set `lang: en` in the frontmatter. The English index includes all English editions, including regional variants such as en-US.
