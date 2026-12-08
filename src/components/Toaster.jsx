import { Check, Close } from './Icons.jsx'

export default function Toaster({ toasts, onDismiss }) {
  return (
    <div className="toaster" aria-live="polite">
      {toasts.map((t) => (
        <div className="toast" key={t.id}>
          <span className="toast-icon"><Check size={15} /></span>
          <span className="toast-text">{t.text}</span>
          <button className="toast-close" onClick={() => onDismiss(t.id)} aria-label="Dismiss"><Close size={14} /></button>
        </div>
      ))}
    </div>
  )
}
