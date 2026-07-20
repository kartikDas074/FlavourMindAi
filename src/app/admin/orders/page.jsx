'use client';

import React, { useState, useEffect } from 'react';
import { getOrders, updateOrder } from '@/lib/orders';

export default function AdminOrdersPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [paymentStatus, setPaymentStatus] = useState('all');
  const [orderType, setOrderType] = useState('all');
  const [paymentMethod, setPaymentMethod] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await getOrders({
        page,
        limit,
        search,
        status,
        paymentStatus,
        orderType,
        paymentMethod,
        sort,
      });

      if (res.success) {
        setOrders(res.data);
        setPagination(res.pagination);
        setSummary(res.summary);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [page, status, paymentStatus, orderType, paymentMethod, sort]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchOrders();
  };

  const handleStatusChange = async (id, updatedFields) => {
    try {
      const res = await updateOrder(id, updatedFields);
      if (res.success) {
        setOrders((prev) =>
          prev.map((ord) => (ord._id === id || ord._id?.$oid === id ? { ...ord, ...updatedFields } : ord))
        );
        fetchOrders();
      } else {
        alert(res.message || 'Failed to update order');
      }
    } catch (error) {
      alert('Error updating order');
    }
  };

  const getOrderIdString = (order) => {
    if (typeof order._id === 'object' && order._id?.$oid) return order._id.$oid;
    return order._id;
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Summary Cards */}
        <div className="border-b border-zinc-800 pb-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-50 to-zinc-400 bg-clip-text text-transparent">
              Kitchen & Order Control
            </h1>
            <p className="text-zinc-500 text-sm font-medium">
              Manage incoming requests, billing info, and chef operations.
            </p>
          </div>
        </div>

        {/* Dashboard Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-500 font-semibold uppercase">Total Revenue</p>
            <p className="text-2xl font-bold text-amber-500">${summary?.totalRevenue || 0}</p>
          </div>
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-500 font-semibold uppercase">Total Orders</p>
            <p className="text-2xl font-bold text-zinc-200">{summary?.totalOrders || 0}</p>
          </div>
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-500 font-semibold uppercase">Pending</p>
            <p className="text-2xl font-bold text-amber-400">{summary?.pendingOrders || 0}</p>
          </div>
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-500 font-semibold uppercase">Completed</p>
            <p className="text-2xl font-bold text-green-400">{summary?.completedOrders || 0}</p>
          </div>
          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-500 font-semibold uppercase">Cancelled</p>
            <p className="text-2xl font-bold text-red-400">{summary?.cancelledOrders || 0}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder="Search by Order ID (e.g. ORD-92842) or Customer Name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-amber-500 text-zinc-200"
            />
            <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-zinc-950 px-5 py-2 rounded-lg text-sm font-semibold transition">
              Filter
            </button>
          </form>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div>
              <label className="text-xs text-zinc-500 font-medium block mb-1">Order Status</label>
              <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-lg p-2 text-zinc-300">
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cooking">Cooking</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-zinc-500 font-medium block mb-1">Payment Status</label>
              <select value={paymentStatus} onChange={(e) => { setPaymentStatus(e.target.value); setPage(1); }} className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-lg p-2 text-zinc-300">
                <option value="all">All Payment</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="failed">Failed</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-zinc-500 font-medium block mb-1">Order Type</label>
              <select value={orderType} onChange={(e) => { setOrderType(e.target.value); setPage(1); }} className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-lg p-2 text-zinc-300">
                <option value="all">All Types</option>
                <option value="Delivery">Delivery</option>
                <option value="Dinein">Dine-In</option>
                <option value="Takeaway">Takeaway</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-zinc-500 font-medium block mb-1">Payment Method</label>
              <select value={paymentMethod} onChange={(e) => { setPaymentMethod(e.target.value); setPage(1); }} className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-lg p-2 text-zinc-300">
                <option value="all">All Methods</option>
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="Card">Card</option>
                <option value="bKash">bKash</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-zinc-500 font-medium block mb-1">Sort By</label>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 text-xs rounded-lg p-2 text-zinc-300">
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="priceLow">Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders Layout - Advanced Card Grid */}
        {loading ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-zinc-500 text-xs">Processing data...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center text-zinc-500 text-sm border border-zinc-800 rounded-xl bg-zinc-900">No records found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => {
              const currentId = getOrderIdString(order);
              return (
                <div key={currentId} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-zinc-700 transition">

                  {/* Card Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-amber-500 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                        {order.orderId}
                      </span>
                      <p className="text-xs text-zinc-500 mt-1">
                        {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-extrabold text-zinc-100">${order.billing?.totalAmount}</p>
                      <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full font-medium">
                        {order.orderType}
                      </span>
                    </div>
                  </div>

                  {/* Customer Preview */}
                  <div className="flex items-center gap-3 bg-zinc-950 p-2.5 rounded-lg border border-zinc-800/50">
                    <img
                      src={order.customer?.avatar || "https://i.pravatar.cc/150"}
                      alt={order.customer?.name}
                      className="w-9 h-9 rounded-full object-cover border border-zinc-800"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold text-zinc-200 truncate">{order.customer?.name}</p>
                        {order.customer?.loyaltyLevel && (
                          <span className="text-[9px] bg-zinc-800 text-amber-400 px-1.5 rounded border border-zinc-700">
                            {order.customer.loyaltyLevel}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-500 truncate">{order.customer?.phone}</p>
                    </div>
                  </div>

                  {/* Items Summary (Food Images Grid) */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-zinc-400">Items ({order.items?.length || 0})</p>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {order.items?.map((item, index) => (
                        <div key={index} className="relative group flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.foodName}
                            className="w-10 h-10 rounded-lg object-cover border border-zinc-800"
                            title={`${item.foodName} x ${item.quantity}`}
                          />
                          <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                            {item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Controls */}
                  <div className="grid grid-cols-2 gap-2 border-t border-zinc-800/80 pt-3">
                    <div>
                      <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Status</label>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(currentId, { status: e.target.value })}
                        className="w-full text-xs font-bold rounded-lg p-2 bg-zinc-950 border border-zinc-800 text-zinc-300"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cooking">Cooking</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Payment</label>
                      <select
                        value={order.paymentStatus}
                        onChange={(e) => handleStatusChange(currentId, { paymentStatus: e.target.value })}
                        className="w-full text-xs font-bold rounded-lg p-2 bg-zinc-950 border border-zinc-800 text-zinc-300"
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                      </select>
                    </div>
                  </div>

                  {/* View Details Button */}
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold rounded-lg transition"
                  >
                    Inspect Full Order
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Server Side Controlled Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="bg-zinc-900 border border-zinc-800 px-6 py-4 flex items-center justify-between rounded-xl">
            <span className="text-xs text-zinc-500">
              Showing page <strong className="text-zinc-300">{pagination.currentPage}</strong> of <strong className="text-zinc-300">{pagination.totalPages}</strong>
            </span>
            <div className="flex gap-2">
              <button
                disabled={!pagination.hasPrev}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-300 hover:bg-zinc-800 disabled:opacity-40 disabled:hover:bg-zinc-950 transition"
              >
                Prev
              </button>
              <button
                disabled={!pagination.hasNext}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-300 hover:bg-zinc-800 disabled:opacity-40 disabled:hover:bg-zinc-950 transition"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Advanced Inspection Popup Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl my-8">

            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
                  <span>Inspection:</span>
                  <span className="text-amber-500 font-mono text-sm">{selectedOrder.orderId}</span>
                </h3>
                <p className="text-xs text-zinc-500">System reference: {getOrderIdString(selectedOrder)}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-zinc-400 hover:text-zinc-200 text-lg">✕</button>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">

              {/* Left Column: Customer & Delivery Info */}
              <div className="space-y-4">
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <h4 className="font-bold text-amber-500 text-[11px] uppercase tracking-wider">Customer Meta</h4>
                  <div className="space-y-1 text-zinc-300">
                    <p><span className="text-zinc-500">Name:</span> {selectedOrder.customer?.name}</p>
                    <p><span className="text-zinc-500">Email:</span> {selectedOrder.customer?.email}</p>
                    <p><span className="text-zinc-500">Phone:</span> {selectedOrder.customer?.phone}</p>
                    <p><span className="text-zinc-500">Loyalty Level:</span> <span className="text-amber-400 font-semibold">{selectedOrder.customer?.loyaltyLevel}</span></p>
                    <p><span className="text-zinc-500">Prev Orders:</span> {selectedOrder.customer?.previousOrders} times</p>
                    <p><span className="text-zinc-500">Total Spent:</span> ${selectedOrder.customer?.totalSpending}</p>
                  </div>
                </div>

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <h4 className="font-bold text-amber-500 text-[11px] uppercase tracking-wider">Logistics & Service</h4>
                  <div className="space-y-1 text-zinc-300">
                    <p><span className="text-zinc-500">Order Type:</span> {selectedOrder.orderType}</p>
                    <p><span className="text-zinc-500">Payment Method:</span> {selectedOrder.paymentMethod}</p>
                    <p><span className="text-zinc-500">ETA Spec:</span> {selectedOrder.estimatedDeliveryTime}</p>
                    <p className="truncate"><span className="text-zinc-500">Address:</span> {selectedOrder.customer?.deliveryAddress || 'N/A'}</p>
                    {selectedOrder.tableNumber && <p><span className="text-zinc-500">Table Number:</span> {selectedOrder.tableNumber}</p>}
                  </div>
                </div>
              </div>

              {/* Right Column: Chef assignment & Logistics */}
              <div className="space-y-4">
                {selectedOrder.assignedChef && (
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                    <h4 className="font-bold text-blue-400 text-[11px] uppercase tracking-wider">Assigned Kitchen Staff</h4>
                    <div className="space-y-1 text-zinc-300">
                      <p><span className="text-zinc-500">Chef Name:</span> {selectedOrder.assignedChef.name}</p>
                      <p><span className="text-zinc-500">Station Unit:</span> {selectedOrder.assignedChef.station}</p>
                      <p><span className="text-zinc-500">Est. Cooking:</span> {selectedOrder.assignedChef.estimatedCookingTime}</p>
                      <p><span className="text-zinc-500">Priority:</span> <span className="text-red-400 font-semibold">{selectedOrder.assignedChef.priorityLevel}</span></p>
                    </div>
                  </div>
                )}

                {/* Final Bill Calculation */}
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <h4 className="font-bold text-green-400 text-[11px] uppercase tracking-wider">Financial Breakdown</h4>
                  <div className="space-y-1.5 text-zinc-300">
                    <div className="flex justify-between"><span>Gross Subtotal:</span><span>${selectedOrder.billing?.subtotal}</span></div>
                    <div className="flex justify-between text-zinc-500"><span>Gov Tax:</span><span>+${selectedOrder.billing?.tax}</span></div>
                    <div className="flex justify-between text-zinc-500"><span>Delivery Fee:</span><span>+${selectedOrder.billing?.deliveryFee}</span></div>
                    {selectedOrder.billing?.couponDiscount > 0 && <div className="flex justify-between text-red-400"><span>Coupon Discount:</span><span>-${selectedOrder.billing?.couponDiscount}</span></div>}
                    {selectedOrder.billing?.aiDiscount > 0 && <div className="flex justify-between text-purple-400"><span>AI Dynamic Offer:</span><span>-${selectedOrder.billing?.aiDiscount}</span></div>}
                    <div className="border-t border-zinc-800 my-1 pt-1 flex justify-between font-extrabold text-sm text-zinc-100">
                      <span>Total Invoice:</span>
                      <span className="text-amber-500">${selectedOrder.billing?.totalAmount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row: Ordered Menu Items Details */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Cart Contents</h4>
              <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
                {selectedOrder.items?.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-start justify-between gap-4 text-xs">
                    <div className="flex gap-3">
                      <img src={item.image} alt={item.foodName} className="w-12 h-12 rounded-lg object-cover border border-zinc-800" />
                      <div>
                        <p className="font-bold text-zinc-200">{item.foodName}</p>
                        <p className="text-zinc-500 text-[11px]">Unit: ${item.unitPrice} | Quantity: {item.quantity}</p>
                        {item.customizationNotes && (
                          <p className="text-amber-400/90 text-[10px] mt-1 italic font-medium">
                            Note: "{item.customizationNotes}"
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="font-bold text-zinc-200">${item.subtotal}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Close Button */}
            <div className="pt-2">
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl text-xs font-bold transition"
              >
                Dismiss View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}