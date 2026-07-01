import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

import ApplicationTable from "../components/applications/ApplicationTable";
import ApplicationForm from "../components/applications/ApplicationForm";
import DeleteModal from "../components/applications/DeleteModal";

import {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication
} from "../services/application.service";

const Applications = () => {

    const [applications, setApplications] = useState([]);

    const [formOpen, setFormOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedApplication, setSelectedApplication] = useState(null);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("all");

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const data = await getApplications();
            setApplications(data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleAdd = () => {
        setSelectedApplication(null);
        setFormOpen(true);
    };

    const handleEdit = (application) => {
        setSelectedApplication(application);
        setFormOpen(true);
    };

    const handleDeleteClick = (application) => {
        setSelectedApplication(application);
        setDeleteOpen(true);
    };

    const handleSubmit = async (formData) => {

        try {

            if (selectedApplication) {

                await updateApplication(
                    selectedApplication.id,
                    formData
                );

            } else {

                await createApplication(formData);

            }

            setFormOpen(false);

            fetchApplications();

        } catch (err) {

            console.log(err);

        }

    };

    const handleDelete = async () => {

        try {

            await deleteApplication(selectedApplication.id);

            setDeleteOpen(false);

            fetchApplications();

        } catch (err) {

            console.log(err);

        }

    };

    const filteredApplications = applications.filter(app => {

    const matchesSearch =
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        app.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
        statusFilter === "all" ||
        app.status === statusFilter;

    return matchesSearch && matchesStatus;

});

    return (

        <DashboardLayout>

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-3xl font-bold">

                    Applications

                </h1>

                <button

                    onClick={handleAdd}

                    className="bg-blue-600 text-white px-5 py-3 rounded-lg"

                >

                    + Add Application

                </button>

            </div>

            <div className="flex justify-between items-center mb-6">

                <div className="flex gap-4">

                    <input

                        placeholder="Search company or role..."

                        value={search}

                        onChange={(e) =>
                            setSearch(e.target.value)
                        }

                        className="border rounded-lg px-4 py-2 w-72"

                    />

                    <select

                        value={statusFilter}

                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }

                        className="border rounded-lg px-4"

                    >

                        <option value="all">All</option>

                        <option value="saved">Saved</option>

                        <option value="applied">Applied</option>

                        <option value="oa">OA</option>

                        <option value="interview">Interview</option>

                        <option value="offer">Offer</option>

                        <option value="rejected">Rejected</option>

                    </select>

                </div>

            </div>

            <ApplicationTable

                applications={filteredApplications}

                onEdit={handleEdit}

                onDelete={handleDeleteClick}

            />

            <ApplicationForm

                open={formOpen}

                onClose={() => setFormOpen(false)}

                onSubmit={handleSubmit}

                application={selectedApplication}

            />

            <DeleteModal

                open={deleteOpen}

                onClose={() => setDeleteOpen(false)}

                onConfirm={handleDelete}

            />

        </DashboardLayout>

    );

};

export default Applications;