import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ToastContainer } from './ToastContainer';
import { Toast } from './Toast';
import type { ToastType } from './Toast';
import './Toast.css';

const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'info', 'warning'],
    },
    duration: {
      control: 'number',
    },
    showCloseButton: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    message: 'Operation completed successfully!',
    type: 'success',
    showCloseButton: true,
  },
  render: (args) => (
    <div style={{ position: 'relative', minHeight: '400px' }}>
      <Toast {...args} onClose={() => {}} />
    </div>
  ),
};

export const Error: Story = {
  args: {
    message: 'An error occurred. Please try again.',
    type: 'error',
    showCloseButton: true,
  },
  render: (args) => (
    <div style={{ position: 'relative', minHeight: '400px' }}>
      <Toast {...args} onClose={() => {}} />
    </div>
  ),
};

export const Warning: Story = {
  args: {
    message: 'Warning: This action cannot be undone.',
    type: 'warning',
    showCloseButton: true,
  },
  render: (args) => (
    <div style={{ position: 'relative', minHeight: '400px' }}>
      <Toast {...args} onClose={() => {}} />
    </div>
  ),
};

export const Info: Story = {
  args: {
    message: 'Here is some information for you.',
    type: 'info',
    showCloseButton: true,
  },
  render: (args) => (
    <div style={{ position: 'relative', minHeight: '400px' }}>
      <Toast {...args} onClose={() => {}} />
    </div>
  ),
};

export const WithoutCloseButton: Story = {
  args: {
    message: 'This toast will auto-dismiss in 3 seconds',
    type: 'info',
    showCloseButton: false,
    duration: 3000,
  },
  render: (args) => (
    <div style={{ position: 'relative', minHeight: '400px' }}>
      <Toast {...args} onClose={() => {}} />
    </div>
  ),
};

export const LongDuration: Story = {
  args: {
    message: 'This toast will stay for 10 seconds',
    type: 'info',
    duration: 10000,
    showCloseButton: true,
  },
  render: (args) => (
    <div style={{ position: 'relative', minHeight: '400px' }}>
      <Toast {...args} onClose={() => {}} />
    </div>
  ),
};

const InteractiveStory = () => {
  const [toasts, setToasts] = useState<
    Array<{ id: string; message: string; type: ToastType }>
  >([]);

  const addToast = (type: ToastType, message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts([...toasts, { id, type, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(toasts.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: '2rem', minHeight: '500px' }}>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => addToast('success', 'Success message!')}
        >
          Show Success
        </button>
        <button
          type="button"
          onClick={() => addToast('error', 'Error message!')}
        >
          Show Error
        </button>
        <button
          type="button"
          onClick={() => addToast('warning', 'Warning message!')}
        >
          Show Warning
        </button>
        <button type="button" onClick={() => addToast('info', 'Info message!')}>
          Show Info
        </button>
      </div>
      <ToastContainer
        toasts={toasts.map((t) => ({ ...t, showCloseButton: true }))}
        onRemove={removeToast}
      />
    </div>
  );
};

export const Interactive: Story = {
  args: {
    message: 'Interactive toast example',
    type: 'info',
    showCloseButton: true,
    onClose: () => {},
  },
  render: () => <InteractiveStory />,
};
