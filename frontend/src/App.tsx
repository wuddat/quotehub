// frontend/src/App.tsx
import { useState } from 'react';

type QuoteResult = { provider: string; premium: number; currency?: string; meta?: any };

function App() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    sqft: '',
    distanceToHydrant: '',
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<QuoteResult[]>([]);
  const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResults([]);
    try {
      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        address: form.address,
        city: form.city,
        state: form.state,
        zip: form.zip,
        sqft: form.sqft ? Number(form.sqft) : undefined,
        distanceToHydrant: form.distanceToHydrant ? Number(form.distanceToHydrant) : undefined,
      };
      const resp = await fetch(`${API}/api/quote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await resp.json();
      if (body.success) setResults(body.quotes || []);
      else alert('Error: ' + (body.error || 'unknown'));
    } catch (err) {
      console.error(err);
      alert('Request failed: ' + err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div class="h-screen">
      <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif', alignContent: "center" }}>
        <h1>Quote MVP</h1>
        <form onSubmit={submit} style={{ display: 'grid', gap: 8, maxWidth: 640 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <input name="firstName" placeholder="First name" value={form.firstName} onChange={onChange} />
            <input name="lastName" placeholder="Last name" value={form.lastName} onChange={onChange} />
          </div>
          <input name="address" placeholder="Street address" value={form.address} onChange={onChange} />
          <div style={{ display: 'flex', gap: 8 }}>
            <input name="city" placeholder="City" value={form.city} onChange={onChange} />
            <input name="state" placeholder="State" value={form.state} onChange={onChange} />
            <input name="zip" placeholder="Zip" value={form.zip} onChange={onChange} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input name="sqft" placeholder="Sqft" value={form.sqft} onChange={onChange} />
            <input name="distanceToHydrant" placeholder="Distance to hydrant (ft)" value={form.distanceToHydrant} onChange={onChange} />
          </div>
          <button type="submit" disabled={loading}>{loading ? 'Quoting…' : 'Get Quotes'}</button>
        </form>

        <h2>Results</h2>
        {results.length === 0 ? <div>No quotes yet.</div> : (
          <table style={{ width: '100%', marginTop: 8, borderCollapse: 'collapse' }}>
            <thead>
              <tr><th style={{ textAlign: 'left' }}>Provider</th><th>Premium</th></tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i}>
                  <td>{r.provider}</td>
                  <td>{r.premium} {r.currency || 'USD'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
