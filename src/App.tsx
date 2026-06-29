import { Routes, Route } from 'react-router'
import TopBar from './ui/TopBar'
import UsersPanel from './ui/main/UsersPanel'
import { InfoPanel } from './ui/main/InfoPanel'
import ProductPanel from './ui/main/ProductPanel'
import ProductCreate from './ui/main/ProductCreate'
import ProductEdit from './ui/main/ProductEdit'
import ProductDelete from './ui/main/ProductDelete'
import './App.css'

export default function App() {
  return (
    <>
      <TopBar />
      <main>
        <Routes>
          <Route index element={<UsersPanel />} />
          <Route path="/users" element={<UsersPanel />} />
          <Route path="/info" element={<InfoPanel />} />
          <Route path="/product" element={<ProductPanel />} />
          <Route path="/product/create" element={<ProductCreate />} />
          <Route path="/product/:pid" element={<ProductPanel />} />
          <Route path="/product/:pid/edit" element={<ProductEdit />} />
          <Route path="/product/:pid/delete" element={<ProductDelete />} />
        </Routes>
      </main>
    </>
  )
}
