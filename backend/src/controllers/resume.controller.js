import * as resumeService from "../services/resume.service.js";

export const matchResume = async (req, res) =>{
    try{
        const analysis = await resumeService.matchresume(
            req.file,
            req.body.jobDescription
        );

        res.status(200).json(analysis);
    }
    catch(error){
        res.status(400).json({
            error: error.message,
        });
    };
};