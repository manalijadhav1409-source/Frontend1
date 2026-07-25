function Loader({ text = "Loading amazing stays..." }) {
  return (
    <div className="loader-shell py-5 text-center" role="status" aria-live="polite">
      <div className="spinner-ring mb-3" />
      <div className="fw-semibold">{text}</div>
      <div className="text-muted small mt-2">Please wait while we prepare your experience.</div>
    </div>
  );
}

export default Loader;