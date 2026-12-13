# portfolio

Meu portfólio pessoal: uma página estática, responsiva e sem dependências, que reúne os projetos que venho construindo em front-end, machine learning e APIs.

**Online:** https://lucasfim09.github.io/portfolio/

## Sobre

- **Front-end:** HTML semântico, CSS moderno (Grid, Flexbox, variáveis, `clamp()`) e JavaScript puro.
- **Conteúdo:** apresentação, projetos em destaque, habilidades e contato.
- **Detalhes:** menu mobile acessível, animações de entrada com `IntersectionObserver`, respeito a `prefers-reduced-motion` e botão para copiar o e-mail.

## Como rodar

Não precisa de build nem de instalação. Basta abrir o `index.html` no navegador ou servir a pasta localmente:

```bash
python -m http.server 8000
```

Depois acesse http://localhost:8000.

## Estrutura

```
index.html      conteúdo e seções
css/style.css   tema escuro, layout responsivo e animações
js/main.js      menu mobile, reveal on scroll, ano dinâmico e copiar e-mail
assets/         favicon
```

## Projetos em destaque

- [previsao-tempo](https://github.com/LucasFIM09/previsao-tempo) — clima atual e previsão de 5 dias com Open-Meteo.
- [ml-iris](https://github.com/LucasFIM09/ml-iris) — classificador k-NN do zero em Python, com 93,33% de acurácia.
- [api-ml](https://github.com/LucasFIM09/api-ml) — API REST em Python puro servindo o modelo Iris.

## Acessibilidade

- Link para pular direto ao conteúdo.
- Navegação por teclado com foco visível.
- Menu mobile com `aria-expanded` e fechamento por `Esc`.
- Contraste adequado e animações desativadas para quem prefere menos movimento.

## Contato

- GitHub: [@LucasFIM09](https://github.com/LucasFIM09)
- E-mail: lucaspfim09@gmail.com
