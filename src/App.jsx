import { useEffect, useState } from 'react'
import TermForm from './TermForm'
import TermList from './TermList'

const STORAGE_KEY = 'terim-sozlugum'

// Sayfa ilk açıldığında kayıtlı terimleri okur
function loadTerms() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export default function App() {
  const [terms, setTerms] = useState(loadTerms)
  const [editing, setEditing] = useState(null) // düzenlenen terim

  // Terimler her değiştiğinde LocalStorage'a yazar
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(terms))
  }, [terms])

  // id varsa günceller, yoksa yeni terim ekler
  function saveTerm(term) {
    if (term.id) {
      setTerms(terms.map((t) => (t.id === term.id ? term : t)))
      setEditing(null)
    } else {
      setTerms([{ ...term, id: crypto.randomUUID() }, ...terms])
    }
  }

  function deleteTerm(id) {
    setTerms(terms.filter((t) => t.id !== id))
    if (editing?.id === id) setEditing(null)
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold text-indigo-900">Terim Sözlüğüm</h1>
      <p className="mb-6 text-gray-600">Kayıtlı terim: {terms.length}</p>
      <TermForm
        key={editing?.id ?? 'new'}
        editing={editing}
        onSave={saveTerm}
        onCancel={() => setEditing(null)}
      />
      <TermList terms={terms} onDelete={deleteTerm} onEdit={setEditing} />
    </main>
  )
}
