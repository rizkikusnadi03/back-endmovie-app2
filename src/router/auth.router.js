import express from "express";
import { register } from "../controllers/auth.controller.js";

const router = express.Router();

/**
 * Route untuk Registrasi User baru
 * Method: POST
 * URL: /api/auth/register
 */
router.post("/register", register);

export default router;
