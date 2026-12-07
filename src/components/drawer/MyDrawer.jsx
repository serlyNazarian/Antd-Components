import { Drawer } from 'antd';
import MyDrawerButtons from './MyDrawerButtons';
import MyButtonSecondary from '../button/MyButtonSecondary';
import { forwardRef, useImperativeHandle, useState } from 'react';

const MyDrawer = forwardRef(
  (
    {
      open,
      label,
      extra,
      icon,
      onClose,
      loading,
      children,
      formName,
      onOpenChange,
      showTrigger = true,
      getContainer = false,
      showFormActions = true,
      ...otherProps
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false);

    const updateOpen = (nextOpen) => {
      if (open === undefined) setVisible(nextOpen);
      onOpenChange?.(nextOpen);
    };

    const showDrawer = () => updateOpen(true);
    const closeDrawer = () => updateOpen(false);

    const handleClose = (event) => {
      closeDrawer();
      onClose?.(event);
    };

    useImperativeHandle(ref, () => ({
      showDrawer: showDrawer,
      closeDrawer: closeDrawer,
    }));

    return (
      <>
        {showTrigger && (
          <MyButtonSecondary
            icon={icon}
            label={label}
            loading={loading}
            onClick={showDrawer}
          />
        )}
        <Drawer
          {...otherProps}
          onClose={handleClose}
          open={open ?? visible}
          getContainer={getContainer}
          extra={
            extra === undefined && showFormActions ? (
              <MyDrawerButtons closeDrawer={closeDrawer} formName={formName} />
            ) : (
              extra
            )
          }
        >
          {children}
        </Drawer>
      </>
    );
  }
);

export default MyDrawer;
