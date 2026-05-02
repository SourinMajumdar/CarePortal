import { create } from "zustand";

interface Profile {
  uid?: string;
  name: string;
  specialization: string;
  phone: string;
  hospital: string;
  experience: string;
  photo: string;
}

interface ProfileState {
  profile: Profile;
  isProfileComplete: boolean;
  saveProfile: (profile: Profile) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: {
    name: "",
    specialization: "",
    phone: "",
    hospital: "",
    experience: "",
    photo: "",
  },

  isProfileComplete: false,

  saveProfile: (profile) =>
    set({
      profile,
      isProfileComplete: true,
    }),
}));