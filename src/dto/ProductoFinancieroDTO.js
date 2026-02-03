class CrearProductoFinancieroDTO {
  constructor(nombre, descripcion, porcentajeRetorno, costo) {
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.porcentajeRetorno = porcentajeRetorno;
    this.costo = costo;
  }

  validar() {
    if (!this.nombre || this.nombre.trim() === '') {
      throw new Error('El nombre del producto es requerido');
    }
    if (!this.descripcion || this.descripcion.trim() === '') {
      throw new Error('La descripción es requerida');
    }
    if (this.porcentajeRetorno < 0 || this.porcentajeRetorno > 100) {
      throw new Error('El porcentaje de retorno debe estar entre 0 y 100');
    }
    if (this.costo < 0) {
      throw new Error('El costo no puede ser negativo');
    }
    return true;
  }
}

class ActualizarProductoFinancieroDTO {
  constructor(nombre, descripcion, porcentajeRetorno, costo, activo) {
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.porcentajeRetorno = porcentajeRetorno;
    this.costo = costo;
    this.activo = activo;
  }

  validar() {
    if (this.nombre !== undefined && this.nombre.trim() === '') {
      throw new Error('El nombre del producto no puede estar vacío');
    }
    if (this.descripcion !== undefined && this.descripcion.trim() === '') {
      throw new Error('La descripción no puede estar vacía');
    }
    if (this.porcentajeRetorno !== undefined && 
        (this.porcentajeRetorno < 0 || this.porcentajeRetorno > 100)) {
      throw new Error('El porcentaje de retorno debe estar entre 0 y 100');
    }
    if (this.costo !== undefined && this.costo < 0) {
      throw new Error('El costo no puede ser negativo');
    }
    return true;
  }
}

module.exports = {
  CrearProductoFinancieroDTO,
  ActualizarProductoFinancieroDTO
};
