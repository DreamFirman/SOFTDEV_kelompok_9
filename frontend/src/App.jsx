import CategoryPage from "./pages/CategoryPage";
import ReportPage from "./pages/ReportPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ScanIcon from "./components/ScanIcon";
import Toast from "./components/Toast";
import Logo from "./components/Logo";
import ProductPic from "./components/ProductPic";
import API_BASE_URL from "./services/api";
import React, {useEffect, useMemo, useState} from 'react';
import {Home, ShoppingBag, Package, Folder, Users, Truck, Boxes, ChartColumn, Settings, Search, Bell, ChevronDown, LockKeyhole, UserRound, Eye, EyeOff, Plus, Minus, Trash2, X, ArrowLeft, CreditCard, Banknote, WalletCards, CheckCircle2, LogOut, Leaf, CircleUserRound} from 'lucide-react';
import {ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip} from 'recharts';

const categories = ['Semua', 'Pakan', 'Vitamin', 'Obat', 'Peralatan'];
const starter=[
{id:1,name:'CP-511',category:'Pakan',price:365000,stock:18,unit:'karung',emoji:'ðŸ”'},
{id:2,name:'Bolt Kucing',category:'Vitamin',price:52000,stock:24,unit:'pak',emoji:'ðŸ±'},
{id:3,name:'Milet Putih',category:'Burung',price:18000,stock:35,unit:'kg',emoji:'ðŸ¦'},
{id:4,name:'SF-F8',category:'Sapi',price:275000,stock:12,unit:'karung',emoji:'ðŸ„'},
{id:5,name:'Takari',category:'Ikan',price:12000,stock:28,unit:'pak',emoji:'ðŸŸ'},
{id:6,name:'B-Complex',category:'Vitamin',price:42000,stock:15,unit:'botol',emoji:'ðŸ§´'},
{id:7,name:'Pakan Ayam Petelur',category:'Pakan',price:315000,stock:9,unit:'karung',emoji:'ðŸ“'},
{id:8,name:'Pelet Ikan Apung',category:'Ikan',price:22500,stock:42,unit:'kg',emoji:'ðŸ '}];
const nav=[['Dashboard',Home],['Kasir',ShoppingBag],['Produk',Package],['Kategori',Folder],['Supplier',Users],['Pelanggan',Users],['Pembelian',Truck],['Stok',Boxes],['Laporan',ChartColumn],['Pengaturan',Settings]];
const money=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};





export default function App(){
const [page,setPage]=useState('Login'),
    [active,setActive]=useState('Dashboard'),
    [user,setUser]=useState(''),
    [userRole,setUserRole]=useState('');
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[showPass,setShowPass]=useState(false);
 //produk
const [products, setProducts] = useState([]);
const [imageFile, setImageFile] = useState(null);
const [imagePreview, setImagePreview] = useState('');
const [productSearch, setProductSearch] = useState('');
const [totalRows, setTotalRows] = useState(0);
const [totalPages, setTotalPages] = useState(1);
const [pagedProducts, setPagedProducts] = useState([]);
// Modul Stok
const [stockList, setStockList] = useState([]);
const [stockHistory, setStockHistory] = useState([]);
const [selectedLocation, setSelectedLocation] = useState('Semua');

const [showTransfer, setShowTransfer] = useState(false);
const [transferProduct, setTransferProduct] = useState('');
const [transferQty, setTransferQty] = useState(1);
const [transferLoading, setTransferLoading] = useState(false);

const [categoryList, setCategoryList] = useState([]);
const [supplierList, setSupplierList] = useState([]);
// pelanggan
const [customerList, setCustomerList] = useState([]);
const [customerName, setCustomerName] = useState('');
const [customerPhone, setCustomerPhone] = useState('');
const [customerAddress, setCustomerAddress] = useState('');
const [customerEditId, setCustomerEditId] = useState(null);
//suplier
const [supplierName, setSupplierName] = useState('');
const [supplierPhone, setSupplierPhone] = useState('');
const [supplierAddress, setSupplierAddress] = useState('');
const [supplierEditId, setSupplierEditId] = useState(null);
// pembelian
const [purchaseList, setPurchaseList] = useState([]);
const [selectedSupplier, setSelectedSupplier] = useState('');
const [purchaseItems, setPurchaseItems] = useState([]);
const [selectedProduct, setSelectedProduct] = useState('');
const [purchaseQty, setPurchaseQty] = useState(1);
const [purchasePrice, setPurchasePrice] = useState('');
const [purchaseLoading, setPurchaseLoading] = useState(false);
// detail pembelian
const [purchaseDetail, setPurchaseDetail] = useState(null);
const [detailLoading, setDetailLoading] = useState(false);
//kategori
const [categoryName, setCategoryName] = useState('');
const [categoryEditId, setCategoryEditId] = useState(null);

const [sales, setSales] = useState([]);
const [storeProfile, setStoreProfile] = useState({
    name: 'KasirKita â€” Toko Pakan',
    address: '',
    phone: '',
    email: ''
});


useEffect(() => {
    const fetchStoreProfile = async () => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/settings/store`
            );

            const result = await response.json();

            if (result.success && result.data) {
                setStoreProfile({
                    name: result.data.nama_toko || '',
                    address: result.data.alamat || '',
                    phone: result.data.telepon || '',
                    email: result.data.email || ''
                });
            }
        } catch (error) {
            console.error('Gagal mengambil profil toko:', error);
        }
    };

    fetchStoreProfile();
}, []);


 const [cart,setCart]=useState([]),[category,setCategory]=useState('Semua'),[search,setSearch]=useState('');
 const [toast,setToast]=useState(''),[method,setMethod]=useState('Tunai'),[payment,setPayment]=useState('');
 const [modal,setModal]=useState(false),[editId,setEditId]=useState(null),[form,setForm]=useState({name:'',category:'Pakan',price:'',stock:'',unit:'Karung'});
 const [profile,setProfile]=useState(false),[pg,setPg]=useState(1);

 // Mengambil data produk dari backend
useEffect(() => {
    const params = new URLSearchParams({
        search: '',
        category: '',
        page: '1',
        limit: '100'
    });

    fetch(`${API_BASE_URL}/api/products?${params}`)
        .then(response => {
            if (!response.ok) throw new Error('Gagal mengambil data produk');
            return response.json();
        })
        .then(result => {
            if (result.success) {
                const formattedProducts = result.data.map(product => ({
                    id: product.id_produk,
                    name: product.nama_produk,
                    category: product.nama_kategori,
                    price: Number(product.harga),
                    stock: Number(product.stok),
                    unit: product.satuan,
                    image: product.gambar,
                    emoji: 'ðŸŒ¾'
                }));

                setProducts(formattedProducts);
            }
        })
        .catch(error => {
            console.error('Error mengambil produk:', error);
            notify('Gagal mengambil data produk dari server.');
        });
}, []);

useEffect(() => {
    if (page !== 'Produk') return;

    const params = new URLSearchParams({
        search: productSearch,
        category: category === 'Semua' ? '' : category,
        page: String(pg),
        limit: '6'
    });

    fetch(`${API_BASE_URL}/api/products?${params}`)
        .then(response => {
            if (!response.ok) throw new Error('Gagal mengambil produk');
            return response.json();
        })
        .then(result => {
            if (result.success) {
                const formattedProducts = result.data.map(product => ({
                    id: product.id_produk,
                    name: product.nama_produk,
                    category: product.nama_kategori,
                    price: Number(product.harga),
                    stock: Number(product.stok),
                    unit: product.satuan,
                    image: product.gambar,
                    emoji: 'ðŸŒ¾'
                }));

                setPagedProducts(formattedProducts);
                setTotalRows(result.pagination.totalRows);
                setTotalPages(Math.max(1, result.pagination.totalPages));
            }
        })
        .catch(error => {
            console.error('Error mengambil produk:', error);
            notify('Gagal mengambil data produk dari server.');
        });
}, [page, productSearch, category, pg]);

useEffect(() => {
    fetch(`${API_BASE_URL}/api/stocks`)
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                setStockList(data.data);
            }
        })
        .catch(err => console.error('Gagal mengambil stok:', err));

    fetch(`${API_BASE_URL}/api/stocks/history`)
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                setStockHistory(data.data);
            }
        })
        .catch(err => console.error('Gagal mengambil riwayat stok:', err));
}, []);

// Mengambil data kategori dari backend
useEffect(() => {
    fetch(`${API_BASE_URL}/api/categories`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Gagal mengambil data kategori');
            }
            return response.json();
        })
        .then(result => {
            if (result.success) {
                setCategoryList(result.data);
            }
        })
        .catch(error => {
            console.error('Error mengambil kategori:', error);
            notify('Gagal mengambil data kategori dari server.');
        });
}, []);

// Mengambil data supplier dari backend
useEffect(() => {
    fetch(`${API_BASE_URL}/api/suppliers`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Gagal mengambil data supplier');
            }
            return response.json();
        })
        .then(result => {
            if (result.success) {
                setSupplierList(result.data);
            }
        })
        .catch(error => {
            console.error('Error mengambil supplier:', error);
            notify('Gagal mengambil data supplier dari server.');
        });
}, []);

// Mengambil riwayat pembelian dari backend
useEffect(() => {
    fetch(`${API_BASE_URL}/api/purchases`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Gagal mengambil data pembelian');
            }
            return response.json();
        })
        .then(result => {
            if (result.success) {
                setPurchaseList(result.data);
            }
        })
        .catch(error => {
            console.error('Error mengambil pembelian:', error);
            notify('Gagal mengambil data pembelian dari server.');
        });
}, []);

// Mengambil data pelanggan dari backend
useEffect(() => {
    fetch(`${API_BASE_URL}/api/customers`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Gagal mengambil data pelanggan');
            }
            return response.json();
        })
        .then(result => {
            if (result.success) {
                setCustomerList(result.data);
            }
        })
        .catch(error => {
            console.error('Error mengambil pelanggan:', error);
            notify('Gagal mengambil data pelanggan dari server.');
        });
}, []);

// Menyimpan transaksi ke localStorage

useEffect(() => {
    const fetchSales = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/reports/sales`);
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error('Gagal mengambil data penjualan');
            }

            const formattedSales = result.data.map((item) => ({
                id: item.kode_penjualan,
                date: new Intl.DateTimeFormat('id-ID', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    timeZone: 'Asia/Jakarta'
                }).format(new Date(item.tanggal_penjualan)),
                method: item.metode_pembayaran,
                total: Number(item.total_harga),
                status: item.status
            }));

            setSales(formattedSales);

        } catch (error) {
            console.error('Gagal mengambil data penjualan:', error);
        }
    };

    fetchSales();
}, []);


