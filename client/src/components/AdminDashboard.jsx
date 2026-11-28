import React, { useState, useEffect } from 'react';
import { X, TrendingUp, Package, ShoppingBag, AlertTriangle, Plus, Trash2, CheckCircle2, Phone, MessageSquare, RefreshCw } from 'lucide-react';
import StickerArt from './StickerArt';

export default function AdminDashboard({ isOpen, onClose, onRefreshProducts }) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('orders'); // orders, products, custom, stats
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [customRequests, setCustomRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // New product form state
  const [newProduct, setNewProduct] = useState({
    title: '',
    category: 'tounsi',
    price: '4.0',
    originalPrice: '5.0',
    finish: 'Holographique',
    size: '7 x 7 cm',
    badge: 'Nouveau',
    stock: '50',
    description: 'Sticker vinyle waterproof découpé à la forme.'
  });
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, productsRes, analyticsRes, customRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/products'),
        fetch('/api/analytics'),
        fetch('/api/custom-requests')
      ]);

      if (ordersRes.ok) setOrders(await ordersRes.json());
      if (productsRes.ok) setProducts(await productsRes.json());
      if (analyticsRes.ok) setAnalytics(await analyticsRes.json());
      if (customRes.ok) setCustomRequests(await customRes.json());
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        fetchData();
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsAddingProduct(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });

      if (res.ok) {
        setActionSuccess('Sticker ajouté avec succès au catalogue !');
        setTimeout(() => setActionSuccess(''), 3000);
        setNewProduct({
          title: '',
          category: 'tounsi',
          price: '4.0',
          originalPrice: '5.0',
          finish: 'Holographique',
          size: '7 x 7 cm',
          badge: 'Nouveau',
          stock: '50',
          description: 'Sticker vinyle waterproof découpé à la forme.'
        });
        fetchData();
        if (onRefreshProducts) onRefreshProducts();
      }
    } catch (err) {
      console.error('Error adding product:', err);
    } finally {
      setIsAddingProduct(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce sticker ?')) return;

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        setProducts(prev => prev.filter(p => p.id !== productId));
        if (onRefreshProducts) onRefreshProducts();
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-6xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-4 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-sm">
              ⚙️
            </div>
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                Tableau de Bord Sticoeur 🇹🇳
                <span className="text-[10px] bg-brand-500/20 text-brand-400 font-bold px-2 py-0.5 rounded-full border border-brand-500/30">
                  Admin Live
                </span>
              </h2>
              <p className="text-xs text-slate-400">Gestion des commandes, stocks et devis clients</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchData}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition"
              title="Rafraîchir"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Actualiser</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats Row */}
        {analytics && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-4 sm:p-6 border-b border-slate-800 bg-slate-950/30">
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-xs font-semibold text-slate-400">Chiffre d'Affaires</span>
              <div className="text-xl font-black text-brand-400 mt-1">
                {analytics.totalRevenue.toFixed(1)} <span className="text-xs">DT</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-xs font-semibold text-slate-400">Total Commandes</span>
              <div className="text-xl font-black text-white mt-1">
                {analytics.totalOrders}
                <span className="text-xs text-amber-400 font-bold ml-2">({analytics.pendingOrders} en cours)</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-xs font-semibold text-slate-400">Commandes Livrées</span>
              <div className="text-xl font-black text-emerald-400 mt-1">
                {analytics.deliveredOrders}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-xs font-semibold text-slate-400">Alertes Stock Faible</span>
              <div className="text-xl font-black text-rose-400 mt-1">
                {analytics.lowStockCount} stickers
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 px-4 sm:px-6 bg-slate-950/20 text-xs font-bold gap-2 pt-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'orders'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            📦 Commandes ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'products'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            🏷️ Gestion Catalogue & Stock ({products.length})
          </button>

          <button
            onClick={() => setActiveTab('custom')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'custom'
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            ✨ Devis Sur-Mesure ({customRequests.length})
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {actionSuccess && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              {actionSuccess}
            </div>
          )}

          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <p className="text-center text-slate-500 py-8 text-xs">Aucune commande enregistrée pour le moment.</p>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                      <div>
                        <span className="font-mono font-bold text-brand-400 text-sm">#{order.id}</span>
                        <span className="text-xs text-slate-500 ml-2">
                          {new Date(order.createdAt).toLocaleString('fr-TN')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Status selector */}
                        <select
                          value={order.status || 'nouveau'}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className="bg-slate-900 border border-slate-700 text-xs text-white rounded-xl px-2.5 py-1.5 focus:outline-none"
                        >
                          <option value="nouveau">🟡 Nouvelle Commande</option>
                          <option value="en_cours">🟠 En préparation</option>
                          <option value="expedie">🔵 Expédiée</option>
                          <option value="livre">🟢 Livrée & Payée</option>
                          <option value="annule">🔴 Annulée</option>
                        </select>

                        {/* Direct WhatsApp ping button */}
                        <a
                          href={`https://wa.me/216${order.customer.phone.replace(/\D/g, '')}?text=Bonjour%20${encodeURIComponent(order.customer.fullName)}%20!%20C'est%20Sticoeur%20au%20sujet%20de%20votre%20commande%20%23${order.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs flex items-center gap-1 font-bold"
                          title="Contacter le client sur WhatsApp"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">WhatsApp</span>
                        </a>
                      </div>
                    </div>

                    {/* Customer Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-slate-500">Client : </span>
                        <strong className="text-white">{order.customer.fullName}</strong>
                        <span className="text-brand-400 ml-1">({order.customer.phone})</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Destination : </span>
                        <strong className="text-white">{order.customer.governorate}</strong>
                        {order.customer.city && <span> - {order.customer.city}</span>}
                        {order.customer.address && <p className="text-slate-400 text-[11px] mt-0.5">{order.customer.address}</p>}
                      </div>
                    </div>

                    {/* Items table */}
                    <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80 text-xs">
                      <div className="text-[11px] font-bold text-slate-400 mb-1">Articles commandés :</div>
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-slate-300">
                            <span>• {item.title} ({item.finish || 'Holo'}) x{item.quantity}</span>
                            <span className="font-mono text-white">{(item.price * item.quantity).toFixed(1)} DT</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-800 flex justify-between font-bold">
                        <span className="text-slate-400">Total avec livraison ({order.shipping} DT) :</span>
                        <span className="text-brand-400 font-mono text-sm">{order.total.toFixed(1)} DT</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 2: PRODUCTS CRUD */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              {/* Add New Product Form */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-brand-400" />
                  Ajouter un nouveau sticker au catalogue
                </h3>

                <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1">Titre du sticker *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Taxi Jaune 9attous"
                      value={newProduct.title}
                      onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Catégorie *</label>
                    <select
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                    >
                      <option value="tounsi">🇹🇳 100% Tounsi</option>
                      <option value="tech">⚡ Tech & Dev</option>
                      <option value="anime">🎮 Anime & Gaming</option>
                      <option value="aesthetic">🎨 Aesthetic & Art</option>
                      <option value="packs">📦 Packs & Bundles</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Prix (DT) *</label>
                    <input
                      type="number"
                      step="0.5"
                      required
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Finition</label>
                    <select
                      value={newProduct.finish}
                      onChange={(e) => setNewProduct({ ...newProduct, finish: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                    >
                      <option value="Holographique">Holographique</option>
                      <option value="Mat">Mat Toucher Doux</option>
                      <option value="Brillant">Brillant Glacé</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Stock disponible</label>
                    <input
                      type="number"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Badge promo</label>
                    <input
                      type="text"
                      placeholder="Ex: Best Seller, Hot, Nouveau"
                      value={newProduct.badge}
                      onChange={(e) => setNewProduct({ ...newProduct, badge: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      disabled={isAddingProduct}
                      className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition"
                    >
                      {isAddingProduct ? 'Ajout...' : '+ Ajouter ce sticker'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Products List Table */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 font-bold">
                    <tr>
                      <th className="p-3">Sticker</th>
                      <th className="p-3">Catégorie</th>
                      <th className="p-3">Prix</th>
                      <th className="p-3">Finition</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {products.map((prod) => (
                      <tr key={prod.id} className="hover:bg-slate-900/40">
                        <td className="p-3 flex items-center gap-2">
                          <StickerArt type={prod.illustrationType} size="sm" className="w-8 h-8" />
                          <span className="font-bold text-white">{prod.title}</span>
                        </td>
                        <td className="p-3 text-slate-400">{prod.categoryName || prod.category}</td>
                        <td className="p-3 font-mono font-bold text-brand-400">{prod.price.toFixed(1)} DT</td>
                        <td className="p-3">{prod.finish}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            prod.stock <= 20 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'
                          }`}>
                            {prod.stock} pcs
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleDeleteProduct(prod.id)}
                            className="p-1.5 text-slate-500 hover:text-rose-400 transition"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOM REQUESTS */}
          {activeTab === 'custom' && (
            <div className="space-y-3">
              {customRequests.length === 0 ? (
                <p className="text-center text-slate-500 py-8 text-xs">Aucune demande de devis en attente.</p>
              ) : (
                customRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-white text-sm">{req.name}</strong>
                        <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono text-[10px]">
                          {req.quantity} pièces
                        </span>
                        <span className="text-slate-500 text-[10px]">({req.size} • {req.finish})</span>
                      </div>
                      <p className="text-slate-400 mt-1">{req.details || 'Aucune description spécifique fournie.'}</p>
                      <div className="text-slate-500 text-[11px] mt-1">
                        Demandé le {new Date(req.createdAt).toLocaleDateString('fr-TN')}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <a
                        href={`https://wa.me/216${req.phone.replace(/\D/g, '')}?text=Bonjour%20${encodeURIComponent(req.name)}%20!%20C'est%20Sticoeur%20au%20sujet%20de%20votre%20devis%20de%20stickers%20personnalisés`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Contacter sur WhatsApp ({req.phone})</span>
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
