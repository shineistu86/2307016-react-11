import React from 'react';

const ListMahasiswa = ({ mahasiswa, onDelete, onEdit }) => {
  if (mahasiswa.length === 0) {
    return (
      <div className="no-mahasiswa">
        <h3>Belum ada data mahasiswa</h3>
        <p>Silakan tambahkan mahasiswa baru melalui form di atas.</p>
      </div>
    );
  }

  return (
    <div className="list-mahasiswa">
      <h3>Daftar Mahasiswa</h3>
      <div className="mahasiswa-grid">
        {mahasiswa.map((mhs) => (
          <div key={mhs.id} className="mahasiswa-card">
            <div className="card-header">
              <h4>{mhs.name}</h4>
              <div className="card-id">ID: {mhs.id}</div>
            </div>
            <div className="card-body">
              <p><strong>NIM:</strong> {mhs.nim}</p>
              <p><strong>Email:</strong> {mhs.email}</p>
              <p><strong>Jurusan:</strong> {mhs.jurusan}</p>
              <p><strong>Tahun Masuk:</strong> {mhs.tahunMasuk}</p>
            </div>
            <div className="card-actions">
              <button 
                className="edit-btn" 
                onClick={() => onEdit(mhs)}
              >
                Edit
              </button>
              <button 
                className="delete-btn" 
                onClick={() => onDelete(mhs.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListMahasiswa;