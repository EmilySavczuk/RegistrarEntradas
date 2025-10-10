# Lógica de funcionamento

O site funciona como um registrador de entradas de alunos e demais participantes do evento. Nele, serão registrados o nome e a turma do aluno, enviados para o banco de dados, juntamente com a data e hora exatas da entrada, que serão automaticamente registradas. Após o envio, as informações serão exibidas em uma tabela organizada na tela abaixo, permitindo que possamos clicar para registrar a saída, enviando também para o banco de dados a data e hora da saída.

# Linguagens e ferramentas

Foram utilizadas as seguintes tecnologias:

HTML: Linguagem responsável pela estrutura e customização visual do site, funcionando como "a capa" do mesmo.
JavaScript: Responsável pela lógica de funcionamento do site.
Banco de Dados: Utilização de banco de dados para armazenar as informações.
MySQL: Utilizado para criar e gerenciar as tabelas que contêm as informações.

# Execução do projeto
1. Intalar um banco de dados MySQL no computador, executar os código SQL abaixo:
    - CREATE DATABASE entrada_controle
