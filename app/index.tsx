import { Redirect } from 'expo-router'

// Gerbang utama: selalu arahkan ke Register/Login saat pertama buka
export default function index() {
  return <Redirect href="/Register" />
}
