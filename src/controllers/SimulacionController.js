const { 
  CrearSimulacionDTO, 
  AgregarProductoASimulacionDTO 
} = require('../dto/SimulacionDTO');

class SimulacionController {
  constructor(simulacionService) {
    this.simulacionService = simulacionService;
  }

  async crearSimulacion(req, res) {
    try {
      const { usuarioId, capitalDisponible } = req.body;
      const dto = new CrearSimulacionDTO(usuarioId, capitalDisponible);
      
      dto.validar();
      const simulacion = await this.simulacionService.crearSimulacion(
        usuarioId,
        capitalDisponible
      );
      
      res.status(201).json({
        success: true,
        message: 'Simulación creada exitosamente',
        data: simulacion.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async obtenerSimulacion(req, res) {
    try {
      const { id } = req.params;
      const simulacion = await this.simulacionService.obtenerSimulacion(id);
      
      res.status(200).json({
        success: true,
        data: simulacion.toJSON()
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async obtenerSimulacionesPorUsuario(req, res) {
    try {
      const { usuarioId } = req.params;
      const simulaciones = await this.simulacionService.obtenerSimulacionesPorUsuario(usuarioId);
      
      res.status(200).json({
        success: true,
        data: simulaciones.map(s => s.toJSON()),
        total: simulaciones.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async agregarProductoASimulacion(req, res) {
    try {
      const { id } = req.params;
      const { productoId, capitalInvertido } = req.body;

      const dto = new AgregarProductoASimulacionDTO(id, productoId, capitalInvertido);
      dto.validar();

      const simulacion = await this.simulacionService.agregarProductoASimulacion(
        id,
        productoId,
        capitalInvertido
      );
      
      res.status(200).json({
        success: true,
        message: 'Producto agregado a la simulación exitosamente',
        data: simulacion.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async removerProductoDeSimulacion(req, res) {
    try {
      const { id } = req.params;
      const { productoId } = req.body;

      if (!productoId) {
        return res.status(400).json({
          success: false,
          message: 'El ID del producto es requerido'
        });
      }

      const simulacion = await this.simulacionService.removerProductoDeSimulacion(
        id,
        productoId
      );
      
      res.status(200).json({
        success: true,
        message: 'Producto removido de la simulación exitosamente',
        data: simulacion.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async obtenerResumenSimulacion(req, res) {
    try {
      const { id } = req.params;
      const resumen = await this.simulacionService.obtenerResumenSimulacion(id);
      
      res.status(200).json({
        success: true,
        data: resumen
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async eliminarSimulacion(req, res) {
    try {
      const { id } = req.params;
      await this.simulacionService.eliminarSimulacion(id);
      
      res.status(200).json({
        success: true,
        message: 'Simulación eliminada exitosamente'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }
}

module.exports = SimulacionController;
