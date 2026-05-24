import pool from "../config/database.js";
import bcrypt from "bcryptjs";

/**
 * Service untuk memproses pendaftaran user baru ke database.
 * @param {Object} userData - Payload user (fullname, username, email, password)
 * @returns {Object} - Data user yang berhasil terdaftar tanpa password
 */
export const registerUser = async (userData) => {
    const { fullname, username, email, password } = userData;

    // 1. Cek apakah username sudah digunakan
    const [existingUsername] = await pool.query(
        "SELECT id FROM users WHERE username = ?",
        [username]
    );
    if (existingUsername.length > 0) {
        throw new Error("Username sudah terdaftar");
    }

    // 2. Cek apakah email sudah digunakan
    const [existingEmail] = await pool.query(
        "SELECT id FROM users WHERE email = ?",
        [email]
    );
    if (existingEmail.length > 0) {
        throw new Error("Email sudah terdaftar");
    }

    // 3. Enkripsi password menggunakan bcryptjs
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 4. Simpan data user baru ke database
    const [result] = await pool.query(
        "INSERT INTO users (fullname, username, email, password) VALUES (?, ?, ?, ?)",
        [fullname, username, email, hashedPassword]
    );

    // 5. Kembalikan detail user tanpa field password
    return {
        id: result.insertId,
        fullname,
        username,
        email,
    };
};
