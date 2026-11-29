// Тип User з умови завдання — залишений без змін.
type User = {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
};

// Виправлено типи значень: числа залишаються числами, а статус — boolean.
const user: User = {
  id: 101,
  name: "Олена",
  age: 20,
  isActive: true,
};

console.log("Перевірений користувач:", user);