useEffect(()=>{if(!toast)
    return;const t=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(t)},[toast]);
 const notify=m=>setToast(m),go=p=>{setPage(p);setActive(p);setSearch('');setProfile(false)};

 const filtered = useMemo(
    () => products.filter(p =>
        (category === 'Semua' || p.category === category) &&
        p.name.toLowerCase().includes(productSearch.toLowerCase())
    ),
    [products, category, productSearch]
);

 const total = cart.reduce((s, p) => s + p.price * p.qty, 0);
const allSales = sales.reduce((s, x) => s + x.total, 0);

// Menghitung jumlah produk unik dari database
const totalProducts = new Set(
    stockList.map(item => item.id_produk)
).size;

// Menghitung total stok setiap produk di semua lokasi
const stockSummary = Object.values(
    stockList.reduce((acc, item) => {
        const id = item.id_produk;

        if (!acc[id]) {
            acc[id] = {
                jumlah: 0
            };
        }

        acc[id].jumlah += Number(item.jumlah);

        return acc;
    }, {})
);

const low = stockSummary.filter(item => item.jumlah <= 10).length;
 function add(p){if(p.stock<1)return notify('Stok produk habis.');setCart(old=>{let found=old.find(x=>x.id===p.id);if(found){if(found.qty>=p.stock){notify('Jumlah melebihi stok.');return old}return old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x)}return [...old,{...p,qty:1}]});notify(p.name+' ditambahkan ke keranjang')}
 function qty(id,d){setCart(old=>old.map(x=>{if(x.id!==id)return x;let p=products.find(y=>y.id===id);return {...x,qty:Math.max(1,Math.min(p?.stock||x.qty,x.qty+d))}}))}
 function checkout(){if(!cart.length)return notify('Keranjang masih kosong.');setPayment('');go('Checkout')}

async function pay() {
    if (!cart.length) {
        return notify('Keranjang masih kosong.');
    }

    if (method === 'Tunai' && Number(payment) < total) {
        return notify('Nominal pembayaran belum mencukupi.');
    }

    if (cart.some(x =>
        x.qty > (products.find(p => p.id === x.id)?.stock || 0)
    )) {
        return notify('Stok berubah, periksa keranjang.');
    }

    try {
        // Kurangi stok di database MySQL
        const response = await fetch(
            `${API_BASE_URL}/api/stocks/sell`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    items: cart.map(x => ({
                        id_produk: Number(x.id),
                        jumlah: Number(x.qty)
                    })),
                    method,
                    payment: Number(payment)
                    })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Pembayaran gagal.');
        }



        // Perbarui stok frontend
        setProducts(old => old.map(p => {
            const item = cart.find(c => c.id === p.id);
            return item
                ? { ...p, stock: p.stock - item.qty }
                : p;
        }));

        setCart([]);

// Ambil ulang riwayat transaksi dari MySQL
const salesResponse = await fetch(
    `${API_BASE_URL}/api/reports/sales`
);

const salesData = await salesResponse.json();

if (salesResponse.ok && salesData.success) {
    setSales(salesData.data.map(item => ({
        id: item.kode_penjualan,
        date: new Intl.DateTimeFormat('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            timeZone: 'Asia/Jakarta'
        }).format(new Date(item.tanggal_penjualan)),
        method: item.metode_pembayaran,
        total: Number(item.total_harga),
        status: item.status
    })));
}

        // Perbarui data stok dari database
        const stockResponse = await fetch(
            `${API_BASE_URL}/api/stocks`
        );
        const stockData = await stockResponse.json();

        if (stockData.success) {
            setStockList(stockData.data);
        }

        // Perbarui riwayat pergerakan stok
        const historyResponse = await fetch(
            `${API_BASE_URL}/api/stocks/history`
        );
        const historyData = await historyResponse.json();

        if (historyData.success) {
            setStockHistory(historyData.data);
        }

        go('Kasir');
        notify('Pembayaran berhasil diproses!');

    } catch (error) {
        console.error('Error pembayaran:', error);
        notify(error.message || 'Terjadi kesalahan saat pembayaran.');
    }
}

 function login(e){e.preventDefault();if(!email.trim()||!password.trim())return notify('Masukkan email/username dan password.');setUser(email.includes('@')?email.split('@')[0]:email);go('Dashboard');notify('Berhasil masuk ke KasirKita.')}
 function newProduct(p=null){
    setEditId(p?.id??null);
    setForm(p?{
            name:p.name,
            category:p.category,
            price:String(p.price),
            stock:String(p.stock),
            unit:p.unit
        }:{
            name:'',
            category:'Pakan',
            price:'',
            stock:'',
            unit:'karung'
        })
        ;setModal(true)
    }


