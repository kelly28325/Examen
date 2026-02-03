const { 
  CrearProductoFinancieroDTO, 
  ActualizarProductoFinancieroDTO 
} = require('../dto/ProductoFinancieroDTO');

class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  async crearProducto(req, res) {
    try {
      const { nombre, descripcion, porcentajeRetorno, costo } = req.body;
      const dto = new CrearProductoFinancieroDTO(
        nombre,
        descripcion,
        porcentajeRetorno,
        costo
      );
      
      dto.validar();
      const producto = await this.productoService.crearProducto(
        nombre,
        descripcion,
        porcentajeRetorno,
        costo
      );
      
      res.status(201).json({
        success: true,
        message: 'Producto creado exitosamente',
        data: producto.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async obtenerProducto(req, res) {
    try {
      const { id } = req.params;
      const producto = await this.productoService.obtenerProducto(id);
      
      res.status(200).json({
        success: true,
        data: producto.toJSON()
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async obtenerTodos(req, res) {
    try {
      const { soloActivos } = req.query;
      const activos = soloActivos === 'true';
      const productos = await this.productoService.obtenerTodosLosProductos(activos);
      
      res.status(200).json({
        success: true,
        data: productos.map(p => p.toJSON()),
        total: productos.length,
        filtro: activos ? 'Solo activos' : 'Todos'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async actualizarProducto(req, res) {
    try {
      const { id } = req.params;
      const datos = req.body;

      const dto = new ActualizarProductoFinancieroDTO(
        datos.nombre,
        datos.descripcion,
        datos.porcentajeRetorno,
        datos.costo,
        datos.activo
      );
      
      dto.validar();
      const producto = await this.productoService.actualizarProducto(id, datos);
      
      res.status(200).json({
        success: true,
        message: 'Producto actualizado exitosamente',
        data: producto.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async desactivarProducto(req, res) {
    try {
      const { id } = req.params;
      const producto = await this.productoService.desactivarProducto(id);
      
      res.status(200).json({
        success: true,
        message: 'Producto desactivado exitosamente',
        data: producto.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async activarProducto(req, res) {
    try {
      const { id } = req.params;
      const producto = await this.productoService.activarProducto(id);
      
      res.status(200).json({
        success: true,
        message: 'Producto activado exitosamente',
        data: producto.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async calcularGanancia(req, res) {
    try {
      const { id } = req.params;
      const { capitalInvertido } = req.body;

      if (!capitalInvertido || capitalInvertido <= 0) {
        return res.status(400).json({
          success: false,
          message: 'El capital invertido debe ser mayor a 0'
        });
      }

      const ganancia = await this.productoService.calcularGananciaProducto(
        id,
        capitalInvertido
      );
      
      res.status(200).json({
        success: true,
        data: {
          productId: id,
          capitalInvertido: capitalInvertido,
          gananciaEstimada: ganancia
        }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async eliminarProducto(req, res) {
    try {
      const { id } = req.params;
      await this.productoService.eliminarProducto(id);
      
      res.status(200).json({
        success: true,
        message: 'Producto eliminado exitosamente'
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

module.exports = ProductoController;
