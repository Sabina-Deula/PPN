import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../../utils/iconMapper';
import { 
  APP_CONFIG, 
  CONTACT_METHODS, 
  DEMO_TYPES,
  ANIMATION_CLASSES 
} from '../../data/appdata';
import { 
  SERVICES, 
  WHY_CHOOSE_US, 
  DEMO_OPTIONS, 
  CONTACT_OPTIONS,
  INITIAL_FORM_STATE 
} from '../../data/maindata';
import { PAGE_TEXTS, REQUEST_DEMO_METADATA } from '../../data/metadata';
import './RequestDemo.css';

const RequestDemo = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  // Update metadata when component mounts
  useEffect(() => {
    document.title = REQUEST_DEMO_METADATA.title;
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Demo request:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData(INITIAL_FORM_STATE);
    }, 3000);
  };

  const getContactMethodText = () => {
    switch(formData.preferredContact) {
      case 'whatsapp': return 'WhatsApp';
      case 'phone': return 'phone call';
      default: return 'email';
    }
  };

  // Success Message View
  if (submitted) {
    return (
      <div className="demo-container">
        <div className="success-wrapper">
          <div className="success-card">
            <div className="success-icon">
              <Icon name="checkCircle" size={64} color="#00D9B5" />
            </div>
            <h2 className="success-title">{PAGE_TEXTS.requestDemo.successTitle}</h2>
            <p className="success-text">
              {PAGE_TEXTS.requestDemo.successText
                .replace('{time}', APP_CONFIG.responseTime)
                .replace('{method}', getContactMethodText())}
            </p>
            <div className="success-contact">
              <p className="success-contact-text">
                {PAGE_TEXTS.requestDemo.immediateHelp}<br/>
                <strong>Call/WhatsApp: {APP_CONFIG.contactPhone}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Form View
  return (
    <div className="demo-container">
            {/* Content */}
      <div className="demo-wrapper relative z-10">
        {/* Header */}
        <header className="demo-header py-12 ">
                      <h1 className="demo-hero-title">{PAGE_TEXTS.requestDemo.heroTitle}</h1>
          <p className="demo-hero-subtitle">{PAGE_TEXTS.requestDemo.heroSubtitle}</p>
        </header>

        {/* Main Content */}
        <div className="demo-grid">
          {/* Left Side - Demo Options */}
          <div className={`demo-options-section ${ANIMATION_CLASSES.slideIn}`}>
            <h2 className="demo-options-title">{PAGE_TEXTS.requestDemo.optionsTitle}</h2>
            
            {/* Demo Type Options */}
            <div className="demo-options">
              {DEMO_OPTIONS.map((option) => {
                const isSelected = formData.demoType === option.type;
                return (
                  <label key={option.type} className="demo-option-card">
                    <input
                      type="radio"
                      name="demoType"
                      value={option.type}
                      checked={isSelected}
                      onChange={handleInputChange}
                      className="demo-radio-input"
                    />
                    <div className={`demo-option-content ${isSelected ? 'selected' : ''}`}>
                      <div className="demo-option-icon">
                        <Icon name={option.icon} size={24} color={isSelected ? '#00D9B5' : '#6B7280'} />
                      </div>
                      <div className="demo-option-text">
                        <h3 className="demo-option-title">{option.title}</h3>
                        <div className={`demo-option-content ${isSelected ? 'selected' : ''}`}>
                        <p className={`demo-option-description ${isSelected ? 'selected' : ''}`}>{option.description}</p>
</div>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Why Choose Us Section */}
            <div className="demo-why-section">
              <h3 className="demo-why-title">{PAGE_TEXTS.requestDemo.whyTitle}</h3>
              <div className="demo-why-list">
                {WHY_CHOOSE_US.map((item) => (
                  <div key={item.id} className="demo-why-item">
                    <div className="demo-why-icon">✓</div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className={`demo-form-section ${ANIMATION_CLASSES.fadeIn}`}>
            <form onSubmit={handleSubmit}>
              <div className="demo-form-header">
                <h2 className="demo-form-title">{PAGE_TEXTS.requestDemo.formTitle}</h2>
                <p className="demo-form-subtitle">{PAGE_TEXTS.requestDemo.formSubtitle}</p>
              </div>

              {/* Name Field */}
              <div className="demo-form-group">
                <label className="demo-label">Full Name *</label>
                <div className="demo-input-wrapper">
                  <Icon name="building" size={18} className="demo-input-icon" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="demo-input"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="demo-form-group">
                <label className="demo-label">Email Address *</label>
                <div className="demo-input-wrapper">
                  <Icon name="mail" size={18} className="demo-input-icon" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="demo-input"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="demo-form-group">
                <label className="demo-label">Phone Number *</label>
                <div className="demo-input-wrapper">
                  <Icon name="phone" size={18} className="demo-input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="demo-input"
                    placeholder="+977 98XXXXXXXX"
                  />
                </div>
              </div>

              {/* Company Field */}
              <div className="demo-form-group">
                <label className="demo-label">Company Name</label>
                <div className="demo-input-wrapper">
                  <Icon name="building" size={18} className="demo-input-icon" />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="demo-input"
                    placeholder="Your Company (Optional)"
                  />
                </div>
              </div>

              {/* Service Interest */}
              <div className="demo-form-group">
                <label className="demo-label">Service Interest *</label>
                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleInputChange}
                  className="demo-select"
                >
                  <option value="">Select a service</option>
                  {SERVICES.map(service => (
                    <option key={service.id} value={service.name}>{service.name}</option>
                  ))}
                </select>
              </div>

              {/* Preferred Contact Method */}
              <div className="demo-form-group">
                <label className="demo-label">How should we contact you? *</label>
                <div className="demo-contact-options">
                  {CONTACT_OPTIONS.map((method) => {
                    const isSelected = formData.preferredContact === method.value;
                    return (
                      <label key={method.value} className="demo-contact-option">
                        <input
                          type="radio"
                          name="preferredContact"
                          value={method.value}
                          checked={isSelected}
                          onChange={handleInputChange}
                          className="demo-radio-input"
                        />
                        <div className={`demo-contact-button ${isSelected ? 'selected' : ''}`}>
                          <Icon name={method.icon} size={18} />
                          <span>{method.label}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Additional Notes */}
              <div className="demo-form-group">
                <label className="demo-label">Additional Notes (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="demo-textarea"
                  placeholder="Tell us about your requirements or any questions you have..."
                  rows="4"
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="demo-submit-button">
                <Icon name="send" size={20} style={{ marginRight: '8px' }} />
                <span>Request Demo</span>
              </button>

              <p className="demo-disclaimer">
                {PAGE_TEXTS.requestDemo.disclaimer.replace('{time}', APP_CONFIG.responseTime)}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDemo;