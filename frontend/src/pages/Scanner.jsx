import { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import axios from 'axios';
import { Camera, CheckCircle, XCircle, RefreshCcw } from 'lucide-react';

export default function Scanner() {
  const [scanResult, setScanResult] = useState(null);

  useEffect(() => {
    // Only initialize scanner if we haven't scanned anything yet
    if (!scanResult) {
      const scanner = new Html5QrcodeScanner("qr-reader", { 
        fps: 10, 
        qrbox: { width: 250, height: 250 } 
      });

      scanner.render(
        async (decodedText) => {
          // 1. Stop the camera once a code is found
          scanner.clear(); 
          
          try {
            // 2. Parse the JSON data from the QR Code
            const qrData = JSON.parse(decodedText);
            
            // 3. Send the ID to the backend to verify
            const res = await axios.post('http://localhost:5001/api/bookings/scan', { bookingId: qrData.bookingId });
            
            setScanResult({ success: true, data: res.data });
          } catch (err) {
            setScanResult({ 
              success: false, 
              message: err.response?.data?.message || 'Invalid QR Code Format' 
            });
          }
        },
        (error) => {
          // We ignore standard camera read errors (it throws them constantly while searching)
        }
      );

      // Cleanup camera on component unmount
      return () => {
        scanner.clear().catch(error => console.error("Failed to clear scanner", error));
      };
    }
  }, [scanResult]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem 2rem', minHeight: 'calc(100vh - 80px)' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>Ticket Scanner</h2>
        <p style={{ color: '#94a3b8' }}>Point your camera at the attendee's QR code.</p>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem', borderRadius: '20px', width: '100%', maxWidth: '500px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
        
        {/* If no result yet, show the camera */}
        {!scanResult ? (
          <div id="qr-reader" style={{ width: '100%', borderRadius: '12px', overflow: 'hidden' }}></div>
        ) : (
          /* If scanned, show the success/fail result */
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            {scanResult.success ? (
              <div>
                <CheckCircle size={80} color="#10b981" style={{ margin: '0 auto 1rem auto' }} />
                <h3 style={{ color: '#10b981', fontSize: '1.5rem', marginBottom: '1rem' }}>{scanResult.data.message}</h3>
                <p style={{ color: 'white', fontSize: '1.1rem' }}>Attendee: <strong>{scanResult.data.attendee}</strong></p>
                <p style={{ color: '#94a3b8' }}>Event: {scanResult.data.event}</p>
              </div>
            ) : (
              <div>
                <XCircle size={80} color="#ef4444" style={{ margin: '0 auto 1rem auto' }} />
                <h3 style={{ color: '#ef4444', fontSize: '1.5rem', marginBottom: '1rem' }}>Scan Failed</h3>
                <p style={{ color: '#e2e8f0' }}>{scanResult.message}</p>
              </div>
            )}

            <button 
              onClick={() => setScanResult(null)}
              style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '1rem', background: '#3b82f6', color: 'white', borderRadius: '50px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem' }}
            >
              <RefreshCcw size={20} /> Scan Another Ticket
            </button>
          </div>
        )}
      </div>
    </div>
  );
}