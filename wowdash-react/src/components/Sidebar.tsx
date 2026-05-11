import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

interface SubmenuItem {
  label: string
  to: string
  colorClass: string
}

interface MenuItem {
  id: string
  icon: string
  label: string
  to?: string
  submenu?: SubmenuItem[]
}

interface MenuGroup {
  title?: string
  items: MenuItem[]
}

const menuGroups: MenuGroup[] = [
  {
    items: [
      {
        id: 'dashboard',
        icon: 'solar:home-smile-angle-outline',
        label: 'Dashboard',
        submenu: [
          { label: 'AI', to: '/', colorClass: 'text-primary-600' },
          { label: 'CRM', to: '/dashboard/index-2', colorClass: 'text-warning-600' },
          { label: 'eCommerce', to: '/dashboard/index-3', colorClass: 'text-info-600' },
          { label: 'Cryptocurrency', to: '/dashboard/index-4', colorClass: 'text-danger-600' },
          { label: 'Investment', to: '/dashboard/index-5', colorClass: 'text-success-600' },
          { label: 'LMS / Learning System', to: '/dashboard/index-6', colorClass: 'text-purple-600' },
          { label: 'NFT & Gaming', to: '/dashboard/index-7', colorClass: 'text-info-600' },
          { label: 'Medical', to: '/dashboard/index-8', colorClass: 'text-danger-600' },
          { label: 'Analytics', to: '/dashboard/index-9', colorClass: 'text-purple-600' },
        ],
      },
    ],
  },
  {
    title: 'Application',
    items: [
      { id: 'email', icon: 'mage:email', label: 'Email', to: '/email' },
      { id: 'chat', icon: 'bi:chat-dots', label: 'Chat', to: '/chat-message' },
      { id: 'calendar', icon: 'solar:calendar-outline', label: 'Calendar', to: '/calendar-Main' },
      { id: 'kanban', icon: 'material-symbols:map-outline', label: 'Kanban', to: '/kanban' },
      {
        id: 'invoice',
        icon: 'hugeicons:invoice-03',
        label: 'Invoice',
        submenu: [
          { label: 'List', to: '/invoice/invoice-list', colorClass: 'text-primary-600' },
          { label: 'Preview', to: '/invoice/invoice-preview', colorClass: 'text-warning-600' },
          { label: 'Add new', to: '/invoice/invoice-add', colorClass: 'text-info-600' },
          { label: 'Edit', to: '/invoice/invoice-edit', colorClass: 'text-danger-600' },
        ],
      },
      {
        id: 'aiapp',
        icon: 'hugeicons:ai-brain-03',
        label: 'Ai Application',
        submenu: [
          { label: 'Text Generator', to: '/aiapplication/text-generator', colorClass: 'text-primary-600' },
          { label: 'Code Generator', to: '/aiapplication/code-generator', colorClass: 'text-warning-600' },
          { label: 'Image Generator', to: '/aiapplication/image-generator', colorClass: 'text-info-600' },
          { label: 'Voice Generator', to: '/aiapplication/voice-generator', colorClass: 'text-danger-600' },
          { label: 'Video Generator', to: '/aiapplication/video-generator', colorClass: 'text-success-600' },
        ],
      },
      {
        id: 'crypto',
        icon: 'hugeicons:bitcoin-circle',
        label: 'Crypto Currency',
        submenu: [
          { label: 'Wallet', to: '/cryptocurrency/wallet', colorClass: 'text-primary-600' },
        ],
      },
    ],
  },
  {
    title: 'UI Elements',
    items: [
      {
        id: 'components',
        icon: 'solar:document-text-outline',
        label: 'Components',
        submenu: [
          { label: 'Typography', to: '/componentspage/typography', colorClass: 'text-primary-600' },
          { label: 'Colors', to: '/componentspage/colors', colorClass: 'text-warning-600' },
          { label: 'Button', to: '/componentspage/button', colorClass: 'text-success-600' },
          { label: 'Dropdown', to: '/componentspage/dropdown', colorClass: 'text-purple-600 dark:text-purple-400' },
          { label: 'Alerts', to: '/componentspage/alert', colorClass: 'text-warning-600' },
          { label: 'Card', to: '/componentspage/card', colorClass: 'text-danger-600' },
          { label: 'Carousel', to: '/componentspage/carousel', colorClass: 'text-info-600' },
          { label: 'Avatars', to: '/componentspage/avatar', colorClass: 'text-success-600' },
          { label: 'Progress bar', to: '/componentspage/progress', colorClass: 'text-primary-600' },
          { label: 'Tab & Accordion', to: '/componentspage/tabs', colorClass: 'text-warning-600' },
          { label: 'Pagination', to: '/componentspage/pagination', colorClass: 'text-danger-600' },
          { label: 'Badges', to: '/componentspage/badges', colorClass: 'text-info-600' },
          { label: 'Tooltip & Popover', to: '/componentspage/tooltip', colorClass: 'dark:text-purple-400' },
          { label: 'Videos', to: '/componentspage/videos', colorClass: 'text-cyan-600' },
          { label: 'Star Ratings', to: '/componentspage/star-rating', colorClass: 'text-[#7f27ff]' },
          { label: 'Tags', to: '/componentspage/tags', colorClass: 'text-[#8252e9]' },
          { label: 'List', to: '/componentspage/list', colorClass: 'text-[#e30a0a]' },
          { label: 'Calendar', to: '/componentspage/calendar', colorClass: 'text-yellow-400' },
          { label: 'Radio', to: '/componentspage/radio', colorClass: 'text-orange-500' },
          { label: 'Switch', to: '/componentspage/switch', colorClass: 'text-pink-600' },
          { label: 'Upload', to: '/componentspage/imageupload', colorClass: 'text-primary-600' },
        ],
      },
      {
        id: 'forms',
        icon: 'heroicons:document',
        label: 'Forms',
        submenu: [
          { label: 'Input Forms', to: '/forms/form', colorClass: 'text-primary-600' },
          { label: 'Input Layout', to: '/forms/form-layout', colorClass: 'text-warning-600' },
          { label: 'Form Validation', to: '/forms/form-validation', colorClass: 'text-success-600' },
          { label: 'Form Wizard', to: '/forms/wizard', colorClass: 'text-danger-600' },
        ],
      },
      {
        id: 'table',
        icon: 'mingcute:storage-line',
        label: 'Table',
        submenu: [
          { label: 'Basic Table', to: '/table/table-basic', colorClass: 'text-primary-600' },
          { label: 'Data Table', to: '/table/table-data', colorClass: 'text-warning-600' },
        ],
      },
      {
        id: 'chart',
        icon: 'solar:pie-chart-outline',
        label: 'Chart',
        submenu: [
          { label: 'Line Chart', to: '/chart/line-chart', colorClass: 'text-danger-600' },
          { label: 'Column Chart', to: '/chart/column-chart', colorClass: 'text-warning-600' },
          { label: 'Pie Chart', to: '/chart/pie-chart', colorClass: 'text-success-600' },
        ],
      },
      { id: 'widgets', icon: 'fe:vector', label: 'Widgets', to: '/widgets' },
      {
        id: 'users',
        icon: 'flowbite:users-group-outline',
        label: 'Users',
        submenu: [
          { label: 'Users List', to: '/users/users-list', colorClass: 'text-primary-600' },
          { label: 'Users Grid', to: '/users/users-grid', colorClass: 'text-warning-600' },
          { label: 'Add User', to: '/users/add-user', colorClass: 'text-info-600' },
          { label: 'View Profile', to: '/users/view-profile', colorClass: 'text-danger-600' },
        ],
      },
    ],
  },
  {
    title: 'Application',
    items: [
      {
        id: 'auth',
        icon: 'simple-line-icons:vector',
        label: 'Authentication',
        submenu: [
          { label: 'Sign In', to: '/authentication/sign-in', colorClass: 'text-primary-600' },
          { label: 'Sign Up', to: '/authentication/sign-up', colorClass: 'text-warning-600' },
          { label: 'Forgot Password', to: '/authentication/forgot-password', colorClass: 'text-info-600' },
        ],
      },
      { id: 'gallery', icon: 'solar:gallery-wide-linear', label: 'Gallery', to: '/gallery' },
      { id: 'pricing', icon: 'hugeicons:money-send-square', label: 'Pricing', to: '/pricing' },
      { id: 'faq', icon: 'mage:message-question-mark-round', label: 'FAQs.', to: '/faq' },
      { id: '404', icon: 'streamline:straight-face', label: '404', to: '/page-error' },
      { id: 'terms', icon: 'octicon:info-24', label: 'Terms & Conditions', to: '/terms-condition' },
      {
        id: 'settings',
        icon: 'icon-park-outline:setting-two',
        label: 'Settings',
        submenu: [
          { label: 'Company', to: '/settings/company', colorClass: 'text-primary-600' },
          { label: 'Notification', to: '/settings/notification', colorClass: 'text-warning-600' },
          { label: 'Notification Alert', to: '/settings/notification-alert', colorClass: 'text-info-600' },
          { label: 'Theme', to: '/settings/theme', colorClass: 'text-danger-600' },
          { label: 'Currencies', to: '/settings/currencies', colorClass: 'text-danger-600' },
          { label: 'Languages', to: '/settings/language', colorClass: 'text-danger-600' },
          { label: 'Payment Gateway', to: '/settings/payment-gateway', colorClass: 'text-danger-600' },
        ],
      },
    ],
  },
]

