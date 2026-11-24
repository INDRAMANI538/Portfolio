import { useRef, useState, type FormEvent } from 'react';
import { Github, Instagram, Linkedin, Mail, Send } from 'lucide-react';

type Delivery = 'idle' | 'sending' | 'sent' | 'error' | 'reply-failed';

const feedback: Record<Delivery, string> = {
  idle: '', sending: 'Sending your message…', sent: 'Message sent. Thanks for reaching out!',
  error: 'Your message could not be sent. Please retry or use the email link.',
  'reply-failed': 'Your message was sent. The confirmation email could not be delivered.',
};

export default function Contact() {
  const [state, setState] = useState<Delivery>('idle');
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const contact = { name: fields.get('name'), email: fields.get('email') };
    let delivered = false;
    setState('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send('service_z258bbu', 'template_xetow8q', { ...contact, message: fields.get('message'), title: 'New Portfolio Enquiry' }, '1FjQbtJm02sDirXpT');
      delivered = true;
      form.reset();
      await new Promise(resolve => setTimeout(resolve, 1100));
      await emailjs.send('service_z258bbu', 'template_ekxn04o', contact, '1FjQbtJm02sDirXpT');
      setState('sent');
    } catch {
      setState(delivered ? 'reply-failed' : 'error');
    } finally {
      pending.current = false;
    }
  }

  return <section className="contact-section" id="contact"><div className="wrap section split">
    <div><p className="eyebrow">Contact</p><h2>Let’s <em>talk.</em></h2><p className="contact-intro">Have a project in mind or an opportunity to share? I’d love to hear from you.</p>
      <a className="email-link" href="mailto:sindramani07@gmail.com"><Mail size={18} />sindramani07@gmail.com</a>
      <div className="contact-socials"><a href="https://github.com/indramani538" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/in/indramani-singh-625080359/" aria-label="LinkedIn"><Linkedin /></a><a href="https://instagram.com/indramani538" aria-label="Instagram"><Instagram /></a></div>
    </div>
    <form onSubmit={submit} onChange={() => { if (!pending.current) setState('idle'); }}>
      <fieldset disabled={state === 'sending'}><div className="field-pair"><label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input type="email" name="email" autoComplete="email" required /></label></div>
        <label>Message<textarea name="message" rows={4} required /></label>
        <button className="button primary" type="submit"><Send size={17} />{state === 'sending' ? 'Sending…' : 'Send message'}</button>
      </fieldset><p className="feedback" role="status">{feedback[state]}</p>
    </form>
  </div></section>;
}
