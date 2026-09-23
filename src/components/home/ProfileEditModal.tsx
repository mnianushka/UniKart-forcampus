import { ImagePlus, X } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { fileToDataUrl } from "@/lib/image";
import { saveProfile, type StudentProfile } from "@/lib/profile";

interface ProfileEditModalProps {
  profile: StudentProfile;
  onClose: () => void;
}

const inputClass =
  "w-full rounded-lg border-2 border-ink bg-white px-3 py-2 text-sm font-medium text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-mint";

export function ProfileEditModal({ profile, onClose }: ProfileEditModalProps) {
  const [photo, setPhoto] = useState(profile.photo);
  const [photoError, setPhotoError] = useState("");

  async function handlePhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError("");
    try {
      setPhoto(await fileToDataUrl(file, 400));
    } catch {
      setPhotoError("We couldn't use that picture. Try a JPG or PNG.");
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    saveProfile({
      name: String(form.get("name") ?? "").trim() || profile.name,
      campus: String(form.get("campus") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      photo,
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Edit profile"
    >
      <div
        className="card-raised max-h-[90vh] w-full max-w-md overflow-y-auto bg-white p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold text-ink">Edit Profile</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile form"
            className="grid h-9 w-9 place-items-center rounded-lg border-2 border-ink bg-white shadow-[2px_2px_0_0_var(--color-ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-ink bg-mint text-xl font-extrabold text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
              {photo ? (
                <img src={photo} alt="Profile preview" className="h-full w-full object-cover" />
              ) : (
                (profile.name.trim()[0] ?? "U").toUpperCase()
              )}
            </div>
            <div>
              <label
                htmlFor="profile-photo"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-ink bg-white px-3 py-2 text-sm font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
              >
                <ImagePlus className="h-4 w-4" />
                {photo ? "Change photo" : "Add a photo"}
              </label>
              <input
                id="profile-photo"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handlePhoto}
              />
              {photo && (
                <button
                  type="button"
                  onClick={() => setPhoto("")}
                  className="ml-2 text-xs font-bold text-muted-foreground underline"
                >
                  Remove
                </button>
              )}
              {photoError && (
                <p className="mt-1 text-xs font-semibold text-destructive">{photoError}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="profile-name" className="mb-1 block text-sm font-bold text-ink">
              Name
            </label>
            <input
              id="profile-name"
              name="name"
              required
              defaultValue={profile.name}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="profile-campus" className="mb-1 block text-sm font-bold text-ink">
              Campus / hostel
            </label>
            <input
              id="profile-campus"
              name="campus"
              placeholder="e.g. Hostel B, Main Campus"
              defaultValue={profile.campus}
              className={inputClass}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-email" className="mb-1 block text-sm font-bold text-ink">
                Email
              </label>
              <input
                id="profile-email"
                name="email"
                type="email"
                placeholder="you@campus.edu"
                defaultValue={profile.email}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="profile-phone" className="mb-1 block text-sm font-bold text-ink">
                Phone
              </label>
              <input
                id="profile-phone"
                name="phone"
                placeholder="e.g. 98765 43210"
                defaultValue={profile.phone}
                className={inputClass}
              />
            </div>
          </div>

          <button type="submit" className="btn-primary w-full text-sm">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
