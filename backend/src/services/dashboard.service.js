import { getUserApplications, getStatusDistribution, getMonthlyApplications } 
from "../repositories/dashboard.repository.js";

export const getStats =
async (userId) => {

  const applications =
    await getUserApplications(
      userId
    );

  const total =
    applications.length;

  const saved =
    applications.filter(
      app => app.status === "saved"
    ).length;

  const applied =
    applications.filter(
      app => app.status === "applied"
    ).length;

  const oa =
    applications.filter(
      app => app.status === "oa"
    ).length;

  const interview =
    applications.filter(
      app => app.status === "interview"
    ).length;

  const offer =
    applications.filter(
      app => app.status === "offer"
    ).length;

  const rejected =
    applications.filter(
      app => app.status === "rejected"
    ).length;

  const responseRate =
    total === 0
      ? 0
      : (
          (
            oa +
            interview +
            offer
          ) /
          total
        ) * 100;

  const offerRate =
    total === 0
      ? 0
      : (
          offer /
          total
        ) * 100;

  return {
    total,
    saved,
    applied,
    oa,
    interview,
    offer,
    rejected,
    responseRate:
      responseRate.toFixed(1),
    offerRate:
      offerRate.toFixed(1)
  };
};

export const getAnalytics = async (userId) => {

    const applications = await getUserApplications(userId);

    // Status Distribution

    const statusCounts = {};

    applications.forEach((app) => {

        statusCounts[app.status] =
            (statusCounts[app.status] || 0) + 1;

    });

    const statusDistribution = Object.entries(statusCounts)
        .map(([status, count]) => ({
            status,
            count
        }));


    // Monthly Applications

    const monthlyCounts = {};

    applications.forEach((app) => {

        const date = new Date(app.applied_date);

        const key = `${date.getFullYear()}-${date.getMonth()}`;

        if (!monthlyCounts[key]) {

            monthlyCounts[key] = {

                month: date.toLocaleString(
                    "default",
                    {
                        month: "short"
                    }
                ),

                monthNumber: date.getMonth(),

                year: date.getFullYear(),

                count: 0

            };

        }

        monthlyCounts[key].count++;

    });

    const monthlyApplications = Object.values(monthlyCounts)
        .sort((a, b) => {

            if (a.year !== b.year) {
                return a.year - b.year;
            }

            return a.monthNumber - b.monthNumber;

        })
        .map(({ month, count }) => ({
            month,
            count
        }));


    return {

        statusDistribution,

        monthlyApplications

    };

};