class CrearUsuarioDTO {
  constructor(nombre, email, capitalDisponible) {
    this.nombre = nombre;
    this.email = email;
    this.capitalDisponible = capitalDisponible || 0;
  }

  validar() {
    if (!this.nombre || this.nombre.trim() === '') {
      throw new Error('El nombre es requerido');
    }
    if (!this.email || !this.email.includes('@')) {
      throw new Error('El email es inválido');
    }
    if (this.capitalDisponible < 0) {
      throw new Error('El capital disponible no puede ser negativo');
    }
    return true;
  }
}

class ActualizarUsuarioDTO {
  constructor(nombre, email, capitalDisponible) {
    this.nombre = nombre;
    this.email = email;
    this.capitalDisponible = capitalDisponible;
  }

  validar() {
    if (this.nombre !== undefined && this.nombre.trim() === '') {
      throw new Error('El nombre no puede estar vacío');
    }
    if (this.email !== undefined && !this.email.includes('@')) {
      throw new Error('El email es inválido');
    }
    if (this.capitalDisponible !== undefined && this.capitalDisponible < 0) {
      throw new Error('El capital disponible no puede ser negativo');
    }
    return true;
  }
}

module.exports = {
  CrearUsuarioDTO,
  ActualizarUsuarioDTO
};
