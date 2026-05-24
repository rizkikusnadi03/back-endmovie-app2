import { registerUser } from "../services/auth.service.js";

/**
 * Controller untuk menangani request pendaftaran user baru.
 */
export const register = async (req, res) => {
    try {
        const { fullname, username, email, password } = req.body;

        // 1. Validasi Keberadaan Field (Required)
        if (!fullname || !username || !email || !password) {
            return res.status(400).json({
                message: "Semua field (fullname, username, email, password) wajib diisi",
            });
        }

        // Pembersihan whitespace
        const cleanFullname = fullname.trim();
        const cleanUsername = username.trim();
        const cleanEmail = email.trim();

        // 2. Validasi Panjang Username
        if (cleanUsername.length < 3) {
            return res.status(400).json({
                message: "Username minimal terdiri dari 3 karakter",
            });
        }

        // 3. Validasi Format Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(cleanEmail)) {
            return res.status(400).json({
                message: "Format email tidak valid",
            });
        }

        // 4. Validasi Kekuatan Password (Min 6 Karakter)
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password minimal terdiri dari 6 karakter",
            });
        }

        // 5. Panggil Service Registrasi
        const newUser = await registerUser({
            fullname: cleanFullname,
            username: cleanUsername,
            email: cleanEmail,
            password,
        });

        // 6. Respon Sukses (201 Created)
        return res.status(201).json({
            message: "Registrasi pengguna berhasil",
            data: newUser,
        });

    } catch (error) {
        // Tangani error duplikasi dari database/service (username/email sudah terdaftar)
        if (
            error.message === "Username sudah terdaftar" ||
            error.message === "Email sudah terdaftar"
        ) {
            return res.status(400).json({ message: error.message });
        }

        // Tangani server error internal
        console.error("Error register controller:", error.message);
        return res.status(500).json({
            message: "Terjadi kesalahan pada server",
        });
    }
};
