import { useState, useEffect, useRef, useCallback } from "react";
import type { ChangeEvent } from "react";
import { X, Camera, Trash2 } from "lucide-react";
import Cropper from "react-easy-crop";

import { doc, setDoc } from "firebase/firestore";

import { auth, db } from "../services/firebase";
import { useProfileStore } from "../store/profileStore";

type Area = { x: number; y: number; width: number; height: number };

const MAX_SIZE_MB = 2;

export default function ProfileModal({ onClose }: { onClose: () => void }) {
  const { profile, saveProfile } = useProfileStore();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    phone: "",
    hospital: "",
    experience: "",
    photo: "",
  });

  useEffect(() => {
    setForm({
      name: profile.name || "",
      specialization: profile.specialization || "",
      phone: profile.phone || "",
      hospital: profile.hospital || "",
      experience: profile.experience || "",
      photo: profile.photo || "",
    });
  }, [profile]);

  const [loading, setLoading] = useState(false);
  const [avatarError, setAvatarError] = useState("");
  const [isAvatarHovered, setIsAvatarHovered] = useState(false);

  const [rawImage, setRawImage] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState(false);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const [croppedAreaPixels, setCroppedAreaPixels] =
    useState<Area | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);

    return () =>
      window.removeEventListener("keydown", handleEsc);

  }, [onClose]);

  const handleChange = (key: string, value: string) =>
    setForm({ ...form, [key]: value });

  const handleAvatarClick = () =>
    fileInputRef.current?.click();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setAvatarError("");

    if (!file.type.startsWith("image/")) {
      setAvatarError("Please select an image file.");
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setAvatarError(`Image must be under ${MAX_SIZE_MB}MB.`);
      return;
    }

    const reader = new FileReader();

    reader.onload = (ev) => {
      setRawImage(ev.target?.result as string);
      setShowCropper(true);
    };

    reader.readAsDataURL(file);

    e.target.value = "";
  };

  const handleRemovePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();

    setForm({
      ...form,
      photo: "",
    });

    setAvatarError("");
  };

  const onCropComplete = useCallback((_: any, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleConfirmCrop = async () => {
    if (!rawImage || !croppedAreaPixels) return;

    const blob = await getCroppedImg(
      rawImage,
      croppedAreaPixels
    );

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm({
        ...form,
        photo: reader.result as string,
      });
    };

    reader.readAsDataURL(blob);

    setShowCropper(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const user = auth.currentUser;

      if (!user) {
        setLoading(false);
        return;
      }

      const updatedProfile = {
        ...form,
        uid: user.uid,
      };

      await setDoc(
        doc(db, "doctors", user.uid),
        {
          ...updatedProfile,
          email: user.email,
          uid: user.uid,
        },
        { merge: true }
      );

      saveProfile(updatedProfile);

      onClose();

    } catch (err) {
      console.error(err);

    } finally {
      setLoading(false);
    }
  };

  const initials =
    form.name ? form.name[0].toUpperCase() : "?";

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>
              Edit Profile
            </h2>

            <p style={styles.subtitle}>
              Update your professional details
            </p>
          </div>

          <button
            onClick={onClose}
            style={styles.closeButton}
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSave}
          style={styles.form}
        >
          <div style={styles.avatarSection}>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <div
              onClick={handleAvatarClick}
              onMouseEnter={() => setIsAvatarHovered(true)}
              onMouseLeave={() => setIsAvatarHovered(false)}
              style={styles.avatarWrap}
            >
              {form.photo ? (
                <img
                  src={form.photo}
                  style={styles.avatarImg}
                />
              ) : (
                <span style={styles.avatarInitial}>
                  {initials}
                </span>
              )}

              <div
                style={{
                  ...styles.avatarOverlay,
                  opacity: isAvatarHovered ? 1 : 0,
                }}
              >
                <Camera size={18} color="#fff" />

                <span style={styles.overlayText}>
                  {form.photo ? "Change" : "Upload"}
                </span>
              </div>
            </div>

            <div style={styles.avatarMeta}>
              <span style={styles.avatarLabel}>
                Profile Photo
              </span>

              <span style={styles.avatarHint}>
                JPG, PNG or WebP · max {MAX_SIZE_MB}MB
              </span>

              {form.photo && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  style={styles.removeBtn}
                >
                  <Trash2 size={12} />
                  Remove photo
                </button>
              )}
            </div>
          </div>

          {avatarError && (
            <p style={styles.errorText}>
              {avatarError}
            </p>
          )}

          <div style={styles.divider} />

          <div style={styles.fieldGrid}>
            <label style={styles.label}>
              Full Name

              <input
                value={form.name}
                placeholder="Dr. John Doe"
                onChange={(e) =>
                  handleChange("name", e.target.value)
                }
                style={styles.input}
              />
            </label>

            <label style={styles.label}>
              Specialization

              <input
                value={form.specialization}
                placeholder="Cardiologist"
                onChange={(e) =>
                  handleChange(
                    "specialization",
                    e.target.value
                  )
                }
                style={styles.input}
              />
            </label>
          </div>

          <label style={styles.label}>
            Hospital / Clinic

            <input
              value={form.hospital}
              placeholder="City General Hospital"
              onChange={(e) =>
                handleChange(
                  "hospital",
                  e.target.value
                )
              }
              style={styles.input}
            />
          </label>

          <div style={styles.fieldGrid}>
            <label style={styles.label}>
              Phone

              <input
                value={form.phone}
                placeholder="+91 9876543210"
                onChange={(e) =>
                  handleChange(
                    "phone",
                    e.target.value
                  )
                }
                style={styles.input}
              />
            </label>

            <label style={styles.label}>
              Experience

              <input
                type="number"
                value={form.experience}
                placeholder="5"
                onChange={(e) =>
                  handleChange(
                    "experience",
                    e.target.value
                  )
                }
                style={styles.input}
              />
            </label>
          </div>

          <div style={styles.footer}>
            <button
              type="button"
              onClick={onClose}
              style={styles.cancelBtn}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              style={styles.saveBtn}
            >
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </div>

      {showCropper && rawImage && (
        <div
          style={styles.cropperOverlay}
          onClick={() => setShowCropper(false)}
        >
          <div
            style={styles.cropperModal}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={styles.cropperTitle}>
              Crop Profile Photo
            </h3>

            <div style={styles.cropperContainer}>
              <Cropper
                image={rawImage}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) =>
                setZoom(Number(e.target.value))
              }
              style={styles.rangeInput}
            />

            <div style={styles.cropperActions}>
              <button
                onClick={() => setShowCropper(false)}
                style={styles.cancelBtn}
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmCrop}
                style={styles.saveBtn}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

