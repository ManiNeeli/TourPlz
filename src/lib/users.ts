
// This is a mock in-memory user store.
// In a real application, you would use a database.
const users: Map<string, any> = new Map();

// Seed with the original hardcoded user for backward compatibility
users.set('user', { 
    username: 'user', 
    password: 'password',
    name: 'Test User',
    email: 'user@example.com',
});

export function createUser(user: any) {
  if (users.has(user.username)) {
    throw new Error('Username already exists. Please choose another one.');
  }
  users.set(user.username, user);
  return user;
}

export function getUserByUsername(username: string) {
  return users.get(username);
}
