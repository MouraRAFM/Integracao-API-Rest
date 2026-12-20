// Busca o elemento do formulário no HTML pelo ID "form-busca"
const formBusca = document.getElementById("form-busca");
// Busca o campo de texto onde o aluno digita a pesquisa
const campoBusca = document.getElementById("campo-busca");
// Busca o parágrafo usado para avisos (carregando, vazio ou erro)
const statusTexto = document.getElementById("status");
// Busca a seção onde os cartões/itens dos livros serão inseridos
const resultadosSecao = document.getElementById("resultados");

// Escuta o envio do formulário (clique no botão "Buscar" ou tecla Enter)
formBusca.addEventListener("submit", async (evento) => {
  // Impede que a página recarregue sozinha ao enviar o formulário
  evento.preventDefault();

  // Pega o texto digitado e remove espaços extras nas pontas
  const termo = campoBusca.value.trim();

  // Se o usuário deixou o campo vazio, interrompe a execução
  if (!termo) {
    // Informa ao usuário que é preciso digitar algo
    statusTexto.textContent = "Digite um termo para pesquisar.";
    // Encerra a função aqui
    return;
  }

  // Mostra uma mensagem temporária enquanto o backend C# responde
  statusTexto.textContent = "Buscando livros didáticos via API C#...";
  // Limpa resultados anteriores antes de exibir os novos
  resultadosSecao.innerHTML = "";

  // Tenta fazer a requisição para o nosso próprio backend ASP.NET Core
  try {
    // Monta a URL relativa apontando para o endpoint criado no Program.cs
    const urlBackend = `/api/livros?termo=${encodeURIComponent(termo)}`;

    // Dispara a requisição HTTP GET para o servidor C#
    const resposta = await fetch(urlBackend);

    // Verifica se o servidor C# retornou algum código de erro HTTP
    if (!resposta.ok) {
      // Lança um erro informando o código HTTP exato
      throw new Error(`Erro HTTP ${resposta.status} ao consultar o servidor C#.`);
    }

    // Converte o JSON retornado pelo C# (lista de LivroDto) para array JavaScript
    const livros = await resposta.json();

    // Se nenhum livro for encontrado, avisa e encerra
    if (livros.length === 0) {
      // Atualiza o status com mensagem amigável
      statusTexto.textContent = "Nenhum livro encontrado para esse termo.";
      // Sai da função
      return;
    }

    // Atualiza o status com a quantidade de resultados exibidos
    statusTexto.textContent = `Encontrados ${livros.length} resultado(s) para "${termo}":`;

    // Percorre cada livro já tratado pelo backend em C#
    livros.forEach((livro) => {
      // Cria um elemento <article> para representar um livro na tela
      const item = document.createElement("article");

      // Cria a tag HTML da imagem caso o C# tenha retornado a URL da capa
      const imagemHtml = livro.capaUrl
        ? `<img src="${livro.capaUrl}" alt="Capa do livro ${livro.titulo}" width="120">`
        : `<p><em>Sem imagem de capa disponível</em></p>`;

      // Cria o botão/link HTML caso o C# tenha retornado o link oficial do livro
      const linkHtml = livro.linkLivro
        ? `<p><a href="${livro.linkLivro}" target="_blank" rel="noopener noreferrer">Abrir detalhes / ler livro</a></p>`
        : "";

      // Define o HTML interno do card usando as propriedades padronizadas pelo C#
      item.innerHTML = `
        ${imagemHtml}
        <h3>${livro.titulo}</h3>
        <p><strong>Autor(es):</strong> ${livro.autores}</p>
        <p><strong>Primeiro ano:</strong> ${livro.anoPublicacao}</p>
        ${linkHtml}
        <hr>
      `;

      // Adiciona o card dentro da seção de resultados na página
      resultadosSecao.appendChild(item);
    });
  } catch (erro) {
    // Exibe a mensagem exata caso ocorra algum problema na comunicação
    statusTexto.textContent = `Erro ao buscar livros: ${erro.message}`;
  }
});
