import Layout from "../components/Layout";
import StatCard from "../components/StatCard";

import { usePatientStore } from "../store/patientStore";
import { appointments } from "../services/appointments";
import { getAppointmentStatus } from "../utils/getAppointmentStatus";

import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

type ChartItem = {
  name: string;
  value: number;
};

export default function Analytics() {
    const { patients } = usePatientStore();

    const completed = appointments.filter(
        (a) =>
        getAppointmentStatus(a.time) ===
        "Completed"
    );

    const upcoming = appointments.filter(
        (a) =>
        getAppointmentStatus(a.time) ===
        "Upcoming"
    );

    /* Gender */

    const male = patients.filter(
        (p) => p.gender === "Male"
    ).length;

    const female = patients.filter(
        (p) => p.gender === "Female"
    ).length;

    const other = patients.filter(
        (p) => p.gender === "Other"
    ).length;

    const genderData: ChartItem[] = [
        {
        name: "Male",
        value: male,
        },
        {
        name: "Female",
        value: female,
        },
        {
        name: "Other",
        value: other,
        },
    ];

    /* Age */

    const ageData = [
        {
        name: "20-30",
        value: patients.filter(
            (p) => p.age <= 30
        ).length,
        },

        {
        name: "31-40",
        value: patients.filter(
            (p) =>
            p.age > 30 &&
            p.age <= 40
        ).length,
        },

        {
        name: "41-50",
        value: patients.filter(
            (p) =>
            p.age > 40 &&
            p.age <= 50
        ).length,
        },

        {
        name: "51+",
        value: patients.filter(
            (p) => p.age > 50
        ).length,
        },
    ];

    // const conditionMap: Record<
    //     string,
    //     number
    // > = {};

    // patients.forEach((p) => {
    //     conditionMap[p.condition] =
    //         (conditionMap[
    //         p.condition
    //         ] || 0) + 1;
    // });

    // const conditionData =
    //     Object.keys(
    //         conditionMap
    //     ).map((key) => ({
    //         name: key,
    //         value:
    //         conditionMap[key],
    // }));

    // const growthMap: Record<
    //     string,
    //     number
    //     > = {};

    //     patients.forEach((p) => {
    //         const year =
    //             p.patientSince.slice(
    //             0,
    //             4
    //         );

    //     growthMap[year] =
    //         (growthMap[year] || 0) +
    //         1;
    //     });

    // const growthData =
    //     Object.keys(
    //         growthMap
    //     ).map((year) => ({
    //         name: year,
    //         value:
    //         growthMap[year],
    //     }));

    const conditionNames = [
  ...new Set(
    patients.map(
      (p) => p.condition
    )
  ),
];

const conditionData =
  conditionNames.map(
    (condition) => ({
      name: condition,

      value:
        patients.filter(
          (p) =>
            p.condition ===
            condition
        ).length,
    })
  );


const years = [
  ...new Set(
    patients.map((p) =>
      p.patientSince.slice(
        0,
        4
      )
    )
  ),
];

const growthData =
  years.map((year) => ({
    name: year,

    value:
      patients.filter(
        (p) =>
          p.patientSince.startsWith(
            year
          )
      ).length,
  }));

    return (
        <Layout>
        <div style={styles.container}>
            <h1 style={styles.heading}>
            Analytics
            </h1>

            {/* KPI */}
            <div style={styles.grid}>
                <StatCard
                    title="Total Patients"
                    value={String(
                    patients.length
                    )}
                    subtitle="Registered"
                />

                <StatCard
                    title="Appointments"
                    value={String(
                    appointments.length
                    )}
                    subtitle="Today"
                />

                <StatCard
                    title="Completed"
                    value={String(
                    completed.length
                    )}
                    subtitle="Today"
                />

                <StatCard
                    title="Upcoming"
                    value={String(
                    upcoming.length
                    )}
                    subtitle="Today"
                />
            </div>

            {/* Gender */}
            <div style={styles.chart}>
                <h2>
                    Gender Distribution
                </h2>

                <PieChart
                    width={700}
                    height={250}
                >
                    <Pie
                    data={genderData}
                    dataKey="value"
                    />

                    <Tooltip />
                </PieChart>
            </div>

            {/* Age */}
            <div style={styles.chart}>
                <h2>
                    Age Distribution
                </h2>

                <BarChart
                    width={700}
                    height={250}
                    data={ageData}
                >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" />
                </BarChart>
                </div>
            </div>
            
            {/* Condition Trends */}
            <div style={styles.chart}>
                <h2>
                    Condition Trends
                </h2>

                <BarChart
                    width={700}
                    height={300}
                    data={conditionData}
                >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" />
                </BarChart>
            </div>
            
            {/* Patient Growth */}
            <div style={styles.chart}>
                <h2>
                    Patient Growth
                </h2>

                <BarChart
                    width={700}
                    height={250}
                    data={growthData}
                >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" />
                </BarChart>
            </div>
        </Layout>
    );
}

    const styles: any = {
    container: {
        padding: "80px 24px 24px"
    },

    heading: {
        fontSize: "22px",
        fontWeight: 700,
        marginBottom: "24px",
    },

    grid: {
        display: "flex",
        gap: "16px",
        marginBottom: "24px",
        flexWrap: "wrap",
    },

    chart: {
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "20px",
        overflowX: "auto",
    },
};