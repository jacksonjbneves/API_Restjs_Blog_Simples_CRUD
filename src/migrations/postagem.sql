-- Criar tabela de postagem
CREATE TABLE postagem (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lixeira BOOLEAN NOT NULL DEFAULT FALSE,
    categoria VARCHAR(100) NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    data_publicacao DATE NOT NULL,
    conteudo TEXT NOT NULL,
    capa VARCHAR(255)
);

-- Inserir algumas postagens de exemplo
INSERT INTO postagem (lixeira, categoria, titulo, data_publicacao, conteudo, capa) VALUES
(FALSE, 'Tecnologia', 'O Futuro da Inteligência Artificial', '2025-09-24', 'Um artigo sobre como a IA está transformando o mundo.', 'capa1.jpg'),
(FALSE, 'Educação', 'Como Estudar Melhor', '2025-08-15', 'Dicas de aprendizado eficiente para estudantes e profissionais.', 'capa2.jpg'),
(FALSE, 'Finanças', 'Investimentos em 2025', '2025-09-10', 'Um guia sobre as melhores opções de investimento para este ano.', 'capa3.jpg');