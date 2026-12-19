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

  // Mostra uma mensagem temporária enquanto a API responde
  statusTexto.textContent = "Buscando livros didáticos...";
  // Limpa resultados anteriores antes de exibir os novos
  resultadosSecao.innerHTML = "";

  // Tenta fazer a requisição e trata falhas de rede ou API
  try {
    // Cria a URL base da API pública e gratuita Open Library
    const url = new URL("https://openlibrary.org");
    // Define o caminho exato de busca em JSON
    url.pathname = "/search.json";
    // Adiciona o parâmetro "q" com o tema pesquisado pelo aluno
    url.searchParams.set("q", termo);
    // Limita o retorno aos 10 primeiros livros para ser rápido
    url.searchParams.set("limit", "10");

    // Dispara a requisição HTTP GET para a URL montada
    const resposta = await fetch(url);

    // Verifica se o servidor retornou algum código de erro HTTP
    if (!resposta.ok) {
      // Lança um erro informando o código HTTP exato
      throw new Error(`Erro HTTP ${resposta.status} ao consultar a API.`);
    }

    // Converte o corpo da resposta de JSON para um objeto JavaScript
    const dados = await resposta.json();
    // Extrai a lista de livros da propriedade "docs"
    const livros = dados.docs || [];

    // Se nenhum livro for encontrado, avisa e encerra
    if (livros.length === 0) {
      // Atualiza o status com mensagem amigável
      statusTexto.textContent = "Nenhum livro encontrado para esse termo.";
      // Sai da função
      return;
    }

    // Atualiza o status com a quantidade de resultados exibidos
    statusTexto.textContent = `Encontrados ${livros.length} resultado(s) para "${termo}":`;

    // Percorre cada livro retornado pela API Open Library
    livros.forEach((livro) => {
      // Cria um elemento <article> para representar um livro na tela
      const item = document.createElement("article");
      // Extrai o título do livro (ou usa um texto padrão)
      const titulo = livro.title || "Título não informado";
      // Junta os nomes dos autores com vírgula (ou informa que não há autor)
      const autores = livro.author_name ? livro.author_name.join(", ") : "Autor não informado";
      // Extrai o primeiro ano de publicação (ou informa que não há ano)
      const ano = livro.first_publish_year || "Ano não informado";

      // Variável que vai guardar o endereço completo da imagem da capa
      let capaUrl = "";

      // Verifica se o livro possui um número de identificação de capa (cover_i)
      if (livro.cover_i) {
        // Monta o domínio de capas juntando "https://" com "covers.openlibrary.org"
        const dominioCapas = "https://" + "covers.openlibrary.org";
        // Cria o objeto URL para o servidor de capas
        const urlCapa = new URL(dominioCapas);
        // Define o caminho exato (/b/id/NUMERO-M.jpg) para buscar a imagem em tamanho médio
        urlCapa.pathname = `/b/id/${livro.cover_i}-M.jpg`;
        // Converte o objeto URL para texto final
        capaUrl = urlCapa.toString();
      }

      // Cria a tag HTML da imagem caso o livro tenha capa cadastrada
      const imagemHtml = capaUrl
        ? `<img src="${capaUrl}" alt="Capa do livro ${titulo}" width="120">`
        : `<p><em>Sem imagem de capa disponível</em></p>`;

      // Variável que vai guardar o link da página oficial do livro
      let linkLivro = "";

      // Verifica se o livro possui uma chave de página (ex.: /works/OL123W)
      if (livro.key) {
        // Cria o objeto URL base da Open Library
        const urlPagina = new URL("https://openlibrary.org");
        // Define o caminho exato da página do livro
        urlPagina.pathname = livro.key;
        // Converte o objeto URL para texto final
        linkLivro = urlPagina.toString();
      }

      // Cria o botão/link HTML que abre o livro em uma nova aba do navegador
      const linkHtml = linkLivro
        ? `<p><a href="${linkLivro}" target="_blank" rel="noopener noreferrer">Abrir detalhes / ler livro</a></p>`
        : "";

      // Define o HTML interno do card juntando capa, título, autor, ano e link
      item.innerHTML = `
        ${imagemHtml}
        <h3>${titulo}</h3>
        <p><strong>Autor(es):</strong> ${autores}</p>
        <p><strong>Primeiro ano:</strong> ${ano}</p>
        ${linkHtml}
        <hr>
      `;

      // Adiciona o card dentro da seção de resultados na página
      resultadosSecao.appendChild(item);
    });
  } catch (erro) {
    // Exibe a mensagem exata caso ocorra algum problema
    statusTexto.textContent = `Erro ao buscar livros: ${erro.message}`;
  }
});
