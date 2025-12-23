import { useState } from "react"

import useContactsStore from "./store/store"

function App() {
  const [name, setName] = useState("")

  const contacts = useContactsStore((s) => s.contacts)

  const addContact = useContactsStore((s) => s.addContact)

  const deleteContact = useContactsStore((s) => s.deleteContact)

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="имя контакта"
      />
      <button
        onClick={() => {
          if (name) {
            addContact(name)
            setName("")
          }
        }}
      >
        добавить
      </button>

      <div>
        {contacts.map((c) => (
          <div key={c.id}>
            {c.name}
            <button onClick={() => deleteContact(c.id)}>удалить</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
