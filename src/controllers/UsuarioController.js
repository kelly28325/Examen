const { CrearUsuarioDTO, ActualizarUsuarioDTO } = require('../dto/UsuarioDTO');

class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  async crearUsuario(req, res) {
    try {
      const { nombre, email, capitalDisponible } = req.body;
      const dto = new CrearUsuarioDTO(nombre, email, capitalDisponible);
      
      dto.validar();
      const usuario = await this.usuarioService.crearUsuario(
        nombre,
        email,
        capitalDisponible
      );
      
      res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: usuario.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async obtenerUsuario(req, res) {
    try {
      const { id } = req.params;
      const usuario = await this.usuarioService.obtenerUsuario(id);
      
      res.status(200).json({
        success: true,
        data: usuario.toJSON()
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
      const usuarios = await this.usuarioService.obtenerTodosLosUsuarios();
      
      res.status(200).json({
        success: true,
        data: usuarios.map(u => u.toJSON()),
        total: usuarios.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async actualizarCapital(req, res) {
    try {
      const { id } = req.params;
      const { nuevoCapital } = req.body;

      if (nuevoCapital === undefined || nuevoCapital < 0) {
        return res.status(400).json({
          success: false,
          message: 'El capital debe ser un número no negativo'
        });
      }

      const usuario = await this.usuarioService.actualizarCapital(id, nuevoCapital);
      
      res.status(200).json({
        success: true,
        message: 'Capital actualizado exitosamente',
        data: usuario.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async descontarCapital(req, res) {
    try {
      const { id } = req.params;
      const { cantidad } = req.body;

      if (!cantidad || cantidad <= 0) {
        return res.status(400).json({
          success: false,
          message: 'La cantidad debe ser mayor a 0'
        });
      }

      const usuario = await this.usuarioService.descontarCapital(id, cantidad);
      
      res.status(200).json({
        success: true,
        message: 'Capital descontado exitosamente',
        data: usuario.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async agregarCapital(req, res) {
    try {
      const { id } = req.params;
      const { cantidad } = req.body;

      if (!cantidad || cantidad <= 0) {
        return res.status(400).json({
          success: false,
          message: 'La cantidad debe ser mayor a 0'
        });
      }

      const usuario = await this.usuarioService.agregarCapital(id, cantidad);
      
      res.status(200).json({
        success: true,
        message: 'Capital agregado exitosamente',
        data: usuario.toJSON()
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        error: error.message
      });
    }
  }

  async eliminarUsuario(req, res) {
    try {
      const { id } = req.params;
      await this.usuarioService.eliminarUsuario(id);
      
      res.status(200).json({
        success: true,
        message: 'Usuario eliminado exitosamente'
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

module.exports = UsuarioController;
