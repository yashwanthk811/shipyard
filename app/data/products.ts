
// The shape of one product. Everything in the app is typed against this.
export interface Product {
    id: string;
    name: string;
    tagline: string;
    price: number;
    category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
    emoji: string;
    accent: string; // card art background color
    description: string;
    specs: string[];
    image: string;
}

export const products: Product[] = [
    {
        id: "wave-runner",
        name: "Wave Runner",
        tagline: "Everyday running sneakers built for long miles.",
        price: 129,
        category: "Sneakers",
        emoji: "👟",
        accent: "#6c8cff",
        description:
            "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
        specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
        image: "/products/wave-runner.png",
    },
    {
        id: "pulse-buds",
        name: "Pulse Buds",
        tagline: "Wireless earbuds with deep, clean bass.",
        price: 89,
        category: "Audio",
        emoji: "🎧",
        accent: "#a06cff",
        description:
            "Compact earbuds with active noise cancellation and an eight-hour battery.",
        specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
        image: "/products/headphones.jpg",
    },
    {
        id: "handheld-fan",
        name: "Breeze Mini",
        tagline: "A pocket-sized fan for cool comfort on the go.",
        price: 39,
        category: "Gadgets",
        emoji: "🪭",
        accent: "#5fc9b5",
        description:
            "A quiet, rechargeable handheld fan with adjustable speeds and a lightweight design.",
        specs: ["3 speed settings", "USB-C rechargeable", "Up to 8h runtime", "Lightweight design"],
        image: "/products/fan.png",
    },
    {
        id: "keyboard",
        name: "Mechanical Keyboard",
        tagline: "A responsive keyboard for work and play.",
        price: 99,
        category: "Gadgets",
        emoji: "⌨️",
        accent: "#6c8cff",
        description:
            "A compact mechanical keyboard with tactile keys and a durable design for everyday use.",
        specs: ["Tactile mechanical switches", "Compact layout", "USB-C connection", "Durable keycaps"],
        image: "/products/keyboard.jpg",
    },
    {
        id: "lamp",
        name: "Modern Desk Lamp",
        tagline: "A warm, focused glow for your workspace.",
        price: 59,
        category: "Gadgets",
        emoji: "💡",
        accent: "#e5a84b",
        description:
            "A minimalist desk lamp that brings comfortable, practical lighting to your home or office.",
        specs: ["Adjustable light direction", "Soft diffused glow", "Energy efficient", "Space-saving design"],
        image: "/products/lamp.jpg",
    },
    {
        id: "shoe",
        name: "Everyday Shoe",
        tagline: "Versatile comfort for wherever the day leads.",
        price: 89,
        category: "Sneakers",
        emoji: "👟",
        accent: "#79a86b",
        description:
            "A comfortable everyday shoe with a cushioned feel and a versatile style.",
        specs: ["Cushioned insole", "Breathable upper", "Durable outsole", "Unisex sizing"],
        image: "/products/shoe.jpg",
    },
    {
        id: "sunglasses",
        name: "Everyday Sunglasses",
        tagline: "Classic shades with easy all-day style.",
        price: 69,
        category: "Gadgets",
        emoji: "🕶️",
        accent: "#8b78bd",
        description:
            "Lightweight sunglasses with a timeless frame for comfortable everyday wear.",
        specs: ["UV protection", "Lightweight frame", "Comfortable fit", "Protective case included"],
        image: "/products/sunglasses.jpg",
    },
];

// Helper: look up one product by its id. Returns undefined if not found.
export function getProduct(id: string): Product | undefined {
    return products.find((p) => p.id === id);
}