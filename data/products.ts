export interface Product {
   id: string;
   name: string;
   subName: string;
   price: string;
   description: string;
   folderPath: string;
   themeColor: string;
   gradient: string;
   features: string[];
   stats: { label: string; val: string }[];
   section1: { title: string; subtitle: string };
   section2: { title: string; subtitle: string };
   section3: { title: string; subtitle: string };
   section4: { title: string; subtitle: string };
   detailsSection: { title: string; description: string; imageAlt: string };
   freshnessSection: { title: string; description: string };
   buyNowSection: {
       price: string;
       unit: string;
       processingParams: string[];
       deliveryPromise: string;
       returnPolicy: string;
   };
   /** New fields from Google Doc */
   hero: { title: string; subtitle: string };
   videoUrl: string;
    storyImage: string;
    benefitsImage: string;
  videoPrompt: string;
   extraCopy?: string;
}

export const products: Product[] = [
   {
       id: "mango",
    videoUrl: "/videos/mango.mp4",
    storyImage: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800&auto=format&fit=crop",
    benefitsImage: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800&auto=format&fit=crop",
       name: "Cream Mango",
       subName: "Pure sunshine.",
       price: "₹120",
       description: "Rich in Vitamin C - No preservatives - 100% fruit",
       folderPath: "/images/mango",
       themeColor: "#FFB74D",
       gradient: "linear-gradient(135deg, #FFB74D 0%, #FFA726 100%)",
       features: ["Rich in Vitamin C", "No preservatives", "100% fruit"],
       stats: [{ label: "Sugar", val: "0g" }, { label: "Water", val: "0%" }, { label: "Pulp", val: "100%" }],
       section1: { title: "Cream Mango.", subtitle: "Pure sunshine." },
       section2: { title: "Bursting with fresh mango.", subtitle: "Hand-picked Alphonso mangoes, perfectly ripened under the summer sun." },
       section3: { title: "Vitamin-packed refreshment.", subtitle: "A natural energy boost that revitalizes your body and mind instantly." },
       section4: { title: "Made from fruit, not concentrate.", subtitle: "" },
       detailsSection: {
           title: "The King of Fruits",
           description: "Our Cream Mango juice uses only the finest Ratnagiri Alphonso mangoes. Known for their rich sweetness and vibrant color, these mangoes are cold-pressed within hours of harvest to preserve every drop of nutrient-rich goodness. It's not just juice; it's a liquid gold experience.",
           imageAlt: "Mango Details"
       },
       freshnessSection: {
           title: "Farm to Bottle",
           description: "We believe in absolute transparency. From the orchard to the bottle, our process is designed to minimize oxidation and maximize flavor. HPP (High Pressure Processing) ensures that our juice stays safe and fresh without any heat treatment, keeping the vital enzymes and vitamins intact."
       },
       buyNowSection: {
           price: "₹120",
           unit: "per 300ml bottle",
           processingParams: ["Cold Pressed", "Never Heated", "HPP Treated"],
           deliveryPromise: "Next-day delivery available in metro cities. Chilled packaging ensures peak freshness.",
           returnPolicy: "100% Satisfaction Guarantee. Not happy? We'll replace it, no questions asked."
       },
       hero: { title: "Cream Mango", subtitle: "Pure sunshine." },
       videoPrompt: "Sequence: Cinematic product assembly. Visuals: Start with a clean, high-quality vibrant orange gradient background. Smoothly, a dynamic vortex of thick, glossy mango puree swirls into the center of the frame from nothing. As the liquid converges, the RAW Pressery Alphanso Mango bottle dissolves into view at the center, glistening with heavy condensation. Simultaneously, perfectly ripe mango chunks, green leaves, and crystal-clear juice droplets float gently into the frame from the edges, settling into a balanced, suspended composition around the bottle. Lighting & Camera: The lighting transitions from flat ambient light to a dramatic, volumetric \"golden hour\" glow as the product locks into place. The camera performs a very subtle, slow push‑in. Style: High‑end commercial videography, 4K, slow motion, crisp focus.",
       extraCopy: "The Product Bottle in the middle"
   },
   {
       id: "chocolate",
    videoUrl: "/videos/chocolate.mp3.mp4",
     storyImage: "https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=800&auto=format&fit=crop",
      benefitsImage: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop",
       name: "Dutch Chocolate",
       subName: "Velvety smooth.",
       price: "₹140",
       description: "Premium Cocoa - Almond Milk base - Plant Protein",
       folderPath: "/images/chocolate",
       themeColor: "#8D6E63",
       gradient: "linear-gradient(135deg, #8D6E63 0%, #5D4037 100%)",
       features: ["Premium Cocoa", "Almond Milk", "Plant Protein"],
       stats: [{ label: "Dairy", val: "0%" }, { label: "Protein", val: "12g" }, { label: "Cocoa", val: "100%" }],
       section1: { title: "Dutch Chocolate.", subtitle: "Velvety smooth." },
       section2: { title: "Decadence redefined.", subtitle: "Rich, dark cocoa blended with creamy almond milk for a guilt-free treat." },
       section3: { title: "Plant-powered energy.", subtitle: "Loaded with natural plant protein to fuel your active lifestyle." },
       section4: { title: "Indulgence without compromise.", subtitle: "" },
       detailsSection: {
           title: "Ethically Sourced Cocoa",
           description: "We source our cocoa from sustainable farms in Ghana, ensuring fair wages and premium quality. Blended with our house-made almond milk, this drink offers a silky texture that rivals traditional dairy shakes, but with zero cholesterol and 100% plant-based goodness.",
           imageAlt: "Chocolate Details"
       },
       freshnessSection: {
           title: "Cold-Crafted Perfection",
           description: "Heat destroys delicate cocoa flavonoids. That's why we mix our Dutch Chocolate cold. Our almond milk is pressed fresh daily, never stored. The result is a clean, robust chocolate flavor that feels heavy on the tongue but light on the stomach."
       },
       buyNowSection: {
           price: "₹140",
           unit: "per 300ml bottle",
           processingParams: ["Plant Based", "Cold Blended", "Dairy Free"],
           deliveryPromise: "Shipped in insulated eco-friendly coolers. Keeps perfectly cold for 48 hours.",
           returnPolicy: "Taste the difference or get your money back."
       },
       hero: { title: "Dutch Chocolate", subtitle: "Velvety smooth." },
       videoPrompt: "Sequence: Cinematic product assembly. Visuals: Start with a clean, high-quality rich chocolate‑brown gradient background. Smoothly, a dynamic vortex of velvety chocolate milk swirls into the center of the frame from nothing. As the liquid converges, the Chocolate Almond Drink carton dissolves into view at the center, chilled and covered in fresh condensation. Simultaneously, shards of dark chocolate, whole almonds, and billowing clouds of cocoa powder float gently into the frame from the edges, settling into a balanced, suspended composition around the pack. Lighting & Camera: The lighting transitions from flat ambient light to a warm, soft side‑light that highlights the textures of the chocolate and nuts. The camera performs a very subtle, slow push‑in. Style: High‑end commercial videography, 4K, slow motion, crisp focus.",
       extraCopy: "The Product Bottle in the middle"
   },
   {
       id: "pomegranate",
        storyImage: "/placeholder-pomegranate.jpg",

        benefitsImage: "/placeholder-pomegranate-juice.jpg",
        videoUrl: "/videos/red.mp4",
       name: "Ruby Pomegranate",
       subName: "Antioxidant powerhouse.",
       price: "₹150",
       description: "Heart Healthy - Cold Pressed - Immunity Booster",
       folderPath: "/images/pomegranate",
       themeColor: "#E57373",
       gradient: "linear-gradient(135deg, #E57373 0%, #C62828 100%)",
       features: ["Heart Healthy", "Cold Pressed", "Immunity Booster"],
       stats: [{ label: "Additives", val: "0%" }, { label: "Vitamins", val: "A,C,K" }, { label: "Purity", val: "100%" }],
       section1: { title: "Ruby Pomegranate.", subtitle: "Nature's jewel." },
       section2: { title: "Explosion of flavor.", subtitle: "Freshly pressed pomegranate arils delivering a tart and sweet sensation." },
       section3: { title: "Heart healthy goodness.", subtitle: "Packed with powerful antioxidants to protect and rejuvenate." },
       section4: { title: "Pure juice, pure life.", subtitle: "" },
       detailsSection: {
           title: "The Ruby Elixir",
           description: "Each bottle contains the juice of over 1 kg of premium pomegranates. We use a gentle pressing method to extract the juice from the arils without crushing the bitter pith. This results in a sweet, complex flavor profile that is unmatched by commercial concentrates.",
           imageAlt: "Pomegranate Details"
       },
       freshnessSection: {
           title: "Potent Preservation",
           description: "Pomegranate juice is highly sensitive to light and air. Our bottling line is designed to shield the juice from oxidation at every step. We bottle immediately after pressing to lock in the vibrant color and the potent punicalagins—unique antioxidants found only in pomegranate."
       },
       buyNowSection: {
           price: "₹150",
           unit: "per 300ml bottle",
           processingParams: ["Cold Pressed", "Oxidation Shield", "No Additives"],
           deliveryPromise: "Direct from the pressery to your doorstep. Guaranteed fresh upon arrival.",
           returnPolicy: "Damaged in transit? Instant replacement available."
       },
       hero: { title: "Ruby Pomegranate", subtitle: "Nature's jewel." },
       videoPrompt: "Sequence: Cinematic product assembly. Visuals: Start with a clean, high-quality deep ruby‑red gradient background. Smoothly, a dynamic vortex of translucent, crimson pomegranate juice swirls into the center of the frame from nothing. As the liquid converges, the RAW Pressery Pomegranate Juice bottle dissolves into view at the center, glistening with heavy condensation. Simultaneously, clusters of jewel‑like pomegranate arils (seeds) and splashing droplets float gently into the frame from the edges, settling into a balanced, suspended composition around the bottle. Lighting & Camera: The lighting transitions from flat ambient light to a dramatic, high‑contrast studio glow with backlighting to illuminate the seeds as the product locks into place. The camera performs a very subtle, slow push‑in. Style: High‑end commercial videography, 4K, slow motion, crisp focus.",
       extraCopy: "The Product Bottle in the middle"
   }
];
