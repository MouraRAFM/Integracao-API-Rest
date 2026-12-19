## Integracao-API-Rest-Livros!

Aplicação web simples para pesquisa de livros didáticos por tema, disciplina ou autor, consumindo a API pública e gratuita da **Open Library**.


## Funcionalidades


- Busca de livros em tempo real por palavra-chave, disciplina ou autor.
- Exibição de cartões organizados com imagem da capa, título, autor(es) e ano de publicação.
- Link direto para abrir os detalhes ou ler o livro na plataforma Open Library.
- Interface responsiva que se adapta a computadores e celulares.


## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da página.
- **CSS3**: Estilização e layout responsivo em grade (CSS Grid).
- **JavaScript (ES6+)**: Consumo da API REST com `fetch` e manipulação dinâmica do DOM.
- **Open Library API**: Fonte aberta de dados bibliográficos e imagens de capas.


## Estrutura do Projeto


```text
├── index.html   # Página principal com o formulário de busca
├── style.css    # Estilos visuais e cartões dos livros
├── app.js       # Lógica de consulta à API Open Library
├── .gitignore   # Arquivos ignorados pelo Git
└── README.md    # Documentação do projeto
```


## Como Executar

1. Clone este repositório ou baixe os arquivos para o seu computador.
2. Abra a pasta do projeto no **VS Code**.
3. Clique com o botão direito no arquivo `index.html` e selecione **Open with Live Server**.
4. Digite um tema (ex.: *matemática*, *eletrônica*, *história*) e clique em **Buscar**.
