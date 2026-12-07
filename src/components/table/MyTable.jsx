import { Table } from 'antd';
import MyPagination from '../pagination/MyPagination';
import MyDefaultSortArrows from './MyDefaultSortArrows';

const MyTable = ({
  page,
  onRow,
  total,
  columns,
  dataSource,
  onChangePage,
  renderFooter,
  pageSize = 50,
  footer = false,
  tableClassName,
  pageSizeOptions,
  noFooter = false,
  onShowSizeChange,
  showSizeChanger = true,
  ...otherProps
}) => {
  const enhancedColumns = columns?.map((col) => {
    if (col.sorter && !col.sortIcon) {
      return {
        ...col,
        sortIcon: ({ sortOrder }) => (
          <MyDefaultSortArrows sortOrder={sortOrder} />
        ),
      };
    }
    return col;
  });

  const renderTableFooter = (rows) => {
    if (!renderFooter && footer) return footer;

    const resultCount = total ?? (renderFooter ? (dataSource?.length ?? 0) : 0);
    const currentPage = page ?? 0;
    const pagination = (
      <MyPagination
        total={resultCount}
        pageSize={pageSize}
        current={currentPage}
        onChange={onChangePage}
        showQuickJumper={false}
        pageSizeOptions={pageSizeOptions}
        showSizeChanger={showSizeChanger}
        onShowSizeChange={onShowSizeChange}
      />
    );

    return renderFooter
      ? renderFooter({
          rows,
          pageSize,
          pagination,
          page: currentPage,
          total: resultCount,
          shown: Math.min((currentPage + 1) * pageSize, resultCount),
        })
      : pagination;
  };

  return (
    <Table
      {...otherProps}
      onRow={onRow}
      pagination={false}
      dataSource={dataSource}
      columns={enhancedColumns}
      showSorterTooltip={false}
      className={tableClassName ?? otherProps.className}
      footer={noFooter ? undefined : renderTableFooter}
    />
  );
};

export default MyTable;
