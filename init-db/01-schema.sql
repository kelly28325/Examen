-- Habilitar extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	nombre VARCHAR(255) NOT NULL,
	email VARCHAR(255) NOT NULL UNIQUE,
	capital_disponible DECIMAL(10,2) NOT NULL DEFAULT 0.00,
	fecha_creacion TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT now()
);

-- Tabla de productos financieros
CREATE TABLE IF NOT EXISTS productos_financieros (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	nombre VARCHAR(255) NOT NULL,
	descripcion TEXT,
	porcentaje DECIMAL(5,2) NOT NULL,
	costo DECIMAL(10,2) NOT NULL,
	activo BOOLEAN NOT NULL DEFAULT TRUE,
	fecha_creacion TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT now()
);

-- Tabla de simulaciones
CREATE TABLE IF NOT EXISTS simulaciones (
	id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
	usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
	fecha_simulacion TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT now(),
	capital_disponible DECIMAL(10,2) NOT NULL,
	ganancia_total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
	productos_seleccionados JSONB NOT NULL DEFAULT '[]'::jsonb,
	fecha_creacion TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT now()
);
