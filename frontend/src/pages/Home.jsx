import React from "react";

import Hero from "../components/home/Hero";
import FeaturedDishes from "../components/home/FeaturedDishes";
import FoodCategories from "../components/home/FoodCategories";
import AboutSection from "../components/home/AboutSection";
import SpecialOffers from "../components/home/SpecialOffers";
import Testimonials from "../components/home/Testimonials";
import ReservationCTA from "../components/home/ReservationCTA";
import Newsletter from "../components/home/Newsletter";

const Home = () => {
  return (
    <main className="min-h-screen bg-dark text-cream">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Featured food */}
      <FeaturedDishes />

      {/* 3. Food categories */}
      <FoodCategories />

      {/* 4. Restaurant story */}
      <AboutSection />

      {/* 5. Promotional banner */}
      <SpecialOffers />

      {/* 6. Guest testimonials */}
      <Testimonials />

      {/* 7. Reservation CTA */}
      <ReservationCTA />

      {/* 8. Newsletter */}
      <Newsletter />
    </main>
  );
};

export default Home;
