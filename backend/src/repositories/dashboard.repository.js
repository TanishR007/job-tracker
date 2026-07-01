import pool from '../config/db.js';

export const getUserApplications = async (userId) => {
    const result = await pool.query(
        `SELECT status, applied_date FROM applications WHERE user_id = $1`,
        [userId]
    );

    return result.rows;
};

export const getStatusDistribution = async (userId) => {
    const result = await pool.query(
        `SELECT status, COUNT(*):: int as count FROM application WHERE user_id = $1
        GROUP BY status
        ORDER BY status`,
        [userId]
    );
    console.log(result.rows);
    return result.rows;
};

export const getMonthlyApplications = async (userId) => {
    const result = await pool.query(
        `SELECT 
        TO_CHAR(applied_date, 'Mon') AS month,
        EXTRACT(
        MONTH FROM applied_date
        )AS month_number,
        
        COUNT(*):: int AS count
        FROM applications
        WHERE user_id = $1
        GROUP BY month, month_number
        ORDER BY month_number;
        `,
        [userId]
    );
    console.log(result.rows);
    return result.rows;
}