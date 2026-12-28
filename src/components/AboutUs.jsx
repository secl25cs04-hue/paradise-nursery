import { Leaf, Heart, Sun } from 'lucide-react';

export default function AboutUs() {
  return (
    <section className="about-section" id="about">
      <div className="about-copy">
        <p className="eyebrow">A LITTLE ABOUT US</p>
        <h2>Growing happiness, one plant at a time.</h2>
        <p>Paradise Nursery believes every home deserves a touch of nature. We make it simple to bring the beauty and calm of plants into your everyday spaces.</p>
        <p>Our collection is thoughtfully selected for plant lovers at every level, from first-time growers to seasoned indoor gardeners. We share helpful care guidance so your green companions can thrive.</p>
      </div>
      <div className="values-grid">
        <article><Leaf /><h3>Curated greenery</h3><p>Plants selected for beauty and everyday living.</p></article>
        <article><Heart /><h3>Grown with care</h3><p>We believe healthy plants make happier spaces.</p></article>
        <article><Sun /><h3>For every home</h3><p>Find a plant that suits your light, space, and routine.</p></article>
      </div>
    </section>
  );
}