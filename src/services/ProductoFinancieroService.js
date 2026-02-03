const ProductoFinanciero = require('../entities/ProductoFinanciero');

class ProductoFinancieroService {
  constructor(productoRepository) {
    this.productoRepository = productoRepository;
  }

  async crearProducto(nombre, descripcion, porcentajeRetorno, costo, activo = true) {
    const producto = new ProductoFinanciero(
      nombre,
      descripcion,
      porcentajeRetorno,
      costo,
      activo
    );
    return await this.productoRepository.save(producto);
  }

  async obtenerProducto(id) {
    const producto = await this.productoRepository.findById(id);
    if (!producto) {
      throw new Error(`Producto con id ${id} no encontrado`);
    }
    return producto;
  }

  async obtenerTodosLosProductos(soloActivos = false) {
    if (soloActivos) {
      return await this.productoRepository.findByActivo(true);
    }
    return await this.productoRepository.findAll();
  }

  async actualizarProducto(id, datos) {
    const producto = await this.obtenerProducto(id);

    if (datos.nombre) producto.nombre = datos.nombre;
    if (datos.descripcion) producto.descripcion = datos.descripcion;
    if (datos.porcentajeRetorno !== undefined) {
      producto.porcentajeRetorno = parseFloat(datos.porcentajeRetorno).toFixed(2);
    }
    if (datos.costo !== undefined) {
      producto.costo = parseFloat(datos.costo).toFixed(2);
    }
    if (datos.activo !== undefined) producto.activo = datos.activo;

    return await this.productoRepository.save(producto);
  }

  async desactivarProducto(id) {
    return await this.actualizarProducto(id, { activo: false });
  }

  async activarProducto(id) {
    return await this.actualizarProducto(id, { activo: true });
  }

  async calcularGananciaProducto(id, capitalInvertido) {
    const producto = await this.obtenerProducto(id);
    return producto.calcularGanancia(capitalInvertido);
  }

  async eliminarProducto(id) {
    return await this.productoRepository.delete(id);
  }
}

module.exports = ProductoFinancieroService;
