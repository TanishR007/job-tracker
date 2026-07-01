import pool from '../config/db.js';

export const createApplication = async(userId, applicationData) => {
    const {
        company,
        role,
        location,
        salary,
        jobLink,
        notes,
        appliedDate
    } = applicationData;

    const result = await pool.query(
        `INSERT INTO applications
        (
            user_id,
            company,
            role,
            location,
            salary,
            job_link,
            notes,
            applied_date
        )
        VALUES
        (
            $1,
            $2,
            $3,
            $4,
            $5,
            $6,
            $7,
            $8
        )
        RETURNING *`,
        [userId, company, role, location, salary, jobLink, notes, appliedDate]
    );

    return result.rows[0];
};

export const getApplicationsByUserId = async(userId) => {
    const result = await pool.query(
        `SELECT * FROM applications WHERE user_id = $1`,
        [userId]
    );
    return result.rows;
}

export const getApplicationById = async(applicationId) => {
    const result = await pool.query(
        `SELECT * FROM applications WHERE id = $1`,
        [applicationId]
    );
    return result.rows[0];
}

export const updateApplication = async(applicationId, applicationData) => {
    const {
        company,
        role,
        location,
        salary,
        jobLink,
        notes,
        appliedDate
    } = applicationData;

    const result = await pool.query(
        `UPDATE applications
        SET
            company = $1,
            role = $2,
            location = $3,
            salary = $4,
            job_link = $5,
            notes = $6,
            applied_date = $7
        WHERE id = $8
        RETURNING *`,
        [company, role, location, salary, jobLink, notes, appliedDate, applicationId]
    );

    return result.rows[0];
};

export const deleteApplication = async(applicationId) => {
    const result = await pool.query(
        `DELETE FROM applications WHERE id = $1 RETURNING *`,
        [applicationId]
    );
    return result.rows[0];
}

export const updateApplicationStatus = async(applicationId, status) => {
    const result = await pool.query(
        `UPDATE applications
        SET status = $1
        WHERE id = $2
        RETURNING *`,
        [status, applicationId]
    );
    return result.rows[0];
}