import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config();

const pool = mysql
  .createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
  })
  .promise();

// ============== VENDOR FUNCTIONS ==============

export async function getVendors() {
  try {
    const [rows] = await pool.query('SELECT * FROM vendors ORDER BY created_at DESC');
    return rows;
  } catch (error) {
    console.error('Error getting vendors:', error);
    throw error;
  }
}

export async function getVendor(id) {
  try {
    const [rows] = await pool.query('SELECT * FROM vendors WHERE id = ?', [id]);
    return rows[0];
  } catch (error) {
    console.error('Error getting vendor:', error);
    throw error;
  }
}

export async function createVendor(vendor_name, area, address) {
  try {
    const [result] = await pool.query(
      'INSERT INTO vendors (vendor_name, area, address) VALUES (?, ?, ?)',
      [vendor_name, area, address]
    );
    return getVendor(result.insertId);
  } catch (error) {
    console.error('Error creating vendor:', error);
    throw error;
  }
}

export async function updateVendor(id, vendor_name, area, address) {
  try {
    const [result] = await pool.query(
      'UPDATE vendors SET vendor_name = ?, area = ?, address = ? WHERE id = ?',
      [vendor_name, area, address, id]
    );
    if (result.affectedRows === 0) {
      return null;
    }
    return getVendor(id);
  } catch (error) {
    console.error('Error updating vendor:', error);
    throw error;
  }
}

export async function deleteVendor(id) {
  try {
    const [result] = await pool.query('DELETE FROM vendors WHERE id = ?', [id]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error('Error deleting vendor:', error);
    throw error;
  }
}


export async function getBrands() {
  try {
    const [rows] = await pool.query(`
      SELECT b.*, v.vendor_name 
      FROM brands b
      JOIN vendors v ON b.vendor_id = v.id
      ORDER BY b.created_at DESC
    `);
    return rows;
  } catch (error) {
    console.error('Error getting brands:', error);
    throw error;
  }
}

export async function getBrandsByVendor(vendorId) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM brands WHERE vendor_id = ? ORDER BY created_at DESC',
      [vendorId]
    );
    return rows;
  } catch (error) {
    console.error('Error getting brands by vendor:', error);
    throw error;
  }
}

export async function getBrand(id) {
  try {
    const [rows] = await pool.query(
      `SELECT b.*, v.vendor_name 
       FROM brands b
       JOIN vendors v ON b.vendor_id = v.id
       WHERE b.id = ?`,
      [id]
    );
    return rows[0];
  } catch (error) {
    console.error('Error getting brand:', error);
    throw error;
  }
}

export async function createBrand(vendor_id, brand_name) {
  try {
    const [result] = await pool.query(
      'INSERT INTO brands (vendor_id, brand_name) VALUES (?, ?)',
      [vendor_id, brand_name]
    );
    return getBrand(result.insertId);
  } catch (error) {
    console.error('Error creating brand:', error);
    throw error;
  }
}

export async function updateBrand(id, vendor_id, brand_name) {
  try {
    const [result] = await pool.query(
      'UPDATE brands SET vendor_id = ?, brand_name = ? WHERE id = ?',
      [vendor_id, brand_name, id]
    );
    if (result.affectedRows === 0) {
      return null;
    }
    return getBrand(id);
  } catch (error) {
    console.error('Error updating brand:', error);
    throw error;
  }
}

export async function deleteBrand(id) {
  try {
    const [result] = await pool.query('DELETE FROM brands WHERE id = ?', [id]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error('Error deleting brand:', error);
    throw error;
  }
}

// ============== PRODUCT FUNCTIONS ==============

export async function getProducts() {
  try {
    const [rows] = await pool.query(`
      SELECT p.*, v.vendor_name, b.brand_name 
      FROM products p
      JOIN vendors v ON p.vendor_id = v.id
      JOIN brands b ON p.brand_id = b.id
      ORDER BY p.created_at DESC
    `);
    return rows;
  } catch (error) {
    console.error('Error getting products:', error);
    throw error;
  }
}

export async function getProductsByVendor(vendorId) {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, v.vendor_name, b.brand_name 
       FROM products p
       JOIN vendors v ON p.vendor_id = v.id
       JOIN brands b ON p.brand_id = b.id
       WHERE p.vendor_id = ?
       ORDER BY p.created_at DESC`,
      [vendorId]
    );
    return rows;
  } catch (error) {
    console.error('Error getting products by vendor:', error);
    throw error;
  }
}

export async function getProduct(id) {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, v.vendor_name, b.brand_name 
       FROM products p
       JOIN vendors v ON p.vendor_id = v.id
       JOIN brands b ON p.brand_id = b.id
       WHERE p.id = ?`,
      [id]
    );
    return rows[0];
  } catch (error) {
    console.error('Error getting product:', error);
    throw error;
  }
}

export async function createProduct(vendor_id, brand_id, quantity) {
  try {
    const [result] = await pool.query(
      'INSERT INTO products (vendor_id, brand_id, quantity) VALUES (?, ?, ?)',
      [vendor_id, brand_id, quantity]
    );
    return getProduct(result.insertId);
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

export async function updateProduct(id, vendor_id, brand_id, quantity) {
  try {
    const [result] = await pool.query(
      'UPDATE products SET vendor_id = ?, brand_id = ?, quantity = ? WHERE id = ?',
      [vendor_id, brand_id, quantity, id]
    );
    if (result.affectedRows === 0) {
      return null;
    }
    return getProduct(id);
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}

export async function closePool() {
  await pool.end();
}