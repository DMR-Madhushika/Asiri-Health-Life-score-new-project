import React from 'react'

type Props = {
  phone?: string
  message?: string
}

const WhatsAppButton: React.FC<Props> = ({ phone = '+94716633388', message = 'Hello' }) => {
  const encoded = encodeURIComponent(message)
  const href = `https://wa.me/${phone}?text=${encoded}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        right: 20,
        bottom: 20,
        background: '#25D366',
        color: 'white',
        width: 56,
        height: 56,
        borderRadius: 28,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: 9999,
        textDecoration: 'none',
      }}
    >
      {/* WhatsApp-styled icon (white) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="white"
        aria-hidden="true"
      >
        <path d="M20.52 3.48A11.78 11.78 0 0 0 12 .5 11.9 11.9 0 0 0 .5 12C.5 17.09 3.16 21.26 7.5 23.22L6.13 25.5l3-1.02A11.9 11.9 0 0 0 12 23.5c6.34 0 11.5-5.16 11.5-11.5 0-3.1-1.21-6.05-3.48-8.52zM12 21.5c-1.88 0-3.71-.5-5.32-1.44l-.38-.22-1.96.66.66-1.89-.25-.39A8.4 8.4 0 0 1 3.5 12 8.5 8.5 0 0 1 12 3.5c4.7 0 8.5 3.8 8.5 8.5S16.7 21.5 12 21.5z" />
        <path d="M17.08 14.02c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.37-1.95-1.2-.72-.63-1.2-1.4-1.34-1.64-.14-.24-.015-.37.11-.5.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.32-.02-.44-.06-.12-.54-1.3-.74-1.77-.2-.46-.4-.4-.54-.4-.14 0-.3 0-.46 0-.16 0-.37.06-.56.28-.19.22-.72.7-.72 1.7 0 1 .89 2.9 2.03 4.1 1.41 1.46 3.22 2.39 4.6 2.64.7.13 1.33.11 1.83.07.56-.05 1.42-.58 1.62-1.15.2-.56.2-1.04.14-1.15-.06-.11-.22-.18-.46-.3z" />
      </svg>
    </a>
  )
}

export default WhatsAppButton
