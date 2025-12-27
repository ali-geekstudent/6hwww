import React, { useState, useMemo, useRef, useCallback } from "react";

const usersData = [
  { id: 1, name: "Иван Иванов", email: "ivan@mail.com", phone: "111-111" },
  { id: 2, name: "Анна Петрова", email: "anna@mail.com", phone: "222-222" },
  { id: 3, name: "Сергей Смирнов", email: "sergey@mail.com", phone: "333-333" },
];

function App() {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("name");
  const [selectedUser, setSelectedUser] = useState(null);

  const lastSelectedUserRef = useRef(null);

  const handleSelectUser = useCallback((user) => {
    setSelectedUser(user);
    lastSelectedUserRef.current = user;
  }, []);

  const handleSortChange = useCallback((e) => {
    setSortField(e.target.value);
  }, []);

  const filteredAndSortedUsers = useMemo(() => {
    return usersData
      .filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => a[sortField].localeCompare(b[sortField]));
  }, [search, sortField]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Поиск пользователей</h2>

      <input
        type="text"
        placeholder="Поиск по имени"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={sortField} onChange={handleSortChange}>
        <option value="name">Сортировать по имени</option>
        <option value="email">Сортировать по email</option>
      </select>

      <ul>
        {filteredAndSortedUsers.map((user) => (
          <li key={user.id}>
            {user.name}{" "}
            <button onClick={() => handleSelectUser(user)}>
              Выбрать
            </button>
          </li>
        ))}
      </ul>

      {selectedUser && (
        <div>
          <h3>Выбранный пользователь</h3>
          <p>Имя: {selectedUser.name}</p>
          <p>Email: {selectedUser.email}</p>
          <p>Телефон: {selectedUser.phone}</p>
        </div>
      )}

      {lastSelectedUserRef.current && (
        <div>
          <h3>Последний выбранный пользователь (useRef)</h3>
          <p>Имя: {lastSelectedUserRef.current.name}</p>
          <p>Email: {lastSelectedUserRef.current.email}</p>
          <p>Телефон: {lastSelectedUserRef.current.phone}</p>
        </div>
      )}
    </div>
  );
}



export default App
