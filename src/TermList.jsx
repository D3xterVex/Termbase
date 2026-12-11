import { useState } from 'react'

// Büyük/küçük harf ve I/İ farkı aramayı bozmasın
const normalize = (text) => text.toLocaleLowerCase('tr').replaceAll('ı', 'i')

export default function TermList({ terms, onDelete, onEdit }) {
  const [query, setQuery] = useState('')
  const [field, setField] = useState('')
  const [langPair, setLangPair] = useState('')

  // Listedeki farklı alanlar ve dil çiftleri
  const fields = [...new Set(terms.map((t) => t.field))]
  const langPairs = [...new Set(terms.map((t) => t.langPair))]

  const results = terms.filter(
    (t) =>
      normalize(`${t.source} ${t.target}`).includes(normalize(query)) &&
      (!fields.includes(field) || t.field === field) &&
      (!langPairs.includes(langPair) || t.langPair === langPair)
  )

  return (
    <section>
      <input
        className="mb-3 w-full rounded border border-gray-300 p-2"
        type="search"
        placeholder="Terim ara"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="mb-3 grid grid-cols-2 gap-3">
        <select className="rounded border border-gray-300 p-2" value={field} onChange={(e) => setField(e.target.value)}>
          <option value="">Tüm alanlar</option>
          {fields.map((f) => (
            <option key={f} value={f}>{f} ({terms.filter((t) => t.field === f).length})</option>
          ))}
        </select>
        <select className="rounded border border-gray-300 p-2" value={langPair} onChange={(e) => setLangPair(e.target.value)}>
          <option value="">Tüm dil çiftleri</option>
          {langPairs.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      {results.length === 0 && (
        <p className="text-gray-500">
          {terms.length === 0 ? 'Henüz terim yok. İlk terimini yukarıdan ekle.' : 'Aramana uyan terim yok.'}
        </p>
      )}

      <ul className="divide-y divide-gray-200">
        {results.map((t) => (
          <li key={t.id} className="flex items-start justify-between gap-3 py-3">
            <div>
              <p className="font-semibold">{t.source}: <span className="font-normal">{t.target}</span></p>
              <p className="text-sm text-gray-500">{t.langPair}, {t.field}</p>
              {t.note && <p className="text-sm text-gray-700">{t.note}</p>}
            </div>
            <div className="flex gap-3 text-sm">
              <button onClick={() => onEdit(t)} className="text-indigo-700 hover:underline">
                Düzenle
              </button>
              <button onClick={() => onDelete(t.id)} className="text-red-700 hover:underline">
                Sil
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
