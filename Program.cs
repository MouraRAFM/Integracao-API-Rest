// Importa o namespace onde criamos a classe LivroDto
using ApiLivros.Models;
// Importa ferramentas do .NET para ler e manipular dados em formato JSON
using System.Text.Json;

// Cria o construtor da aplicação web ASP.NET Core
var builder = WebApplication.CreateBuilder(args);

// Registra o serviço HttpClient para o C# poder fazer requisições HTTP externas
builder.Services.AddHttpClient();

// Constrói a aplicação web com as configurações definidas acima
var app = builder.Build();

// Permite que o ASP.NET Core abra automaticamente o "index.html" ao acessar a raiz do site
app.UseDefaultFiles();

// Habilita o servidor a entregar arquivos estáticos (HTML, CSS e JS) da pasta "wwwroot"
app.UseStaticFiles();

// Cria a rota (endpoint) GET em "/api/livros" que recebe o parâmetro "termo" na URL
app.MapGet("/api/livros", async (string? termo, IHttpClientFactory httpClientFactory) =>
{
    // Verifica se o termo de busca veio vazio ou apenas com espaços
    if (string.IsNullOrWhiteSpace(termo))
    {
        // Retorna código HTTP 400 (Bad Request) com uma mensagem explicativa
        return Results.BadRequest(new { mensagem = "Digite um termo para pesquisar." });
    }

    // Cria um cliente HTTP pronto para uso a partir da fábrica registrada no .NET
    var clienteHttp = httpClientFactory.CreateClient();

    // Define um cabeçalho User-Agent (boa prática exigida pela API da Open Library)
    clienteHttp.DefaultRequestHeaders.Add("User-Agent", "IntegracaoAPIRestCSharp/1.0");

    // Codifica o termo de busca para ser seguro dentro de uma URL (ex.: "saúde" vira "sa%C3%BAde")
    var termoCodificado = Uri.EscapeDataString(termo.Trim());

    // Monta a URL da Open Library por partes usando UriBuilder para evitar qualquer erro de formatação
    var construtorUrl = new UriBuilder("https", "openlibrary.org");
    // Define o caminho exato do endpoint de pesquisa JSON
    construtorUrl.Path = "/search.json";
    // Define os parâmetros da consulta (termo buscado e limite de 10 resultados)
    construtorUrl.Query = $"q={termoCodificado}&limit=10";

    // Inicia um bloco try-catch para capturar falhas de internet ou erro na API externa
    try
    {
        // Faz a requisição GET assíncrona usando a URL completa montada pelo UriBuilder
        var resposta = await clienteHttp.GetAsync(construtorUrl.Uri);

        // Verifica se a resposta da Open Library não teve sucesso (ex.: erro 500 ou 404)
        if (!resposta.IsSuccessStatusCode)
        {
            // Repassa o código de erro para o frontend avisando da falha externa
            return Results.StatusCode((int)resposta.StatusCode);
        }

        // Lê todo o conteúdo JSON retornado pela Open Library como texto
        var jsonString = await resposta.Content.ReadAsStringAsync();

        // Faz o parse (leitura estruturada) do texto JSON para navegar pelas propriedades
        using var documentoJson = JsonDocument.Parse(jsonString);

        // Cria a lista vazia que vai armazenar os livros já formatados
        var listaLivros = new List<LivroDto>();

        // Tenta acessar a propriedade "docs" (onde ficam os livros) dentro do JSON
        if (documentoJson.RootElement.TryGetProperty("docs", out var docsElemento))
        {
            // Percorre cada objeto de livro encontrado dentro do array "docs"
            foreach (var item in docsElemento.EnumerateArray())
            {
                // Extrai o título do livro ou usa um texto padrão caso não exista
                var titulo = item.TryGetProperty("title", out var propTitulo)
                    ? propTitulo.GetString() ?? "Título não informado"
                    : "Título não informado";

                // Define um valor padrão para os autores
                var autores = "Autor não informado";

                // Verifica se existe a lista "author_name" e se ela é um array válido
                if (item.TryGetProperty("author_name", out var propAutores) && propAutores.ValueKind == JsonValueKind.Array)
                {
                    // Converte os nomes do array JSON em uma lista de textos em C#
                    var nomes = propAutores.EnumerateArray()
                        .Select(a => a.GetString())
                        .Where(nome => !string.IsNullOrWhiteSpace(nome));

                    // Junta todos os autores separados por vírgula
                    var autoresJuntos = string.Join(", ", nomes);

                    // Atualiza a variável caso tenha encontrado pelo menos um autor
                    if (!string.IsNullOrWhiteSpace(autoresJuntos))
                    {
                        autores = autoresJuntos;
                    }
                }

                // Verifica se "first_publish_year" existe e se é realmente um número (evita erro se vier null)
                var ano = item.TryGetProperty("first_publish_year", out var propAno) && propAno.ValueKind == JsonValueKind.Number
                    ? propAno.GetInt32().ToString()
                    : "Ano não informado";

                // Inicia a URL da capa vazia
                var capaUrl = string.Empty;

                // Verifica se "cover_i" existe e se é um número válido
                if (item.TryGetProperty("cover_i", out var propCapa) && propCapa.ValueKind == JsonValueKind.Number)
                {
                    // Monta a URL da capa por partes usando UriBuilder
                    var construtorCapa = new UriBuilder("https", "covers.openlibrary.org");
                    // Define o caminho da imagem em tamanho médio (-M.jpg)
                    construtorCapa.Path = $"/b/id/{propCapa.GetInt32()}-M.jpg";
                    // Converte a URL montada para texto
                    capaUrl = construtorCapa.Uri.ToString();
                }

                // Inicia o link da página do livro vazio
                var linkLivro = string.Empty;

                // Verifica se o livro possui a chave da obra ("key", ex.: /works/OL123W)
                if (item.TryGetProperty("key", out var propKey) && propKey.ValueKind == JsonValueKind.String)
                {
                    // Monta a URL da página oficial do livro usando UriBuilder
                    var construtorPagina = new UriBuilder("https", "openlibrary.org");
                    // Define o caminho da obra (ex.: /works/OL123W)
                    construtorPagina.Path = propKey.GetString();
                    // Converte a URL montada para texto
                    linkLivro = construtorPagina.Uri.ToString();
                }

                // Adiciona o objeto LivroDto preenchido na lista de retorno
                listaLivros.Add(new LivroDto
                {
                    Titulo = titulo,
                    Autores = autores,
                    AnoPublicacao = ano,
                    CapaUrl = capaUrl,
                    LinkLivro = linkLivro
                });
            }
        }

        // Retorna código HTTP 200 (OK) com a lista de livros limpa em formato JSON
        return Results.Ok(listaLivros);
    }
    catch (Exception ex)
    {
        // Imprime o erro detalhado no terminal do VS Code para facilitar qualquer diagnóstico
        Console.WriteLine($"[ERRO DETALHADO]: {ex}");
        // Retorna erro HTTP 500 com a descrição caso ocorra falha inesperada no servidor
        return Results.Problem($"Erro interno ao consultar a API externa: {ex.Message}");
    }
});

// Lê a porta fornecida pela hospedagem (Render) ou usa a porta padrão localmente
var porta = Environment.GetEnvironmentVariable("PORT");
if (!string.IsNullOrWhiteSpace(porta))
{
    // Escuta em todas as interfaces de rede na porta definida pelo Render
    app.Urls.Add($"http://0.0.0:{porta}");
}

// Inicia o servidor ASP.NET Core
app.Run();