// Define o namespace (agrupamento lógico) das classes de modelo do projeto
namespace ApiLivros.Models;

// Classe DTO (Data Transfer Object) que representa um livro já tratado para o frontend
public class LivroDto
{
    // Guarda o título do livro (inicia vazio para evitar avisos de valor nulo no C#)
    public string Titulo { get; set; } = string.Empty;

    // Guarda os nomes dos autores já unidos em um único texto
    public string Autores { get; set; } = string.Empty;

    // Guarda o ano de primeira publicação convertido para texto
    public string AnoPublicacao { get; set; } = string.Empty;

    // Guarda o link completo da imagem da capa do livro
    public string CapaUrl { get; set; } = string.Empty;

    // Guarda o link completo da página do livro na Open Library
    public string LinkLivro { get; set; } = string.Empty;
}
