# 📝 Lista de Anotações

Este projeto é um gerenciador de anotações simples e prático. O usuário preenche um título e uma descrição, adiciona a anotação à lista e pode excluí-la quando quiser. Todas as anotações ficam salvas no próprio navegador, então continuam na tela mesmo depois de fechar ou recarregar a página.

Foi desenvolvido por conta própria, como prática de **JavaScript puro**, com foco em manipulação do DOM, validação de formulário e persistência de dados com `localStorage`.

---

## 📖 Como visualizar o projeto?

👉 [Clique aqui para acessar a Lista de Anotações](https://valdirneto34.github.io/Projeto-Anotacoes/)

<p align="center">
    <img src="assets/screenshots/adicionar-e-excluir.gif" width="700" alt="Animação da Lista de Anotações: uma nova anotação é digitada e adicionada à lista, e outra é excluída">
</p>

---

## 🚀 Tecnologias e Conceitos Aplicados

O projeto foi construído com **HTML5, CSS3 e JavaScript puros**, sem frameworks ou bibliotecas externas. Os principais destaques são:

* **Persistência com `localStorage`:** As anotações são salvas no navegador em formato JSON (`JSON.stringify` e `JSON.parse`) e recarregadas automaticamente ao abrir a página.
* **Manipulação dinâmica do DOM:** Cada item da lista é criado com `createElement`, `appendChild` e `textContent`, sem usar `innerHTML`, o que evita a injeção de código HTML digitado pelo usuário.
* **Identificador único por anotação:** Cada anotação recebe um `id` gerado com `Date.now()`, permitindo remover exatamente o item escolhido com o método `filter`.
* **Validação de formulário:** Título e descrição são limpos com `trim()` e não podem ficar vazios, com alertas informando qual campo precisa ser preenchido.
* **Envio com a tecla Enter:** O uso do evento `onsubmit` em um `<form>` permite adicionar a anotação tanto pelo botão quanto pelo teclado.
* **Organização do código em funções:** Cada responsabilidade tem sua função (`adicionarAnotacao`, `criarItemNaTela`, `obterAnotacoes`, `salvarAnotacaoStorage`, `removerAnotacaoStorage` e `carregarAnotacoes`), o que facilita localizar e alterar cada parte.
* **Lista exibida sob demanda:** O container da lista só aparece quando existe ao menos uma anotação e é escondido novamente quando a última é excluída.
* **Variáveis CSS (Custom Properties):** Toda a paleta de cores, fontes e sombras fica centralizada no `:root`, facilitando a manutenção e a consistência visual.
* **Tipografia com Google Fonts:** Uso de *Montserrat* nos títulos e *Inter* no corpo do texto.
* **Layout com Flexbox:** Alinhamento do formulário e dos itens da lista, com quebra automática de textos longos (`overflow-wrap` e `word-break`).
* **Transições suaves:** Efeitos de `hover` nos botões e de foco nos campos de texto com `transition` e `box-shadow`.

---

## ⚙️ Funcionalidades

* ➕ Adicionar anotações com título e descrição.
* 🗑️ Excluir anotações individualmente.
* 💾 Salvamento automático no navegador.
* ⚠️ Avisos para campos vazios e para lista sem anotações.

---

## 📂 Estrutura de Arquivos

* `index.html`: Estrutura da página, com o formulário de cadastro e o container da lista de anotações.
* `style.css`: Estilização completa, incluindo variáveis de cor, layout e animações.
* `script.js`: Lógica da aplicação (validação, criação e remoção de itens e comunicação com o `localStorage`).

---

## 🛠️ Como rodar localmente?

1. Clone este repositório em sua máquina:
   ```bash
   git clone https://github.com/valdirneto34/Projeto-Anotacoes
   ```
2. Abra o arquivo `index.html` no navegador. Não é necessário instalar nada.

---

## 📸 Screenshots do Projeto

<p align="center">
    <strong>📋 Formulário Vazio</strong><br>
    <img src="assets/screenshots/formulario-vazio.png" width="700" alt="Tela inicial da Lista de Anotações com o formulário de título e descrição">
</p>

<p align="center">
    <strong>✅ Lista com Anotações</strong><br>
    <img src="assets/screenshots/lista-com-anotacoes.png" width="700" alt="Lista de Anotações com várias anotações cadastradas e o botão Excluir em cada item">
</p>

---

## 👨‍💻 Autor

**Valdir Neto**  
Estudante de Sistemas de Informação no IFMG-SJE.
