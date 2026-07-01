import pool from '../config/db.js';

export const getUserApplications = async (userId) => {
    const result = await pool.query(
        `SELECT status, applied_date FROM applications WHERE user_id = $1`,
        [userId]
    );

    return result.rows;
};

