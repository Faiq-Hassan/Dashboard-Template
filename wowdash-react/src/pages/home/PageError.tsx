import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/Breadcrumb';

const PageError = () => {
  return (
    <>
      <Breadcrumb title="404" subTitle="404" />

      <div className="card basic-data-table border-0 overflow-hidden">
        <div className="card-body py-10 lg:py-[60px] xl:py-[80px] px-8 text-center">
          <img src="/assets/images/error-img.png" alt="" className="mb-6 mx-auto" />
          <h6 className="mb-4">Page not Found</h6>
          <p className="text-secondary-light">Sorry, the page you are looking for doesn't exist </p>
          <Link to="/" className="btn btn-primary-600 rounded-lg px-5 py-[11px] mt-10">Back to Home</Link>
        </div>
      </div>
    </>
  );
};

export default PageError;
