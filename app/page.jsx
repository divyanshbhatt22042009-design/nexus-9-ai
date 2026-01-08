export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #0a0b14, #000)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center',
        paddingTop: '100px'
      }}>
        <h1 style={{
          fontSize: '4rem',
          background: 'linear-gradient(45deg, #00f3ff, #ff00e5)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '20px'
        }}>
          NEXUS-9
        </h1>
        
        <p style={{
          fontSize: '1.5rem',
          color: '#aaa',
          marginBottom: '50px'
        }}>
          AI Art Generation Platform
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginTop: '50px'
        }}>
          <div className="glass" style={{
            padding: '30px',
            borderRadius: '20px'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>🎨 Generate Art</h3>
            <p style={{ color: '#888' }}>Turn text into stunning AI images</p>
          </div>
          
          <div className="glass" style={{
            padding: '30px',
            borderRadius: '20px'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>🚀 Free to Use</h3>
            <p style={{ color: '#888' }}>No credit card required</p>
          </div>
          
          <div className="glass" style={{
            padding: '30px',
            borderRadius: '20px'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>👥 Community</h3>
            <p style={{ color: '#888' }}>Share and remix creations</p>
          </div>
        </div>
        
        <button style={{
          marginTop: '50px',
          padding: '15px 40px',
          fontSize: '1.2rem',
          background: 'linear-gradient(45deg, #00f3ff, #ff00e5)',
          border: 'none',
          borderRadius: '10px',
          color: 'white',
          cursor: 'pointer'
        }}>
          Start Creating Free
        </button>
      </div>
    </div>
  )
}
