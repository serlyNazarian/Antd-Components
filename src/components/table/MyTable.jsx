import { Table } from 'antd';
import MyPagination from '../pagination/MyPagination';

const MyTable = ({
  page,
  onRow,
  total,
  columns,
  onChangePage,
  pageSize = 50,
  footer = false,
  pageSizeOptions,
  noFooter = false,
  onShowSizeChange,
  showSizeChanger = true,
  ...otherProps
}) => {
  const enhancedColumns = columns?.map((col) => {
    if (col.sorter) {
      return {
        ...col,
        sortIcon: (props) => <MyDefaultSortArrows sortOrder={props} />,
      };
    }
    return col;
  });

  return (
    <Table
      {...otherProps}
      onRow={onRow}
      pagination={false}
      columns={enhancedColumns}
      showSorterTooltip={false}
      className={tableClassName}
      footer={
        noFooter
          ? undefined
          : () => (
              <>
                {footer}
                {!footer ? (
                  <MyPagination
                    total={total}
                    current={page}
                    pageSize={pageSize}
                    onChange={onChangePage}
                    showQuickJumper={false}
                    pageSizeOptions={pageSizeOptions}
                    showSizeChanger={showSizeChanger}
                    onShowSizeChange={onShowSizeChange}
                  />
                ) : null}
              </>
            )
      }
    />
  );
};

export default MyTable;
