import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import api from "../api/axios";

const Dashboard = () => {

    const [stats, setStats] = useState({

        total: 0,

        applied: 0,

        interview: 0,

        offer: 0,

        rejected: 0

    });

    useEffect(() => {

        const fetchStats = async () => {

            try {

                const response = await api.get(
                    "/dashboard/stats"
                );

                setStats(response.data);

            } catch (err) {

                console.log(err);

            }

        };

        fetchStats();

    }, []);

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-8">

                Welcome Back 👋

            </h1>

            <div className="grid grid-cols-5 gap-5">

                <StatCard
                    title="Applications"
                    value={stats.total}
                />

                <StatCard
                    title="Applied"
                    value={stats.applied}
                />

                <StatCard
                    title="Interviews"
                    value={stats.interview}
                />

                <StatCard
                    title="Offers"
                    value={stats.offer}
                />

                <StatCard
                    title="Rejected"
                    value={stats.rejected}
                />

            </div>

        </DashboardLayout>

    );

};

export default Dashboard;