import { useState } from 'react'

const EMPTY = { source: '', target: '', langPair: 'EN-TR', field: 'Genel', note: '' }
const input = 'w-full rounded border border-gray-300 p-2'

export default function TermForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(editing || EMPTY)

  // Hangi kutuya yazılıyorsa yalnızca o alanı günceller
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault() // sayfanın yenilenmesini engeller
    if (!form.source.trim() || !form.target.trim()) return
    onSave(form)
    // Dil çifti ve alan seçili kalsın, diğerleri temizlensin
    setForm({ ...EMPTY, langPair: form.langPair, field: form.field })
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 grid gap-3 sm:grid-cols-2">
      <input className={input} name="source" placeholder="Kaynak terim" value={form.source} onChange={handleChange} required />
      <input className={input} name="target" placeholder="Çevirisi" value={form.target} onChange={handleChange} required />
      <select className={input} name="langPair" value={form.langPair} onChange={handleChange}>
        <option>EN-TR</option>
        <option>TR-EN</option>
        <option>DE-TR</option>
        <option>FR-TR</option>
      </select>
      <select className={input} name="field" value={form.field} onChange={handleChange}>
        <option>Genel</option>
        <option>Hukuk</option>
        <option>Tıp</option>
        <option>Teknik</option>
        <option>Ekonomi</option>
      </select>
      <input className={`${input} sm:col-span-2`} name="note" placeholder="Not veya örnek cümle" value={form.note} onChange={handleChange} />
      <button className="rounded bg-indigo-700 p-2 font-semibold text-white hover:bg-indigo-800 sm:col-span-2">
        {editing ? 'Değişikliği kaydet' : 'Terimi ekle'}
      </button>
      {editing && (
        <button type="button" onClick={onCancel} className="text-gray-600 hover:underline sm:col-span-2">
          Vazgeç
        </button>
      )}
    </form>
  )
}
