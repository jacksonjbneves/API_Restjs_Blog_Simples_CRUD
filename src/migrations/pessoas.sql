-- Criar tabela de usuário
CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    senha VARCHAR(255) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL
);

-- Inserir alguns usuários de exemplo
INSERT INTO usuario (nome, senha, email) VALUES
('Jackson Neves', '$2b$10$nmpuNbHQI061aH10IGE6DeDgqZS7BTpR2cPUWielUmgj.fCPKDus.', 'jackson@email.com'),
('Maria Silva', 'senhaSegura', 'maria.silva@email.com'),
('Carlos Souza', 'carl0s@123', 'carlos.souza@email.com');

