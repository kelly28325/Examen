const { v4: uuidv4 } = require('uuid');

class Simulacion {
  constructor(usuarioId, capitalDisponible, productosSeleccionados = []) {
    this.id = uuidv4();
    this.usuarioId = usuarioId;
    this.fechaSimulacion = new Date();
    this.capitalDisponible = parseFloat(capitalDisponible).toFixed(2);
    this.gananciaTotalEstimada = '0.00';
    this.productosSeleccionados = productosSeleccionados;
  }

  agregarProducto(productoFinanciero, capitalInvertido) {
    const producto = {
      id: productoFinanciero.id,
      nombre: productoFinanciero.nombre,
      capitalInvertido: parseFloat(capitalInvertido).toFixed(2),
      gananciaEstimada: productoFinanciero.calcularGanancia(capitalInvertido)
    };
    this.productosSeleccionados.push(producto);
    this.calcularGananciaTotal();
    return producto;
  }

  calcularGananciaTotal() {
    const total = this.productosSeleccionados.reduce((sum, producto) => {
      return sum + parseFloat(producto.gananciaEstimada);
    }, 0);
    this.gananciaTotalEstimada = total.toFixed(2);
  }

  static fromDatabase(data) {
    const simulacion = new Simulacion(
      data.usuario_id,
      data.capital_disponible,
      data.productos_seleccionados ? JSON.parse(data.productos_seleccionados) : []
    );
    simulacion.id = data.id;
    simulacion.fechaSimulacion = new Date(data.fecha_simulacion);
    simulacion.gananciaTotalEstimada = data.ganancia_total;
    return simulacion;
  }

  toJSON() {
    return {
      id: this.id,
      usuarioId: this.usuarioId,
      fechaSimulacion: this.fechaSimulacion,
      capitalDisponible: this.capitalDisponible,
      gananciaTotalEstimada: this.gananciaTotalEstimada,
      productosSeleccionados: this.productosSeleccionados
    };
  }
}

module.exports = Simulacion;
