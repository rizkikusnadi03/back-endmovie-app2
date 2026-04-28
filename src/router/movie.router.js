import express from "express";
import movieService from "../services/movie.service.js";

const router = express.Router();

// A. Menampilkan Semua Film (GET)
router.get("/movies", async (req, res) => {
    try {
        const movies = await movieService.getAllMovies();
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan internal server", error: error.message });
    }
});

// B. Menambahkan Film Baru (POST)
router.post("/movie", async (req, res) => {
    try {
        const { title, genre, year } = req.body;
        if (!title || !genre || !year) {
            return res.status(400).json({ message: "Semua field (title, genre, year) harus diisi" });
        }
        
        const id = await movieService.addMovie({ title, genre, year });
        res.status(201).json({ message: "Film berhasil ditambahkan", id });
    } catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan internal server", error: error.message });
    }
});

// C. Mengupdate Data Film (PATCH)
router.patch("/movie/:id", async (req, res) => {
    try {
        const affectedRows = await movieService.updateMovie(req.params.id, req.body);
        if (affectedRows === 0) {
            return res.status(404).json({ message: "Film tidak ditemukan atau tidak ada data yang diubah" });
        }
        res.status(200).json({ message: "Data film berhasil diupdate" });
    } catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan internal server", error: error.message });
    }
});

// D. Menampilkan Detail Film Berdasarkan ID (GET)
router.get("/movie/:id", async (req, res) => {
    try {
        const movie = await movieService.getMovieById(req.params.id);
        if (!movie) {
            return res.status(404).json({ message: "Film tidak ditemukan" });
        }
        res.status(200).json(movie);
    } catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan internal server", error: error.message });
    }
});

// E. Menghapus Film (DELETE)
router.delete("/movie/:id", async (req, res) => {
    try {
        const affectedRows = await movieService.deleteMovie(req.params.id);
        if (affectedRows === 0) {
            return res.status(404).json({ message: "Film tidak ditemukan" });
        }
        res.status(200).json({ message: "Film berhasil dihapus" }); // atau 204
    } catch (error) {
        res.status(500).json({ message: "Terjadi kesalahan internal server", error: error.message });
    }
});

export default router;
