import React, { useState, useEffect } from 'react';

const FormMahasiswa = ({ addMahasiswa, updateMahasiswa, editData }) => {
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    email: '',
    nim: '',
    jurusan: '',
    tahunMasuk: ''
  });

  useEffect(() => {
    if (editData) {
      setFormData(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.nim || !formData.jurusan || !formData.tahunMasuk) {
      alert('Mohon lengkapi semua field!');
      return;
    }

    if (editData) {
      updateMahasiswa(formData);
    } else {
      const newMahasiswa = {
        ...formData,
        id: Date.now() // Using timestamp as ID for simplicity
      };
      addMahasiswa(newMahasiswa);
    }

    // Reset form
    setFormData({
      id: null,
      name: '',
      email: '',
      nim: '',
      jurusan: '',
      tahunMasuk: ''
    });
  };

  const handleReset = () => {
    setFormData({
      id: null,
      name: '',
      email: '',
      nim: '',
      jurusan: '',
      tahunMasuk: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form-mahasiswa">
      <h3>{editData ? 'Edit Mahasiswa' : 'Tambah Mahasiswa Baru'}</h3>
      
      <div className="form-group">
        <label htmlFor="name">Nama Lengkap:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Masukkan nama lengkap"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Masukkan email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="nim">NIM:</label>
        <input
          type="text"
          id="nim"
          name="nim"
          value={formData.nim}
          onChange={handleChange}
          placeholder="Masukkan NIM"
        />
      </div>

      <div className="form-group">
        <label htmlFor="jurusan">Jurusan:</label>
        <input
          type="text"
          id="jurusan"
          name="jurusan"
          value={formData.jurusan}
          onChange={handleChange}
          placeholder="Masukkan jurusan"
        />
      </div>

      <div className="form-group">
        <label htmlFor="tahunMasuk">Tahun Masuk:</label>
        <input
          type="text"
          id="tahunMasuk"
          name="tahunMasuk"
          value={formData.tahunMasuk}
          onChange={handleChange}
          placeholder="Masukkan tahun masuk"
        />
      </div>

      <div className="form-buttons">
        <button type="submit">{editData ? 'Update' : 'Tambah'}</button>
        {editData && (
          <button type="button" onClick={() => setFormData({
            id: null,
            name: '',
            email: '',
            nim: '',
            jurusan: '',
            tahunMasuk: ''
          })}>
            Cancel Edit
          </button>
        )}
        <button type="button" onClick={handleReset}>Reset</button>
      </div>
    </form>
  );
};

export default FormMahasiswa;