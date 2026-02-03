class ProductoResponseDTO {
  constructor(producto) {
    this.id = producto.id;
    this.nombre = producto.nombre;
    this.descripcion = producto.descripcion;
    this.porcentajeRetorno = producto.porcentajeRetorno;
    this.costo = producto.costo;
    this.activo = producto.activo;
    this.fechaCreacion = producto.fechaCreacion;
  }

  static fromEntity(producto) {
    return new ProductoResponseDTO(producto);
  }
}

class ProductoListResponseDTO {
  constructor(productos) {
    this.productos = productos.map(p => new ProductoResponseDTO(p));
    this.total = productos.length;
  }
}

module.exports = {
  ProductoResponseDTO,
  ProductoListResponseDTO
};
