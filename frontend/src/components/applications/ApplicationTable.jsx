import StatusBadge from "./StatusBadge";
import { Pencil, Trash2 } from "lucide-react";

const ApplicationTable = ({
    applications,
    onEdit,
    onDelete
}) => {
    if (applications.length === 0) {

    return (

        <div className="bg-white rounded-xl shadow p-10 text-center">

            <h2 className="text-xl font-semibold">

                No applications found

            </h2>

            <p className="text-gray-500 mt-2">

                Start tracking your first application.

            </p>

        </div>

    );

}

    return (

        <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="text-left p-4">
                            Company
                        </th>

                        <th className="text-left p-4">
                            Role
                        </th>

                        <th className="text-left p-4">
                            Location
                        </th>

                        <th className="text-left p-4">
                            Status
                        </th>

                        <th className="text-left p-4">
                            Applied
                        </th>

                        <th className="text-center p-4">
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        applications.map((app) => (

                            <tr
                                key={app.id}
                                className="border-t"
                            >

                                <td className="p-4">

                                    {app.company}

                                </td>

                                <td className="p-4">

                                    {app.role}

                                </td>

                                <td className="p-4">

                                    {app.location}

                                </td>

                                <td className="p-4">

                                    <StatusBadge
                                        status={app.status}
                                    />

                                </td>

                                <td className="p-4">

                                    {

                                        new Date(
                                            app.applied_date
                                        ).toLocaleDateString()

                                    }

                                </td>

                                <td className="p-4">

                                    <div className="flex gap-3 justify-center">

                                        <button
                                            onClick={() => onEdit(app)}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            <Pencil size={18} />
                                        </button>

                                        <button
                                            onClick={() => onDelete(app)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

};

export default ApplicationTable;