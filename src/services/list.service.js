import pool from "../config/database.js";

// Mengambil semua list milik satu user
export const getMyList = async (userId) => {
    const [rows] = await pool.query(
        "SELECT * FROM daftar_saya WHERE user_id = ?",
        [userId]
    );
    return rows;
};

// Menambah item baru ke list
export const addToList = async (data) => {
    const { userId, contentId, contentType = "film", status = "wishlist" } = data;
    
    // Cek apakah data sudah ada
    const [existing] = await pool.query(
        "SELECT * FROM daftar_saya WHERE user_id = ? AND content_id = ?",
        [userId, contentId]
    );
    
    if (existing.length > 0) {
        throw new Error("Item sudah ada di daftar Anda");
    }

    const [result] = await pool.query(
        "INSERT INTO daftar_saya (user_id, content_id, content_type, status) VALUES (?, ?, ?, ?)",
        [userId, contentId, contentType, status]
    );
    
    return {
        id: result.insertId,
        user_id: userId,
        content_id: contentId,
        content_type: contentType,
        status: status
    };
};

// Mengubah status
export const updateStatusInList = async (listId, status) => {
    const [result] = await pool.query(
        "UPDATE daftar_saya SET status = ? WHERE id = ?",
        [status, listId]
    );
    
    if (result.affectedRows === 0) {
        throw new Error("Item tidak ditemukan");
    }
    
    const [updatedRows] = await pool.query("SELECT * FROM daftar_saya WHERE id = ?", [listId]);
    return updatedRows[0];
};

// Menghapus item dari list
export const deleteFromList = async (listId) => {
    const [result] = await pool.query(
        "DELETE FROM daftar_saya WHERE id = ?",
        [listId]
    );
    
    if (result.affectedRows === 0) {
        throw new Error("Item tidak ditemukan");
    }
    
    return true;
};
