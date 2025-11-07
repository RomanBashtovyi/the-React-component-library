import type { Meta, StoryObj } from '@storybook/react';
import { useForm } from 'react-hook-form';
import { Input } from './Input';

const meta = {
  title: 'Input',
  component: Input,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'number', 'email'],
    },
    clearable: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    placeholder: {
      control: 'text',
    },
    label: {
      control: 'text',
    },
    error: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
  },
};

export const PasswordVisible: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    defaultValue: 'mypassword123',
  },
};

export const Clearable: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    clearable: true,
    defaultValue: 'Sample text',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    label: 'Age',
    placeholder: 'Enter your age',
    min: 0,
    max: 120,
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
    error: 'Please enter a valid email address',
    defaultValue: 'invalid-email',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'This input is disabled',
    disabled: true,
    defaultValue: 'Cannot edit this',
  },
};

export const PasswordWithClearable: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    clearable: true,
    defaultValue: 'password123',
  },
};

interface FormData {
  username: string;
  email: string;
  password: string;
}

const FormWithReactHookForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    alert(`Form submitted!\n${JSON.stringify(data, null, 2)}`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <Input
        {...register('username', { required: 'Username is required' })}
        label="Username"
        placeholder="Enter username"
        error={errors.username?.message}
        clearable
      />
      <Input
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address',
          },
        })}
        type="email"
        label="Email"
        placeholder="Enter email"
        error={errors.email?.message}
        clearable
      />
      <Input
        {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 6,
            message: 'Password must be at least 6 characters',
          },
        })}
        type="password"
        label="Password"
        placeholder="Enter password"
        error={errors.password?.message}
        clearable
      />
      <button
        type="submit"
        style={{
          padding: '0.75rem 1.5rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '500',
          transition: 'transform 0.2s',
        }}
      >
        Submit
      </button>
    </form>
  );
};

export const WithReactHookForm: Story = {
  args: {},
  render: () => <FormWithReactHookForm />,
};
