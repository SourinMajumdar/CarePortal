import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Layout from "../components/Layout";
import ViewToggle from "../components/ViewToggle";
import PatientCard from "../components/PatientCard";
import PatientTable from "../components/PatientTable";
import { usePatientStore } from "../store/patientStore";
import { useSearchStore } from "../store/searchStore";
import PatientModal from "../components/PatientModal";
import ScrollToTop from "../components/ScrollToTop";

export default function Patients() {
  const { patients, view, setView } = usePatientStore();
  const { query } = useSearchStore();

  const [page, setPage] = useState(1);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  const pageSize = 10;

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

    return searchableText.includes(query.toLowerCase());
  });

  useEffect(() => {
    setPage(1);
  }, [query]);

  const totalPages =
    Math.ceil(filteredPatients.length / pageSize);

  const paginatedPatients =
    filteredPatients.slice(
      (page - 1) * pageSize,
      page * pageSize
    );

  return (
    <Layout>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.heading}>
            My Patients
          </h1>

          <p style={styles.subheading}>
            Showing {paginatedPatients.length} of{" "}
            {filteredPatients.length} patients
          </p>
        </div>

        <ViewToggle
          view={view}
          setView={setView}
        />

        {filteredPatients.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyTitle}>
              No matches found :(
            </p>
          </div>

        ) : view === "grid" ? (
          <div style={styles.grid}>
            {paginatedPatients.map((p) => (
              <PatientCard
                key={p.id}
                patient={p}
                onClick={() => setSelectedPatient(p)}
              />
            ))}
          </div>

        ) : (
          <PatientTable
            patients={paginatedPatients}
            onRowClick={setSelectedPatient}
          />
        )}

        {totalPages > 1 && (
          <div style={styles.pagination}>

            <button
              style={styles.iconButton}
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft size={16} />
            </button>

            <span style={styles.pageText}>
              {page} of {totalPages}
            </span>

            <button
              style={styles.iconButton}
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight size={16} />
            </button>

          </div>
        )}
      </div>
      {selectedPatient && (
        <PatientModal
          patient={selectedPatient}
          onClose={() =>
            setSelectedPatient(null)
          }
        />
      )}

      <ScrollToTop />
    </Layout>
  );
}

const styles: any = {
  container: {
    padding: "32px 32px 32px",
    background: "#f8fafc",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "24px",
  },

  heading: {
    fontSize: "35px",
    fontWeight: 700,
    color: "#1e293bd6",
    marginBottom: "8px",
  },

  subheading: {
    fontSize: "16px",
    color: "#64748b",
    fontWeight: 400,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
  },

  pagination: {
    marginTop: "32px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
  },

  iconButton: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    border: "1px solid #dbe3ee",
    background: "#ffffff",
    color: "#374151",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  pageText: {
    fontSize: "15px",
    color: "#475569",
    fontWeight: 500,
  },
};