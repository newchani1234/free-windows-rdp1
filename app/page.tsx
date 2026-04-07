export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      maxWidth: '800px',
      margin: '0 auto',
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        Free Windows RDP
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
        Free Windows RDP via GitHub Actions - 6 hours daily
      </p>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
          Available Scripts
        </h2>
        <ul style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
          <li><code>colab_windows_rdp.py</code> - Windows RDP setup for Google Colab</li>
          <li><code>colab_cloudflare_rdp.py</code> - Cloudflare tunnel variant</li>
          <li><code>colab_easy_rdp.py</code> - Simplified RDP setup</li>
          <li><code>colab_rdp_linux.py</code> - Linux RDP setup</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
          Getting Started
        </h2>
        <ol style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
          <li>Visit <a href="https://colab.research.google.com" target="_blank" rel="noopener noreferrer" style={{ color: '#0070f3' }}>Google Colab</a></li>
          <li>Create a new notebook</li>
          <li>Copy one of the Python scripts from this repository</li>
          <li>Run the script to set up your RDP connection</li>
        </ol>
      </section>

      <footer style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #eee', color: '#666' }}>
        <p>
          <a href="https://github.com/newchani1234/free-windows-rdp1" target="_blank" rel="noopener noreferrer" style={{ color: '#0070f3' }}>
            View on GitHub
          </a>
        </p>
      </footer>
    </main>
  );
}
