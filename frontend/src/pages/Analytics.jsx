import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import MetricCard from "../components/analytics/MetricCard";
import StatusPieChart from "../components/analytics/StatusPieChart";
import MonthlyBarChart from "../components/analytics/MonthlyBarChart";

import {
    getStats,
    getAnalytics
} from "../services/dashboard.service";

const Analytics = () => {

    const [stats, setStats] = useState(null);

    const [analytics, setAnalytics] = useState({

        statusDistribution: [],

        monthlyApplications: []

    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchAnalytics();

    }, []);

    const fetchAnalytics = async () => {

        try {

            const statsData =
                await getStats();

            const analyticsData =
                await getAnalytics();

            setStats(statsData);

            setAnalytics(analyticsData);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <DashboardLayout>

                <div className="text-center text-xl mt-20">

                    Loading analytics...

                </div>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold">

                Analytics

            </h1>

            <p className="text-gray-500 mt-2 mb-8">

                Track your job search performance.

            </p>

            {/* Metric Cards */}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

                <MetricCard

                    title="Applications"

                    value={stats.total}

                />

                <MetricCard

                    title="Response Rate"

                    value={`${stats.responseRate}%`}

                />

                <MetricCard

                    title="Offer Rate"

                    value={`${stats.offerRate}%`}

                />

                <MetricCard

                    title="Offers"

                    value={stats.offer}

                />

            </div>

            {/* Charts */}

            <div className="grid lg:grid-cols-2 gap-8">

                <StatusPieChart

                    data={analytics.statusDistribution}

                />

                <MonthlyBarChart

                    data={analytics.monthlyApplications}

                />

            </div>

        </DashboardLayout>

    );

};

export default Analytics;