async function saveProduct(e) {
    e.preventDefault();

    if (
        !form.name.trim() ||
        Number(form.price) <= 0 ||
        Number(form.stock) < 0
    ) {
        return notify('Isi nama, harga positif, dan stok valid.');
    }

    try {
        let imageUrl = '';

        // Upload gambar melalui backend ke Cloudinary
        if (imageFile) {
            const uploadData = new FormData();
            uploadData.append('image', imageFile);

            const uploadResponse = await fetch(
                `${API_BASE_URL}/api/products/upload-image`,
                {
                    method: 'POST',
                    body: uploadData
                }
            );

            const uploadResult = await uploadResponse.json();

            if (!uploadResponse.ok || !uploadResult.success) {
                throw new Error(
                    uploadResult.message || 'Gagal mengunggah gambar'
                );
            }

            imageUrl = uploadResult.url;
        }

        // Menyiapkan data produk
        const productData = {
            nama_produk: form.name,
            category: form.category,
            satuan: form.unit,
            harga: Number(form.price),
            stok: Number(form.stock),
            ...(imageUrl ? { gambar: imageUrl } : {})
        };

        // Menambahkan atau mengubah produk
        const response = await fetch(
            editId
                ? `${API_BASE_URL}/api/products/${editId}`
                : `${API_BASE_URL}/api/products`,
            {
                method: editId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Gagal menyimpan produk');
        }

        // Memuat ulang data produk
        const productResponse = await fetch(
            `${API_BASE_URL}/api/products`
        );

        const productResult = await productResponse.json();

        if (productResult.success) {
            const formattedProducts = productResult.data.map(product => ({
                id: product.id_produk,
                name: product.nama_produk,
                category: product.nama_kategori,
                price: Number(product.harga),
                stock: Number(product.stok),
                unit: product.satuan,
                image: product.gambar,
                emoji: 'ðŸŒ¾'
            }));

            setProducts(formattedProducts);
        }

        // Memperbarui daftar produk pada halaman Produk
const params = new URLSearchParams({
    search: productSearch,
    category: category === 'Semua' ? '' : category,
    page: String(pg),
    limit: '6'
});

const pagedResponse = await fetch(
    `${API_BASE_URL}/api/products?${params}`
);

const pagedResult = await pagedResponse.json();

if (pagedResult.success) {
    const formattedPagedProducts = pagedResult.data.map(product => ({
        id: product.id_produk,
        name: product.nama_produk,
        category: product.nama_kategori,
        price: Number(product.harga),
        stock: Number(product.stok),
        unit: product.satuan,
        image: product.gambar,
        emoji: 'ðŸŒ¾'
    }));

    setPagedProducts(formattedPagedProducts);
    setTotalRows(pagedResult.pagination.totalRows);
    setTotalPages(Math.max(1, pagedResult.pagination.totalPages));
}

        setModal(false);

        setForm({
            name: '',
            category: 'Pakan',
            price: '',
            stock: '',
            unit: 'karung'
        });

        setImageFile(null);
        setImagePreview('');
        setEditId(null);

        notify(
            editId
                ? 'Produk berhasil diperbarui.'
                : 'Produk berhasil ditambahkan.'
        );

    } catch (error) {
        console.error('Error menyimpan produk:', error);
        notify(error.message || 'Gagal menyimpan produk.');
    }
}



// Menambahkan produk ke daftar pembelian
const addPurchaseItem = () => {
    if (!selectedProduct || !purchaseQty || !purchasePrice) {
        notify('Pilih produk, isi jumlah, dan harga beli terlebih dahulu.');
        return;
    }

    const product = products.find(
        item => String(item.id) === String(selectedProduct)
    );

    if (!product) {
        notify('Produk tidak ditemukan.');
        return;
    }

    const qty = Number(purchaseQty);
    const price = Number(purchasePrice);

    if (qty <= 0 || price <= 0) {
        notify('Jumlah dan harga beli harus lebih dari 0.');
        return;
    }

    setPurchaseItems(prev => {
        const existing = prev.find(
            item => String(item.id_produk) === String(product.id)
        );

        if (existing) {
            return prev.map(item =>
                String(item.id_produk) === String(product.id)
                    ? {
                        ...item,
                        jumlah: item.jumlah + qty,
                        subtotal: (item.jumlah + qty) * item.harga_beli
                    }
                    : item
            );
        }

        return [
            ...prev,
            {
                id_produk: product.id,
                nama_produk: product.name,
                satuan: product.unit,
                jumlah: qty,
                harga_beli: price,
                subtotal: qty * price
            }
        ];
    });

    setSelectedProduct('');
    setPurchaseQty(1);
    setPurchasePrice('');
};

// Menghitung total pembelian
const purchaseTotal = purchaseItems.reduce(
    (total, item) => total + item.subtotal,
    0
);

// Menyimpan transaksi pembelian
const savePurchase = async () => {
    if (!selectedSupplier) {
        notify('Silakan pilih supplier terlebih dahulu.');
        return;
    }

    if (purchaseItems.length === 0) {
        notify('Tambahkan minimal satu produk.');
        return;
    }

    setPurchaseLoading(true);

    try {
        const response = await fetch(`${API_BASE_URL}/api/purchases`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id_supplier: Number(selectedSupplier),
                items: purchaseItems.map(item => ({
                    id_produk: item.id_produk,
                    jumlah: item.jumlah,
                    harga_beli: item.harga_beli
                }))
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Gagal menyimpan pembelian.');
        }

        notify('Transaksi pembelian berhasil disimpan!');

        setPurchaseItems([]);
        setSelectedSupplier('');
        setSelectedProduct('');
        setPurchaseQty(1);
        setPurchasePrice('');

        const refresh = await fetch(`${API_BASE_URL}/api/purchases`);
        const refreshedData = await refresh.json();

        if (refreshedData.success) {
            setPurchaseList(refreshedData.data);
        }

    } catch (error) {
        console.error('Error menyimpan pembelian:', error);
        notify(error.message || 'Terjadi kesalahan saat menyimpan pembelian.');
    } finally {
        setPurchaseLoading(false);
    }
};

// Fungsi Transfer Stok
const handleTransferStock = async () => {
    if (!transferProduct || Number(transferQty) <= 0) {
        notify('Pilih produk dan masukkan jumlah transfer yang valid.');
        return;
    }

    setTransferLoading(true);

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/stocks/transfer`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    id_produk: Number(transferProduct),
                    jumlah: Number(transferQty),
                    id_lokasi_asal: 1,
                    id_lokasi_tujuan: 2
                })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Transfer stok gagal.');
        }

        notify('Transfer stok berhasil!');

        setShowTransfer(false);
        setTransferProduct('');
        setTransferQty(1);

        const stockResponse = await fetch(
            `${API_BASE_URL}/api/stocks`
        );
        const stockData = await stockResponse.json();

        if (stockData.success) {
            setStockList(stockData.data);
        }

        const historyResponse = await fetch(
            `${API_BASE_URL}/api/stocks/history`
        );
        const historyData = await historyResponse.json();

        if (historyData.success) {
            setStockHistory(historyData.data);
        }

    } catch (error) {
        console.error('Error transfer stok:', error);
        notify(error.message || 'Terjadi kesalahan saat transfer stok.');
    } finally {
        setTransferLoading(false);
    }
};

// Mengambil detail transaksi pembelian
const getPurchaseDetail = async (id) => {
    setDetailLoading(true);
    setPurchaseDetail(null);

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/purchases/${id}`
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || 'Gagal mengambil detail pembelian.'
            );
        }

        setPurchaseDetail(result.data);

    } catch (error) {
        console.error('Error detail pembelian:', error);
        notify(error.message || 'Gagal mengambil detail pembelian.');
    } finally {
        setDetailLoading(false);
    }
};

