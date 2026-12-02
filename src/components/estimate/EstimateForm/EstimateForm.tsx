"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  Upload,
  X,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";

import styles from "./EstimateForm.module.scss";

const MAX_PHOTOS = 5;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const services = [
  "Auto Body Repair",
  "Paint Correction",
  "Other / Not Sure",
];

const steps = [
  {
    number: "01",
    title: "Review",
    description:
      "We'll review your vehicle details and the work you're requesting.",
  },
  {
    number: "02",
    title: "Follow Up",
    description:
      "We'll reach out to discuss your vehicle and answer any questions.",
  },
  {
    number: "03",
    title: "Next Steps",
    description:
      "We'll help you determine the best way to move forward.",
  },
];

interface Photo {
  id: string;
  file: File;
  preview: string;
}

interface FormSectionProps {
  number: string;
  title: string;
  children: ReactNode;
}

function FormSection({
  number,
  title,
  children,
}: FormSectionProps) {
  return (
    <fieldset className={styles.formSection}>
      <legend className={styles.sectionHeading}>
        <span
          className={styles.sectionNumber}
          aria-hidden="true"
        >
          {number}
        </span>

        <span className={styles.sectionTitle}>
          {title}
        </span>
      </legend>

      <div className={styles.sectionContent}>
        {children}
      </div>
    </fieldset>
  );
}

