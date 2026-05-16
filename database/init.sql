CREATE DATABASE IF NOT EXISTS cvdb;
USE cvdb;

CREATE TABLE persona (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100),
  apellido VARCHAR(100),
  ciudad VARCHAR(100),
  foto VARCHAR(255)
);

CREATE TABLE formacion (
  id INT PRIMARY KEY AUTO_INCREMENT,
  titulo VARCHAR(100),
  institucion VARCHAR(100),
  anio VARCHAR(10),
  persona_id INT,
  FOREIGN KEY (persona_id) REFERENCES persona(id)
);

INSERT INTO persona (nombre, apellido, ciudad, foto)
VALUES ('Juan Pablo', 'Guzman Gomez', 'Santa Cruz, Bolivia', '/foto.jpeg');

INSERT INTO formacion (titulo, institucion, anio, persona_id)
VALUES ('Ing. Electromecanico', 'UAGRM', '2003', 1);