# Criador de Fichas RPG

Site simples para criar fichas de RPG de mesa, desenvolvido com React + TypeScript.

## O que você precisa ter instalado

- [Node.js](https://nodejs.org/) (versão LTS recomendada)

## Como abrir o projeto

1. Baixe ou clone este repositório para o seu computador.

2. Abra o terminal dentro da pasta do projeto. Exemplo:

   ```powershell
   cd "caminho-para-a-pasta/ficha-RPG"
   ```

   Ou clique botão direito dentro da pasta do repositório e Open in terminal.

3. Instale as dependências:

   ```powershell
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```powershell
   npm run dev
   ```

5. Abra o navegador e acesse o endereço contido no powershell. Por exemplo:

   ```
   http://localhost:5173
   ```

## Como parar

No terminal onde o servidor está rodando, pressione **Ctrl + C**.

## Funcionalidades

- Criar nova ficha de personagem
- Listar fichas salvas
- Editar ficha existente
- Abrir/visualizar ficha
- Exportar ficha como PDF (via impressão do navegador)
- Excluir ficha

## Regras dos atributos

- Cada atributo aceita valores de 0 a 5
- Orçamento máximo de 10 pontos por ficha
- É permitido salvar com pontos sobrando

Os dados são salvos localmente no seu navegador (localStorage).
