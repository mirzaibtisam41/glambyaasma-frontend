import {Helmet} from 'react-helmet';

const PageTitle = ({title}) => {
  const defaultTitle = 'Glam By Aasma';
  return (
    <Helmet>
      <title>{title ? `${title} - ${defaultTitle}` : defaultTitle}</title>
    </Helmet>
  );
};

export default PageTitle;
