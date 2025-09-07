import {useGetCategoriesQuery} from '../redux/api/categoriesApi';
import {AutoSkeleton} from 'react-auto-skeleton-loader';
import {Link} from 'react-router-dom';

const bgColors = ['#FFFFFF', '#FFEDB4', '#DFE4FF', '#FFEACC'];

const Categories = () => {
  const {isLoading, data} = useGetCategoriesQuery();

  const categories = (data?.categories || []).slice(0, 4).map((cat, index) => ({
    title: cat.name,
    img: `assets/images/shop/category/${index + 1}.webp`,
    link: `/products/${cat.slug}`,
    label: 'new',
    bgColor: bgColors[index] || '#FFFFFF',
  }));

  return categories.length > 0 ? (
    <section className="section-space pb-0">
      <div className="container">
        <div className="row g-3 g-sm-6">
          {categories.map((cat, index) => (
            <div key={index} className="col-6 col-md-3 mt-4 mt-sm-6">
              <AutoSkeleton loading={isLoading}>
                <Link
                  to={cat.link}
                  className="product-category-item"
                  style={{backgroundColor: cat.bgColor}}
                >
                  <img
                    className="icon"
                    src={cat.img}
                    width={80}
                    height={80}
                    alt={cat.title}
                  />
                  <h3 className="title">{cat.title}</h3>
                  {cat.label && <span className="flag-new">{cat.label}</span>}
                </Link>
              </AutoSkeleton>
            </div>
          ))}
        </div>
      </div>
    </section>
  ) : null;
};

export default Categories;
