import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import KanbanBoard from "../components/kanban/KanbanBoard";

import {

    getApplications,
    updateApplicationStatus

} from "../services/application.service";

const Kanban = () => {

    const [

        applications,

        setApplications

    ] = useState([]);

    useEffect(() => {

        fetchApplications();

    }, []);

    const fetchApplications = async () => {

        try {

            const data =

                await getApplications();

            setApplications(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleDragEnd = async (result) => {

    if (!result.destination) return;

    if (
        result.destination.droppableId ===
        result.source.droppableId
    ) {
        return;
    }

    const previousApplications = [...applications];

    const updatedApplications = applications.map((app) => {

        if (
            app.id.toString() === result.draggableId
        ) {

            return {

                ...app,

                status:
                    result.destination.droppableId

            };

        }

        return app;

    });

    setApplications(updatedApplications);

    try {

        await updateApplicationStatus(

            result.draggableId,

            result.destination.droppableId

        );

    } catch (error) {

        console.error(error);

        setApplications(previousApplications);

        alert("Failed to update status.");

    }

};


    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-8">

                Kanban Board

            </h1>

            <KanbanBoard

                applications={applications}
                onDragEnd={handleDragEnd}

            />

        </DashboardLayout>

    );

};

export default Kanban;