// ========================================
// FUNGSI HAPUS / NONAKTIFKAN PRODUK
// ========================================
async function delProduct(id) {
    if (!confirm('Nonaktifkan produk ini?')) return;

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/products/${id}`,
            {
                method: 'DELETE'
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Gagal menonaktifkan produk');
        }

        // Ambil data produk terbaru dari backend
        const productResponse = await fetch(
            `${API_BASE_URL}/api/products`
        );

        const productResult = await productResponse.json();

        if (productResult.success) {
            const formattedProducts = productResult.data
                .filter(product => product.status === 'Aktif')
                .map(product => ({
                    id: product.id_produk,
                    name: product.nama_produk,
                    category: product.nama_kategori,
                    price: Number(product.harga),
                    stock: Number(product.stok),
                    unit: product.satuan,
                    emoji: 'ðŸŒ¾'
                }));

            setProducts(formattedProducts);
        }

        // Hapus dari keranjang jika produk ada di sana
        setCart(old => old.filter(p => p.id !== id));

        notify('Produk berhasil dinonaktifkan.');

    } catch (error) {
        console.error('Error menghapus produk:', error);
        notify(error.message || 'Gagal menonaktifkan produk.');
    }
}

const heading=(title,sub)=><div className="heading">
    <div><h1>{title}</h1><p>{sub}</p></div></div>;
 const sidebar=<aside className="sidebar"><Logo/><nav>{nav.map(([n,I])=><button key={n} className={'nav-item '+(active===n?'selected':'')} onClick={()=>go(n)}><I size={20}/><span>{n}</span></button>)}</nav><small className="sidebar-foot">KasirKita v1.0 Â· Toko Pakan</small></aside>;
 const topbar=<header className="topbar"><label className="global-search"><Search size={22}/>


<input
    placeholder="Cari menu..."
    value={search}
    onChange={e => setSearch(e.target.value)}
    onKeyDown={e => {
        if (e.key === 'Enter') {
            const menus = [
                'Dashboard',
                'Kasir',
                'Produk',
                'Kategori',
                'Supplier',
                'Pelanggan',
                'Pembelian',
                'Stok',
                'Laporan',
                'Pengaturan'
            ];

            const result = menus.find(menu =>
                menu.toLowerCase().includes(search.trim().toLowerCase())
            );

            if (result) {
                go(result);
                setSearch('');
            } else {
                notify('Menu tidak ditemukan.');
            }
        }
    }}
/>

 </label><div className="top-actions"><button className="icon-btn" onClick={()=>notify('Tidak ada notifikasi baru.')}><Bell/></button><button className="profile-btn" onClick={()=>setProfile(!profile)}><span className="avatar"><CircleUserRound/></span><b>{user}</b><ChevronDown size={18}/></button>{profile&&<div className="profile-menu"><b>{user}</b><small>{userRole || 'Pengguna'}</small><button onClick={()=>{setPage('Login');setCart([]);setProfile(false)}}><LogOut size={16}/> Keluar</button></div>}</div></header>;
 const shell=content=><div className="shell">{sidebar}<div className="main">{topbar}<main className="content">{content}</main></div><Toast message={toast} close={()=>setToast('')}/>{modal&&<div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&setModal(false)}>
    <form className="modal" onSubmit={saveProduct}><div className="modal-title"><div><h2>{editId?'Edit Produk':'Tambah Produk'}</h2><p>Lengkapi informasi produk toko</p></div><button type="button" className="icon-btn" onClick={()=>setModal(false)}><X/></button></div>
    <label>Nama produk<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
    placeholder="Contoh: Pakan Ayam CP-511"/>

    </label>
        <label>
    Gambar Produk
    <input
        type="file"
        accept="image/*"
        onChange={e => {
            const file = e.target.files[0];
            if (file) {
                setImageFile(file);
                setImagePreview(URL.createObjectURL(file));
            }
        }}
    />
</label>

{imagePreview && (
    <img
        src={imagePreview}
        alt="Preview produk"
        style={{
            width: '120px',
            height: '120px',
            objectFit: 'cover',
            borderRadius: '10px'
        }}
    />
)}
    <div className="form-row">
    <label>Kategori<select
    value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.filter(c=>c!=='Semua').map(c=><option key={c}>{c}</option>)}
    </select></label>

 <label>Satuan
    <select
        required
        value={form.unit}
        onChange={e => setForm({...form, unit: e.target.value})}
    >
        <option value="karung">Karung</option>
        <option value="kg">Kg</option>
        <option value="gram">Gram</option>
        <option value="botol">Botol</option>
        <option value="pak">Pak</option>
        <option value="pcs">Pcs</option>
        <option value="dus">Dus</option>
        <option value="liter">Liter</option>
        <option value="ekor">Ekor</option>
    </select>
</label>
</div><div className="form-row"><label>Harga jual (Rp)<input required min="1" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Stok<input required min="0" type="number" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></label></div><button className="primary full">Simpan Produk</button></form></div>}</div>;

if (page === 'Register') {
    return (
        <RegisterPage
            onLogin={() => setPage('Login')}
            onRegisterSuccess={(registeredUser) => {
                const displayName =
                    registeredUser.nama ||
                    registeredUser.name ||
                    registeredUser.email;

                setUser(displayName);
                setUserRole(
                    authenticatedUser.nama_role ||
                    authenticatedUser.role ||
                    'Pengguna'
                );
                go('Dashboard');
                notify('Registrasi berhasil.');
            }}
        />
    );
}

if (page === 'Login') {
    return (
        <LoginPage
            onRegister={() => setPage('Register')}
            onLoginSuccess={(authenticatedUser) => {
                const displayName =
                    authenticatedUser.nama ||
                    authenticatedUser.name ||
                    authenticatedUser.email;

                setUser(displayName);
                go('Dashboard');
                notify('Berhasil masuk ke KasirKita.');
            }}
        />
    );
}

// Menyimpan kategori baru atau hasil edit
async function saveCategory(e) {
    e.preventDefault();

    if (!categoryName.trim()) {
        notify('Nama kategori wajib diisi.');
        return;
    }

    const url = categoryEditId
        ? `${API_BASE_URL}/api/categories/${categoryEditId}`
        : `${API_BASE_URL}/api/categories`;

    try {
        const response = await fetch(url, {
            method: categoryEditId ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nama_kategori: categoryName
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal menyimpan kategori');
        }

        const updated = await fetch(`${API_BASE_URL}/api/categories`);
        const data = await updated.json();

        setCategoryList(data.data);
        setCategoryName('');
        setCategoryEditId(null);
        notify(result.message);
    } catch (error) {
        notify(error.message);
    }
}

// Memilih kategori untuk diedit
function editCategory(item) {
    setCategoryEditId(item.id_kategori);
    setCategoryName(item.nama_kategori);
}

// Menghapus kategori
async function deleteCategory(id) {
    if (!window.confirm('Yakin ingin menghapus kategori ini?')) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/categories/${id}`,
            { method: 'DELETE' }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal menghapus kategori');
        }

        setCategoryList(old =>
            old.filter(item => item.id_kategori !== id)
        );

        notify(result.message);
    } catch (error) {
        notify(error.message);
    }
}


