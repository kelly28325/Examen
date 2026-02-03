const Usuario = require('../entities/Usuario');

class UsuarioService {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async crearUsuario(nombre, email, capitalDisponible) {
    // Validar que el email sea único
    const usuarioExistente = await this.usuarioRepository.findByEmail(email);
    if (usuarioExistente) {
      throw new Error(`El email ${email} ya está registrado`);
    }

    const usuario = new Usuario(nombre, email, capitalDisponible);
    return await this.usuarioRepository.save(usuario);
  }

  async obtenerUsuario(id) {
    const usuario = await this.usuarioRepository.findById(id);
    if (!usuario) {
      throw new Error(`Usuario con id ${id} no encontrado`);
    }
    return usuario;
  }

  async obtenerTodosLosUsuarios() {
    return await this.usuarioRepository.findAll();
  }

  async actualizarCapital(usuarioId, nuevoCapital) {
    const usuario = await this.obtenerUsuario(usuarioId);
    usuario.capitalDisponible = parseFloat(nuevoCapital).toFixed(2);
    return await this.usuarioRepository.save(usuario);
  }

  async descontarCapital(usuarioId, cantidad) {
    const usuario = await this.obtenerUsuario(usuarioId);
    const capitalActual = parseFloat(usuario.capitalDisponible);
    const cantidadDescuento = parseFloat(cantidad);

    if (capitalActual < cantidadDescuento) {
      throw new Error('Capital insuficiente para realizar esta operación');
    }

    usuario.capitalDisponible = (capitalActual - cantidadDescuento).toFixed(2);
    return await this.usuarioRepository.save(usuario);
  }

  async agregarCapital(usuarioId, cantidad) {
    const usuario = await this.obtenerUsuario(usuarioId);
    const capitalActual = parseFloat(usuario.capitalDisponible);
    usuario.capitalDisponible = (capitalActual + parseFloat(cantidad)).toFixed(2);
    return await this.usuarioRepository.save(usuario);
  }

  async eliminarUsuario(id) {
    return await this.usuarioRepository.delete(id);
  }
}

module.exports = UsuarioService;
