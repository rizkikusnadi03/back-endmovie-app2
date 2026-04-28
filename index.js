import express from "express";
import cors from "cors";
import "dotenv/config";
import listRouter from "./src/router/list.router.js";
import movieRouter from "./src/router/movie.router.js";
import pool from "./src/config/database.js";

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

import mysql from "mysql2/promise";

// Sinkronisasi/Migrasi Database Sederhana
const migrateDatabase = async () => {
    try {
        // 1. Buat database jika belum ada
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        await connection.end();
        console.log(`Database '${process.env.DB_NAME}' siap digunakan.`);

        // 2. Buat tabel menggunakan pool (yang sudah terhubung ke database movie_app)
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS daftar_saya (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id VARCHAR(255) NOT NULL,
                content_id VARCHAR(255) NOT NULL,
                content_type VARCHAR(50) DEFAULT 'film',
                status VARCHAR(50) DEFAULT 'wishlist',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createTableQuery);
        console.log("Database migration (daftar_saya table) completed successfully.");

        // 3. Buat tabel movies
        const createMoviesTableQuery = `
            CREATE TABLE IF NOT EXISTS movies (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                genre VARCHAR(255) NOT NULL,
                year INT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createMoviesTableQuery);
        console.log("Database migration (movies table) completed successfully.");
    } catch (error) {
        console.error("Error migrating database:", error.message);
    }
};

// Routes
app.use("/api/my-list", listRouter);
app.use("/", movieRouter);

// Start Server
app.listen(port, async () => {
    await migrateDatabase(); // Terhubung ke database dan jalankan migrasi
    console.log(`Server is running on port ${port}`);
});
