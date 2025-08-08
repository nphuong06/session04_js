function calculateInvoiceTotal(invoice) {
    let total = 0;
    for (const order of invoice.orders) {
        for (const item of order.items) {
            total += item.goods.price * item.quantity;
        }
    }
    return total;
}
function getUnpaidOrders(invoice) {
    return invoice.orders.filter(order => !order.isPaid);
}
function printInvoice(invoice) {
    console.log(`HÓA ĐƠN: #${invoice.invoiceId} - Ngày tạo: ${invoice.createdAt.toISOString().split('T')[0]}`);
    console.log('--------------------------');
    for (const order of invoice.orders) {
        console.log(`\nĐƠN HÀNG: #${order.orderId} - ${order.customerName}`);
        let orderTotal = 0;
        for (const item of order.items) {
            const itemTotal = item.goods.price * item.quantity;
            orderTotal += itemTotal;
            const noteText = item.note ? ` (note: ${item.note})` : '';
            console.log(`- ${item.goods.name} x ${item.quantity} → ${itemTotal.toLocaleString()} VND${noteText}`);
        }
        console.log(`Tổng đơn: ${orderTotal.toLocaleString()} VND`);
        console.log(`Trạng thái: ${order.isPaid ? 'ĐÃ THANH TOÁN' : 'CHƯA THANH TOÁN'}`);
    }
    console.log(`\n>> Tổng cộng hóa đơn: ${calculateInvoiceTotal(invoice).toLocaleString()} VND`);
}
const goods1 = { id: "g1", name: "Áo sơ mi", price: 250000 };
const goods2 = { id: "g2", name: "Quần jean", price: 400000 };
const goods3 = { id: "g3", name: "Váy hoa", price: 700000 };
const purchaseOrder1 = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    deliveryAddress: "Hà Nội",
    isPaid: true,
    items: [
        { goods: goods1, quantity: 2 },
        { goods: goods2, quantity: 1 }
    ]
};
const purchaseOrder2 = {
    orderId: "ORD002",
    customerName: "Trần Thị B",
    deliveryAddress: "TP. HCM",
    isPaid: false,
    items: [
        { goods: goods3, quantity: 1, note: "size M" }
    ]
};
const invoiceExample = {
    invoiceId: "INV001",
    createdAt: new Date("2024-05-14"),
    orders: [purchaseOrder1, purchaseOrder2]
};
printInvoice(invoiceExample);
console.log("\n>> Đơn chưa thanh toán:", getUnpaidOrders(invoiceExample));
