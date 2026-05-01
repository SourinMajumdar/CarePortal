import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

import { auth, db, storage } from "../services/firebase";
import { useProfileStore } from "../store/profileStore";

export default function ProfileModal({ onClose }: any) {
  const { profile, saveProfile } = useProfileStore();

  const [form, setForm] = useState({
    name: profile.name || "",
    specialization: profile.specialization || "",
    phone: profile.phone || "",
    hospital: profile.hospital || "",
    experience: profile.experience || "",
    photo: profile.photo || "",
  });

  const [image, setImage] = useState<any>(null);

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSave = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      let photoUrl = form.photo;

      if (image) {
        const imageRef = ref(storage, `doctors/${user.uid}`);
        await uploadBytes(imageRef, image);
        photoUrl = await getDownloadURL(imageRef);
      }

      const updatedProfile = {
        ...form,
        photo: photoUrl,
      };

      await setDoc(doc(db, "doctors", user.uid), {
        ...updatedProfile,
        email: user.email,
        uid: user.uid,
      });

      saveProfile(updatedProfile);
      onClose();

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>

        <h2 style={styles.title}>Edit Profile</h2>

        <p style={styles.subtitle}>
          Update your professional details
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0])}
        />

        <input
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Full Name"
          style={styles.input}
        />

        <input
          value={form.specialization}
          onChange={(e) => handleChange("specialization", e.target.value)}
          placeholder="Specialization"
          style={styles.input}
        />

        <input
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          placeholder="Phone"
          style={styles.input}
        />

        <input
          value={form.hospital}
          onChange={(e) => handleChange("hospital", e.target.value)}
          placeholder="Hospital"
          style={styles.input}
        />

        <input
          value={form.experience}
          onChange={(e) => handleChange("experience", e.target.value)}
          placeholder="Years of Experience"
          style={styles.input}
        />

        <div style={styles.actions}>
          <button onClick={onClose} style={styles.cancelButton}>
            Cancel
          </button>

          <button onClick={handleSave} style={styles.saveButton}>
            Save Profile
          </button>
        </div>

      </div>
    </div>
  );
}

const styles: any = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  modal: {
    width: "480px",
    background: "#fff",
    padding: "28px",
    borderRadius: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  title: {
    fontSize: "22px",
    fontWeight: 700,
    textAlign: "center",
  },

  subtitle: {
    fontSize: "13px",
    color: "#64748b",
    textAlign: "center",
    marginBottom: "8px",
  },

  input: {
    padding: "12px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "8px",
  },

  cancelButton: {
    border: "1px solid #e5e7eb",
    background: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  saveButton: {
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};