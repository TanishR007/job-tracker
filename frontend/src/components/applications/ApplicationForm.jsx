import { useEffect, useState } from "react";

const initialState = {
    company: "",
    role: "",
    location: "",
    salary: "",
    jobLink: "",
    notes: "",
    appliedDate: "",
    status: "saved"
};

const ApplicationForm = ({
    open,
    onClose,
    onSubmit,
    application
}) => {

    const [formData, setFormData] = useState(initialState);

    useEffect(() => {

        if (application) {

            setFormData({
                company: application.company || "",
                role: application.role || "",
                location: application.location || "",
                salary: application.salary || "",
                jobLink: application.job_link || "",
                notes: application.notes || "",
                appliedDate: application.applied_date
                    ? application.applied_date.slice(0, 10)
                    : "",
                status: application.status || "saved"
            });

        } else {

            setFormData(initialState);

        }

    }, [application]);

    if (!open) return null;

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit(formData);

    };

    return (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

            <div className="bg-white rounded-xl p-8 w-full max-w-xl">

                <h2 className="text-2xl font-bold mb-6">

                    {application ? "Edit Application" : "Add Application"}

                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        name="company"
                        placeholder="Company"
                        value={formData.company}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    />

                    <input
                        name="role"
                        placeholder="Role"
                        value={formData.role}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    />

                    <input
                        name="location"
                        placeholder="Location"
                        value={formData.location}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    />

                    <input
                        name="salary"
                        placeholder="Salary"
                        value={formData.salary}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    />

                    <input
                        name="jobLink"
                        placeholder="Job Link"
                        value={formData.jobLink}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    />

                    <input
                        type="date"
                        name="appliedDate"
                        value={formData.appliedDate}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    />

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    >

                        <option value="saved">Saved</option>
                        <option value="applied">Applied</option>
                        <option value="oa">OA</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>

                    </select>

                    <textarea
                        name="notes"
                        placeholder="Notes"
                        value={formData.notes}
                        onChange={handleChange}
                        className="border w-full p-3 rounded"
                    />

                    <div className="flex justify-end gap-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="border px-5 py-2 rounded"
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-5 py-2 rounded"
                        >

                            Save

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default ApplicationForm;