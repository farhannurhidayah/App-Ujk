-- Buat database
CREATE DATABASE laundrydb;
USE laundrydb;

-- Tabel pelanggan
CREATE TABLE pelanggan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_pelanggan VARCHAR(100) NOT NULL,
    no_hp VARCHAR(20) NOT NULL
);

-- Tabel layanan
CREATE TABLE layanan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    jenis_layanan VARCHAR(50) NOT NULL,
    harga_per_kg INT NOT NULL
);

-- Tabel order (transaksi)
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pelanggan_id INT,
    layanan_id INT,
    nama_pelanggan VARCHAR(100) NOT NULL,
    no_hp VARCHAR(20) NOT NULL,
    berat DECIMAL(5,2) NOT NULL,
    total_harga INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pelanggan_id) REFERENCES pelanggan(id) ON DELETE CASCADE,
    FOREIGN KEY (layanan_id) REFERENCES layanan(id) ON DELETE CASCADE
);

INSERT INTO layanan (jenis_layanan, harga_per_kg) VALUES
('Cuci Setrika', 15000),
('Setrika Saja', 10000),
('Dry Cleaning', 25000),
('Cuci Setrika Express', 35000);