DROP TABLE IF EXISTS products; DROP TABLE IF EXISTS categories;
CREATE TABLE categories ( id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL UNIQUE ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
CREATE TABLE products ( id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255) NOT NULL, description TEXT NOT NULL, price DECIMAL(10,2) NOT NULL DEFAULT 0, stock INT NOT NULL DEFAULT 0, imageUrl VARCHAR(512) NULL, categoryId INT NULL, createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT fk_products_category FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE SET NULL ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
INSERT INTO categories (name) VALUES ('Gaming tipkovnice'),('Membranske tipkovnice'),('Mehaničke tipkovnice'),('Miševi'),('Monitori'),('Laptopi'),('Prijenosni punjači'),('Slušalice');
INSERT INTO products (title, description, price, stock, imageUrl, categoryId) VALUES
('GX-99 Gaming','RGB, makro tipke, metalno kućište – best-buy.',59.00,60,'https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop',1),
('Membrane 200 Silent','Tih rad, niska cijena, odlična za ured.',24.50,120,'https://images.unsplash.com/photo-1555532538-dcdbd01d373d?q=80&w=1200&auto=format&fit=crop',2),
('AltTech TKL Pro','Mehanička TKL tipkovnica s hot-swap prekidačima, RGB, PBT keycaps.',119.90,35,'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',3),
('Pro Mouse Wireless','Lagani bežični miš s 26k DPI senzorom.',79.00,50,'https://images.unsplash.com/photo-1585079542156-2755d9c8affd?q=80&w=1200&auto=format&fit=crop',4),
('27" IPS 165Hz','QHD, 165Hz, 1ms – idealno za gaming i rad.',279.00,20,'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',5),
('HP 250 G10 i5/16GB/512','Uredska mašina s i5-1334U, 16GB RAM i NVMe SSD.',699.00,12,'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop',6),
('PowerBank 20.000mAh 65W','PD 3.0 + QC 4.0 brzo punjenje, dva USB-C porta.',49.00,80,'https://images.unsplash.com/photo-1599981131319-1c4d9bfb87a7?q=80&w=1200&auto=format&fit=crop',7),
('Hi-Fi Studio','Zatvoren tip, čisti bas, odvojiv kabel.',89.00,40,'https://images.unsplash.com/photo-1515202913167-d9a698095ebf?q=80&w=1200&auto=format&fit=crop',8);