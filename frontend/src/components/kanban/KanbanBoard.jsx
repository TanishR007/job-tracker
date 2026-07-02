import {

    DragDropContext,

    Droppable,

    Draggable

} from "@hello-pangea/dnd";

import KanbanCard from "./KanbanCard";

const statuses = [

    "saved",

    "applied",

    "oa",

    "interview",

    "offer",

    "rejected"

];

const KanbanBoard = ({
    applications,
    onDragEnd
}) => {

    return (

        <DragDropContext
            onDragEnd={onDragEnd}
        >

            <div className="flex gap-5 overflow-x-auto pb-5">

                {

                    statuses.map((status) => (

                        <Droppable

                            droppableId={status}

                            key={status}

                        >

                            {(provided) => (

                                <div

                                    ref={provided.innerRef}

                                    {...provided.droppableProps}

                                    className="bg-gray-100 rounded-xl p-4 min-w-[320px] min-h-[600px]"

                                >

                                    <h2 className="font-bold text-lg mb-5 capitalize">

                                        {status}

                                    </h2>

                                    {

                                        applications

                                            .filter(

                                                app =>

                                                    app.status === status

                                            )

                                            .map(

                                                (app, index) => (

                                                    <Draggable

                                                        draggableId={app.id.toString()}

                                                        index={index}

                                                        key={app.id}

                                                    >

                                                        {(provided) => (

                                                            <div

                                                                ref={provided.innerRef}

                                                                {...provided.draggableProps}

                                                                {...provided.dragHandleProps}

                                                            >

                                                                <KanbanCard

                                                                    application={app}

                                                                />

                                                            </div>

                                                        )}

                                                    </Draggable>

                                                )

                                            )

                                    }

                                    {provided.placeholder}

                                </div>

                            )}

                        </Droppable>

                    ))

                }

            </div>

        </DragDropContext>

    );

};

export default KanbanBoard;