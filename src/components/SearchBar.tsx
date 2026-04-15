import { useAtom } from 'jotai'
import { searchAtom } from '../atoms/todoAtoms'

function SearchBar() {
  const [search, setSearch] = useAtom(searchAtom)

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Search todos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '8px', width: '300px' }}
      />
    </div>
  )
}

export default SearchBar