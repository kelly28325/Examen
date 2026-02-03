-- Inserciones iniciales: 5 usuarios
INSERT INTO usuarios (nombre, email, capital_disponible)
VALUES
	('Ana López', 'ana.lopez@example.com', 10000.00),
	('Carlos Pérez', 'carlos.perez@example.com', 25000.50),
	('María Gómez', 'maria.gomez@example.com', 5000.00),
	('Jorge Ramírez', 'jorge.ramirez@example.com', 7500.75),
	('Lucía Fernández', 'lucia.fernandez@example.com', 12000.00)
ON CONFLICT (email) DO NOTHING;

-- Inserciones iniciales: 8 productos financieros
INSERT INTO productos_financieros (nombre, descripcion, porcentaje, costo, activo)
VALUES
	('Fondo Renta Variable A', 'Fondo diversificado en acciones', 8.50, 100.00, TRUE),
	('Fondo Renta Fija B', 'Instrumentos de renta fija de corto plazo', 4.25, 50.00, TRUE),
	('Plazo Fijo 12m', 'Plazo fijo garantizado 12 meses', 3.75, 1000.00, TRUE),
	('ETF Internacional C', 'ETF de mercados desarrollados', 6.00, 150.00, TRUE),
	('Bonos Corporativos D', 'Bonos corporativos de alta calidad', 5.50, 500.00, TRUE),
	('Criptomoneda E', 'Exposición a activos digitales', 20.00, 10.00, FALSE),
	('Fondo Inmobiliario F', 'Participación en bienes raíces', 7.25, 250.00, TRUE),
	('Renta Variable Emergente G', 'Acciones en mercados emergentes', 12.00, 200.00, TRUE);
