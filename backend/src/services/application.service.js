import { 
    createApplication, 
    getApplicationsByUserId,
    getApplicationById,
    updateApplication,
    deleteApplication,
    updateApplicationStatus
} from "../repositories/application.repository.js";

export const create = async (userId, applicationData) => {

    if(!applicationData.company ||
        !applicationData.role){
            throw new Error("Company and Role are required fields");
        }
    return await createApplication(userId, applicationData);
}

export const getAll = async (userId) => {
    return await getApplicationsByUserId(userId);
}

export const getById = async (applicationId, userId) => {
    const application = await getApplicationById(applicationId);

    if(!application){
        throw new Error("Application not found");
    }

    if(application.user_id !== userId){
        throw new Error("Unauthorized access");
    }
    return application;
}

export const update = async (applicationId, userId, applicationData) => {
    const application = await getApplicationById(applicationId);

    if(!application){
        throw new Error("Application not found");
    }

    if(application.user_id !== userId){
        throw new Error("Unauthorized access");
    }

    return await updateApplication(applicationId, applicationData);
}

export const remove = async (applicationId, userId) => {
    const application = await getApplicationById(applicationId);

    if(!application){
        throw new Error("Application not found");
    }

    if(application.user_id !== userId){
        throw new Error("Unauthorized access");
    }

    return await deleteApplication(applicationId);
}

export const updateStatus = async (applicationId, userId, status) => {
    const application = await getApplicationById(applicationId);
    if(!application){
        throw new Error("Application not found");
    }
    if(application.user_id !== userId){
        throw new Error("Unauthorized access");
    }
    const validStatuses = [
        "saved",
        "applied",
        "oa",
        "interview",
        "offer",
        "rejected"
    ];
    if(!validStatuses.includes(status)){
        throw new Error("Invalid status");
    }

    return await updateApplicationStatus(applicationId, status);
};