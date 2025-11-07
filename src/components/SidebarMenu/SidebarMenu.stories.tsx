import type { Meta, StoryObj } from '@storybook/react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SidebarMenu } from './SidebarMenu';
import type { MenuItem } from './SidebarMenu';
import './SidebarMenu.stories.css';
import './SidebarMenu.css';

const SidebarMenuWithAutoExpand = ({
  isOpen,
  onClose,
  items,
  title,
  autoExpandIds = [],
}: {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  title?: string;
  autoExpandIds?: string[];
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isOpen && autoExpandIds.length > 0) {
      setExpandedItems(new Set(autoExpandIds));
    }
  }, [isOpen, autoExpandIds]);

  const toggleItem = (itemId: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return next;
    });
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.id);

    return (
      <li
        key={item.id}
        className="menu-item"
        style={{ paddingLeft: `${level * 1.5}rem` }}
      >
        <div className="menu-item-content">
          <button
            type="button"
            className="menu-item-button"
            onClick={() => {
              if (hasChildren) {
                toggleItem(item.id);
              } else {
                item.onClick?.();
              }
            }}
          >
            {item.icon && <span className="menu-item-icon">{item.icon}</span>}
            <span className="menu-item-label">{item.label}</span>
            {hasChildren && (
              <span
                className="menu-item-arrow"
                style={{
                  transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            )}
          </button>
        </div>
        {hasChildren && (
          <AnimatePresence>
            {isExpanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="menu-submenu"
              >
                {item.children!.map((child) =>
                  renderMenuItem(child, level + 1)
                )}
              </motion.ul>
            )}
          </AnimatePresence>
        )}
      </li>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="sidebar-backdrop"
            onClick={handleBackdropClick}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="sidebar-menu"
          >
            <div className="sidebar-header">
              <h2 className="sidebar-title">{title}</h2>
              <button
                type="button"
                className="sidebar-close"
                onClick={onClose}
                aria-label="Close menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <nav className="sidebar-nav">
              <ul className="menu-list">
                {items.map((item) => renderMenuItem(item))}
              </ul>
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

const meta = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
    },
    title: {
      control: 'text',
    },
  },
} satisfies Meta<typeof SidebarMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const simpleItems: MenuItem[] = [
  {
    id: '1',
    label: 'Dashboard',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
    onClick: () => console.log('Dashboard clicked'),
  },
  {
    id: '2',
    label: 'Settings',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364 6.364l-4.243-4.243m-4.242 0L5.636 17.364m12.728 0l-4.243-4.243m-4.242 0L5.636 6.636" />
      </svg>
    ),
    onClick: () => console.log('Settings clicked'),
  },
  {
    id: '3',
    label: 'Profile',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    onClick: () => console.log('Profile clicked'),
  },
];

const nestedItems: MenuItem[] = [
  {
    id: '1',
    label: 'Dashboard',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: '2',
    label: 'Products',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="9" y1="3" x2="9" y2="21" />
      </svg>
    ),
    children: [
      {
        id: '2-1',
        label: 'All Products',
        onClick: () => console.log('All Products clicked'),
      },
      {
        id: '2-2',
        label: 'Categories',
        onClick: () => console.log('Categories clicked'),
      },
      {
        id: '2-3',
        label: 'Inventory',
        onClick: () => console.log('Inventory clicked'),
      },
    ],
  },
  {
    id: '3',
    label: 'Orders',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    children: [
      {
        id: '3-1',
        label: 'Pending',
        onClick: () => console.log('Pending clicked'),
      },
      {
        id: '3-2',
        label: 'Completed',
        onClick: () => console.log('Completed clicked'),
      },
      {
        id: '3-3',
        label: 'Cancelled',
        onClick: () => console.log('Cancelled clicked'),
      },
    ],
  },
  {
    id: '4',
    label: 'Settings',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364 6.364l-4.243-4.243m-4.242 0L5.636 17.364m12.728 0l-4.243-4.243m-4.242 0L5.636 6.636" />
      </svg>
    ),
    children: [
      {
        id: '4-1',
        label: 'General',
        onClick: () => console.log('General clicked'),
      },
      {
        id: '4-2',
        label: 'Security',
        children: [
          {
            id: '4-2-1',
            label: 'Password',
            onClick: () => console.log('Password clicked'),
          },
          {
            id: '4-2-2',
            label: 'Two-Factor Auth',
            onClick: () => console.log('Two-Factor Auth clicked'),
          },
        ],
      },
      {
        id: '4-3',
        label: 'Notifications',
        onClick: () => console.log('Notifications clicked'),
      },
    ],
  },
];

const ClosedStory = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ padding: '2rem', minHeight: '600px' }}>
      <button
        type="button"
        className="sidebar-menu-button"
        onClick={() => setIsOpen(true)}
      >
        Open Menu
      </button>
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={simpleItems}
        title="Menu"
      />
    </div>
  );
};

export const Closed: Story = {
  args: {
    isOpen: false,
    items: simpleItems,
    title: 'Menu',
    onClose: () => {},
  },
  render: () => <ClosedStory />,
};

const OpenStory = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div style={{ padding: '2rem', minHeight: '600px' }}>
      <button
        type="button"
        className="sidebar-menu-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        Toggle Menu
      </button>
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={simpleItems}
        title="Menu"
      />
    </div>
  );
};

export const Open: Story = {
  args: {
    isOpen: true,
    items: simpleItems,
    title: 'Menu',
    onClose: () => {},
  },
  render: () => <OpenStory />,
};

const OneLevelNestedStory = () => {
  const [isOpen, setIsOpen] = useState(true);
  const oneLevelItems = nestedItems.filter((item) => item.id !== '4');
  return (
    <div style={{ padding: '2rem', minHeight: '800px' }}>
      <button
        type="button"
        className="sidebar-menu-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        Toggle Menu
      </button>
      <SidebarMenuWithAutoExpand
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={oneLevelItems}
        title="Navigation"
        autoExpandIds={['2', '3']}
      />
    </div>
  );
};

export const OneLevelNested: Story = {
  args: {
    isOpen: true,
    items: nestedItems.filter((item) => item.id !== '4'),
    title: 'Navigation',
    onClose: () => {},
  },
  render: () => <OneLevelNestedStory />,
};

const TwoLevelNestedStory = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div style={{ padding: '2rem', minHeight: '800px' }}>
      <button
        type="button"
        className="sidebar-menu-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        Toggle Menu
      </button>
      <SidebarMenuWithAutoExpand
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={nestedItems}
        title="Navigation"
        autoExpandIds={['2', '3', '4', '4-2']}
      />
    </div>
  );
};

export const TwoLevelNested: Story = {
  args: {
    isOpen: true,
    items: nestedItems,
    title: 'Navigation',
    onClose: () => {},
  },
  render: () => <TwoLevelNestedStory />,
};

const InteractiveStory = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ padding: '2rem', minHeight: '800px' }}>
      <button
        type="button"
        className="sidebar-menu-button"
        onClick={() => setIsOpen(true)}
      >
        Open Sidebar Menu
      </button>
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={nestedItems}
        title="Main Menu"
      />
    </div>
  );
};

export const Interactive: Story = {
  args: {
    isOpen: false,
    items: nestedItems,
    title: 'Main Menu',
    onClose: () => {},
  },
  render: () => <InteractiveStory />,
};
