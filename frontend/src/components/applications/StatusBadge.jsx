const statusColors = {
    saved: "bg-slate-100 text-slate-700",
    applied: "bg-blue-100 text-blue-700",
    oa: "bg-yellow-100 text-yellow-700",
    interview: "bg-purple-100 text-purple-700",
    offer: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700"
};

const StatusBadge = ({ status }) => {
    return (
        <span
            className={`capitalize px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status]}`}
        >
            {status}
        </span>
    );
};

export default StatusBadge;