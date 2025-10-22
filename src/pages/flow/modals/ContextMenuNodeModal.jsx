import { Modal, Form, Input } from 'antd';
import { useState } from 'react';

export default function ContextMenuNodeModal({ data, onClose }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleOk = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal
      title="Edit Context Menu Node"
      open={true}
      onOk={handleOk}
      onCancel={onClose}
      confirmLoading={loading}
      okText="Save"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          menuLabel: data?.label || '',
          description: data?.description || '',
        }}
      >
        <Form.Item label="Menu Label" name="menuLabel">
          <Input placeholder="Enter menu item label" />
        </Form.Item>
        <Form.Item label="Description" name="description">
          <Input.TextArea placeholder="Enter menu description" rows={3} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
