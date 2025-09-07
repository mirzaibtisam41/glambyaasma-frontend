import {Link} from 'react-router-dom';
import PageTitle from '../components/PageTitle';

const PageNotFound = () => {
  return (
    <main className="main-content">
      <PageTitle title="Page Not Found" />
      <section className="page-not-found-area">
        <div className="container">
          <div className="page-not-found text-center p-10">
            <img
              src="assets/images/photos/page-not-found.webp"
              width={500}
              alt="Page Not Found"
              className="mx-auto"
            />
            <h3 className="title mt-4">Oops! You Lost</h3>
            <h5 className="back-btn mt-2">
              Go to <Link to="/">Home</Link> Page
            </h5>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PageNotFound;
