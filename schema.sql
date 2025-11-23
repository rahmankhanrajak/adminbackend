
-- CREATE DATABASE watercane_db;
USE watercane_db;


CREATE TABLE vendors (
  id INTEGER PRIMARY KEY AUTO_INCREMENT,
  vendor_name VARCHAR(255) NOT NULL,
  area VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE brands (
  id INTEGER PRIMARY KEY AUTO_INCREMENT,
  vendor_id INTEGER NOT NULL,
  brand_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTO_INCREMENT,
  vendor_id INTEGER NOT NULL,
  brand_id INTEGER NOT NULL,
  quantity VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
  FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE
);

SHOW TABLES;

INSERT INTO vendors (vendor_name, area, address)
VALUES 
('Raj', 'Chennai', 'Padi'),
('Rahul', 'Chennai', 'Padi');

INSERT INTO brands (vendor_id, brand_name)
VALUES 
(1, 'Bisleri'),
(1, 'Aqua'),
(2, 'Aqua');

INSERT INTO products (vendor_id, brand_id, quantity)
VALUES 
(1, 1, '10L');