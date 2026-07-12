function Home() {
  return (
    <section className="hero">

      <h1>Welcome to ScanCrunch</h1>

      <p>
        Scan, organize and manage your documents quickly,
        securely and efficiently.
      </p>

      <button className="hero-btn">
        Get Started
      </button>

      <div className="features">

        <div className="card">
          <h3>Fast Scanning</h3>
          <p>Scan documents within seconds.</p>
        </div>

        <div className="card">
          <h3>Secure Storage</h3>
          <p>Your files are safe and protected.</p>
        </div>

        <div className="card">
          <h3>Easy Sharing</h3>
          <p>Share documents anytime, anywhere.</p>
        </div>

      </div>

    </section>
  );
}

export default Home;