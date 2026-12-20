Integracao-API-Rest-CSharp

Aplicação web Full-Stack para pesquisa de livros didáticos por tema, disciplina ou autor. O projeto utiliza um backend em ASP.NET Core (C#) que consome a API pública da Open Library, padroniza os dados e serve uma interface responsiva em HTML5, CSS3 e JavaScript.

Arquitetura e Funcionamento

1. Frontend (wwwroot/): O usuário digita um termo de busca no formulário e o JavaScript envia uma requisição GET para /api/livros?termo=....
2. Backend (Program.cs e Models/LivroDto.cs): A Minimal API em C# recebe a requisição, consulta o endpoint /search.json da Open Library via HttpClient, extrai e trata os campos principais (título, autores, ano, capa e link) e devolve uma lista padronizada em JSON.
3. Renderização: O frontend recebe o JSON limpo do servidor C# e monta dinamicamente os cartões de cada livro na tela.

Funcionalidades

• API REST intermediária em C#: Tratamento de dados externos com DTO (LivroDto), codificação segura de URLs com UriBuilder e tratamento de exceções.
• Busca em tempo real: Pesquisa por palavra-chave, disciplina ou autor.
• Cartões informativos: Exibição organizada com imagem da capa, título, autor(es), ano de primeira publicação e link direto para a página do livro.
• Interface responsiva: Layout em grade adaptável para computadores e dispositivos móveis.

Tecnologias Utilizadas

• C# / .NET (ASP.NET Core Minimal APIs): Backend, consumo de API externa com HttpClient, manipulação de JSON com System.Text.Json e hospedagem de arquivos estáticos.
• HTML5: Estrutura semântica da página.
• CSS3: Estilização e layout responsivo em grade (CSS Grid).
• JavaScript (ES6+): Comunicação com a API local via fetch e manipulação do DOM.
• Open Library API: Fonte aberta de dados bibliográficos e imagens de capas.

Estrutura do Projeto

Mostrar código
Baixar SVG do diagrama

Pré-requisitos

• .NET SDK (versão 8.0 ou superior) instalado na máquina.
• Visual Studio Code (opcional, recomendado para edição e terminal integrado).

Como Executar

1. Clone este repositório ou baixe os arquivos para o seu computador:bash
git clone https://github.com/MouraRAFM/Integracao-API-Rest-CSharp.git
Use o código com cuidado.
2. Acesse a pasta do projeto no terminal:bash
cd Integracao-API-Rest-CSharp
Use o código com cuidado.
3. Inicie o servidor ASP.NET Core:bash
dotnet run
Use o código com cuidado.
4. Abra no navegador o endereço local exibido no terminal (por exemplo, http://localhost:5123).
5. Digite um tema (ex.: saúde, matemática, eletrônica, história) e clique em Buscar.

Endpoint Disponível

• GET /api/livros?termo={palavra-chave}
	• Parâmetro obrigatório: termo (texto da pesquisa).
	• Resposta (200 OK): Array JSON contendo objetos com titulo, autores, anoPublicacao, capaUrl e linkLivro.