import { Layout } from 'antd';
import { Suspense } from 'react';
import MyFlexCenter from '../flex/MyFlexCenter';

const OutsideLayout = ({ children, isCenter, ...otherProps }) => {
  return (
    <Layout {...otherProps}>
      <Layout.Content style={isCenter ? { display: 'flex' } : undefined}>
        <MyFlexCenter style={isCenter ? { flex: 1 } : undefined}>
          <Suspense fallback={null}>{children}</Suspense>
        </MyFlexCenter>
      </Layout.Content>
    </Layout>
  );
};

export default OutsideLayout;
