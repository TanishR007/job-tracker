import { findByEmail, createUser, findById } from "../repositories/user.repository.js";
import { generateToken } from "../utils/jwt.js";
import bcrypt from "bcrypt";

export const register = async (name, email, password) => {
    const existingUser = await findByEmail(email);
    if (existingUser) {
        throw new Error("User already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await createUser(name, email, passwordHash);
    const token = generateToken(user.id);
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
    };
};

export const login = async (email, password) => {
    const user = await findByEmail(email);
    if (!user) {
        throw new Error("Invalid email or password");
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
        throw new Error("Invalid email or password");
    }

    const token = generateToken(user.id);
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    };
};

export const getCurrentUser = async (userId) => {
    return await findById(userId);
};