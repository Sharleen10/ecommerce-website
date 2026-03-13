import type { NextPage } from 'next';
import MainLayout from '@/components/layout/MainLayout';
import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import Categories from '@/components/home/Categories';
import Newsletter from '@/components/home/Newsletter';

const HomePage: NextPage = () => {
  return (
    <MainLayout>
      <Hero />
      <FeaturedProducts />
      <Categories />
      <Newsletter />
    </MainLayout>
  );
};

export default HomePage;
