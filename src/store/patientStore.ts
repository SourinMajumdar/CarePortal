import { create } from "zustand";

interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
  gender: "Male" | "Female" | "Other";
  phone: string;
  patientSince: string;
}

interface PatientState {
  patients: Patient[];
  view: "grid" | "list";
  setView: (view: "grid" | "list") => void;
}

const conditions = [
  "Diabetes",
  "Asthma",
  "Hypertension",
  "Migraine",
  "Arthritis",
  "Flu",
  "Allergy",
  "Fracture",
  "Cardiac Issues",
  "Anxiety",
];

const genders = [
  "Male",
  "Female",
  "Other",
] as const;

const firstNames = [
  "John",
  "Jane",
  "Mike",
  "Rachel",
  "Harvey",
  "Donna",
  "Louis",
  "Alex",
  "Emily",
  "Daniel",
];

const lastNames = [
  "Doe",
  "Smith",
  "Ross",
  "Zane",
  "Specter",
  "Paulsen",
  "Litt",
  "Williams",
  "Clark",
  "Adams",
];

const patients: Patient[] = Array.from(
  { length: 50 },
  (_, i) => ({
    id: 10000 + i * 137,

    name: `${
      firstNames[
        i % firstNames.length
      ]
    } ${
      lastNames[
        i % lastNames.length
      ]
    }`,

    age: 22 + (i % 35),

    condition:
      conditions[
        i % conditions.length
      ],

    gender:
      genders[
        i % genders.length
      ],

    phone: `+91 98${String(
      10000000 + i
    )}`,

    patientSince: `202${
      i % 5
    }-${String(
      (i % 12) + 1
    ).padStart(2, "0")}-${String(
      (i % 28) + 1
    ).padStart(2, "0")}`,
  })
);

export const usePatientStore =
  create<PatientState>((set) => ({
    patients,

    view: "grid",

    setView: (view) =>
      set({ view }),
  }));