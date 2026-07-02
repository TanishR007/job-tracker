const KanbanCard = ({ application }) => {

    return (

        <div className="bg-white rounded-lg shadow p-4 mb-3 cursor-pointer hover:shadow-lg transition">

            <h3 className="font-semibold text-lg">
                {application.company}
            </h3>

            <p className="text-gray-600">
                {application.role}
            </p>

            <p className="text-sm text-gray-400 mt-2">
                {application.location}
            </p>

        </div>

    );

};

export default KanbanCard;