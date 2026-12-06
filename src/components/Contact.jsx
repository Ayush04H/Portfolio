import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Loader2, Phone } from 'lucide-react';
import { trackFormSubmit, trackOutbound } from '../utils/analytics';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [formStatus, setFormStatus] = useState(null);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            setIsSubmitting(true);
            setFormStatus(null);
            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        access_key: "c79ce55b-f833-4a1b-b242-408b1ba9178f",
                        name: formData.name,
                        email: formData.email,
                        subject: formData.subject,
                        message: formData.message,
                    }),
                });
                const result = await response.json();
                if (result.success) {
                    setFormStatus('success');
                    trackFormSubmit('contact_form', 'success', { subject: formData.subject });
                    setFormData({ name: '', email: '', subject: '', message: '' });
                } else {
                    setFormStatus('error');
                    trackFormSubmit('contact_form', 'error', { error_message: result.message || 'unknown_error' });
                    setErrors({ submit: result.message || 'Something went wrong. Please try again later.' });
                }
            } catch (error) {
                setFormStatus('error');
                trackFormSubmit('contact_form', 'error', { error_message: error.message || 'network_error' });
                setErrors({ submit: 'Network error. Please try again later.' });
            } finally {
                setIsSubmitting(false);
                setTimeout(() => {
                    setFormStatus(null);
                    setErrors(prev => {
                        const newErrors = { ...prev };
                        delete newErrors.submit;
                        return newErrors;
                    });
                }, 5000);
            }
        } else {
            setFormStatus('error');
        }
    };

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">07 / Contact</span>
                    <h2 className="section-title">Get in Touch</h2>
                    <p className="section-description">
                        Open to backend, distributed systems, and full-stack engineering opportunities.
                    </p>
                </div>

                <div className="contact-grid">
                    <div className="contact-info-panel">
                        <div className="contact-detail-list">
                            <div className="bento-tile contact-detail-item">
                                <Mail size={17} className="contact-icon" />
                                <div>
                                    <span className="contact-label mono">Email</span>
                                    <a
                                        href="mailto:ayush050419@gmail.com"
                                        className="contact-value"
                                        onClick={() => trackOutbound('mailto:ayush050419@gmail.com', 'contact_panel_email')}
                                    >
                                        ayush050419@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="bento-tile contact-detail-item">
                                <Phone size={17} className="contact-icon" />
                                <div>
                                    <span className="contact-label mono">Phone</span>
                                    <a
                                        href="tel:+919162853387"
                                        className="contact-value"
                                        onClick={() => trackOutbound('tel:+919162853387', 'contact_panel_phone')}
                                    >
                                        +91-9162853387
                                    </a>
                                </div>
                            </div>

                            <div className="bento-tile contact-detail-item">
                                <MapPin size={17} className="contact-icon" />
                                <div>
                                    <span className="contact-label mono">Location</span>
                                    <span className="contact-value">Gurugram, India</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className="bento-tile contact-form" onSubmit={handleSubmit} noValidate>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    className={`form-input ${errors.name ? 'error' : ''}`}
                                    disabled={isSubmitting}
                                />
                                {errors.name && <span className="field-err">{errors.name}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@company.com"
                                    className={`form-input ${errors.email ? 'error' : ''}`}
                                    disabled={isSubmitting}
                                />
                                {errors.email && <span className="field-err">{errors.email}</span>}
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject" className="form-label">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Role, project, or inquiry"
                                className={`form-input ${errors.subject ? 'error' : ''}`}
                                disabled={isSubmitting}
                            />
                            {errors.subject && <span className="field-err">{errors.subject}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="message" className="form-label">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message..."
                                className={`form-input form-textarea ${errors.message ? 'error' : ''}`}
                                disabled={isSubmitting}
                            />
                            {errors.message && <span className="field-err">{errors.message}</span>}
                        </div>

                        {formStatus === 'success' && (
                            <div className="form-feedback success">
                                <CheckCircle size={16} />
                                <span>Message sent successfully. I will get back to you soon.</span>
                            </div>
                        )}

                        {formStatus === 'error' && (
                            <div className="form-feedback error">
                                <AlertCircle size={16} />
                                <span>{errors.submit || 'Please fix the highlighted fields above.'}</span>
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={15} className="spin" />
                                    <span>Sending...</span>
                                </>
                            ) : (
                                <>
                                    <Send size={15} />
                                    <span>Send Message</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
