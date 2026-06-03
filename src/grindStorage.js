/** Browser persistence (replaces Cursor artifact `window.storage` on Vercel). */
const PREFIX = 'grindtracker:'

export async function list(prefix) {
  const keys = []
  for (let i = 0; i < localStorage.length; i++) {
    const fullKey = localStorage.key(i)
    if (fullKey?.startsWith(PREFIX + prefix)) {
      keys.push(fullKey.slice(PREFIX.length))
    }
  }
  return { keys }
}

export async function get(key) {
  const value = localStorage.getItem(PREFIX + key)
  return value != null ? { value } : null
}

export async function set(key, value) {
  localStorage.setItem(PREFIX + key, value)
}

export async function deleteKey(key) {
  localStorage.removeItem(PREFIX + key)
}
