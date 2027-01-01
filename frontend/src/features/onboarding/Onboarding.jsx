
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UserRound,
  MapPin,
  Sprout,
  Languages,
  Settings,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

import './Onboarding.css';

// Available crops
const cropOptions = [
  'Rice',
  'Wheat',
  'Cotton',
  'Maize',
  'Sugarcane',
  'Chilli',
  'Turmeric',
  'Pulses',
  'Groundnut',
  'Vegetables',
  'Fruits',
  'Other',
];

// Onboarding steps
const steps = [
  { title: 'Personal Details', icon: UserRound },
  { title: 'Farm Location', icon: MapPin },
  { title: 'Farm Details', icon: Sprout },
  { title: 'Languages', icon: Languages },
  { title: 'Preferences', icon: Settings },
];

function Onboarding() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    village: '',
    district: '',
    state: '',
    pincode: '',
    landArea: '',
    landUnit: 'Acres',
    crops: [],
    soilType: '',
    irrigation: '',
    displayLanguage: 'en',
    voiceInputLanguage: 'te',
    voiceOutputLanguage: 'te',
    theme: 'light',
    textSize: 'medium',
    voiceEnabled: true,
    notifications: true,
  });

  // Update form fields
  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: '',
    }));
  };

  // Move to next step
  const nextStep = () => {
    if (!validateStep()) return;

    setCurrentStep((previous) =>
      Math.min(previous + 1, steps.length - 1)
    );
  };

  // Move to previous step
  const previousStep = () => {
    setCurrentStep((previous) =>
      Math.max(previous - 1, 0)
    );
  };

  // Save onboarding information
  const finishOnboarding = async () => {
    if (!validateStep()) return;

    const token = sessionStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setSaving(true);
      setSubmitError('');

      const response = await fetch(
        'http://localhost:5000/api/auth/profile',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),

            location: {
              village: formData.village.trim(),
              district: formData.district.trim(),
              state: formData.state.trim(),
              pinCode: formData.pincode.trim(),
            },

            farm: {
              landArea: Number(formData.landArea),
              landUnit: formData.landUnit,
              soilType: formData.soilType,
              irrigationType: formData.irrigation,
              crops: formData.crops,
            },

            preferences: {
              displayLanguage: formData.displayLanguage,
              voiceInputLanguage: formData.voiceInputLanguage,
              spokenResponseLanguage: formData.voiceOutputLanguage,
              theme: formData.theme,
              textSize: formData.textSize,
              voiceEnabled: formData.voiceEnabled,
              notificationsEnabled: formData.notifications,
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to save your profile.'
        );
      }

      sessionStorage.setItem(
        'farmer',
        JSON.stringify({
          ...data.farmer,
          onboardingCompleted: true,
        })
      );

      navigate('/dashboard', { replace: true });

    } catch (error) {
      setSubmitError(
        error.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Validate current step
  const validateStep = () => {
    const newErrors = {};

    // Personal Details
    if (currentStep === 0) {
      if (!formData.name.trim()) {
        newErrors.name = 'Please enter your full name.';
      }

      if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
        newErrors.phone =
          'Enter a valid 10-digit Indian mobile number.';
      }
    }

    // Farm Location
    if (currentStep === 1) {
      if (!formData.village.trim()) {
        newErrors.village = 'Please enter your village or town.';
      }

      if (!formData.district.trim()) {
        newErrors.district = 'Please enter your district.';
      }

      if (!formData.state.trim()) {
        newErrors.state = 'Please enter your state.';
      }

      if (!/^\d{6}$/.test(formData.pincode.trim())) {
        newErrors.pincode = 'Enter a valid 6-digit PIN code.';
      }
    }

    // Farm Details
    if (currentStep === 2) {
      if (!formData.landArea || Number(formData.landArea) <= 0) {
        newErrors.landArea = 'Please enter a valid land area.';
      }

      if (formData.crops.length === 0) {
        newErrors.crops = 'Please select at least one crop.';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="onboarding-page">

      {/* Header */}
      <header className="onboarding-header">
        <div className="onboarding-brand">
          <Sprout size={25} />
          <span>KisanConnect</span>
        </div>

        <span className="onboarding-counter">
          Step {currentStep + 1} of {steps.length}
        </span>
      </header>

      <main className="onboarding-container">

        {/* Introduction */}
        <div className="onboarding-intro">
          <p>LET'S SET UP YOUR FARMER PROFILE</p>
          <h1>Welcome to KisanConnect</h1>
          <span>
            Tell us a little about yourself and your farm.
            We'll personalize your farming experience.
          </span>
        </div>

        {/* Progress Bar */}
        <div className="onboarding-progress">
          <div
            className="onboarding-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Steps */}
        <div className="onboarding-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className={`onboarding-step ${
                  index === currentStep ? 'active' : ''
                } ${index < currentStep ? 'completed' : ''}`}
              >
                <div className="onboarding-step-icon">
                  <Icon size={19} />
                </div>

                <span>{step.title}</span>
              </div>
            );
          })}
        </div>

        {/* Form Card */}
        <section className="onboarding-form-card">

          <div className="onboarding-form-heading">
            <h2>{steps[currentStep].title}</h2>

            <p>
              {currentStep === 0 &&
                'Enter your basic personal information.'}

              {currentStep === 1 &&
                'Tell us where your farm is located.'}

              {currentStep === 2 &&
                'Share some details about your agricultural land.'}

              {currentStep === 3 &&
                'Choose the languages you prefer.'}

              {currentStep === 4 &&
                'Personalize how KisanConnect works for you.'}
            </p>
          </div>

          <div className="onboarding-form-content">

            {/* STEP 1: PERSONAL DETAILS */}
            {currentStep === 0 && (
              <div>
                <label htmlFor="farmer-name">Full Name</label>
                <input
                  id="farmer-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) =>
                    updateField('name', e.target.value)
                  }
                />

                {errors.name && (
                  <p className="onboarding-error">
                    {errors.name}
                  </p>
                )}

                <label htmlFor="farmer-phone">Phone Number</label>
                <input
                  id="farmer-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) =>
                    updateField('phone', e.target.value)
                  }
                />

                {errors.phone && (
                  <p className="onboarding-error">
                    {errors.phone}
                  </p>
                )}

                <label htmlFor="farmer-email">
                  Email Address (Optional)
                </label>
                <input
                  id="farmer-email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) =>
                    updateField('email', e.target.value)
                  }
                />
              </div>
            )}

            {/* STEP 2: FARM LOCATION */}
            {currentStep === 1 && (
              <div>
                <label htmlFor="village">Village / Town</label>
                <input
                  id="village"
                  type="text"
                  placeholder="Enter village or town"
                  value={formData.village}
                  onChange={(e) =>
                    updateField('village', e.target.value)
                  }
                />

                {errors.village && (
                  <p className="onboarding-error">
                    {errors.village}
                  </p>
                )}

                <label htmlFor="district">District</label>
                <input
                  id="district"
                  type="text"
                  placeholder="Enter district"
                  value={formData.district}
                  onChange={(e) =>
                    updateField('district', e.target.value)
                  }
                />

                {errors.district && (
                  <p className="onboarding-error">
                    {errors.district}
                  </p>
                )}

                <label htmlFor="state">State</label>
                <input
                  id="state"
                  type="text"
                  placeholder="Enter state"
                  value={formData.state}
                  onChange={(e) =>
                    updateField('state', e.target.value)
                  }
                />

                {errors.state && (
                  <p className="onboarding-error">
                    {errors.state}
                  </p>
                )}

                <label htmlFor="pincode">PIN Code</label>
                <input
                  id="pincode"
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter PIN code"
                  value={formData.pincode}
                  onChange={(e) =>
                    updateField('pincode', e.target.value)
                  }
                />

                {errors.pincode && (
                  <p className="onboarding-error">
                    {errors.pincode}
                  </p>
                )}
              </div>
            )}

            {/* STEP 3: FARM DETAILS */}
            {currentStep === 2 && (
              <div>
                <label htmlFor="land-area">Land Area</label>
                <input
                  id="land-area"
                  type="number"
                  min="0"
                  placeholder="Enter land area"
                  value={formData.landArea}
                  onChange={(e) =>
                    updateField('landArea', e.target.value)
                  }
                />

                {errors.landArea && (
                  <p className="onboarding-error">
                    {errors.landArea}
                  </p>
                )}

                <label htmlFor="land-unit">
                  Measurement Unit
                </label>
                <select
                  id="land-unit"
                  value={formData.landUnit}
                  onChange={(e) =>
                    updateField('landUnit', e.target.value)
                  }
                >
                  <option>Acres</option>
                  <option>Hectares</option>
                  <option>Guntas</option>
                </select>

                <label htmlFor="soil-type">Soil Type</label>
                <select
                  id="soil-type"
                  value={formData.soilType}
                  onChange={(e) =>
                    updateField('soilType', e.target.value)
                  }
                >
                  <option value="">Select soil type</option>
                  <option>Black Soil</option>
                  <option>Red Soil</option>
                  <option>Alluvial Soil</option>
                  <option>Laterite Soil</option>
                  <option>Sandy Soil</option>
                  <option>Other / Not Sure</option>
                </select>

                <label htmlFor="irrigation">
                  Irrigation Method
                </label>
                <select
                  id="irrigation"
                  value={formData.irrigation}
                  onChange={(e) =>
                    updateField('irrigation', e.target.value)
                  }
                >
                  <option value="">Select irrigation method</option>
                  <option>Rain-fed</option>
                  <option>Borewell</option>
                  <option>Canal</option>
                  <option>Drip Irrigation</option>
                  <option>Sprinkler</option>
                  <option>Other</option>
                </select>

                <label>What crops do you grow?</label>

                <div className="crop-selection-grid">
                  {cropOptions.map((crop) => (
                    <label
                      className="onboarding-checkbox"
                      key={crop}
                    >
                      <input
                        type="checkbox"
                        checked={formData.crops.includes(crop)}
                        onChange={(e) =>
                          updateField(
                            'crops',
                            e.target.checked
                              ? [...formData.crops, crop]
                              : formData.crops.filter(
                                  (item) => item !== crop
                                )
                          )
                        }
                      />

                      {crop}
                    </label>
                  ))}
                </div>

                {errors.crops && (
                  <p className="onboarding-error">
                    {errors.crops}
                  </p>
                )}
              </div>
            )}

            {/* STEP 4: LANGUAGES */}
            {currentStep === 3 && (
              <div>
                <label htmlFor="display-language">
                  Display Language
                </label>
                <select
                  id="display-language"
                  value={formData.displayLanguage}
                  onChange={(e) =>
                    updateField('displayLanguage', e.target.value)
                  }
                >
                  <option value="te">Telugu</option>
                  <option value="hi">Hindi</option>
                  <option value="pa">Punjabi</option>
                  <option value="en">English</option>
                </select>

                <label htmlFor="voice-input-language">
                  Voice Input Language
                </label>
                <select
                  id="voice-input-language"
                  value={formData.voiceInputLanguage}
                  onChange={(e) =>
                    updateField('voiceInputLanguage', e.target.value)
                  }
                >
                  <option value="te">Telugu</option>
                  <option value="hi">Hindi</option>
                  <option value="pa">Punjabi</option>
                  <option value="en">English</option>
                </select>

                <label htmlFor="voice-output-language">
                  Spoken Response Language
                </label>
                <select
                  id="voice-output-language"
                  value={formData.voiceOutputLanguage}
                  onChange={(e) =>
                    updateField('voiceOutputLanguage', e.target.value)
                  }
                >
                  <option value="te">Telugu</option>
                  <option value="hi">Hindi</option>
                  <option value="pa">Punjabi</option>
                  <option value="en">English</option>
                </select>
              </div>
            )}

            {/* STEP 5: PREFERENCES */}
            {currentStep === 4 && (
              <div>
                <label htmlFor="theme">Display Theme</label>
                <select
                  id="theme"
                  value={formData.theme}
                  onChange={(e) =>
                    updateField('theme', e.target.value)
                  }
                >
                  <option value="light">Light Mode</option>
                  <option value="dark">Dark Mode</option>
                </select>

                <label htmlFor="text-size">Text Size</label>
                <select
                  id="text-size"
                  value={formData.textSize}
                  onChange={(e) =>
                    updateField('textSize', e.target.value)
                  }
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>

                <label className="onboarding-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.voiceEnabled}
                    onChange={(e) =>
                      updateField('voiceEnabled', e.target.checked)
                    }
                  />
                  Enable spoken responses
                </label>

                <label className="onboarding-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.notifications}
                    onChange={(e) =>
                      updateField('notifications', e.target.checked)
                    }
                  />
                  Receive farming notifications
                </label>
              </div>
            )}
          </div>

          {/* NAVIGATION BUTTONS */}
          <div className="onboarding-actions">
            <button
              type="button"
              className="onboarding-back"
              onClick={previousStep}
              disabled={currentStep === 0 || saving}
            >
              <ChevronLeft size={18} />
              Back
            </button>

            {currentStep === steps.length - 1 ? (
              <button
                type="button"
                className="onboarding-next"
                onClick={finishOnboarding}
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Finish Setup'}
                {!saving && <ChevronRight size={18} />}
              </button>
            ) : (
              <button
                type="button"
                className="onboarding-next"
                onClick={nextStep}
                disabled={saving}
              >
                Next
                <ChevronRight size={18} />
              </button>
            )}
          </div>

          {submitError && (
            <p className="onboarding-error" role="alert">
              {submitError}
            </p>
          )}

        </section>
      </main>
    </div>
  );
}

export default Onboarding;
