class UsuarioResponseDTO {
  constructor(usuario) {
    this.id = usuario.id;
    this.nombre = usuario.nombre;
    this.email = usuario.email;
    this.capitalDisponible = usuario.capitalDisponible;
    this.fechaCreacion = usuario.fechaCreacion;
  }

  static fromEntity(usuario) {
    return new UsuarioResponseDTO(usuario);
  }
}

class UsuarioListResponseDTO {
  constructor(usuarios) {
    this.usuarios = usuarios.map(u => new UsuarioResponseDTO(u));
    this.total = usuarios.length;
  }
}

module.exports = {
  UsuarioResponseDTO,
  UsuarioListResponseDTO
};
