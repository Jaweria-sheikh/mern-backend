import { Order } from '../models/Order.js';

function generateOrderNumber() {
  return 'ORD-' + Math.floor(100000 + Math.random() * 900000);
}

export async function createOrder(req, res, next) {
  try {
    const { items, shipping, discount = 0, customerEmail } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item' });
    }
    if (!shipping?.fullName || !shipping?.address || !shipping?.city || !shipping?.postalCode) {
      return res.status(400).json({ message: 'Complete shipping details are required' });
    }

    const email = (customerEmail || shipping.email || req.user?.email || '').toLowerCase().trim();
    if (!email) {
      return res.status(400).json({ message: 'Customer email is required' });
    }

    const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
    const safeDiscount = Math.max(0, Math.min(subtotal, Number(discount) || 0));
    const total = Math.max(0, subtotal - safeDiscount);

    const normalizedItems = items.map((item) => ({
      productId: String(item._id || item.productId || ''),
      name: item.name,
      category: item.category,
      metal: item.metal,
      gemstone: item.gemstone,
      image: item.image,
      selectedSize: item.selectedSize || 'One Size',
      engraving: item.engraving || '',
      qty: Number(item.qty) || 1,
      price: Number(item.price) || 0,
    }));

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      user: req.user?._id || null,
      customerEmail: email,
      items: normalizedItems,
      shipping: { ...shipping, email },
      subtotal,
      discount: safeDiscount,
      total,
      status: 'Confirmed — Atelier Preparing',
    });

    res.status(201).json({
      _id: order.orderNumber,
      orderId: order._id,
      createdAt: order.createdAt,
      status: order.status,
      items: order.items,
      shipping: order.shipping,
      subtotal: order.subtotal,
      discount: order.discount,
      total: order.total,
      customerEmail: order.customerEmail,
    });
  } catch (err) {
    next(err);
  }
}

export async function getOrders(req, res, next) {
  try {
    const query = {};
    if (req.user) {
      query.$or = [{ user: req.user._id }, { customerEmail: req.user.email }];
    } else if (req.query.email) {
      query.customerEmail = String(req.query.email).toLowerCase().trim();
    } else {
      return res.json([]);
    }

    const orders = await Order.find(query).sort({ createdAt: -1 }).lean();
    res.json(
      orders.map((o) => ({
        _id: o.orderNumber,
        orderId: o._id,
        createdAt: o.createdAt,
        status: o.status,
        items: o.items,
        shipping: o.shipping,
        subtotal: o.subtotal,
        discount: o.discount,
        total: o.total,
        customerEmail: o.customerEmail,
      }))
    );
  } catch (err) {
    next(err);
  }
}
