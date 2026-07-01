import * as applicationService from '../services/application.service.js';

export const createApplication = async (req, res) => {
    try {
        const application = 
        await applicationService.create(req.user.id, req.body);
        res.status(201).json(application);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const getApplications = async (req, res) => {
    try {
        const applications = await applicationService.getAll(req.user.id);
        res.status(200).json(applications);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const getApplication = async (req, res) => {
    try {
        const application = await applicationService.getById(req.params.id, req.user.id);
        res.status(200).json(application);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const updateApplication = async (req, res) => {
    try {
        const application = await applicationService.update(
            req.params.id,
            req.user.id,
            req.body
        );
        res.status(200).json(application);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const deleteApplication = async (req, res) => {
    try {
        const application = await applicationService.remove(req.params.id, req.user.id);
        res.status(200).json({ message: "Application deleted successfully", application });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const updateStatus = async (req, res) => {
    try {
        const application = await applicationService.updateStatus(
            req.params.id,
            req.user.id,
            req.body.status
        );
        res.status(200).json(application);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};