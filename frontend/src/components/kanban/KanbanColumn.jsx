import KanbanCard from "./KanbanCard";

const KanbanColumn = ({ title, applications }) => {

    return (

        <div className="bg-gray-100 rounded-xl p-4 min-h-[500px]">

            <h2 className="text-lg font-bold mb-4">

                {title}

                <span className="ml-2 text-gray-500">

                    ({applications.length})

                </span>

            </h2>

            {

                applications.map((app) => (

                    <KanbanCard

                        key={app.id}

                        application={app}

                    />

                ))

            }

        </div>

    );

};

export default KanbanColumn;