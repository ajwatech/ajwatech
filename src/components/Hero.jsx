import FloatingDots from './FloatingDots.jsx'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <FloatingDots />
      <div className="container hero-inner">
        <span className="eyebrow">WEBSITES · CRM · ANDROID · AUTOMATION</span>
        <h1>Simple digital tools that grow your business.</h1>
        <p>
          AjwaTech builds clean websites, custom CRM systems, Android apps and
          workflow automations — without the complexity.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-pink">GET A QUOTE</a>
          <a href="#work" className="btn btn-gray">SEE OUR WORK</a>
        </div>
      </div>
    </section>
  )
}
