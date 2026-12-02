CREATE DATABASE IF NOT EXISTS restaurante_trem_bao
CHARACTER SET utf8mb4;

USE restaurante_trem_bao;

CREATE TABLE IF NOT EXISTS perfis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    perfil_id INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (perfil_id) REFERENCES perfis(id)
);

CREATE TABLE IF NOT EXISTS ambientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE,
    descricao VARCHAR(255),
    capacidade INT NOT NULL CHECK (capacidade > 0)
);

CREATE TABLE IF NOT EXISTS mesas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ambiente_id INT NOT NULL,
    numero INT NOT NULL UNIQUE,
    capacidade INT NOT NULL CHECK (capacidade > 0),
    disponivel BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (ambiente_id) REFERENCES ambientes(id)
);

CREATE TABLE IF NOT EXISTS reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    mesa_id INT NOT NULL,
    data DATE NOT NULL,
    horario TIME NOT NULL,
    quantidade INT NOT NULL CHECK (quantidade > 0),
    status ENUM(
        'pendente',
        'confirmada',
        'cancelada',
        'concluida'
    ) NOT NULL DEFAULT 'pendente',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (mesa_id) REFERENCES mesas(id)
);

CREATE TABLE IF NOT EXISTS avaliacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reserva_id INT NOT NULL UNIQUE,
    nota INT NOT NULL CHECK (nota BETWEEN 1 AND 5),
    comentario TEXT,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reserva_id) REFERENCES reservas(id)
);

INSERT IGNORE INTO perfis (nome)
VALUES ('administrador'), ('usuario');

INSERT IGNORE INTO ambientes (nome, descricao, capacidade)
VALUES
    ('Salão Principal', 'Ambiente climatizado.', 40),
    ('Área Externa', 'Ambiente ao ar livre.', 30),
    ('Área VIP', 'Ambiente reservado.', 15);