import { useState, useEffect, useRef, useCallback, ChangeEvent } from "react";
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
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px",
  },

  modal: {
    background: "#fff",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "560px",
    maxHeight: "90vh",
    overflowY: "auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "22px 28px",
    borderBottom: "1px solid #f1f5f9",
  },

  title: {
    margin: 0,
    fontSize: "20px",
    fontWeight: 600,
  },

  subtitle: {
    margin: "4px 0 0",
    fontSize: "13px",
    color: "#64748b",
  },

  closeButton: {
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#94a3b8",
  },

  form: {
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  avatarSection: {
    display: "flex",
    alignItems: "center",
    gap: "22px",
  },

  avatarWrap: {
    position: "relative",
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#4f46e5",
    cursor: "pointer",
    overflow: "hidden",
    flexShrink: 0,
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
    fontSize: "28px",
    color: "#fff",
    fontWeight: 600,
  },

  avatarOverlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "0.2s",
  },

  overlayText: {
    color: "#fff",
    fontSize: "11px",
    marginTop: "2px",
  },

  avatarMeta: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
  },

  avatarLabel: {
    fontSize: "14px",
    fontWeight: 600,
  },

  avatarHint: {
    fontSize: "12px",
    color: "#94a3b8",
  },

  removeBtn: {
    border: "none",
    background: "none",
    color: "#ef4444",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "12px",
    padding: 0,
    marginTop: "4px",
  },

  errorText: {
    margin: 0,
    color: "#ef4444",
    fontSize: "12px",
  },

  divider: {
    height: "1px",
    background: "#f1f5f9",
  },

  fieldGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
  },

  label: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    fontSize: "13px",
    fontWeight: 500,
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
    outline: "none",
  },

  footer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    paddingTop: "20px",
    borderTop: "1px solid #f1f5f9",
  },

  cancelBtn: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    background: "#fff",
    cursor: "pointer",
  },

  saveBtn: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },

  cropperOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    zIndex: 1100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  cropperModal: {
    width: "400px",
    background: "#fff",
    borderRadius: "16px",
    padding: "24px",
    textAlign: "center",
  },

  cropperTitle: {
    margin: "0 0 16px",
  },

  cropperContainer: {
    position: "relative",
    width: "100%",
    height: "300px",
    background: "#333",
    borderRadius: "8px",
    marginBottom: "16px",
  },

  rangeInput: {
    width: "100%",
    marginBottom: "20px",
  },

  cropperActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
};