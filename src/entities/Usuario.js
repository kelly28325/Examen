const { v4: uuidv4 } = require('uuid');

class Usuario {
  constructor(nombre, email, capitalDisponible = 0) {
    this.id = uuidv4();
    this.nombre = nombre;
    this.email = email;
    this.capitalDisponible = parseFloat(capitalDisponible).toFixed(2);
    this.fechaCreacion = new Date();
  }

  static fromDatabase(data) {
    const usuario = new Usuario(data.nombre, data.email, data.capital_disponible);
    usuario.id = data.id;
    usuario.fechaCreacion = data.fecha_creacion;
    return usuario;
  }

  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      email: this.email,
      capitalDisponible: this.capitalDisponible,
      fechaCreacion: this.fechaCreacion
    };
  }
}

module.exports = Usuario;
