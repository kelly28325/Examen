class CrearSimulacionDTO {
  constructor(usuarioId, capitalDisponible) {
    this.usuarioId = usuarioId;
    this.capitalDisponible = capitalDisponible;
  }

  validar() {
    if (!this.usuarioId || this.usuarioId.trim() === '') {
      throw new Error('El ID del usuario es requerido');
    }
    if (!this.capitalDisponible || this.capitalDisponible <= 0) {
      throw new Error('El capital disponible debe ser mayor a 0');
    }
    return true;
  }
}

class AgregarProductoASimulacionDTO {
  constructor(simulacionId, productoId, capitalInvertido) {
    this.simulacionId = simulacionId;
    this.productoId = productoId;
    this.capitalInvertido = capitalInvertido;
  }

  validar() {
    if (!this.simulacionId || this.simulacionId.trim() === '') {
      throw new Error('El ID de la simulación es requerido');
    }
    if (!this.productoId || this.productoId.trim() === '') {
      throw new Error('El ID del producto es requerido');
    }
    if (!this.capitalInvertido || this.capitalInvertido <= 0) {
      throw new Error('El capital invertido debe ser mayor a 0');
    }
    return true;
  }
}

module.exports = {
  CrearSimulacionDTO,
  AgregarProductoASimulacionDTO
};
