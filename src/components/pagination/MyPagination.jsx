import { Pagination } from 'antd';

const MyPagination = ({
  onChange,
  current = 0,
  pageSize = 10,
  simple = false,
  onShowSizeChange,
  responsive = true,
  showLessItems = false,
  showQuickJumper = true,
  showSizeChanger = true,
  hideOnSinglePage = true,
  pageSizeOptions = [5, 10, 25, 50, 100, 500],
  size = 'small',
  ...otherProps
}) => {
  return (
    <Pagination
      {...otherProps}
      responsive={responsive}
      pageSizeOptions={pageSizeOptions}
      showQuickJumper={showQuickJumper}
      showSizeChanger={showSizeChanger}
      hideOnSinglePage={hideOnSinglePage}
      showTotal={(total, [, end]) => `${total > 0 ? end : 0} / ${total}`}
      size={size}
      simple={simple}
      pageSize={pageSize}
      current={current + 1}
      showLessItems={showLessItems}
      onShowSizeChange={(page, size) => onShowSizeChange?.(page - 1, size)}
      onChange={(page, size) => onChange?.(page - 1, size)}
    />
  );
};

export default MyPagination;
