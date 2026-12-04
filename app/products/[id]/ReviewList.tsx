type Review = {
    author: string;
    rating: number;
    text: string;
};

const reviewsByProduct: Record<string, Review[]> = {
    "wave-runner": [
        { author: "Maya", rating: 5, text: "Lightweight and comfortable even on longer runs." },
        { author: "Jordan", rating: 4, text: "Great cushioning and a breathable fit." },
    ],
    "pulse-buds": [
        { author: "Sam", rating: 5, text: "Clear sound and the noise cancellation works well." },
        { author: "Alex", rating: 4, text: "Comfortable for commuting and easy to charge." },
    ],
    "handheld-fan": [
        { author: "Riley", rating: 5, text: "Small enough to carry and surprisingly quiet." },
        { author: "Casey", rating: 4, text: "The adjustable speeds are useful on warm days." },
    ],
    keyboard: [
        { author: "Taylor", rating: 5, text: "Satisfying keys and a compact layout for my desk." },
        { author: "Morgan", rating: 4, text: "Feels sturdy and is easy to set up." },
    ],
    lamp: [
        { author: "Jamie", rating: 5, text: "The light is comfortable for evening work." },
        { author: "Drew", rating: 4, text: "A simple design that fits nicely on my desk." },
    ],
    shoe: [
        { author: "Avery", rating: 5, text: "Comfortable for everyday wear and easy to style." },
        { author: "Quinn", rating: 4, text: "Good cushioning and a nice fit out of the box." },
    ],
    sunglasses: [
        { author: "Robin", rating: 5, text: "Lightweight frames that are comfortable all day." },
        { author: "Lee", rating: 4, text: "Classic look and a comfortable fit." },
    ],
};

export default function ReviewList({ productId }: { productId: string }) {
    const reviews = reviewsByProduct[productId] ?? [];

    if (reviews.length === 0) {
        return <p>No sample reviews are available yet.</p>;
    }

    return (
        <ol aria-label="Sample customer reviews">
            {reviews.map((review) => (
                <li key={review.author}>
                    <h3>{review.author}</h3>
                    <p>{review.rating} out of 5 stars</p>
                    <p>{review.text}</p>
                </li>
            ))}
        </ol>
    );
}
