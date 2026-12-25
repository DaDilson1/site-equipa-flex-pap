# Equipa Flex — Site da PAP

Site de apresentação do manual **«Transição para o Trabalho Remoto e Híbrido»**
(Prova de Aptidão Profissional, ano letivo 2026/2027), feito em **HTML, CSS e JavaScript**
puros, sem frameworks. Versão visual e resumida: cartões com imagens clicáveis que abrem uma janela
popup com a imagem maior e o essencial por baixo. Disponibiliza também
o livro completo em PDF para ler e descarregar.

## Estrutura do projeto

| Ficheiro | O que é |
|---|---|
| `index.html` | Estrutura e textos principais da página |
| `style.css` | Aspeto visual: cores, tamanhos, cartões, responsivo |
| `script.js` | Cartões clicáveis, janela popup, pesquisa e filtros (listas `TEMAS` e `CAPITULOS`) |
| `pdf/Manual_PAP_Equipa_Flex_2026_2027.pdf` | O manual completo (106 páginas) |
| `imagens/` | Imagens dos cartões (`capa.webp`, `bases.webp`, `pessoas.webp`, `organizacao.webp`, `futuro.webp`) |

## Abrir e editar no VS Code

1. Descompacta o ZIP e abre a pasta `site-equipa-flex-pap` no VS Code
   (**File → Open Folder**).
2. Instala a extensão **Live Server** (ícone das extensões, procura «Live Server»).
3. Clica com o botão direito em `index.html` → **Open with Live Server**.
   O site abre no browser e atualiza sozinho sempre que guardares um ficheiro.

Sem Live Server também funciona: basta abrir o `index.html` no browser,
mas o Live Server é mais prático para editar.

## Edições rápidas (úteis para a apresentação/defesa)

- **Mudar um título ou texto** → `index.html`, procura o texto e altera.
- **Mudar as cores** → `style.css`, variáveis `--teal`, `--amber` e `--coral`
  logo no início do ficheiro (`:root`).
- **Editar o resumo de um capítulo** → `script.js`, lista `CAPITULOS`:
  cada capítulo tem `titulo`, `pagina`, `resumo` (cartão) e `texto` (janela popup).
- **Editar os cartões grandes** → `script.js`, lista `TEMAS`.
- **Adicionar um capítulo** → copia um bloco da lista `CAPITULOS`, cola-o a seguir
  e muda o número, o título e os textos. Guarda e vê o resultado no browser.
- **Substituir o manual** → troca o ficheiro `pdf/Manual_PAP_Equipa_Flex_2026_2027.pdf` por outro com o mesmo nome.
- **Mudar uma imagem** → troca o ficheiro dentro de `imagens/` por outra imagem
  com o mesmo nome, ou muda o caminho `imagem:` no `script.js`.

## Publicar no GitHub Pages

1. Cria uma conta em [github.com](https://github.com) (se ainda não tiveres).
2. Cria um repositório novo, por exemplo `equipa-flex-pap` (público).
3. No VS Code, abre o terminal na pasta do projeto e corre:

   ```bash
   git init
   git add .
   git commit -m "Site da PAP Equipa Flex"
   git branch -M main
   git remote add origin https://github.com/O-TEU-UTILIZADOR/equipa-flex-pap.git
   git push -u origin main
   ```

   (Também podes usar o ícone de **Source Control** do VS Code em vez do terminal,
   ou arrastar os ficheiros para o repositório no site do GitHub em
   **Add file → Upload files**.)

4. No GitHub, vai a **Settings → Pages** e, em **Build and deployment**,
   escolhe **Deploy from a branch**, branch `main`, pasta `/ (root)`. Guarda.
5. Passado um ou dois minutos, o site fica público em
   `https://O-TEU-UTILIZADOR.github.io/equipa-flex-pap/`.

Sempre que fizeres alterações, basta `git add .`, `git commit` e `git push`
para o site publicado atualizar.

## Notas

- A Equipa Flex é uma empresa fictícia, criada para fins pedagógicos.
- O site não precisa de servidor nem de base de dados: são só ficheiros estáticos.
