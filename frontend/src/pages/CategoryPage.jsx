
import { Plus } from 'lucide-react';

export default function CategoryPage({
    categoryList,
    categoryName,
    setCategoryName,
    categoryEditId,
    setCategoryEditId,
    saveCategory,
    editCategory,
    deleteCategory,
    heading
}) {
    return (
        <>
            {heading('Kategori', 'Kelola kategori produk toko pakan')}

            <section className="panel data-panel">
                <div className="panel-head">
                    <div>
                        <h2>Daftar Kategori</h2>
                        <p>{categoryList.length} kategori terdaftar</p>
                    </div>
                </div>

                <form onSubmit={saveCategory} className="data-tools">
                    <input
                        type="text"
                        placeholder="Masukkan nama kategori..."
                        value={categoryName}
                        onChange={e => setCategoryName(e.target.value)}
                        required
                    />

                    <button type="submit" className="primary">
                        <Plus />
                        {categoryEditId ? 'Simpan Perubahan' : 'Tambah Kategori'}
                    </button>

                    {categoryEditId && (
                        <button
                            type="button"
                            className="secondary"
                            onClick={() => {
                                setCategoryEditId(null);
                                setCategoryName('');
                            }}
                        >
                            Batal
                        </button>
                    )}
                </form>

                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nama Kategori</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {categoryList.map(item => (
                                <tr key={item.id_kategori}>
                                    <td>{item.id_kategori}</td>
                                    <td>{item.nama_kategori}</td>
                                    <td>
                                        <div className="actions">
                                            <button onClick={() => editCategory(item)}>
                                                Edit
                                            </button>
                                            <button onClick={() => deleteCategory(item.id_kategori)}>
                                                Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {!categoryList.length && (
                    <div className="empty">Belum ada kategori.</div>
                )}
            </section>
        </>
    );
}
