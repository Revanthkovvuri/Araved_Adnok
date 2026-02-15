import { submitContactForm } from '@/app/actions/submitContactForm';

export default function ContactPage() {
  return (
    <main style={{ padding: 20 }}>
      <h1>Contact Us</h1>

      <form action={submitContactForm} style={{ maxWidth: 400 }}>
        <div>
          <label>Name</label>
          <input name="name" type="text" required />
        </div>

        <div>
          <label>Email</label>
          <input name="email" type="email" required />
        </div>

        <div>
          <label>Message</label>
          <textarea name="message" required />
        </div>

        <button type="submit">Submit</button>
      </form>
    </main>
  );
}