export function Sidebar() {
  const location = useLocation()
  const [openMenus, setOpenMenus] = useState<Set<string>>(new Set())

  // Auto-open parent menu when navigating
  useEffect(() => {
    menuGroups.forEach(group => {
      group.items.forEach(item => {
        if (item.submenu) {
          const hasActive = item.submenu.some(sub => sub.to === location.pathname)
          if (hasActive) {
            setOpenMenus(prev => new Set(prev).add(item.id))
          }
        }
      })
    })
  }, [location.pathname])

  const toggleMenu = (id: string) => {
    setOpenMenus(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const isActive = (to: string) => location.pathname === to
  const hasActiveSubmenu = (submenu: SubmenuItem[]) => submenu.some(s => isActive(s.to))

  const handleCloseMobile = () => {
    document.querySelector('.sidebar')?.classList.remove('sidebar-open')
  }

  return (
    <aside className="sidebar">
      <button type="button" className="sidebar-close-btn !mt-4" onClick={handleCloseMobile}>
        <iconify-icon icon="radix-icons:cross-2"></iconify-icon>
      </button>
      <div>
        <Link to="/" className="sidebar-logo">
          <img src="/assets/images/logo.png" alt="site logo" className="light-logo" />
          <img src="/assets/images/logo-light.png" alt="site logo" className="dark-logo" />
          <img src="/assets/images/logo-icon.png" alt="site logo" className="logo-icon" />
        </Link>
      </div>
      <div className="sidebar-menu-area">
        <ul className="sidebar-menu" id="sidebar-menu">
          {menuGroups.map((group, gi) => (
            <li key={gi} style={{ listStyle: 'none' }}>
              {group.title && (
                <li className="sidebar-menu-group-title">{group.title}</li>
              )}
              {group.items.map(item => {
                if (item.submenu) {
                  const isOpen = openMenus.has(item.id)
                  const submenuActive = hasActiveSubmenu(item.submenu)
                  return (
                    <li key={item.id} className={`dropdown ${isOpen ? 'open' : ''}`}>
                      <a
                        href="javascript:void(0)"
                        onClick={() => toggleMenu(item.id)}
                        className={submenuActive ? 'active' : ''}
                      >
                        <iconify-icon icon={item.icon} className="menu-icon"></iconify-icon>
                        <span>{item.label}</span>
                      </a>
                      <ul className="sidebar-submenu" style={{ display: isOpen ? 'block' : 'none' }}>
                        {item.submenu.map(sub => (
                          <li key={sub.to}>
                            <Link to={sub.to} className={isActive(sub.to) ? 'active-page' : ''}>
                              <i className={`ri-circle-fill circle-icon ${sub.colorClass} w-auto`}></i> {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                }
                return (
                  <li key={item.id}>
                    <Link to={item.to!} className={isActive(item.to!) ? 'active-page' : ''}>
                      <iconify-icon icon={item.icon} className="menu-icon"></iconify-icon>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
