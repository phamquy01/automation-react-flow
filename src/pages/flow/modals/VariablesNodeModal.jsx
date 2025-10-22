import { Modal, Input, Form } from 'antd';
import { useState } from 'react';

export default function VariablesNodeModal({ data, onClose }) {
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
      title="Edit Variables Node"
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
          variableName: data?.label || '',
          defaultValue: data?.defaultValue || '',
        }}
      >
        <Form.Item label="Variable Name" name="variableName">
          <Input placeholder="Enter variable name" />
        </Form.Item>
        <Form.Item label="Default Value" name="defaultValue">
          <Input placeholder="Enter default value" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
