import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ComparePage from './pages/ComparePage'
import HomePage from './pages/HomePage'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import CampusLocationMap, { type CampusCoordinates } from './components/CampusLocationMap'
import './App.css'
import Search from './pages/Search'
import Review from './pages/Review'

const campusCenter: CampusCoordinates = { lat: 5.6502, lng: -0.1869 }

const categories = [
  'Food & Drinks',
  'Fashion & Clothing',
  'Electronics',
  'Beauty & Personal Care',
  'Health & Wellness',
  'Books & Stationery',
  'Services',
  'Other',
]

const zones = [
  'Central Campus',
  'North Campus',
  'South Campus',
  'East Campus',
  'West Campus',
  'Off-campus',
  'Other',
]

interface BusinessDraft {
  businessName: string
  category: string
  description: string
  image: File | null
  campusLocation: string
  zone: string
  coordinates: CampusCoordinates
  contactName: string
  contactNumber: string
  contactEmail: string
  openingHours: string
  closingHours: string
}

function BackButton({ className = '' }: { className?: string }) {
  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back()
    } else {
      window.location.assign('/')
    }
  }

  return (
    <button className={`back-button ${className}`} type="button" onClick={goBack}>
      <svg aria-hidden="true" viewBox="0 0 20 20">
        <path d="M12.5 4.5 7 10l5.5 5.5" />
      </svg>
      Back
    </button>
  )
}

function SectionHeading({
  number,
  title,
  icon,
}: {
  number: string
  title: string
  icon: 'store' | 'pin' | 'clock'
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2>{title}</h2>
      <svg className="section-icon" aria-hidden="true" viewBox="0 0 24 24">
        {icon === 'store' && (
          <>
            <path d="M4 10v10h16V10M3 10l2-6h14l2 6" />
            <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-6h6v6" />
          </>
        )}
        {icon === 'pin' && (
          <>
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </>
        )}
        {icon === 'clock' && (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </>
        )}
      </svg>
    </div>
  )
}