async function getCroppedImg(
  imageSrc: string,
  pixelCrop: Area
): Promise<Blob> {
  const image = new Image();

  image.src = imageSrc;

  return new Promise((resolve, reject) => {
    image.onload = () => {
      const canvas = document.createElement("canvas");

      canvas.width = pixelCrop.width;
      canvas.height = pixelCrop.height;

      const ctx = canvas.getContext("2d");

      if (!ctx) return reject();

      ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
      );

      canvas.toBlob(
        (blob) =>
          blob ? resolve(blob) : reject(),
        "image/jpeg"
      );
    };
  });
}

const styles: any = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.4)",
    backdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px",
  },

  modal: {
    background: "#ffffff",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "600px",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    border: "1px solid #dbe3ee",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "32px 32px 24px",
    borderBottom: "1px solid #e2e8f0",
  },

  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: 700,
    color: "#1e293b",
  },

  subtitle: {
    margin: "6px 0 0",
    fontSize: "15px",
    color: "#64748b",
  },

  closeButton: {
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#94a3b8",
    padding: "8px",
    borderRadius: "8px",
    transition: "all 0.2s ease",
  },

  form: {
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },

  avatarSection: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },

  avatarWrap: {
    position: "relative",
    width: "88px",
    height: "88px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    cursor: "pointer",
    overflow: "hidden",
    flexShrink: 0,
    boxShadow: "0 4px 6px rgba(99, 102, 241, 0.2)",
    transition: "all 0.2s ease",
  },

  avatarImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  avatarInitial: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    fontSize: "32px",
    color: "#fff",
    fontWeight: 700,
  },

  avatarOverlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "opacity 0.2s ease",
  },

  overlayText: {
    color: "#ffffff",
    fontSize: "12px",
    marginTop: "4px",
    fontWeight: 500,
  },

  avatarMeta: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  avatarLabel: {
    fontSize: "16px",
    fontWeight: 600,
    color: "#1e293b",
  },

  avatarHint: {
    fontSize: "14px",
    color: "#64748b",
  },

  removeBtn: {
    border: "none",
    background: "none",
    color: "#ef4444",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    padding: "4px 0",
    marginTop: "8px",
    transition: "all 0.2s ease",
  },

  errorText: {
    margin: 0,
    color: "#ef4444",
    fontSize: "14px",
    fontWeight: 500,
  },

  divider: {
    height: "1px",
    background: "#e2e8f0",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  fieldGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },

  label: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    fontSize: "14px",
    fontWeight: 500,
    color: "#374151",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid #dbe3ee",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    background: "#ffffff",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  footer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    paddingTop: "24px",
    borderTop: "1px solid #e2e8f0",
  },

  cancelBtn: {
    padding: "12px 24px",
    borderRadius: "10px",
    border: "1px solid #dbe3ee",
    background: "#ffffff",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: 500,
    color: "#6b7280",
    transition: "all 0.2s ease",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  saveBtn: {
    padding: "12px 24px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "15px",
    transition: "all 0.2s ease",
    boxShadow: "0 1px 2px rgba(99, 102, 241, 0.2)",
  },

  cropperOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.7)",
    backdropFilter: "blur(8px)",
    zIndex: 1100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },

  cropperModal: {
    width: "100%",
    maxWidth: "450px",
    background: "#ffffff",
    borderRadius: "20px",
    padding: "32px",
    textAlign: "center",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  },

  cropperTitle: {
    margin: "0 0 20px",
    fontSize: "20px",
    fontWeight: 600,
    color: "#1e293b",
  },

  cropperContainer: {
    position: "relative",
    width: "100%",
    height: "320px",
    marginBottom: "24px",
    borderRadius: "12px",
    overflow: "hidden",
  },

  rangeInput: {
    width: "100%",
    marginBottom: "24px",
    accentColor: "#4f46e5",
  },

  cropperActions: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
  },
};