import * as dashboardService 
from "../services/dashboard.service.js"

export const getStats = async (req, res) =>{
    try{
        const stats = await dashboardService.getStats(req.user.id);
        res.status(200).json(stats);
    }
    catch(error){
        res.status(400).json({
            error: error.message
        });
    };
};

export const getAnalytics =
async (req, res) => {

    try {

        const analytics =
            await dashboardService.getAnalytics(
                req.user.id
            );

        res.status(200).json(
            analytics
        );

    } catch (error) {

        res.status(400).json({
            error: error.message
        });

    }

};