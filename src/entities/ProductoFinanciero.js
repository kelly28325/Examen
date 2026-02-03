const { v4: uuidv4 } = require('uuid');

class ProductoFinanciero {
  constructor(nombre, descripcion, porcentajeRetorno, costo, activo = true) {
    this.id = uuidv4();
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.porcentajeRetorno = parseFloat(porcentajeRetorno).toFixed(2);
    this.costo = parseFloat(costo).toFixed(2);
    this.activo = activo;
    this.fechaCreacion = new Date();
  }

  static fromDatabase(data) {
    const producto = new ProductoFinanciero(
      data.nombre,
      data.descripcion,
      data.porcentaje_retorno,
      data.costo,
      data.activo
    );
    producto.id = data.id;
    producto.fechaCreacion = data.fecha_creacion;
    return producto;
  }

  calcularGanancia(capitalInvertido) {
    const porcentaje = parseFloat(this.porcentajeRetorno) / 100;
    return (capitalInvertido * porcentaje).toFixed(2);
  }

  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      descripcion: this.descripcion,
      porcentajeRetorno: this.porcentajeRetorno,
      costo: this.costo,
      activo: this.activo,
      fechaCreacion: this.fechaCreacion
    };
  }
}

module.exports = ProductoFinanciero;
