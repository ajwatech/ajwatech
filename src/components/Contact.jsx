export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-inner">
        <div className="section-head">
          <span className="eyebrow">CONTACT</span>
          <h2>Tell us what you need.</h2>
          <p>Send a short note and we'll get back to you within 24 hours.</p>
        </div>

        <form className="contact-form" action="mailto:contact@ajwatech.com" method="post" encType="text/plain">
          <label>
            <span>Your name</span>
            <input type="text" name="name" placeholder="Jane Doe" required />
          </label>
          <label>
            <span>Email address</span>
            <input type="email" name="email" placeholder="jane@company.com" required />
          </label>
          <label>
            <span>What do you need?</span>
            <textarea name="message" rows="3" placeholder="A short description of your project..." required />
          </label>
          <button type="submit" className="btn btn-pink">SEND MESSAGE</button>
        </form>

        <p className="contact-email">
          Or email us directly: <a href="mailto:contact@ajwatech.com">contact@ajwatech.com</a>
        </p>
      </div>
    </section>
  )
}
