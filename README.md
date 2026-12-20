# 📚 Catálogo de Livros — Integração API REST (.NET 10)

Aplicação web full-stack para pesquisa de obras por assunto, área de estudo ou escritor. O servidor em **ASP.NET Core 10** atua como ponte segura para a base pública da **Open Library**, entregando dados limpos para uma interface responsiva.

🔗 **Acesse online:** [https://onrender.com](https://onrender.com)  
*(Nota: Hospedado em plano gratuito; após 15 minutos sem uso, o servidor hiberna e leva cerca de 30 a 50 segundos para iniciar no primeiro acesso).*

---

## 🚀 Principais Recursos

- **Intermediação de API (Proxy BFF):** O back-end consulta a Open Library via `HttpClient`, filtra os campos relevantes usando `LivroDto` e devolve JSON padronizado.
- **Busca Dinâmica:** Consulta instantânea por palavra-chave, matéria ou autor.
- **Vitrine Visual:** Exibição em grade responsiva com capa, título, autoria, ano de lançamento e acesso à obra original.

---

## 🛠️ Stack Tecnológica

- **Back-end:** C# / ASP.NET Core 10 (Minimal APIs), `HttpClient`, `System.Text.Json`
- **Front-end:** HTML5, CSS3 (CSS Grid) e JavaScript (`fetch API`)
- **Fonte de Dados:** Open Library API
- **Deploy & Infraestrutura:** Docker + Render (CI/CD integrado ao GitHub)

---

## 📂 Organização dos Arquivos

```text
Integracao-API-Rest/
├── Models/
│   └── LivroDto.cs          # Objeto de transferência com os campos tratados do livro
├── wwwroot/                 # Interface web estática servida pelo ASP.NET Core
│   ├── index.html           # Estrutura da tela de pesquisa e resultados
│   ├── style.css            # Layout responsivo em grade e cartões
│   └── app.js               # Consumo da rota /api/livros e renderização na tela
├── Dockerfile               # Build em duas etapas com SDK e Runtime .NET 10
├── ApiLivros.csproj         # Configuração e target framework (net10.0)
├── Program.cs               # Configuração do servidor, endpoint REST e porta dinâmica
└── README.md                # Documentação do repositório
```

---

## 💻 Execução Local e Deploy

1. **Clonar e rodar localmente:**
   ```bash
   git clone https://github.com
   cd Integracao-API-Rest
   dotnet run
   ```
2. **Endpoint da API:** `GET /api/livros?termo={assunto}` — retorna uma lista JSON de objetos `LivroDto`.
3. **Atualização Contínua:** Todo `git push` na branch `main` aciona o rebuild automático do contêiner Docker no Render.
