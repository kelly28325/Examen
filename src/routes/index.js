const express = require('express');

/**
 * Configura las rutas de usuarios
 * @param {Router} router - Express router instance
 * @param {UsuarioController} usuarioController - Usuario controller instance
 */
function setupUsuarioRoutes(router, usuarioController) {
  // POST /api/usuarios - Crear usuario
  router.post('/usuarios', (req, res) => usuarioController.crearUsuario(req, res));

  // GET /api/usuarios/:id - Obtener usuario por ID
  router.get('/usuarios/:id', (req, res) => usuarioController.obtenerUsuario(req, res));

  // GET /api/usuarios - Obtener todos los usuarios
  router.get('/usuarios', (req, res) => usuarioController.obtenerTodos(req, res));

  // PUT /api/usuarios/:id/capital - Actualizar capital
  router.put('/usuarios/:id/capital', (req, res) => usuarioController.actualizarCapital(req, res));

  // POST /api/usuarios/:id/descontar - Descontar capital
  router.post('/usuarios/:id/descontar', (req, res) => usuarioController.descontarCapital(req, res));

  // POST /api/usuarios/:id/agregar - Agregar capital
  router.post('/usuarios/:id/agregar', (req, res) => usuarioController.agregarCapital(req, res));

  // DELETE /api/usuarios/:id - Eliminar usuario
  router.delete('/usuarios/:id', (req, res) => usuarioController.eliminarUsuario(req, res));
}

/**
 * Configura las rutas de productos financieros
 * @param {Router} router - Express router instance
 * @param {ProductoController} productoController - Producto controller instance
 */
function setupProductoRoutes(router, productoController) {
  // POST /api/productos - Crear producto
  router.post('/productos', (req, res) => productoController.crearProducto(req, res));

  // GET /api/productos/:id - Obtener producto por ID
  router.get('/productos/:id', (req, res) => productoController.obtenerProducto(req, res));

  // GET /api/productos - Obtener todos los productos
  router.get('/productos', (req, res) => productoController.obtenerTodos(req, res));

  // PUT /api/productos/:id - Actualizar producto
  router.put('/productos/:id', (req, res) => productoController.actualizarProducto(req, res));

  // POST /api/productos/:id/desactivar - Desactivar producto
  router.post('/productos/:id/desactivar', (req, res) => productoController.desactivarProducto(req, res));

  // POST /api/productos/:id/activar - Activar producto
  router.post('/productos/:id/activar', (req, res) => productoController.activarProducto(req, res));

  // POST /api/productos/:id/ganancia - Calcular ganancia estimada
  router.post('/productos/:id/ganancia', (req, res) => productoController.calcularGanancia(req, res));

  // DELETE /api/productos/:id - Eliminar producto
  router.delete('/productos/:id', (req, res) => productoController.eliminarProducto(req, res));
}

/**
 * Configura las rutas de simulaciones
 * @param {Router} router - Express router instance
 * @param {SimulacionController} simulacionController - Simulacion controller instance
 */
function setupSimulacionRoutes(router, simulacionController) {
  // POST /api/simulaciones - Crear simulación
  router.post('/simulaciones', (req, res) => simulacionController.crearSimulacion(req, res));

  // GET /api/simulaciones/:id - Obtener simulación por ID
  router.get('/simulaciones/:id', (req, res) => simulacionController.obtenerSimulacion(req, res));

  // GET /api/simulaciones/usuario/:usuarioId - Obtener simulaciones por usuario
  router.get('/simulaciones/usuario/:usuarioId', (req, res) => simulacionController.obtenerSimulacionesPorUsuario(req, res));

  // POST /api/simulaciones/:id/productos - Agregar producto a simulación
  router.post('/simulaciones/:id/productos', (req, res) => simulacionController.agregarProductoASimulacion(req, res));

  // DELETE /api/simulaciones/:id/productos - Remover producto de simulación
  router.delete('/simulaciones/:id/productos', (req, res) => simulacionController.removerProductoDeSimulacion(req, res));

  // GET /api/simulaciones/:id/resumen - Obtener resumen de simulación
  router.get('/simulaciones/:id/resumen', (req, res) => simulacionController.obtenerResumenSimulacion(req, res));

  // DELETE /api/simulaciones/:id - Eliminar simulación
  router.delete('/simulaciones/:id', (req, res) => simulacionController.eliminarSimulacion(req, res));
}

module.exports = {
  setupUsuarioRoutes,
  setupProductoRoutes,
  setupSimulacionRoutes
};
