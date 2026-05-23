import { useState } from 'react'
import QRCode from 'qrcode'
import './App.css'

function App() {
  const [url, setUrl] = useState('')
  const [qr, setQr] = useState('')
  const [error, setError] = useState('')

  const generateQR = async () => {
    if (!url.trim()) {
      setError('Ingresa una URL válida para generar el QR.')
      setQr('')
      return
    }

    try {
      const qrCode = await QRCode.toDataURL(url)
      setQr(qrCode)
      setError('')
    } catch (err) {
      setError('No se pudo generar el QR. Verifica la URL e inténtalo de nuevo.')
      setQr('')
    }
  }

  return (
    <div className="app-shell">
      <div className="card">
        <section className="hero">
          <span className="eyebrow">Generador de QR</span>
          <h1>Crea tu código QR en segundos</h1>
          <p>Introduce cualquier dirección web y descarga tu QR al instante.</p>
        </section>

        <div className="form-row">
          <input
            type="text"
            placeholder="https://www.ejemplo.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button onClick={generateQR} disabled={!url.trim()}>
            Generar
          </button>
        </div>

        {error && <p className="message error">{error}</p>}

        {qr && (
          <div className="result-card">
            <img src={qr} alt="Código QR generado" />
            <div className="result-actions">
              <a className="download-link" href={qr} download="qr-code.png">
                Descargar QR
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
