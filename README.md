# Lógica de funcionamento

O site funciona como um registrador de entradas de alunos e demais participantes do evento. Nele, serão registrados o nome e a turma do aluno, enviados para o banco de dados, juntamente com a data e hora exatas da entrada, que serão automaticamente registradas. Após o envio, as informações serão exibidas em uma tabela organizada na tela abaixo, permitindo que possamos clicar para registrar a saída, enviando também para o banco de dados a data e hora da saída.

# Linguagens e ferramentas

Foram utilizadas as seguintes tecnologias:

HTML: Linguagem responsável pela estrutura e customização visual do site, funcionando como "a capa" do mesmo.
JavaScript: Responsável pela lógica de funcionamento do site.
Banco de Dados: Utilização de banco de dados para armazenar as informações.
MySQL: Utilizado para criar e gerenciar as tabelas que contêm as informações.

# Execução do projeto
1.Colocar todos os arquivos de código salvos no github no vscod.

2.Instalar bibliotecas no terminal  

npm init (inicia a API)
npm i express (biblioteca do express)
npm i mysql2 (Importa biblioteca do mysql)
npm i cors (Faz poder acessar a api pelo navegador)


3.Instalar MYSQL no computador (Database no Vscod), e executar os códigos SQL abaixo:

    Dentro do banco de dados (127.0.0.1):
    
    - CREATE DATABASE entrada_controle DEFAULT CHARACTER SET = 'utf8mb4';
    
    Entrar no banco de dados "entrada_controle":
    
    - CREATE TABLE visitantes
        (
         id INT PRIMARY KEY AUTO_INCREMENT,  
         nome_completo VARCHAR(255) NOT NULL, 
         turma VARCHAR(100) NOT NULL,  
         data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
         tipo VARCHAR(100)
        );


4.Criar um novo DataBase no + Adicionar senha "escola" se for linux, qindons não previsa. 

5.
