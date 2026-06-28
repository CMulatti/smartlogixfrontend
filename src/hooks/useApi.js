// Shared helper for authenticated API calls
// Usage: const { get, post, put } = useApi()
 
export function useApi() {
  const token = localStorage.getItem('token')
 
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  }
 
  const get = async (url) => {
    const res = await fetch(url, { headers }) 
    if (!res.ok) throw new Error(`GET ${url} failed: ${res.status}`)
    return res.json()
  }
 
  const post = async (url, body) => {
    const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(text || `POST ${url} failed: ${res.status}`)
    }
    return res.json()
  }
 
  const put = async (url, body) => {
    const res = await fetch(url, { method: 'PUT', headers, body: JSON.stringify(body) })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(text || `PUT ${url} failed: ${res.status}`)
    }
    // PUT may return empty body
    const text = await res.text()
    return text ? JSON.parse(text) : {}
  }
 
  return { get, post, put }
}
