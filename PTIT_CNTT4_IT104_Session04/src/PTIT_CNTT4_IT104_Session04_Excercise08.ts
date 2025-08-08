type OrderItem = {
    readonly id: string;
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

type Order = {
    readonly orderId: string;
    customerName: string;
    items: OrderItem[];
};

function calculateOrderTotal(order: Order): number {
    let total = 0;

    for (const item of order.items) {
        let itemTotal = item.price * item.quantity;

        if (item.discount) {
            itemTotal *= (1 - item.discount / 100);
        }

        total += itemTotal;
    }

    return total;
}

function printOrder(order: Order): void {
    console.log(`Đơn hàng #${order.orderId}`);
    console.log(`Khách hàng: ${order.customerName}`);
    console.log(`Chi tiết sản phẩm:`);

    for (const item of order.items) {
        const { id, name, price, quantity, discount } = item;
        const lineTotal = price * quantity * (discount ? (1 - discount / 100) : 1);
        const discountText = discount ? ` (Giảm ${discount}%)` : "";

        console.log(`- ${name} [${id}]: ${price} x ${quantity}${discountText} = ${lineTotal.toFixed(2)} VNĐ`);
    }

    const total = calculateOrderTotal(order);
    console.log(`Tổng đơn hàng: ${total.toFixed(2)} VNĐ`);
}

const orderExample: Order = {
    orderId: "ORD12345",
    customerName: "Nguyễn Văn A",
    items: [
        {
            id: "P001",
            name: "Áo sơ mi",
            price: 300000,
            quantity: 2,
        },
        {
            id: "P002",
            name: "Quần jean",
            price: 500000,
            quantity: 1,
            discount: 10
        },
        {
            id: "P003",
            name: "Thắt lưng",
            price: 150000,
            quantity: 1
        }
    ]
};

printOrder(orderExample);