// Menambah atau mengedit supplier
async function saveSupplier(e) {
    e.preventDefault();

    if (!supplierName.trim()) {
        notify('Nama supplier wajib diisi.');
        return;
    }

    const url = supplierEditId
        ? `${API_BASE_URL}/api/suppliers/${supplierEditId}`
        : `${API_BASE_URL}/api/suppliers`;

    try {
        const response = await fetch(url, {
            method: supplierEditId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nama_supplier: supplierName,
                no_telepon: supplierPhone,
                alamat: supplierAddress
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal menyimpan supplier');
        }

        const updated = await fetch(`${API_BASE_URL}/api/suppliers`);
        const data = await updated.json();

        setSupplierList(data.data);
        resetSupplier();
        notify(result.message);
    } catch (error) {
        notify(error.message);
    }
}

// Mengosongkan form supplier
function resetSupplier() {
    setSupplierName('');
    setSupplierPhone('');
    setSupplierAddress('');
    setSupplierEditId(null);
}

// Memilih supplier untuk diedit
function editSupplier(item) {
    setSupplierEditId(item.id_supplier);
    setSupplierName(item.nama_supplier);
    setSupplierPhone(item.no_telepon || '');
    setSupplierAddress(item.alamat || '');
}

// Menghapus supplier
async function deleteSupplier(id) {
    if (!window.confirm('Yakin ingin menghapus supplier ini?')) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/suppliers/${id}`,
            { method: 'DELETE' }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal menghapus supplier');
        }

        setSupplierList(old =>
            old.filter(item => item.id_supplier !== id)
        );

        notify(result.message);
    } catch (error) {
        notify(error.message);
    }
}


// Menambah atau mengedit pelanggan
async function saveCustomer(e) {
    e.preventDefault();

    if (!customerName.trim()) {
        notify('Nama pelanggan wajib diisi.');
        return;
    }

    const url = customerEditId
        ? `${API_BASE_URL}/api/customers/${customerEditId}`
        : `${API_BASE_URL}/api/customers`;

    try {
        const response = await fetch(url, {
            method: customerEditId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nama_pelanggan: customerName,
                no_telepon: customerPhone,
                alamat: customerAddress
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal menyimpan pelanggan');
        }

        const updated = await fetch(`${API_BASE_URL}/api/customers`);
        const data = await updated.json();

        setCustomerList(data.data);
        resetCustomer();
        notify(result.message);
    } catch (error) {
        notify(error.message);
    }
}

// Mengosongkan form pelanggan
function resetCustomer() {
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCustomerEditId(null);
}

// Memilih pelanggan untuk diedit
function editCustomer(item) {
    setCustomerEditId(item.id_pelanggan);
    setCustomerName(item.nama_pelanggan);
    setCustomerPhone(item.no_telepon || '');
    setCustomerAddress(item.alamat || '');
}

// Menghapus pelanggan
async function deleteCustomer(id) {
    if (!window.confirm('Yakin ingin menghapus pelanggan ini?')) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/customers/${id}`,
            { method: 'DELETE' }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Gagal menghapus pelanggan');
        }

        setCustomerList(old =>
            old.filter(item => item.id_pelanggan !== id)
        );

        notify(result.message);
    } catch (error) {
        notify(error.message);
    }
}


 let content;
 if(page==='Dashboard'){
 const metrics=[['Total Penjualan',money(allSales),'Total transaksi tersimpan',Banknote,'orange'],['Transaksi',sales.length,'Transaksi berhasil',CreditCard,'purple'],
                 ['Produk',totalProducts,'Jenis produk terdaftar',Package,'blue'],
                 ['Stok Menipis',low,'Produk dengan stok â‰¤ 10',Boxes,'red']];
 const chartDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - i));
    return date;
});

