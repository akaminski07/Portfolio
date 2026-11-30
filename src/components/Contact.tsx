import { contactData } from '../data/contactData.ts';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

emailjs.init({
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
})

export function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formRef.current) return;
        console.log('3. Form ref found:', formRef.current);
        console.log('4. Env check:', {
            service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
            template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ? 'Loaded (hidden)' : 'MISSING',
        });
        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
            )
            .then(
                () => {
                    setSubmitted(true);
                    formRef.current?.reset();
                },
                (error) => {
                    console.error('EmailJS Error:', error);
                }
            );
    }
    return (
        <>
            <div className="sectionSpacing container-fluid">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="pb-5">
                            <h2 className="fw-semibold display-3">Let's Talk</h2>
                            <p className="description">I'm currently looking for an internship, so feel free to contact
                                me through this form or my e-mail.</p>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <form ref={formRef} className="row gy-3" onSubmit={handleSubmit}>
                            {contactData.map((i) => (
                                <div key={i.id} className={i.colSpan}>
                                    <label htmlFor={i.id} className="form-label text-light fw-semibold">
                                        {i.label}
                                    </label>

                                    {i.type === 'textarea' ? (
                                        <textarea
                                            id={i.id}
                                            name={i.id}
                                            className={`form-control ${i.inputClass || ''}`}
                                            rows={4}
                                            placeholder={i.placeholder}
                                            required={i.required}
                                        />
                                    ) : (
                                        <input
                                            type={i.type}
                                            id={i.id}
                                            name={i.id}
                                            className={`form-control ${i.inputClass || ''}`}
                                            placeholder={i.placeholder}
                                            required
                                        />
                                    )}
                                </div>
                            ))}
                            <div className="col-12 d-flex justify-content-md-start pt-4">
                                <button
                                    type="submit"
                                    className={`btn py-2 px-4 fw-semibold ${submitted ? 'btn-primary text-muted opacity-75' : 'btn-primary text-light'}`}
                                    disabled={submitted}>
                                    {submitted ? 'Message Sent!' : 'Send Message'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}