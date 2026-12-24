import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import { toast } from 'react-hot-toast';

import { Arrow, primaryClass, pulse } from './buttons';
import { fieldClass } from './sections';

const empty = { user_name: '', user_email: '', message: '' };

const MessageForm = ({ label = 'Send message' }) => {
  const [formData, setFormData] = useState(empty);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .send('service_4vgij7w', 'template_kwtrrsp', formData, 'L1n6Ev9Xt5gNmQkrD')
      .then(() => {
        toast.success('Message sent successfully!');
        setFormData(empty);
        setSent(true);
        setTimeout(() => setSent(false), 4000);
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        toast.error('Failed to send message. Please try again later.');
      })
      .finally(() => setSending(false));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-semibold">
          Name
          <input type="text" name="user_name" value={formData.user_name} onChange={handleChange} required placeholder="Your name" className={fieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Email
          <input type="email" name="user_email" value={formData.user_email} onChange={handleChange} required placeholder="you@example.com" className={fieldClass} />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Message
        <textarea name="message" rows={6} value={formData.message} onChange={handleChange} required placeholder="Tell us what you need..." className={fieldClass} />
      </label>
      <button type="submit" disabled={sending} className={`${primaryClass} w-full disabled:opacity-60 ${sent ? 'motion-safe:animate-confirm' : sending ? '' : pulse}`}>
        {sent ? 'Message sent' : sending ? 'Sending...' : label}
        <Arrow done={sent} />
      </button>
    </form>
  );
};

export default MessageForm;