function AddCampusBusinessPage() {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState('')
  const [imageError, setImageError] = useState('')
  const [selectedLocation, setSelectedLocation] = useState<CampusCoordinates | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [draft, setDraft] = useState<BusinessDraft | null>(null)
  const [imageInputKey, setImageInputKey] = useState(0)
  const imageInput = useRef<HTMLInputElement>(null)
  const imagePreviewUrl = useRef<string | null>(null)

  useEffect(() => {
    const defaultTitle = document.title
    document.title = 'Add Campus Business | CampusFind'

    return () => {
      document.title = defaultTitle
    }
  }, [])

  useEffect(() => () => {
    if (imagePreviewUrl.current) URL.revokeObjectURL(imagePreviewUrl.current)
  }, [])

  const updateForm = (event: ChangeEvent<HTMLFormElement>) => {
    const target = event.target
    if (
      !(target instanceof HTMLInputElement) &&
      !(target instanceof HTMLSelectElement) &&
      !(target instanceof HTMLTextAreaElement)
    ) return
    const field = target.name
    if (field) {
      setErrors((current) => {
        if (!(field in current)) return current
        const next = { ...current }
        delete next[field]
        return next
      })
    }
    setDraft(null)
  }

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
      setImageError('Choose a JPG, PNG, WebP or GIF image.')
      event.target.value = ''
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError('The image must be smaller than 5 MB.')
      event.target.value = ''
      return
    }

    setImageError('')
    if (imagePreviewUrl.current) URL.revokeObjectURL(imagePreviewUrl.current)
    imagePreviewUrl.current = URL.createObjectURL(file)
    setImagePreview(imagePreviewUrl.current)
    setImageFile(file)
    setDraft(null)
  }

  const removeImage = () => {
    if (imagePreviewUrl.current) URL.revokeObjectURL(imagePreviewUrl.current)
    imagePreviewUrl.current = null
    setImagePreview('')
    setImageFile(null)
    setImageError('')
    setImageInputKey((key) => key + 1)
  }

  const validate = (form: HTMLFormElement) => {
    const values = new FormData(form)
    const nextErrors: Record<string, string> = {}
    const businessName = String(values.get('businessName') ?? '').trim()
    const category = String(values.get('category') ?? '')
    const description = String(values.get('description') ?? '').trim()
    const campusLocation = String(values.get('campusLocation') ?? '').trim()
    const zone = String(values.get('zone') ?? '')
    const contactName = String(values.get('contactName') ?? '').trim()
    const contactNumber = String(values.get('contactNumber') ?? '').trim()
    const contactEmail = String(values.get('contactEmail') ?? '').trim()
    const openingHours = String(values.get('openingHours') ?? '')
    const closingHours = String(values.get('closingHours') ?? '')

    if (!businessName) nextErrors.businessName = 'Enter a business name.'
    if (!category) nextErrors.category = 'Choose a business category.'
    if (description.length < 30) {
      nextErrors.description = 'Add a description of at least 30 characters.'
    }
    if (!campusLocation) nextErrors.campusLocation = 'Enter a nearby landmark or location.'
    if (!zone) nextErrors.zone = 'Choose a campus zone.'
    if (!selectedLocation) nextErrors.location = 'Select the business location on the map.'
    if (!contactName) nextErrors.contactName = 'Enter a contact name.'
    const contactDigits = contactNumber.replace(/\D/g, '')
    if (
      !/^\+?[\d\s()-]{7,20}$/.test(contactNumber) ||
      contactDigits.length < 7 ||
      contactDigits.length > 15
    ) {
      nextErrors.contactNumber = 'Enter a valid contact number.'
    }
    if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      nextErrors.contactEmail = 'Enter a valid email address.'
    }
    if (!openingHours) nextErrors.openingHours = 'Choose an opening time.'
    if (!closingHours) nextErrors.closingHours = 'Choose a closing time.'
    if (openingHours && closingHours && closingHours <= openingHours) {
      nextErrors.closingHours = 'Closing time must be later than opening time.'
    }

    return { nextErrors, values }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const { nextErrors, values } = validate(form)
    setErrors(nextErrors)
    setDraft(null)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = form.querySelector<HTMLElement>(
        `[name="${Object.keys(nextErrors)[0]}"]`,
      )
      firstInvalidField?.focus()
      return
    }

    if (!selectedLocation) return

    setDraft({
      businessName: String(values.get('businessName') ?? '').trim(),
      category: String(values.get('category') ?? ''),
      description: String(values.get('description') ?? '').trim(),
      image: imageFile,
      campusLocation: String(values.get('campusLocation') ?? '').trim(),
      zone: String(values.get('zone') ?? ''),
      coordinates: selectedLocation,
      contactName: String(values.get('contactName') ?? '').trim(),
      contactNumber: String(values.get('contactNumber') ?? '').trim(),
      contactEmail: String(values.get('contactEmail') ?? '').trim(),
      openingHours: String(values.get('openingHours') ?? ''),
      closingHours: String(values.get('closingHours') ?? ''),
    })
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="CampusFind home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" />
              <circle cx="12" cy="9" r="2.4" />
            </svg>
          </span>
          <span>Campus<span>Find</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#business-details">Explore</a>
          <a href="#campus-location">Campus map</a>
          <a href="#campus-hours">For businesses</a>
        </nav>
        <a className="header-action" href="#business-details">Add a business</a>
      </header>

      <main className="page-content">
        <div className="page-intro">
          <BackButton className="intro-back" />
          <div className="intro-copy">
            <span className="eyebrow">GROW WITH CAMPUSFIND</span>
            <h1>Add Campus Business</h1>
            <p>Add a new business to help students discover services around campus.</p>
          </div>
          <div className="progress-note" aria-label="Three steps">
            <span className="progress-dot active" />
            <span className="progress-line" />
            <span className="progress-dot" />
            <span className="progress-line" />
            <span className="progress-dot" />
            <span className="progress-label">3 quick steps</span>
          </div>
        </div>

        <form className="business-form" noValidate onChange={updateForm} onSubmit={handleSubmit}>
          <section className="form-section" id="business-details">
            <SectionHeading number="01" title="Business Details" icon="store" />
            <div className="section-card business-details-card">
              <div className="details-fields">
                <div className="field">
                  <label htmlFor="businessName">Business name <span>*</span></label>
                  <input
                    autoComplete="organization"
                    id="businessName"
                    name="businessName"
                    placeholder="e.g. Ama's Kitchen"
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                  />
                  {errors.businessName && <small id="businessName-error" className="field-error">{errors.businessName}</small>}
                </div>
                <div className="field">
                  <label htmlFor="category">Category <span>*</span></label>
                  <select
                    defaultValue=""
                    id="category"
                    name="category"
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? 'category-error' : undefined}
                  >
                    <option value="" disabled>Select a category</option>
                    {categories.map((category) => <option key={category}>{category}</option>)}
                  </select>
                  {errors.category && <small id="category-error" className="field-error">{errors.category}</small>}
                </div>
                <div className="field">
                  <label htmlFor="description">Business description <span>*</span></label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Tell students what you offer and what makes your business special..."
                    rows={4}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'description-error' : 'description-hint'}
                  />
                  {errors.description
                    ? <small id="description-error" className="field-error">{errors.description}</small>
                    : <small id="description-hint" className="field-hint">At least 30 characters. Be helpful and specific.</small>}
                </div>
              </div>
              <div className="image-column">
                <label className="field-label" htmlFor="businessImage">Business image</label>
                <div className={`image-upload${imagePreview ? ' has-image' : ''}`}>
                  <input
                    key={imageInputKey}
                    ref={imageInput}
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="visually-hidden"
                    id="businessImage"
                    name="businessImage"
                    onChange={handleImageChange}
                    type="file"
                  />
                  <label className="upload-target" htmlFor="businessImage">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview of the selected business" />
                    ) : (
                      <>
                        <span className="upload-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 16.5v3h16v-3" /></svg>
                        </span>
                        <strong>Upload a business photo</strong>
                        <span>or click to browse your device</span>
                        <span className="upload-file-types">JPG, PNG, WebP or GIF · up to 5 MB</span>
                      </>
                    )}
                  </label>
                  {imagePreview && (
                    <div className="image-actions">
                      <button type="button" onClick={() => imageInput.current?.click()}>Replace photo</button>
                      <button type="button" onClick={removeImage}>Remove</button>
                    </div>
                  )}
                </div>
                {imageError && <small className="field-error">{imageError}</small>}
              </div>
            </div>
          </section>

          <section className="form-section" id="campus-location">
            <SectionHeading number="02" title="Location & Campus Zone" icon="pin" />
            <div className="section-card location-card">
              <div className="location-fields">
                <div className="field">
                  <label htmlFor="campusLocation">Campus location / landmark <span>*</span></label>
                  <input
                    id="campusLocation"
                    name="campusLocation"
                    placeholder="e.g. Near the main library"
                    aria-invalid={Boolean(errors.campusLocation)}
                    aria-describedby={errors.campusLocation ? 'campusLocation-error' : undefined}
                  />
                  {errors.campusLocation && <small id="campusLocation-error" className="field-error">{errors.campusLocation}</small>}
                </div>
                <div className="field">
                  <label htmlFor="zone">Department / zone <span>*</span></label>
                  <select
                    defaultValue=""
                    id="zone"
                    name="zone"
                    aria-invalid={Boolean(errors.zone)}
                    aria-describedby={errors.zone ? 'zone-error' : undefined}
                  >
                    <option value="" disabled>Select a campus zone</option>
                    {zones.map((zone) => <option key={zone}>{zone}</option>)}
                  </select>
                  {errors.zone && <small id="zone-error" className="field-error">{errors.zone}</small>}
                </div>
              </div>
              <div className="map-heading">
                <div>
                  <h3>Pin your business on the map</h3>
                  <p>Search for a place or click the map to set your exact location.</p>
                </div>
                <span className="map-live-indicator"><i /> Interactive map</span>
              </div>
              <CampusLocationMap
                initialCenter={campusCenter}
                onLocationChange={(coordinates) => {
                  setSelectedLocation(coordinates)
                  setErrors((current) => {
                    if (!current.location) return current
                    const next = { ...current }
                    delete next.location
                    return next
                  })
                  setDraft(null)
                }}
                value={selectedLocation}
              />
              {errors.location && <small className="field-error map-error">{errors.location}</small>}
              <div className="coordinate-readout" aria-live="polite">
                <span className={`coordinate-status${selectedLocation ? ' is-set' : ''}`}>
                  <i />
                  {selectedLocation ? 'Location selected' : 'No location selected'}
                </span>
                {selectedLocation ? (
                  <span className="coordinates">
                    Lat <strong>{selectedLocation.lat.toFixed(6)}</strong>
                    <span className="coordinate-divider">·</span>
                    Lng <strong>{selectedLocation.lng.toFixed(6)}</strong>
                  </span>
                ) : (
                  <span className="coordinate-prompt">Click the map to place a pin</span>
                )}
              </div>
            </div>
          </section>

          <section className="form-section" id="campus-hours">
            <SectionHeading number="03" title="Campus Hours and Contact" icon="clock" />
            <div className="section-card contact-card">
              <div className="contact-fields">
                <div className="field">
                  <label htmlFor="contactName">Contact name <span>*</span></label>
                  <input
                    autoComplete="name"
                    id="contactName"
                    name="contactName"
                    placeholder="Name of the person in charge"
                    aria-invalid={Boolean(errors.contactName)}
                    aria-describedby={errors.contactName ? 'contactName-error' : undefined}
                  />
                  {errors.contactName && <small id="contactName-error" className="field-error">{errors.contactName}</small>}
                </div>
                <div className="field">
                  <label htmlFor="contactNumber">Contact number <span>*</span></label>
                  <input
                    autoComplete="tel"
                    id="contactNumber"
                    name="contactNumber"
                    placeholder="+233 20 123 4567"
                    type="tel"
                    aria-invalid={Boolean(errors.contactNumber)}
                    aria-describedby={errors.contactNumber ? 'contactNumber-error' : undefined}
                  />
                  {errors.contactNumber && <small id="contactNumber-error" className="field-error">{errors.contactNumber}</small>}
                </div>
                <div className="field">
                  <label htmlFor="contactEmail">Email address <span className="optional">(optional)</span></label>
                  <input
                    autoComplete="email"
                    id="contactEmail"
                    name="contactEmail"
                    placeholder="hello@yourbusiness.com"
                    type="email"
                    aria-invalid={Boolean(errors.contactEmail)}
                    aria-describedby={errors.contactEmail ? 'contactEmail-error' : undefined}
                  />
                  {errors.contactEmail && <small id="contactEmail-error" className="field-error">{errors.contactEmail}</small>}
                </div>
                <fieldset className="hours-fieldset">
                  <legend>Opening hours <span>*</span></legend>
                  <div className="hours-inputs">
                    <div className="field">
                      <label htmlFor="openingHours">Opens at</label>
                      <input
                        id="openingHours"
                        name="openingHours"
                        type="time"
                        aria-invalid={Boolean(errors.openingHours)}
                        aria-describedby={errors.openingHours ? 'openingHours-error' : undefined}
                      />
                      {errors.openingHours && <small id="openingHours-error" className="field-error">{errors.openingHours}</small>}
                    </div>
                    <span className="hours-separator" aria-hidden="true">to</span>
                    <div className="field">
                      <label htmlFor="closingHours">Closes at</label>
                      <input
                        id="closingHours"
                        name="closingHours"
                        type="time"
                        aria-invalid={Boolean(errors.closingHours)}
                        aria-describedby={errors.closingHours ? 'closingHours-error' : undefined}
                      />
                      {errors.closingHours && <small id="closingHours-error" className="field-error">{errors.closingHours}</small>}
                    </div>
                  </div>
                </fieldset>
              </div>
              <aside className="contact-tip">
                <span className="tip-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" /><circle cx="12" cy="9" r="2.4" /></svg>
                </span>
                <strong>Be easy to find</strong>
                <p>Accurate hours and contact details help students plan a visit and reach you.</p>
                <span className="tip-decoration" aria-hidden="true">✦</span>
              </aside>
            </div>
          </section>

          {draft && (
            <div className="submission-notice" role="status">
              <span className="notice-icon" aria-hidden="true">✓</span>
              <div>
                <strong>Your business details are ready</strong>
                <p>This app does not have a business submission service configured yet. Nothing has been sent or saved. Connect a backend endpoint to submit this draft for verification.</p>
              </div>
            </div>
          )}

          <div className="form-actions">
            <BackButton className="footer-back" />
            <button className="submit-button" type="submit">
              Submit for Verification
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m7.5 4.5 5.5 5.5-5.5 5.5" /></svg>
            </button>
          </div>
        </form>

        <footer className="page-footer">
          <span>Made for campus. Built for community.</span>
          <span>© CampusFind</span>
        </footer>
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-business" element={<AddCampusBusinessPage />} />
        <Route path="/compare" element={<ComparePage />} />

        {/* Our assigned pages */}
        <Route path="/search" element={<Search />} />
        <Route path="/explore" element={<Search />} />
        <Route path="/favorites" element={<Search />} />
        <Route path="/review" element={<Review />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
