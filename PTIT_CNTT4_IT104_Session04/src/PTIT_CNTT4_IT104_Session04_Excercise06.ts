type Product = {
    id: string;
    name: string;
    price: number;
    category: {
        id: string;
        name: string;
    };
    discount?: number; 
};

const listProduct: Product[] = [
    {
        id: "P001",
        name: "Áo thun",
        price: 200000,
        category: { id: "C1", name: "Thời trang" },
        discount: 10, 
    },
    {
        id: "P002",
        name: "Tai nghe Bluetooth",
        price: 500000,
        category: { id: "C2", name: "Điện tử" },
    },
    {
        id: "P003",
        name: "Giày thể thao",
        price: 800000,
        category: { id: "C1", name: "Thời trang" },
        discount: 20,
    }
];

function getFinalPrice(product: Product): number {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}

function printProductInfo(product: Product): void {
    const finalPrice = getFinalPrice(product);
    console.log(`Sản phẩm: ${product.name} - Mã: ${product.id}`);
    console.log(`Danh mục: ${product.category.name} (ID: ${product.category.id})`);
    console.log(`Giá gốc: ${product.price} VNĐ`);
    if (product.discount) {
        console.log(`Giảm giá: ${product.discount}%`);
        console.log(`Giá sau giảm: ${finalPrice} VNĐ`);
    } else {
        console.log(`Không có giảm giá`);
    }
    console.log("-----------------------------");
}

for (const product of listProduct) {
    printProductInfo(product);
}
