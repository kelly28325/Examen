class SimulacionResponseDTO {
  constructor(simulacion) {
    this.id = simulacion.id;
    this.usuarioId = simulacion.usuarioId;
    this.fechaSimulacion = simulacion.fechaSimulacion;
    this.capitalDisponible = simulacion.capitalDisponible;
    this.gananciaTotalEstimada = simulacion.gananciaTotalEstimada;
    this.productosSeleccionados = simulacion.productosSeleccionados;
  }

  static fromEntity(simulacion) {
    return new SimulacionResponseDTO(simulacion);
  }
}

class SimulacionListResponseDTO {
  constructor(simulaciones) {
    this.simulaciones = simulaciones.map(s => new SimulacionResponseDTO(s));
    this.total = simulaciones.length;
  }
}

class SimulacionResumenDTO {
  constructor(resumen) {
    this.id = resumen.id;
    this.usuarioId = resumen.usuarioId;
    this.fechaSimulacion = resumen.fechaSimulacion;
    this.capitalInicial = resumen.capitalInicial;
    this.capitalDisponible = resumen.capitalDisponible;
    this.capitalInvertido = resumen.capitalInvertido;
    this.gananciaTotalEstimada = resumen.gananciaTotalEstimada;
    this.cantidadProductos = resumen.cantidadProductos;
    this.productosSeleccionados = resumen.productosSeleccionados;
  }
}

module.exports = {
  SimulacionResponseDTO,
  SimulacionListResponseDTO,
  SimulacionResumenDTO
};
