const AuthForm = ({ title, subtitle, form, onChange, onSubmit, buttonText, loading = false, footer }) => (
  <div className="mx-auto max-w-md card-surface p-8">
    <h1 className="text-3xl font-bold text-white">{title}</h1>
    <p className="mt-2 text-sm text-slate-400">{subtitle}</p>
    <form className="mt-6 space-y-4" onSubmit={onSubmit}>
      {"name" in form && (
        <input
          className="input-field"
          name="name"
          placeholder="Full name"
          value={form.name}
          onChange={onChange}
          disabled={loading}
        />
      )}
      <input
        className="input-field"
        name="email"
        type="email"
        placeholder="Email address"
        value={form.email}
        onChange={onChange}
        disabled={loading}
      />
      <input
        className="input-field"
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={onChange}
        disabled={loading}
      />
      <button type="submit" className="button-primary w-full" disabled={loading}>
        {buttonText}
      </button>
    </form>
    <div className="mt-4 text-sm text-slate-400">{footer}</div>
  </div>
);

export default AuthForm;

