import pool from "../config/database.js";

class MovieService {
    async getAllMovies() {
        const [rows] = await pool.query("SELECT * FROM movies");
        return rows;
    }

    async getMovieById(id) {
        const [rows] = await pool.query("SELECT * FROM movies WHERE id = ?", [id]);
        return rows[0];
    }

    async addMovie(data) {
        const { title, genre, year } = data;
        const [result] = await pool.query(
            "INSERT INTO movies (title, genre, year) VALUES (?, ?, ?)",
            [title, genre, year]
        );
        return result.insertId;
    }

    async updateMovie(id, data) {
        // Build dynamic query based on provided fields
        const fields = [];
        const values = [];
        if (data.title !== undefined) {
            fields.push("title = ?");
            values.push(data.title);
        }
        if (data.genre !== undefined) {
            fields.push("genre = ?");
            values.push(data.genre);
        }
        if (data.year !== undefined) {
            fields.push("year = ?");
            values.push(data.year);
        }

        if (fields.length === 0) return 0; // Nothing to update

        values.push(id);
        const query = `UPDATE movies SET ${fields.join(", ")} WHERE id = ?`;
        
        const [result] = await pool.query(query, values);
        return result.affectedRows;
    }

    async deleteMovie(id) {
        const [result] = await pool.query("DELETE FROM movies WHERE id = ?", [id]);
        return result.affectedRows;
    }
}

export default new MovieService();
