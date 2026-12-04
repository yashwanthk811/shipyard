"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const ReviewList = dynamic(() => import("./ReviewList"), {
    loading: () => <p role="status">Loading reviews…</p>,
});

export default function Reviews({ productId }: { productId: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section aria-labelledby="reviews-title">
            <h2 id="reviews-title">Customer reviews</h2>
            <button
                type="button"
                aria-controls="product-reviews"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
            >
                {isOpen ? "Hide reviews" : "Show reviews"}
            </button>
            <div id="product-reviews" hidden={!isOpen}>
                {isOpen && (
                    <ReviewList productId={productId} />
                )}
            </div>
        </section>
    );
}
