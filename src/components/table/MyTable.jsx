import { Table } from 'antd';
import MyPagination from '../pagination/MyPagination';
import MyDefaultSortArrows from './MyDefaultSortArrows';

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
  tableClassName,
  ...otherProps
}) => {
  const enhancedColumns = columns?.map((col) => {
    if (col.sorter && !col.sortIcon) {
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
      className={tableClassName ?? otherProps.className}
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
