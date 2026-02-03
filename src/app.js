const express = require('express');
const { 
  UsuarioController, 
  ProductoController, 
  SimulacionController 
} = require('./controllers');
const { 
  UsuarioService, 
  ProductoFinancieroService, 
  SimulacionService 
} = require('./services');
const { 
  UsuarioRepository, 
  ProductoFinancieroRepository, 
  SimulacionRepository 
} = require('./repositories');
const {
  setupUsuarioRoutes,
  setupProductoRoutes,
  setupSimulacionRoutes
} = require('./routes');

const app = express();

// Middleware
app.use(express.json());

// Inicializar repositorios
const usuarioRepository = new UsuarioRepository(null); // Pasar instancia de BD cuando esté disponible
const productoRepository = new ProductoFinancieroRepository(null);
const simulacionRepository = new SimulacionRepository(null);

// Inicializar servicios
const usuarioService = new UsuarioService(usuarioRepository);
const productoService = new ProductoFinancieroService(productoRepository);
const simulacionService = new SimulacionService(simulacionRepository, usuarioRepository, productoRepository);

// Inicializar controladores
const usuarioController = new UsuarioController(usuarioService);
const productoController = new ProductoController(productoService);
const simulacionController = new SimulacionController(simulacionService);

// Rutas base
app.get('/', (req, res) => {
  res.json({
    message: 'AndesFin API',
    version: '1.0.0',
    endpoints: {
      usuarios: '/api/usuarios',
      productos: '/api/productos',
      simulaciones: '/api/simulaciones'
    }
  });
});

// Configurar rutas
const apiRouter = express.Router();
setupUsuarioRoutes(apiRouter, usuarioController);
setupProductoRoutes(apiRouter, productoController);
setupSimulacionRoutes(apiRouter, simulacionController);

app.use('/api', apiRouter);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada',
    path: req.path
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: err.message
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`AndesFin API running on port ${PORT}`));
