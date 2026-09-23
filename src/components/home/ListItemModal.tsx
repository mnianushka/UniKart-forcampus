import { ImagePlus, X } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { categories } from "@/lib/items";
import { addListing } from "@/lib/listings";
import { fileToDataUrl } from "@/lib/image";

interface ListItemModalProps {
  onClose: () => void;
}

const inputClass =
  "w-full rounded-lg border-2 border-ink bg-white px-3 py-2 text-sm font-medium text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-mint";

export function ListItemModal({ onClose }: ListItemModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");

  async function handlePhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError("");
    try {
      setPhoto(await fileToDataUrl(file));
    } catch {
      setPhotoError("We couldn't use that picture. Try a JPG or PNG.");
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const status = String(form.get("status") ?? "Lend");
    addListing({
      name: String(form.get("name") ?? "").trim(),
      category: String(form.get("category") ?? ""),
      status: status === "Borrow" ? "Borrow" : "Lend",
      duration: String(form.get("duration") ?? "").trim(),
      location: String(form.get("location") ?? "").trim(),
      description: String(form.get("description") ?? "").trim(),
      image: photo,
    });
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="List an item"
    >
      <div
        className="card-raised w-full max-w-md bg-white p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold text-ink">List Something</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="grid h-9 w-9 place-items-center rounded-lg border-2 border-ink bg-white shadow-[2px_2px_0_0_var(--color-ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <p className="text-lg font-extrabold text-ink">Item listed!</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">
              Your item is now visible to students on your campus.
            </p>
            <button type="button" onClick={onClose} className="btn-primary mt-5 text-sm">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div>
              <span className="mb-1 block text-sm font-bold text-ink">Photo</span>
              <div className="flex items-center gap-3">
                <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-ink bg-cream shadow-[2px_2px_0_0_var(--color-ink)]">
                  {photo ? (
                    <img src={photo} alt="Item preview" className="h-full w-full object-cover" />
                  ) : (
                    <ImagePlus className="h-6 w-6 text-ink" />
                  )}
                </div>
                <div className="flex-1">
                  <label
                    htmlFor="item-photo"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-ink bg-white px-3 py-2 text-sm font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
                  >
                    <ImagePlus className="h-4 w-4" />
                    {photo ? "Change photo" : "Add a photo"}
                  </label>
                  <input
                    id="item-photo"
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
            </div>

            <div>
              <label htmlFor="item-name" className="mb-1 block text-sm font-bold text-ink">
                Item name
              </label>
              <input
                id="item-name"
                name="name"
                required
                placeholder="e.g. Scientific Calculator"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="item-category" className="mb-1 block text-sm font-bold text-ink">
                  Category
                </label>
                <select
                  id="item-category"
                  name="category"
                  required
                  className={inputClass}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Pick a category
                  </option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="item-status" className="mb-1 block text-sm font-bold text-ink">
                  Type
                </label>
                <select id="item-status" name="status" className={inputClass} defaultValue="Lend">
                  <option value="Lend">Lend</option>
                  <option value="Borrow">Borrow</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="item-duration" className="mb-1 block text-sm font-bold text-ink">
                  Available for
                </label>
                <input
                  id="item-duration"
                  name="duration"
                  required
                  placeholder="e.g. 1 week"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="item-location" className="mb-1 block text-sm font-bold text-ink">
                  Campus spot
                </label>
                <input
                  id="item-location"
                  name="location"
                  required
                  placeholder="e.g. Hostel B"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="item-description" className="mb-1 block text-sm font-bold text-ink">
                Description
              </label>
              <textarea
                id="item-description"
                name="description"
                rows={3}
                placeholder="Condition, what's included, anything borrowers should know..."
                className={inputClass}
              />
            </div>

            <button type="submit" className="btn-primary w-full text-sm">
              List Item
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
