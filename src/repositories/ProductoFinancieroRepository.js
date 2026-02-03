class ProductoFinancieroRepository {
  constructor(database) {
    this.db = database; // pool de PostgreSQL
  }

  async save(producto) {
    if (producto.id) {
      const result = await this.db.query(
        `UPDATE productos_financieros
         SET nombre = $1,
             descripcion = $2,
             porcentaje = $3,
             costo = $4,
             activo = $5
         WHERE id = $6
         RETURNING *`,
        [
          producto.nombre,
          producto.descripcion,
          producto.porcentajeRetorno,
          producto.costo,
          producto.activo,
          producto.id
        ]
      );
      return result.rows[0];
    }

    const result = await this.db.query(
      `INSERT INTO productos_financieros
       (nombre, descripcion, porcentaje, costo, activo)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        producto.nombre,
        producto.descripcion,
        producto.porcentajeRetorno,
        producto.costo,
        producto.activo
      ]
    );

    return result.rows[0];
  }

  async findById(id) {
    const result = await this.db.query(
      'SELECT * FROM productos_financieros WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async findAll() {
    const result = await this.db.query(
      'SELECT * FROM productos_financieros'
    );
    return result.rows;
  }

  async findByActivo(activo) {
    const result = await this.db.query(
      'SELECT * FROM productos_financieros WHERE activo = $1',
      [activo]
    );
    return result.rows;
  }

  async delete(id) {
    await this.db.query(
      'DELETE FROM productos_financieros WHERE id = $1',
      [id]
    );
    return true;
  }
}

module.exports = ProductoFinancieroRepository;
