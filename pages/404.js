export default function Custom404() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '2rem',
      textAlign: 'center',
      fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"'
    }}>
      <h1 style={{ fontSize: '3rem', margin: 0 }}>404</h1>
      <p style={{ marginTop: '0.75rem', color: '#555', maxWidth: 640 }}>
        The page you’re looking for doesn’t exist.
      </p>
      <a href="/" style={{
        marginTop: '1.5rem',
        color: '#0070f3',
        textDecoration: 'none',
        border: '1px solid #0070f3',
        padding: '0.5rem 1rem',
        borderRadius: 6
      }}>Go back home</a>
    </main>
  );
}


