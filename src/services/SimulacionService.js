const Simulacion = require('../entities/Simulacion');

class SimulacionService {
  constructor(simulacionRepository, usuarioRepository, productoRepository) {
    this.simulacionRepository = simulacionRepository;
    this.usuarioRepository = usuarioRepository;
    this.productoRepository = productoRepository;
  }

  async crearSimulacion(usuarioId, capitalDisponible) {
    // Validar que el usuario exista
    const usuario = await this.usuarioRepository.findById(usuarioId);
    if (!usuario) {
      throw new Error(`Usuario con id ${usuarioId} no encontrado`);
    }

    const simulacion = new Simulacion(usuarioId, capitalDisponible);
    return await this.simulacionRepository.save(simulacion);
  }

  async obtenerSimulacion(id) {
    const simulacion = await this.simulacionRepository.findById(id);
    if (!simulacion) {
      throw new Error(`Simulación con id ${id} no encontrada`);
    }
    return simulacion;
  }

  async obtenerSimulacionesPorUsuario(usuarioId) {
    return await this.simulacionRepository.findByUsuarioId(usuarioId);
  }

  async agregarProductoASimulacion(simulacionId, productoId, capitalInvertido) {
    const simulacion = await this.obtenerSimulacion(simulacionId);
    const producto = await this.productoRepository.findById(productoId);

    if (!producto) {
      throw new Error(`Producto con id ${productoId} no encontrado`);
    }

    if (!producto.activo) {
      throw new Error(`El producto ${producto.nombre} no está activo`);
    }

    const capitalInvDec = parseFloat(capitalInvertido);
    const capitalDispDec = parseFloat(simulacion.capitalDisponible);

    if (capitalDispDec < capitalInvDec) {
      throw new Error('Capital insuficiente para invertir esta cantidad');
    }

    // Agregar producto a la simulación
    simulacion.agregarProducto(producto, capitalInvertido);

    // Descontar del capital disponible
    simulacion.capitalDisponible = (capitalDispDec - capitalInvDec).toFixed(2);

    return await this.simulacionRepository.save(simulacion);
  }

  async removerProductoDeSimulacion(simulacionId, productoId) {
    const simulacion = await this.obtenerSimulacion(simulacionId);

    const productoIndex = simulacion.productosSeleccionados.findIndex(
      p => p.id === productoId
    );

    if (productoIndex === -1) {
      throw new Error('Producto no encontrado en la simulación');
    }

    const productoRemovido = simulacion.productosSeleccionados.splice(productoIndex, 1)[0];
    
    // Devolver el capital invertido
    const capitalDevuelto = parseFloat(productoRemovido.capitalInvertido);
    simulacion.capitalDisponible = 
      (parseFloat(simulacion.capitalDisponible) + capitalDevuelto).toFixed(2);

    simulacion.calcularGananciaTotal();

    return await this.simulacionRepository.save(simulacion);
  }

  async obtenerResumenSimulacion(simulacionId) {
    const simulacion = await this.obtenerSimulacion(simulacionId);

    return {
      id: simulacion.id,
      usuarioId: simulacion.usuarioId,
      fechaSimulacion: simulacion.fechaSimulacion,
      capitalInicial: simulacion.capitalDisponible,
      capitalDisponible: simulacion.capitalDisponible,
      gananciaTotalEstimada: simulacion.gananciaTotalEstimada,
      productosSeleccionados: simulacion.productosSeleccionados,
      cantidadProductos: simulacion.productosSeleccionados.length,
      capitalInvertido: simulacion.productosSeleccionados.reduce((sum, p) => {
        return sum + parseFloat(p.capitalInvertido);
      }, 0).toFixed(2)
    };
  }

  async eliminarSimulacion(id) {
    return await this.simulacionRepository.delete(id);
  }
}

module.exports = SimulacionService;
