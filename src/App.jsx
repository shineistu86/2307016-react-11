import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FormMahasiswa from './FormMahasiswa'
import ListMahasiswa from './ListMahasiswa'
import NoCleaneUp from './NoCleaneUp'
import WithCleaneUp from './WithCleaneUp'
import Users from './users'


function App() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [editData, setEditData] = useState(null);

  const addMahasiswa = (data) => {
    setMahasiswa([...mahasiswa, data]);
  }

  const deleteMahasiswa = (id) => {
    setMahasiswa(mahasiswa.filter((m) => m.id !== id));
  }

  const updateMahasiswa = (data) => {
    setMahasiswa(mahasiswa.map((m) => (m.id === data.id ? data : m)));
    setEditData(null);
  }


  const [showNoCleaneUp, setShowNoCleanUp] = useState(false)
  const [showWithCleaneUp, setShowWithCleaneUp] = useState(false)


  return (
    <>
    <div style={{ padding: 20 }}>
    <h2>Manajemen Mahasiswa</h2>
    <FormMahasiswa
      addMahasiswa={addMahasiswa}
      updateMahasiswa={updateMahasiswa}
      editData={editData}
    />
    <ListMahasiswa
      mahasiswa={mahasiswa}
      onDelete={deleteMahasiswa}
      onEdit={setEditData}
    />
  </div>


      <h2>useEffwct CleanUp</h2>

      <button onClick={() => setShowNoCleanUp(!showNoCleaneUp)}>Tombol No Clean Up</button>
      <button onClick={() => setShowWithCleaneUp(!showWithCleaneUp)} style={{ marginLeft: 10 }}>Tombol With Clean Up</button>
    
    <hr />

    {showNoCleaneUp && <NoCleaneUp />}
    {showWithCleaneUp && <WithCleaneUp />}
    {/* Memanggil komponen Users */}
    <Users/>

    </>
    

  )
}

export default App