export default function EstimateForm() {
  const formId = useId();

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [contactMethod, setContactMethod] =
    useState("phone");
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const photosRef = useRef<Photo[]>([]);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      photosRef.current.forEach((photo) => {
        URL.revokeObjectURL(photo.preview);
      });
    };
  }, []);

  useEffect(() => {
    if (submitted) {
      successRef.current?.focus();
    }
  }, [submitted]);

  const updatePhotos = (nextPhotos: Photo[]) => {
    photosRef.current = nextPhotos;
    setPhotos(nextPhotos);
  };

  const addPhotos = (files: File[]) => {
    setPhotoError("");

    const errors: string[] = [];
    const nextPhotos = [...photosRef.current];

    files.forEach((file) => {
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        errors.push(
          `${file.name}: Please choose a JPG, PNG or WebP image.`
        );
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        errors.push(
          `${file.name}: Images must be 10 MB or smaller.`
        );
        return;
      }

      const isDuplicate = nextPhotos.some(
        (photo) =>
          photo.file.name === file.name &&
          photo.file.size === file.size &&
          photo.file.lastModified === file.lastModified
      );

      if (isDuplicate) {
        return;
      }

      if (nextPhotos.length >= MAX_PHOTOS) {
        errors.push(
          `You can upload a maximum of ${MAX_PHOTOS} photos.`
        );
        return;
      }

      nextPhotos.push({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
      });
    });

    updatePhotos(nextPhotos);

    setPhotoError(
      [...new Set(errors)].join(" ")
    );
  };

  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files) {
      addPhotos(Array.from(event.target.files));
    }

    event.target.value = "";
  };

  const handleDrop = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);

    addPhotos(Array.from(event.dataTransfer.files));
  };

  const removePhoto = (id: string) => {
    const photo = photosRef.current.find(
      (item) => item.id === id
    );

    if (photo) {
      URL.revokeObjectURL(photo.preview);
    }

    updatePhotos(
      photosRef.current.filter(
        (item) => item.id !== id
      )
    );

    setPhotoError("");
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Demo only.
    // No customer information or photos are transmitted.

    setSubmitted(true);
  };

  const resetForm = () => {
    photosRef.current.forEach((photo) => {
      URL.revokeObjectURL(photo.preview);
    });

    updatePhotos([]);
    setPhotoError("");
    setContactMethod("phone");
    setSubmitted(false);
  };

  return (
    <section
      className={styles.estimate}
      aria-label="Request an estimate"
    >
      <div className={styles.inner}>
        <div className={styles.layout}>
          {/* ================================
              Estimate form
          ================================= */}

          <div className={styles.formPanel}>
            {submitted ? (
              <div
                ref={successRef}
                className={styles.success}
                tabIndex={-1}
              >
                <CheckCircle2
                  size={56}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <h2>Request Complete.</h2>

                <p>
                  You&apos;ve completed the estimate
                  request form.
                </p>

                <p>
                  This is a demonstration of our
                  estimate request experience. Your
                  information and photos have not
                  been sent.
                </p>

                <button
                  type="button"
                  className={styles.submit}
                  onClick={resetForm}
                >
                  Start Another Request
                </button>
              </div>
            ) : (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
              >
                <p className={styles.requiredNote}>
                  Fields marked with an asterisk (*)
                  are required.
                </p>

                {/* ==========================
                    01 — Your Vehicle
                =========================== */}

                <FormSection
                  number="01"
                  title="Your Vehicle"
                >
                  <div className={styles.vehicleGrid}>
                    <div className={styles.field}>
                      <label htmlFor={`${formId}-year`}>
                        Year *
                      </label>

                      <input
                        id={`${formId}-year`}
                        name="year"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]{4}"
                        maxLength={4}
                        placeholder="e.g. 2022"
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor={`${formId}-make`}>
                        Make *
                      </label>

                      <input
                        id={`${formId}-make`}
                        name="make"
                        type="text"
                        placeholder="e.g. Chevrolet"
                        maxLength={80}
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor={`${formId}-model`}>
                        Model *
                      </label>

                      <input
                        id={`${formId}-model`}
                        name="model"
                        type="text"
                        placeholder="e.g. Silverado"
                        maxLength={80}
                        required
                      />
                    </div>
                  </div>
                </FormSection>

                {/* ==========================
                    02 — Your Service
                =========================== */}

                <FormSection
                  number="02"
                  title="Your Service"
                >
                  <fieldset
                    className={styles.serviceFieldset}
                  >
                    <legend className={styles.label}>
                      What can we help you with? *
                    </legend>

                    <div className={styles.serviceGrid}>
                      {services.map((service) => (
                        <label
                          key={service}
                          className={styles.serviceOption}
                        >
                          <input
                            type="radio"
                            name="service"
                            value={service}
                            required
                          />

                          <span>{service}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className={styles.field}>
                    <label
                      htmlFor={`${formId}-description`}
                    >
                      Tell us about the work you need *
                    </label>

                    <textarea
                      id={`${formId}-description`}
                      name="description"
                      rows={5}
                      maxLength={3000}
                      placeholder="Describe the damage, paint condition or work you're looking to have done..."
                      required
                    />
                  </div>
                </FormSection>

                {/* ==========================
                    03 — Vehicle Photos
                =========================== */}

                <FormSection
                  number="03"
                  title="Vehicle Photos"
                >
                  <p className={styles.helperText}>
                    Photos can help us better understand
                    your vehicle&apos;s condition.
                    Include any areas of damage or
                    concern, if available.
                  </p>

                  <div
                    className={`${styles.uploadArea} ${
                      isDragging
                        ? styles.dragging
                        : ""
                    }`}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={(event) => {
                      if (
                        !event.currentTarget.contains(
                          event.relatedTarget as Node
                        )
                      ) {
                        setIsDragging(false);
                      }
                    }}
                    onDrop={handleDrop}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      name="photos"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      hidden
                    />

                    <button
                      type="button"
                      className={styles.uploadButton}
                      onClick={() =>
                        fileInputRef.current?.click()
                      }
                      disabled={
                        photos.length >= MAX_PHOTOS
                      }
                      aria-describedby={`${formId}-photo-help`}
                    >
                      <Upload
                        size={30}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                      <span
                        className={styles.uploadTitle}
                      >
                        {photos.length >= MAX_PHOTOS
                          ? "Maximum photos added"
                          : "Choose or drop your photos"}
                      </span>

                      <span
                        id={`${formId}-photo-help`}
                        className={styles.uploadHint}
                      >
                        Optional · JPG, PNG or WebP
                        <br />
                        Up to 5 photos, 10 MB each
                      </span>
                    </button>
                  </div>

                  {photoError && (
                    <p
                      className={styles.error}
                      role="alert"
                    >
                      {photoError}
                    </p>
                  )}

                  {photos.length > 0 && (
                    <div className={styles.photoList}>
                      <p
                        className={styles.photoCount}
                        aria-live="polite"
                      >
                        {photos.length} of {MAX_PHOTOS}{" "}
                        photos added
                      </p>

                      <div className={styles.photoGrid}>
                        {photos.map((photo) => (
                          <div
                            key={photo.id}
                            className={styles.photo}
                          >
                            {/* Local blob URL preview */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo.preview}
                              alt={`Preview of ${photo.file.name}`}
                            />

                            <button
                              type="button"
                              className={
                                styles.removePhoto
                              }
                              onClick={() =>
                                removePhoto(photo.id)
                              }
                              aria-label={`Remove ${photo.file.name}`}
                            >
                              <X
                                size={16}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </FormSection>

                {/* ==========================
                    04 — Your Information
                =========================== */}

                <FormSection
                  number="04"
                  title="Your Information"
                >
                  <div className={styles.contactGrid}>
                    <div className={styles.field}>
                      <label htmlFor={`${formId}-name`}>
                        Full Name *
                      </label>

                      <input
                        id={`${formId}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="First and last name"
                        maxLength={120}
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor={`${formId}-phone`}>
                        Phone Number
                        {contactMethod === "phone"
                          ? " *"
                          : ""}
                      </label>

                      <input
                        id={`${formId}-phone`}
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(555) 123-4567"
                        required={
                          contactMethod === "phone"
                        }
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor={`${formId}-email`}>
                        Email Address
                        {contactMethod === "email"
                          ? " *"
                          : ""}
                      </label>

                      <input
                        id={`${formId}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        required={
                          contactMethod === "email"
                        }
                      />
                    </div>

                    <div className={styles.field}>
                      <label
                        htmlFor={`${formId}-contact-method`}
                      >
                        Preferred Contact Method *
                      </label>

                      <select
                        id={`${formId}-contact-method`}
                        name="contactMethod"
                        value={contactMethod}
                        onChange={(event) =>
                          setContactMethod(
                            event.target.value
                          )
                        }
                        required
                      >
                        <option value="phone">
                          Phone Call
                        </option>

                        <option value="email">
                          Email
                        </option>
                      </select>
                    </div>
                  </div>
                </FormSection>

                <div className={styles.formFooter}>
                  <button
                    type="submit"
                    className={styles.submit}
                  >
                    Request an Estimate
                  </button>

                  <p className={styles.disclaimer}>
                    Submitting a request does not
                    authorize repairs or guarantee a
                    final estimate. Additional
                    inspection may be necessary.
                  </p>

                  <p className={styles.demoNote}>
                    Demo only — no information will
                    be transmitted.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* ================================
              Supporting sidebar
          ================================= */}

          <aside
            className={styles.sidebar}
            aria-label="Estimate process and shop information"
          >
            <div className={styles.sidebarContent}>
              <div className={styles.expectations}>
                <h2 className={styles.sidebarTitle}>
                  What to Expect.
                </h2>

                <p className={styles.sidebarIntro}>
                  A straightforward process from your
                  first conversation to the next steps.
                </p>

                <ol className={styles.steps}>
                  {steps.map((step) => (
                    <li
                      key={step.number}
                      className={styles.step}
                    >
                      <span
                        className={styles.stepNumber}
                        aria-hidden="true"
                      >
                        {step.number}
                      </span>

                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.contactBlock}>
                <div className={styles.contactHeading}>
                  <Phone
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <h3>Give Us a Call.</h3>
                </div>

                <p>
                  Prefer to talk to someone directly?
                  We&apos;re happy to help.
                </p>

                <a
                  href="tel:+15704239369"
                  className={styles.phone}
                >
                  (570) 423-9369
                </a>
              </div>

              <div className={styles.contactBlock}>
                <div className={styles.contactHeading}>
                  <MapPin
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <h3>Visit Our Shop.</h3>
                </div>

                <address>
                  109 New Street
                  <br />
                  Athens, PA 18810
                </address>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=109+New+Street+Athens+PA+18810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directions}
                >
                  Get Directions
                  <span className={styles.srOnly}>
                    {" "}(opens in a new tab)
                  </span>
                </a>
              </div>

              <div className={styles.contactBlock}>
                <div className={styles.contactHeading}>
                  <Clock
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <h3>Shop Hours.</h3>
                </div>

                <dl className={styles.hours}>
                  <div>
                    <dt>Monday – Friday</dt>
                    <dd>8:00 AM – 5:00 PM</dd>
                  </div>

                  <div>
                    <dt>Saturday &amp; Sunday</dt>
                    <dd>Closed</dd>
                  </div>
                </dl>
              </div>

              <div
                className={styles.stripes}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}