const data = chartDays.map(day => {
    const total = sales.reduce((sum, sale) => {
        const match = String(sale.date || '').match(
            /^(\d{1,2})\/(\d{1,2})\/(\d{4})/
        );

        if (!match) return sum;

        const saleDate = new Date(
            Number(match[3]),
            Number(match[2]) - 1,
            Number(match[1])
        );

        if (
            saleDate.getDate() === day.getDate() &&
            saleDate.getMonth() === day.getMonth() &&
            saleDate.getFullYear() === day.getFullYear()
        ) {
            return sum + Number(sale.total || 0);
        }

        return sum;
    }, 0);

    return {
        day: day.toLocaleDateString('id-ID', {
            weekday: 'short'
        }),
        total: total / 1000
    };
});
content=<>{heading('Dashboard','Ringkasan aktivitas toko hari ini')}<div className="metrics">
    {metrics.map(([label,value,detail,I,tone])=><article className="metric" key={label}><span className={'metric-icon '+tone}><I/></span><div><small>{label}</small><strong>{value}</strong><em>{detail}</em></div></article>)}</div><div className="dash-grid"><section className="panel chart-panel"><div className="panel-head"><div><h2>Grafik Penjualan</h2><p>Ringkasan penjualan selama 7 hari terakhir</p></div><span className="badge">
    Data Aktual</span></div><div className="chart-total"><small>Total penjualan tersimpan</small><b>{money(allSales)}</b></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={{top:10,right:10,left:0,bottom:0}}><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ff6500" stopOpacity=".25"/><stop offset="100%" stopColor="#ff6500" stopOpacity=".02"/></linearGradient></defs><CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e9e6e4"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#85818a',fontSize:12}}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#85818a',fontSize:11}} tickFormatter={v=>v+'k'} width={43}/><Tooltip formatter={v=>['Rp'+(v*1000).toLocaleString('id-ID'),'Penjualan']}/><Area type="monotone" dataKey="total" stroke="#ff6500" strokeWidth={3} fill="url(#fill)"/></AreaChart></ResponsiveContainer></div><small className="footnote">
        Grafik berdasarkan transaksi penjualan 7 hari terakhir.</small></section><section className="panel stock-panel"><div className="panel-head"><div><h2>Stok Menipis</h2><p>Perlu diperiksa</p></div><button className="text-btn" onClick={()=>go('Stok')}>Lihat semua</button></div>{products.filter(p=>p.stock<=10).length?products.filter(p=>p.stock<=10).slice(0,5).map(p=><div className="stock-row" key={p.id}>
            <ProductPic p={p}/><div><b>{p.name}</b><small>{p.category}</small></div><span>{p.stock} {p.unit}</span></div>):<div className="empty">Semua stok aman.</div>}</section></div><section className="panel recent"><div className="panel-head"><div><h2>Transaksi Terbaru</h2><p>Riwayat transaksi kasir</p></div><button className="text-btn" onClick={()=>go('Laporan')}>Lihat laporan</button></div>{sales.length?<div className="table-wrap"><table><thead><tr><th>No. Transaksi</th><th>Waktu</th><th>Metode</th><th>Total</th></tr></thead><tbody>{sales.slice(0,5).map(s=><tr key={s.id}><td>{s.id}</td><td>{s.date}</td><td>{s.method}</td><td className="price">{money(s.total)}</td></tr>)}</tbody></table></div>:<div className="empty">Belum ada transaksi. <button className="primary small" onClick={()=>go('Kasir')}>Buka Kasir</button></div>}</section></>;

}else if(page==='Pengaturan'){
    content = <>
        {heading('Pengaturan', 'Kelola informasi dan preferensi toko')}

        <section className="panel settings-profile">
            <div className="panel-head">
                <div>
                    <h2>Profil Toko</h2>
                    <p>Informasi identitas toko KasirKita</p>
                </div>
                <Settings />
            </div>

            <div className="form-row">
                <label>Nama Toko</label>
                <input
                    value={storeProfile.name}
                    onChange={e => setStoreProfile({
                        ...storeProfile,
                        name: e.target.value
                    })}
                />
            </div>

            <div className="form-row">
                <label>Alamat Toko</label>
                <input
                    value={storeProfile.address}
                    onChange={e => setStoreProfile({
                        ...storeProfile,
                        address: e.target.value
                    })}
                    placeholder="Masukkan alamat toko"
                />
            </div>

            <div className="form-row">
                <label>Nomor Telepon</label>
                <input
                    value={storeProfile.phone}
                    onChange={e => setStoreProfile({
                        ...storeProfile,
                        phone: e.target.value
                    })}
                    placeholder="Masukkan nomor telepon"
                />
            </div>

            <div className="form-row">
                <label>Email Toko</label>
                <input
                    value={storeProfile.email}
                    onChange={e => setStoreProfile({
                        ...storeProfile,
                        email: e.target.value
                    })}
                    placeholder="Masukkan email toko"
                />
            </div>

        <div className="settings-actions">
    <button
        className="primary"

onClick={async () => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/api/settings/store`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nama_toko: storeProfile.name,
                    alamat: storeProfile.address,
                    telepon: storeProfile.phone,
                    email: storeProfile.email
                })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || 'Gagal menyimpan profil.');
        }

        notify('Profil toko berhasil disimpan!');
    } catch (error) {
        console.error(error);
        notify(error.message || 'Gagal menyimpan profil toko.');
    }
}}

    >
        Simpan Perubahan
    </button>
</div>

        </section>
    </>;

}else if(page==='Kasir'){
    content = <>
        {heading('Kasir', 'Pilih produk untuk memulai transaksi')}

        <div className="cashier-layout">
            <section className="browser">
                <div className="tools">
                    <label className="search-box">
                        <Search/>
                        <input
                            placeholder="Cari nama produk..."
                            value={productSearch}
                            onChange={e => {
                                setProductSearch(e.target.value);
                                setPg(1);
                            }}
                        />
                    </label>

                    <div className="pills">
                        {categories.map(c => (
                            <button
                                key={c}
                                className={category === c ? 'on' : ''}
                                onClick={() => {
                                    setCategory(c);
                                    setPg(1);
                                }}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="product-grid">
                    {filtered.map(p => (
                        <article className="product-card" key={p.id}>
                            <div className="product-visual">
                                <ProductPic p={p}/>
                                <span className={p.stock <= 10 ? 'warning' : ''}>
                                    Stok {p.stock}
                                </span>
                            </div>

                            <div className="product-bottom">
                                <div>
                                    <b>{p.name}</b>
                                    <small>{money(p.price)} / {p.unit}</small>
                                </div>

                                <button
                                    className="add"
                                    onClick={() => add(p)}
                                    aria-label={'Tambah ' + p.name}
                                    disabled={p.stock < 1}
                                >
                                    <Plus/>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {!filtered.length && (
                    <div className="empty">
                        Produk tidak ditemukan.
                    </div>
                )}
            </section>

            <aside className="cart">
                <div className="cart-head">
                    <div>
                        <h2>
                            Keranjang ({cart.reduce((s, p) => s + p.qty, 0)})
                        </h2>
                        <small>Daftar produk yang dipilih</small>
                    </div>

                    <button
                        className="icon-btn"
                        onClick={() => setCart([])}
                    >
                        <Trash2/>
                    </button>
                </div>

                <div className="cart-list">
                    {cart.length ? (
                        cart.map(p => (
                            <div className="cart-item" key={p.id}>
                                <ProductPic p={p}/>

                                <div className="cart-item-main">
                                    <b>{p.name}</b>
                                    <small>{money(p.price)}</small>

                                    <div className="qty">
                                        <button onClick={() => qty(p.id, -1)}>
                                            <Minus/>
                                        </button>

                                        <span>{p.qty}</span>

                                        <button onClick={() => qty(p.id, 1)}>
                                            <Plus/>
                                        </button>
                                    </div>
                                </div>

                                <div className="item-total">
                                    <b>{money(p.price * p.qty)}</b>

                                    <button
                                        onClick={() =>
                                            setCart(old =>
                                                old.filter(x => x.id !== p.id)
                                            )
                                        }
                                    >
                                        <X/>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="cart-empty">
                            <ShoppingBag/>
                            <b>Keranjang masih kosong</b>
                            <small>Pilih produk untuk menambahkannya.</small>
                        </div>
                    )}
                </div>

                <div className="cart-summary">
                    <div>
                        <span>Subtotal</span>
                        <b>{money(total)}</b>
                    </div>

                    <div className="grand-total">
                        <span>Total</span>
                        <strong>{money(total)}</strong>
                    </div>

                    <button
                        className="primary full"
                        onClick={checkout}
                        disabled={!cart.length}
                    >
                        Checkout <span>â†’</span>
                    </button>
                </div>
            </aside>
        </div>
    </>;

}else if(page==='Checkout'){
 content=<>{heading('Checkout','Periksa transaksi dan selesaikan pembayaran')}<div className="checkout-layout"><section className="panel details"><div className="details-head"><ArrowLeft/><h2>Detail Transaksi</h2></div><div className="transaction-meta"><div><small>No. Transaksi</small><b>KK-{Date.now().toString().slice(-7)}</b></div><div><small>Tanggal</small><b>{new Date().toLocaleDateString('id-ID')}</b></div><div><small>Kasir</small><b>{user}</b></div></div><div className="checkout-products"><h3>Produk</h3>{cart.map(p=><div className="checkout-row" key={p.id}><ProductPic p={p}/><div><b>{p.name}</b><small>{p.qty} Ã— {money(p.price)}</small></div><strong>{money(p.qty*p.price)}</strong></div>)}</div><div className="checkout-total"><b>Total</b><strong>{money(total)}</strong></div></section><section className="payment-side"><div className="panel payment-method"><h3>Metode Pembayaran</h3>{[['Tunai',Banknote],['Transfer',CreditCard],['QRIS',ScanIcon],['E-wallet',WalletCards]].map(([m,I])=><label className={'payment-option '+(method===m?'chosen':'')} key={m}><input type="radio" name="method" checked={method===m} onChange={()=>setMethod(m)}/><I/><span>{m}</span></label>)}</div><div className="panel payment-amount"><label>Nominal Pembayaran</label><input type="number" min="0" value={payment} onChange={e=>setPayment(e.target.value)} placeholder="Masukkan nominal pembayaran"/>{method==='Tunai'&&payment&&<small className={+payment<total?'bad':'good'}>{+payment<total?'Kekurangan: ':'Kembalian: '}{money(Math.abs(+payment-total))}</small>}</div><button className="primary full" onClick={pay}>Proses Pembayaran</button><button className="secondary full" onClick={()=>go('Kasir')}>Kembali ke Kasir</button></section></div></>;
 }else if(page==='Produk'){

const pageSize = 6,
pageCount = totalPages,
shown = page === 'Produk' ? pagedProducts : filtered;
 content=<>{heading(page,page==='Produk'?'Kelola data dan persediaan produk toko':'Pantau ketersediaan dan produk yang perlu ditambah')}

 <section className="panel data-panel"><div className="data-tools"><label className="search-box"><Search/>
 <input placeholder="Cari nama produk..."
value={productSearch} onChange={e=>{setProductSearch(e.target.value);setPg(1)}}
 />
 </label><select value={category} onChange={e=>{setCategory(e.target.value);setPg(1)}}>{categories.map(c=><option key={c}>{c}</option>)}</select>{page==='Produk'&&<button className="primary" onClick={()=>newProduct()}><Plus/> Tambah Produk</button>}</div><div className="table-wrap"><table><thead><tr><th>Produk</th><th>Kategori</th><th>Harga jual</th><th>Stok</th><th>Status</th>{page==='Produk'&&<th>Aksi</th>}</tr></thead><tbody>
    {
    shown.map(p=><tr key={p.id}><td><div className="table-product"><ProductPic p={p}/><b>{p.name}</b></div></td><td>{p.category}</td><td className="price">{money(p.price)}</td><td>{p.stock} {p.unit}</td><td><span className={'status '+(p.stock<=10?'warning':'safe')}>{p.stock<=10?'Menipis':'Tersedia'}</span></td>{page==='Produk'&&<td><div className="actions"><button onClick={()=>newProduct(p)}>Edit</button><button onClick={()=>delProduct(p.id)}>Hapus</button></div></td>}</tr>)}</tbody></table></div>
    {
    !shown.length&&<div className="empty">Produk tidak ditemukan.</div>}{page==='Produk'&&<div className="pagination"><span>Menampilkan
        {
        shown.length?(pg-1)*pageSize+1:0}â€“
        {Math.min(pg*pageSize,totalRows)} dari {totalRows} produk</span>
        <div>
            <button disabled={pg<=1} onClick={()=>setPg(x=>x-1)}>Sebelumnya</button>
            <span>{pg}/{pageCount}</span><button disabled={pg>=pageCount} onClick={()=>setPg(x=>x+1)}>Berikutnya</button></div></div>}
 </section></>;


}else if(page==='Stok'){
    const filteredStock = stockList.filter(s => {
        const cocokNama = s.nama_produk
            .toLowerCase()
            .includes(search.toLowerCase());

        const cocokLokasi = selectedLocation === 'Semua' ||
            s.nama_lokasi === selectedLocation;

        return cocokNama && cocokLokasi;
    });

    const totalJenis = new Set(
        stockList.map(s => s.id_produk)
    ).size;

    const stokMenipis = stockList.filter(
        s => Number(s.jumlah) <= 10
    ).length;

 content = <>
    {heading(page, 'Pantau persediaan produk di setiap lokasi')}

    <div className="toolbar">
        <button
            type="button"
            className="btn-primary"
            onClick={() => setShowTransfer(true)}
        >
            + Transfer Stok
        </button>
    </div>

        <div className="metrics two">
            <article className="metric">
                <span className="metric-icon blue"><Package/></span>
                <div>
                    <small>Total jenis produk</small>
                    <strong>{totalJenis}</strong>
                </div>
            </article>

            <article className="metric">
                <span className="metric-icon red"><Boxes/></span>
                <div>
                    <small>Stok menipis</small>
                    <strong>{stokMenipis}</strong>
                </div>
            </article>
        </div>

        <section className="panel data-panel">
            <div className="data-tools">
                <label className="search-box">
                    <Search/>
                    <input
                        placeholder="Cari nama produk..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </label>

                <select
                    value={selectedLocation}
                    onChange={e => setSelectedLocation(e.target.value)}
                >
                    <option value="Semua">Semua Lokasi</option>
                    <option value="Gudang">Gudang</option>
                    <option value="Area Kasir">Area Kasir</option>
                </select>
            </div>

            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Produk</th>
                            <th>Kode Produk</th>
                            <th>Lokasi</th>
                            <th>Stok</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredStock.map(s => (
                            <tr key={s.id_stok}>
                                <td><b>{s.nama_produk}</b></td>
                                <td>{s.kode_produk}</td>
                                <td>{s.nama_lokasi}</td>
                                <td>{s.jumlah} {s.satuan}</td>
                                <td>
                                    <span className={
                                        'status ' +
                                        (Number(s.jumlah) <= 10
                                            ? 'warning'
                                            : 'safe')
                                    }>
                                        {Number(s.jumlah) <= 10
                                            ? 'Menipis'
                                            : 'Tersedia'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {!filteredStock.length && (
                <div className="empty">
                    Data stok tidak ditemukan.
                </div>
            )}
        </section>

        {/* RIWAYAT PERGERAKAN STOK */}
<section className="panel data-panel">
    <div className="panel-head">
        <div>
            <h2>Riwayat Pergerakan Stok</h2>
            <p>Catatan pembelian dan perpindahan stok antar lokasi</p>
        </div>
    </div>

    <div className="table-wrap">
        <table>
            <thead>
                <tr>
                    <th>Tanggal</th>
                    <th>Produk</th>
                    <th>Jenis Pergerakan</th>
                    <th>Lokasi</th>
                    <th>Perubahan</th>
                    <th>Stok Sebelum</th>
                    <th>Stok Sesudah</th>
                </tr>
            </thead>

            <tbody>
                {stockHistory.map(item => (
                    <tr key={item.id_pergerakan}>
                        <td>
                            {new Date(item.tanggal).toLocaleString('id-ID')}
                        </td>
                        <td>{item.nama_produk}</td>
                        <td>{item.jenis_pergerakan.replaceAll('_', ' ')}</td>
                        <td>{item.nama_lokasi}</td>
                        <td>{item.jumlah_perubahan}</td>
                        <td>{item.stok_sebelum}</td>
                        <td>{item.stok_sesudah}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>

    {!stockHistory.length && (
        <div className="empty">
            Belum ada riwayat pergerakan stok.
        </div>
    )}
</section>

        {/* POP-UP TRANSFER STOK */}
        {showTransfer && (
            <div
                className="purchase-detail-overlay"
                onClick={() => setShowTransfer(false)}
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 9999,
                    padding: '20px'
                }}
            >
                <div
                    className="panel"
                    onClick={e => e.stopPropagation()}
                    style={{
                        width: '100%',
                        maxWidth: '500px',
                        background: 'white',
                        padding: '24px',
                        borderRadius: '16px'
                    }}
                >
                    <div className="panel-head">
                        <h2>Transfer Stok</h2>
                        <button
                            type="button"
                            className="secondary"
                            onClick={() => setShowTransfer(false)}
                        >
                            <X size={18}/> Tutup
                        </button>
                    </div>

                    <p>Pindahkan stok dari Gudang ke Area Kasir.</p>

                    <div className="form-group">
                        <label>Pilih Produk</label>
                        <select
                            value={transferProduct}
                            onChange={e => setTransferProduct(e.target.value)}
                        >
                            <option value="">-- Pilih Produk --</option>
                            {stockList
                                .filter(item => Number(item.id_lokasi) === 1)
                                .map(item => (
                                    <option
                                        key={item.id_produk}
                                        value={item.id_produk}
                                    >
                                        {item.nama_produk} - Stok: {item.jumlah} {item.satuan}
                                    </option>
                                ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Jumlah Transfer</label>
                        <input
                            type="number"
                            min="1"
                            value={transferQty}
                            onChange={e => setTransferQty(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Lokasi Asal</label>
                        <input value="Gudang" disabled />
                    </div>

                    <div className="form-group">
                        <label>Lokasi Tujuan</label>
                        <input value="Area Kasir" disabled />
                    </div>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary"
                            onClick={() => setShowTransfer(false)}
                        >
                            Batal
                        </button>

                        <button
                            type="button"
                            className="primary"
                            onClick={handleTransferStock}
                            disabled={transferLoading}
                        >
                            {transferLoading ? 'Memproses...' : 'Transfer Stok'}
                        </button>
                    </div>
                </div>
            </div>
        )}
    </>;
 }else if(page==='Laporan'){
    content = (
        <ReportPage
            allSales={allSales}
            sales={sales}
            money={money}
            heading={heading}
        />
    );

}else if(page === 'Kategori'){
    content = (
        <CategoryPage
            categoryList={categoryList}
            categoryName={categoryName}
            setCategoryName={setCategoryName}
            categoryEditId={categoryEditId}
            setCategoryEditId={setCategoryEditId}
            saveCategory={saveCategory}
            editCategory={editCategory}
            deleteCategory={deleteCategory}
            heading={heading}
        />
    );}else if(page === 'Supplier'){
 content=<>
    {heading('Supplier','Kelola data pemasok toko pakan')}

    <section className="panel data-panel">
        <div className="panel-head">
            <div>
                <h2>Daftar Supplier</h2>
                <p>{supplierList.length} supplier terdaftar</p>
            </div>
        </div>

        <form onSubmit={saveSupplier} className="data-tools">
            <input
                type="text"
                placeholder="Nama supplier..."
                value={supplierName}
                onChange={e => setSupplierName(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Nomor telepon..."
                value={supplierPhone}
                onChange={e => setSupplierPhone(e.target.value)}
            />

            <input
                type="text"
                placeholder="Alamat supplier..."
                value={supplierAddress}
                onChange={e => setSupplierAddress(e.target.value)}
            />

            <button type="submit" className="primary">
                <Plus />
                {supplierEditId ? 'Simpan Perubahan' : 'Tambah Supplier'}
            </button>

            {supplierEditId && (
                <button
                    type="button"
                    className="secondary"
                    onClick={resetSupplier}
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
                        <th>Nama Supplier</th>
                        <th>No. Telepon</th>
                        <th>Alamat</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {supplierList.map(item => (
                        <tr key={item.id_supplier}>
                            <td>{item.id_supplier}</td>
                            <td>{item.nama_supplier}</td>
                            <td>{item.no_telepon}</td>
                            <td>{item.alamat}</td>
                            <td>
                                <div className="actions">
                                    <button onClick={() => editSupplier(item)}>
                                        Edit
                                    </button>

                                    <button onClick={() => deleteSupplier(item.id_supplier)}>
                                        Hapus
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {!supplierList.length && (
            <div className="empty">Belum ada data supplier.</div>
        )}
    </section>
 </>;


}else if(page === 'Pelanggan'){
 content=<>
    {heading('Pelanggan','Kelola data pelanggan toko pakan')}

    <section className="panel data-panel">
        <div className="panel-head">
            <div>
                <h2>Daftar Pelanggan</h2>
                <p>{customerList.length} pelanggan terdaftar</p>
            </div>
        </div>

        <form onSubmit={saveCustomer} className="data-tools">
            <input
                type="text"
                placeholder="Nama pelanggan..."
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Nomor telepon..."
                value={customerPhone}
                onChange={e => setCustomerPhone(e.target.value)}
            />

            <input
                type="text"
                placeholder="Alamat pelanggan..."
                value={customerAddress}
                onChange={e => setCustomerAddress(e.target.value)}
            />

            <button type="submit" className="primary">
                <Plus />
                {customerEditId ? 'Simpan Perubahan' : 'Tambah Pelanggan'}
            </button>

            {customerEditId && (
                <button
                    type="button"
                    className="secondary"
                    onClick={resetCustomer}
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
                        <th>Nama Pelanggan</th>
                        <th>No. Telepon</th>
                        <th>Alamat</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {customerList.map(item => (
                        <tr key={item.id_pelanggan}>
                            <td>{item.id_pelanggan}</td>
                            <td>{item.nama_pelanggan}</td>
                            <td>{item.no_telepon}</td>
                            <td>{item.alamat}</td>
                            <td>
                                <div className="actions">
                                    <button onClick={() => editCustomer(item)}>
                                        Edit
                                    </button>

                                    <button onClick={() => deleteCustomer(item.id_pelanggan)}>
                                        Hapus
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {!customerList.length && (
            <div className="empty">Belum ada data pelanggan.</div>
        )}
    </section>
 </>;
}else if(page === 'Pembelian'){
    content = (
        <>
            {heading(page, 'Kelola transaksi pembelian toko pakan')}

            <section className="panel data-panel">
                <div className="panel-head">
                    <div>
                        <h2>Form Pembelian</h2>
                        <p>Catat pembelian barang dari supplier</p>
                    </div>
                </div>

                <div className="data-tools">
                    <select
                        value={selectedSupplier}
                        onChange={e => setSelectedSupplier(e.target.value)}
                    >
                        <option value="">-- Pilih Supplier --</option>
                        {supplierList.map(item => (
                            <option
                                key={item.id_supplier}
                                value={item.id_supplier}
                            >
                                {item.nama_supplier}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="data-tools">
                    <select
                        value={selectedProduct}
                        onChange={e => setSelectedProduct(e.target.value)}
                    >
                        <option value="">-- Pilih Produk --</option>
                        {products.map(item => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        min="1"
                        placeholder="Jumlah"
                        value={purchaseQty}
                        onChange={e => setPurchaseQty(e.target.value)}
                    />

                    <input
                        type="number"
                        min="1"
                        placeholder="Harga beli satuan"
                        value={purchasePrice}
                        onChange={e => setPurchasePrice(e.target.value)}
                    />

                    <button
                        type="button"
                        className="primary"
                        onClick={addPurchaseItem}
                    >
                        <Plus /> Tambah Produk
                    </button>
                </div>

                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Produk</th>
                                <th>Jumlah</th>
                                <th>Harga Beli</th>
                                <th>Subtotal</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {purchaseItems.map(item => (
                                <tr key={item.id_produk}>
                                    <td>{item.nama_produk}</td>
                                    <td>{item.jumlah} {item.satuan}</td>
                                    <td>Rp {item.harga_beli.toLocaleString('id-ID')}</td>
                                    <td>Rp {item.subtotal.toLocaleString('id-ID')}</td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => removePurchaseItem(item.id_produk)}
                                        >
                                            <Trash2 size={16} /> Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {!purchaseItems.length && (
                    <div className="empty">
                        Belum ada produk dalam transaksi.
                    </div>
                )}

                <div className="panel-head">
                    <h2>
                        Total Pembelian: Rp {purchaseTotal.toLocaleString('id-ID')}
                    </h2>

                    <button
                        type="button"
                        className="primary"
                        onClick={savePurchase}
                        disabled={purchaseLoading}
                    >
                        {purchaseLoading ? 'Menyimpan...' : 'Simpan Pembelian'}
                    </button>
                </div>
            </section>

            {/* RIWAYAT PEMBELIAN */}
            <section className="panel data-panel">
                <div className="panel-head">
                    <div>
                        <h2>Riwayat Pembelian</h2>
                        <p>{purchaseList.length} transaksi tercatat</p>
                    </div>
                </div>

                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Kode Pembelian</th>
                                <th>Tanggal</th>
                                <th>Supplier</th>
                                <th>Total Pembelian</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>

                        <tbody>
                            {purchaseList.map(item => (
                                <tr key={item.id_pembelian}>
                                    <td>{item.kode_pembelian}</td>
                                    <td>
                                        {new Date(item.tanggal_pembelian)
                                            .toLocaleDateString('id-ID')}
                                    </td>
                                    <td>{item.nama_supplier}</td>
                                    <td>
                                        Rp {Number(item.total_pembelian)
                                            .toLocaleString('id-ID')}
                                    </td>
                                    <td>{item.status}</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="secondary"
                                             onClick={() => getPurchaseDetail(item.id_pembelian)}
                                         >
                                             Detail
                                         </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {!purchaseList.length && (
                    <div className="empty">
                        Belum ada riwayat pembelian.
                    </div>
                )}
            </section>


{/* POP-UP DETAIL PEMBELIAN */}
{(detailLoading || purchaseDetail) && (
    <div
        className="purchase-detail-overlay"
        onClick={() => setPurchaseDetail(null)}
        style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '20px'
        }}
    >
        <div
    className="panel purchase-detail-modal"
    onClick={e => e.stopPropagation()}
    style={{
        width: '100%',
        maxWidth: '560px',
        maxHeight: '88vh',
        overflowY: 'auto',
        background: 'white',
        padding: '24px',
        borderRadius: '16px',
        boxShadow: '0 12px 40px rgba(0,0,0,0.2)'
    }}
>
            <div className="panel-head">
                <h2>Detail Pembelian</h2>

                <button
                    type="button"
                    className="secondary"
                    onClick={() => setPurchaseDetail(null)}
                >
                    <X size={18} /> Tutup
                </button>
            </div>

            {detailLoading ? (
                <div className="empty">Memuat detail pembelian...</div>
            ) : purchaseDetail && (
                <>
                    <div className="data-tools">
                        <div>
                            <strong>Kode Pembelian</strong>
                            <p>{purchaseDetail.kode_pembelian}</p>
                        </div>

                        <div>
                            <strong>Tanggal</strong>
                            <p>
                                {new Date(purchaseDetail.tanggal_pembelian)
                                    .toLocaleDateString('id-ID')}
                            </p>
                        </div>

                        <div>
                            <strong>Supplier</strong>
                            <p>{purchaseDetail.nama_supplier}</p>
                        </div>

                        <div>
                            <strong>Status</strong>
                            <p>{purchaseDetail.status}</p>
                        </div>
                    </div>

                    <h3>Rincian Produk</h3>

                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Produk</th>
                                    <th>Jumlah</th>
                                    <th>Harga Beli</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>

                            <tbody>
                                {purchaseDetail.detail.map(item => (
                                    <tr key={item.id_detail_pembelian}>
                                        <td>{item.nama_produk}</td>
                                        <td>{item.jumlah} {item.satuan}</td>
                                        <td>
                                            Rp {Number(item.harga_beli)
                                                .toLocaleString('id-ID')}
                                        </td>
                                        <td>
                                            Rp {Number(item.subtotal)
                                                .toLocaleString('id-ID')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="panel-head">
                        <h3>Total Pembelian</h3>
                        <h2>
                            Rp {Number(purchaseDetail.total_pembelian)
                                .toLocaleString('id-ID')}
                        </h2>
                    </div>
                </>
            )}
        </div>
    </div>
)}
</>
    );


}else{
    content = (
        <>
            {heading(page,'Kelola data '+page.toLowerCase()+' toko pakan')}
            <section className="panel placeholder-page">
                <div className="placeholder-icon"><Settings size={30}/></div>
                <h2>Halaman {page}</h2>
                <p>Navigasi sudah disiapkan mengikuti mockup. Isi fitur halaman ini dapat dilanjutkan setelah desainnya selesai.</p>
                <button className="secondary" onClick={()=>go('Dashboard')}>
                    Kembali ke Dashboard
                </button>
            </section>
        </>
    );
}


 return shell(content);
}
