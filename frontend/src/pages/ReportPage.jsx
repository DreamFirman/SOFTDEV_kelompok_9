
import { Banknote, CreditCard } from 'lucide-react';

export default function ReportPage({ allSales, sales, money, heading }) {
    return (
        <>
            {heading('Laporan', 'Ringkasan penjualan dan transaksi')}

            <div className="metrics two">
                <article className="metric">
                    <span className="metric-icon orange">
                        <Banknote />
                    </span>
                    <div>
                        <small>Total penjualan</small>
                        <strong>{money(allSales)}</strong>
                    </div>
                </article>

                <article className="metric">
                    <span className="metric-icon purple">
                        <CreditCard />
                    </span>
                    <div>
                        <small>Total transaksi</small>
                        <strong>{sales.length}</strong>
                    </div>
                </article>
            </div>

            <section className="panel recent">
                <div className="panel-head">
                    <div>
                        <h2>Riwayat Transaksi</h2>
                        <p>Transaksi tersimpan dalam database</p>
                    </div>
                </div>

                {sales.length ? (
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>No. Transaksi</th>
                                    <th>Tanggal</th>
                                    <th>Metode</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sales.map(s => (
                                    <tr key={s.id}>
                                        <td>{s.id}</td>
                                        <td>{s.date}</td>
                                        <td>{s.method}</td>
                                        <td className="price">
                                            {money(s.total)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="empty">
                        Belum ada transaksi untuk dilaporkan.
                    </div>
                )}
            </section>
        </>
    );
}
