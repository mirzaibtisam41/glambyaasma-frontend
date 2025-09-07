import Categories from '../components/Categories';
import Hero from '../components/Hero';
import PageTitle from '../components/PageTitle';
import Products from '../components/Products';

const Home = () => {
  return (
    <main className="main-content">
      <PageTitle title="Home" />
      <Hero />
      <Categories />
      <Products />
    </main>
  );
};

export default Home;
