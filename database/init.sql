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
  titulo VARCHAR(255),
  institucion VARCHAR(255),
  anio VARCHAR(20),
  categoria VARCHAR(50),
  persona_id INT,
  FOREIGN KEY (persona_id) REFERENCES persona(id)
);

INSERT INTO persona (nombre, apellido, ciudad, foto)
VALUES ('Juan Pablo', 'Guzman Gomez', 'Santa Cruz, Bolivia', '/foto.jpeg');

INSERT INTO formacion (titulo, institucion, anio, categoria, persona_id) VALUES
('Diplomado en Ing. y Tecnologia de Energias Renovables', 'Universidad Privada de Bolivia - UPB', '2022', 'Titulos Licenciatura y Postgrados', 1),
('Diplomado en Educacion Superior', 'Universidad de Aquino Bolivia - UDABOL', 'Sep. 2007', 'Titulos Licenciatura y Postgrados', 1),
('Ingeniero Electromecanico - Titulo en Provision Nacional', 'Universidad Autonoma Gabriel Rene Moreno', '1997-2001', 'Titulos Licenciatura y Postgrados', 1),
('Tecnico Medio en Electronica', 'Instituto Profesional Laser - Montero', '1991-1993', 'Titulos Licenciatura y Postgrados', 1),
('Auxiliar Administrativo', 'Escuela Salesiana Muyurina - Montero', '1992-1994', 'Titulos Licenciatura y Postgrados', 1),
('Especialista en Ciencia de Datos aplicada al Mantenimiento Predictivo', 'Escuela de Formacion Ingenium', 'Nov. 2023', 'Cursos', 1),
('Programacion y Analisis Estadistico mediante Lenguaje R', 'CIEID Peru', 'Oct. 2023', 'Cursos', 1),
('Especializacion en Ciencia de Datos con Python', 'Smart Data', 'Sep. 2023', 'Cursos', 1),
('Analisis de Fallas en Subestaciones Electricas', 'CCITEC', 'Sep. 2023', 'Cursos', 1),
('Diseno de Aterramiento PAT segun NB 148009:2015', 'IBNORCA', 'Ago. 2023', 'Cursos', 1),
('Operacion, Diseno y Mantenimiento de Subestaciones de Potencia', 'ENGIC', 'Ago. 2023', 'Cursos', 1),
('Programacion y Analisis Estadistico con Python', 'CICEID Peru', 'Jun. 2023', 'Cursos', 1),
('Proteccion de Sistemas de Distribucion', 'Inel Engineering Education - Lima, Peru', 'Jun. 2021', 'Cursos', 1),
('Estimacion de Costos de Proyectos de Subestaciones y Lineas Electricas', 'ElectroEnergy', 'May. 2021', 'Cursos', 1),
('Diseno de Soportes de Equipos de Subestaciones Electricas', 'SSG Capacitaciones', 'Abr. 2021', 'Cursos', 1),
('Curso de Manejo Defensivo', 'CRE - Escuela de Conduccion Segura Santander', 'Nov. 2018', 'Cursos', 1),
('Negociacion y Resolucion de Conflictos', 'CENACE UPSA', 'Abr. 2012', 'Cursos', 1),
('Proteccion de Transformadores de Potencia y Reactores', 'Virtus Consultoria y Servicios Ltda.', 'Nov. 2011', 'Cursos', 1),
('Proteccion de Lineas de Transmision', 'Virtus Consultoria y Servicios Ltda.', 'Nov. 2011', 'Cursos', 1),
('Programa de Formacion SMP Gateway', 'Cooper Power Systems', 'May. 2011', 'Cursos', 1),
('Curso de Desarrolladores E3', 'Elipse Software', 'Nov. 2010', 'Cursos', 1),
('Analisis de Perturbaciones en Sistemas Electricos de Potencia', 'Virtus Consultoria y Servicios Ltda.', 'Nov. 2010', 'Cursos', 1),
('Termografia Nivel 1 - Certificacion Nro 2010BO33N003', 'ITC Infrared Training Center', 'Sep. 2010', 'Cursos', 1),
('Planificacion y Control de Mantenimiento de Activos de Distribucion', 'BOCIER', 'Sep. 2010', 'Cursos', 1),
('Fundamentals of Voice and Data Cabling', 'UPSA CISCO', 'Feb. 2010', 'Cursos', 1),
('Herramientas Gerenciales', 'UPSA', 'Nov. 2009', 'Cursos', 1),
('ASPEN Onliner Training', 'ASPEN', 'Sep. 2009', 'Cursos', 1),
('Configuracion y Mantenimiento de Sistemas SIPCON', 'TEAM ARTECHE', 'Jul. 2007', 'Cursos', 1),
('Tecnicas Estadisticas', 'Universidad Nacional Rio Cuarto', 'Nov. 2007', 'Cursos', 1),
('Ecuaciones Diferenciales y Sistemas Dinamicos', 'Universidad Nacional Rio Cuarto', 'Nov. 2007', 'Cursos', 1),
('Ms Project 2007', 'CENACE UPSA', 'Oct. 2007', 'Cursos', 1),
('Analisis y Planificacion de Redes de Distribucion', 'Universidad Nacional Rio Cuarto', 'Mar. 2007', 'Cursos', 1),
('IDM - Indice de Mantenimiento', 'UPSA CRE', 'Mar. 2007', 'Cursos', 1),
('PCM - Planificacion y Control de Mantenimiento', 'UPSA CRE', 'Mar. 2007', 'Cursos', 1),
('Perturbacion de la Carga dentro de Redes de Distribucion', 'Universidad Nacional Rio Cuarto', 'Feb. 2007', 'Cursos', 1),
('Curso CRE Manual de Seguridad', 'CRE', 'Abr. 2006', 'Cursos', 1),
('Normas NEC 98', 'Transredes AS', 'Ago. 2005', 'Cursos', 1),
('Certificate of Proficiency in English - Proficiency Level', 'Centro Boliviano Americano CBA', 'Oct. 2003', 'Cursos', 1);