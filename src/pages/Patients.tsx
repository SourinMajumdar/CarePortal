import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import ViewToggle from "../components/ViewToggle";
import PatientCard from "../components/PatientCard";
import PatientTable from "../components/PatientTable";

import { usePatientStore } from "../store/patientStore";
import { useSearchStore } from "../store/searchStore";

export default function Patients() {
  const { patients, view, setView } = usePatientStore();
  const { query } = useSearchStore();

  const [page, setPage] = useState(1);

  const pageSize = 10;

  // Search across all fields
  const filteredPatients = patients.filter((p) => {
    const searchableText = `
      ${p.id}
      ${p.name}
      ${p.age}
      ${p.gender}
      ${p.condition}
      ${p.phone}
      ${p.patientSince}
    `.toLowerCase();

    return searchableText.includes(
      query.toLowerCase()
    );
  });

  // Reset to page 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [query]);

  const totalPages = Math.ceil(
    filteredPatients.length / pageSize
  );

  const paginatedPatients =
    filteredPatients.slice(
      (page - 1) * pageSize,
      page * pageSize
    );

  return (
    <Layout>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.heading}>
            My Patients
          </h1>

          <p style={styles.subheading}>
            Showing {paginatedPatients.length} of{" "}
            {filteredPatients.length} patients
          </p>
        </div>

        {/* Toggle */}
        <ViewToggle
          view={view}
          setView={setView}
        />

        {/* Content */}
        {view === "grid" ? (
          <div style={styles.grid}>
            {paginatedPatients.map((p) => (
              <PatientCard
                key={p.id}
                patient={p}
              />
            ))}
          </div>
        ) : (
          <PatientTable
            patients={paginatedPatients}
          />
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={styles.pagination}>
            <button
              style={styles.button}
              disabled={page === 1}
              onClick={() =>
                setPage(page - 1)
              }
            >
              Previous
            </button>

            <span style={styles.pageText}>
              Page {page} of {totalPages}
            </span>

            <button
              style={styles.button}
              disabled={
                page === totalPages
              }
              onClick={() =>
                setPage(page + 1)
              }
            >
              Next
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}

const styles: any = {
  container: {
    padding: "80px 24px 24px"
  },

  header: {
    marginBottom: "20px",
  },

  heading: {
    fontSize: "22px",
    fontWeight: 700,
  },

  subheading: {
    fontSize: "13px",
    color: "#64748b",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "16px",
  },

  pagination: {
    marginTop: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
  },

  button: {
    border: "none",
    background: "#6366f1",
    color: "#fff",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
  },

  pageText: {
    fontSize: "14px",
    color: "#475569",
    fontWeight: 500,
  },
};