import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'

// Layouts
import DashboardLayout from '@/layouts/DashboardLayout'
import AuthLayout from '@/layouts/AuthLayout'

// Lazy-loaded pages - Dashboard
const Index = lazy(() => import('@/pages/dashboard/Index'))
const Index2 = lazy(() => import('@/pages/dashboard/Index2'))
const Index3 = lazy(() => import('@/pages/dashboard/Index3'))
const Index4 = lazy(() => import('@/pages/dashboard/Index4'))
const Index5 = lazy(() => import('@/pages/dashboard/Index5'))
const Index6 = lazy(() => import('@/pages/dashboard/Index6'))
const Index7 = lazy(() => import('@/pages/dashboard/Index7'))
const Index8 = lazy(() => import('@/pages/dashboard/Index8'))
const Index9 = lazy(() => import('@/pages/dashboard/Index9'))

// Home pages
const CalendarMain = lazy(() => import('@/pages/home/CalendarMain'))
const ChatEmpty = lazy(() => import('@/pages/home/ChatEmpty'))
const ChatMessage = lazy(() => import('@/pages/home/ChatMessage'))
const ChatProfile = lazy(() => import('@/pages/home/ChatProfile'))
const Email = lazy(() => import('@/pages/home/Email'))
const Faq = lazy(() => import('@/pages/home/Faq'))
const Gallery = lazy(() => import('@/pages/home/Gallery'))
const ImageUpload = lazy(() => import('@/pages/home/ImageUpload'))
const Kanban = lazy(() => import('@/pages/home/Kanban'))
const PageError = lazy(() => import('@/pages/home/PageError'))
const Pricing = lazy(() => import('@/pages/home/Pricing'))
const Starred = lazy(() => import('@/pages/home/Starred'))
const TermsCondition = lazy(() => import('@/pages/home/TermsCondition'))
const ViewDetails = lazy(() => import('@/pages/home/ViewDetails'))
const Widgets = lazy(() => import('@/pages/home/Widgets'))

// AI Application
const TextGenerator = lazy(() => import('@/pages/aiapplication/TextGenerator'))
const TextGeneratorNew = lazy(() => import('@/pages/aiapplication/TextGeneratorNew'))
const CodeGenerator = lazy(() => import('@/pages/aiapplication/CodeGenerator'))
const CodeGeneratorNew = lazy(() => import('@/pages/aiapplication/CodeGeneratorNew'))
const ImageGenerator = lazy(() => import('@/pages/aiapplication/ImageGenerator'))
const VoiceGenerator = lazy(() => import('@/pages/aiapplication/VoiceGenerator'))
const VideoGenerator = lazy(() => import('@/pages/aiapplication/VideoGenerator'))

// Authentication
const SignIn = lazy(() => import('@/pages/authentication/SignIn'))
const SignUp = lazy(() => import('@/pages/authentication/SignUp'))
const ForgotPassword = lazy(() => import('@/pages/authentication/ForgotPassword'))

// Chart
const LineChart = lazy(() => import('@/pages/chart/LineChart'))
const ColumnChart = lazy(() => import('@/pages/chart/ColumnChart'))
const PieChart = lazy(() => import('@/pages/chart/PieChart'))

// Components pages
const Alert = lazy(() => import('@/pages/componentspage/Alert'))
const Avatar = lazy(() => import('@/pages/componentspage/Avatar'))
const Badges = lazy(() => import('@/pages/componentspage/Badges'))
const Button = lazy(() => import('@/pages/componentspage/Button'))
const Calendar = lazy(() => import('@/pages/componentspage/Calendar'))
const Card = lazy(() => import('@/pages/componentspage/Card'))
const Carousel = lazy(() => import('@/pages/componentspage/Carousel'))
const Colors = lazy(() => import('@/pages/componentspage/Colors'))
const Dropdown = lazy(() => import('@/pages/componentspage/Dropdown'))
const ImageUploadPage = lazy(() => import('@/pages/componentspage/ImageUploadPage'))
const List = lazy(() => import('@/pages/componentspage/List'))
const Pagination = lazy(() => import('@/pages/componentspage/Pagination'))
const Progress = lazy(() => import('@/pages/componentspage/Progress'))
const Radio = lazy(() => import('@/pages/componentspage/Radio'))
const StarRating = lazy(() => import('@/pages/componentspage/StarRating'))
const Switch = lazy(() => import('@/pages/componentspage/Switch'))
const Tabs = lazy(() => import('@/pages/componentspage/Tabs'))
const Tags = lazy(() => import('@/pages/componentspage/Tags'))
const Tooltip = lazy(() => import('@/pages/componentspage/Tooltip'))
const Typography = lazy(() => import('@/pages/componentspage/Typography'))
const Videos = lazy(() => import('@/pages/componentspage/Videos'))

// Cryptocurrency
const Wallet = lazy(() => import('@/pages/cryptocurrency/Wallet'))

// Forms
const Form = lazy(() => import('@/pages/forms/Form'))
const FormLayout = lazy(() => import('@/pages/forms/FormLayout'))
const FormValidation = lazy(() => import('@/pages/forms/FormValidation'))
const Wizard = lazy(() => import('@/pages/forms/Wizard'))

// Invoice
const InvoiceAdd = lazy(() => import('@/pages/invoice/InvoiceAdd'))
const InvoiceEdit = lazy(() => import('@/pages/invoice/InvoiceEdit'))
const InvoiceList = lazy(() => import('@/pages/invoice/InvoiceList'))
const InvoicePreview = lazy(() => import('@/pages/invoice/InvoicePreview'))

// Settings
const Company = lazy(() => import('@/pages/settings/Company'))
const Currencies = lazy(() => import('@/pages/settings/Currencies'))
const Language = lazy(() => import('@/pages/settings/Language'))
const Notification = lazy(() => import('@/pages/settings/Notification'))
const NotificationAlert = lazy(() => import('@/pages/settings/NotificationAlert'))
const PaymentGateway = lazy(() => import('@/pages/settings/PaymentGateway'))
const Theme = lazy(() => import('@/pages/settings/Theme'))

// Table
const TableBasic = lazy(() => import('@/pages/table/TableBasic'))
const TableData = lazy(() => import('@/pages/table/TableData'))

// Users
const AddUser = lazy(() => import('@/pages/users/AddUser'))
const UsersGrid = lazy(() => import('@/pages/users/UsersGrid'))
const UsersList = lazy(() => import('@/pages/users/UsersList'))
const ViewProfile = lazy(() => import('@/pages/users/ViewProfile'))

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-[200px]"><div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full"></div></div>}>
      {children}
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    element: <DashboardLayout />,
    children: [
      { path: '/', element: <SuspenseWrapper><Index /></SuspenseWrapper> },
      { path: '/dashboard/index', element: <SuspenseWrapper><Index /></SuspenseWrapper> },
      { path: '/dashboard/index-2', element: <SuspenseWrapper><Index2 /></SuspenseWrapper> },
      { path: '/dashboard/index-3', element: <SuspenseWrapper><Index3 /></SuspenseWrapper> },
      { path: '/dashboard/index-4', element: <SuspenseWrapper><Index4 /></SuspenseWrapper> },
      { path: '/dashboard/index-5', element: <SuspenseWrapper><Index5 /></SuspenseWrapper> },
      { path: '/dashboard/index-6', element: <SuspenseWrapper><Index6 /></SuspenseWrapper> },
      { path: '/dashboard/index-7', element: <SuspenseWrapper><Index7 /></SuspenseWrapper> },
      { path: '/dashboard/index-8', element: <SuspenseWrapper><Index8 /></SuspenseWrapper> },
      { path: '/dashboard/index-9', element: <SuspenseWrapper><Index9 /></SuspenseWrapper> },
      // Home pages
      { path: '/calendar-Main', element: <SuspenseWrapper><CalendarMain /></SuspenseWrapper> },
      { path: '/chatempty', element: <SuspenseWrapper><ChatEmpty /></SuspenseWrapper> },
      { path: '/chat-message', element: <SuspenseWrapper><ChatMessage /></SuspenseWrapper> },
      { path: '/chat-profile', element: <SuspenseWrapper><ChatProfile /></SuspenseWrapper> },
      { path: '/email', element: <SuspenseWrapper><Email /></SuspenseWrapper> },
      { path: '/faq', element: <SuspenseWrapper><Faq /></SuspenseWrapper> },
      { path: '/gallery', element: <SuspenseWrapper><Gallery /></SuspenseWrapper> },
      { path: '/image-upload', element: <SuspenseWrapper><ImageUpload /></SuspenseWrapper> },
      { path: '/kanban', element: <SuspenseWrapper><Kanban /></SuspenseWrapper> },
      { path: '/page-error', element: <SuspenseWrapper><PageError /></SuspenseWrapper> },
      { path: '/pricing', element: <SuspenseWrapper><Pricing /></SuspenseWrapper> },
      { path: '/starred', element: <SuspenseWrapper><Starred /></SuspenseWrapper> },
      { path: '/terms-condition', element: <SuspenseWrapper><TermsCondition /></SuspenseWrapper> },
      { path: '/veiw-details', element: <SuspenseWrapper><ViewDetails /></SuspenseWrapper> },
      { path: '/widgets', element: <SuspenseWrapper><Widgets /></SuspenseWrapper> },
      // AI Application
      { path: '/aiapplication/text-generator', element: <SuspenseWrapper><TextGenerator /></SuspenseWrapper> },
      { path: '/aiapplication/text-generatornew', element: <SuspenseWrapper><TextGeneratorNew /></SuspenseWrapper> },
      { path: '/aiapplication/code-generator', element: <SuspenseWrapper><CodeGenerator /></SuspenseWrapper> },
      { path: '/aiapplication/code-generatornew', element: <SuspenseWrapper><CodeGeneratorNew /></SuspenseWrapper> },
      { path: '/aiapplication/image-generator', element: <SuspenseWrapper><ImageGenerator /></SuspenseWrapper> },
      { path: '/aiapplication/voice-generator', element: <SuspenseWrapper><VoiceGenerator /></SuspenseWrapper> },
      { path: '/aiapplication/video-generator', element: <SuspenseWrapper><VideoGenerator /></SuspenseWrapper> },
      // Chart
      { path: '/chart/line-chart', element: <SuspenseWrapper><LineChart /></SuspenseWrapper> },
      { path: '/chart/column-chart', element: <SuspenseWrapper><ColumnChart /></SuspenseWrapper> },
      { path: '/chart/pie-chart', element: <SuspenseWrapper><PieChart /></SuspenseWrapper> },
      // Components
      { path: '/componentspage/alert', element: <SuspenseWrapper><Alert /></SuspenseWrapper> },
      { path: '/componentspage/avatar', element: <SuspenseWrapper><Avatar /></SuspenseWrapper> },
      { path: '/componentspage/badges', element: <SuspenseWrapper><Badges /></SuspenseWrapper> },
      { path: '/componentspage/button', element: <SuspenseWrapper><Button /></SuspenseWrapper> },
      { path: '/componentspage/calendar', element: <SuspenseWrapper><Calendar /></SuspenseWrapper> },
      { path: '/componentspage/card', element: <SuspenseWrapper><Card /></SuspenseWrapper> },
      { path: '/componentspage/carousel', element: <SuspenseWrapper><Carousel /></SuspenseWrapper> },
      { path: '/componentspage/colors', element: <SuspenseWrapper><Colors /></SuspenseWrapper> },
      { path: '/componentspage/dropdown', element: <SuspenseWrapper><Dropdown /></SuspenseWrapper> },
      { path: '/componentspage/imageupload', element: <SuspenseWrapper><ImageUploadPage /></SuspenseWrapper> },
      { path: '/componentspage/list', element: <SuspenseWrapper><List /></SuspenseWrapper> },
      { path: '/componentspage/pagination', element: <SuspenseWrapper><Pagination /></SuspenseWrapper> },
      { path: '/componentspage/progress', element: <SuspenseWrapper><Progress /></SuspenseWrapper> },
      { path: '/componentspage/radio', element: <SuspenseWrapper><Radio /></SuspenseWrapper> },
      { path: '/componentspage/star-rating', element: <SuspenseWrapper><StarRating /></SuspenseWrapper> },
      { path: '/componentspage/switch', element: <SuspenseWrapper><Switch /></SuspenseWrapper> },
      { path: '/componentspage/tabs', element: <SuspenseWrapper><Tabs /></SuspenseWrapper> },
      { path: '/componentspage/tags', element: <SuspenseWrapper><Tags /></SuspenseWrapper> },
      { path: '/componentspage/tooltip', element: <SuspenseWrapper><Tooltip /></SuspenseWrapper> },
      { path: '/componentspage/typography', element: <SuspenseWrapper><Typography /></SuspenseWrapper> },
      { path: '/componentspage/videos', element: <SuspenseWrapper><Videos /></SuspenseWrapper> },
      // Cryptocurrency
      { path: '/cryptocurrency/wallet', element: <SuspenseWrapper><Wallet /></SuspenseWrapper> },
      // Forms
      { path: '/forms/form', element: <SuspenseWrapper><Form /></SuspenseWrapper> },
      { path: '/forms/form-layout', element: <SuspenseWrapper><FormLayout /></SuspenseWrapper> },
      { path: '/forms/form-validation', element: <SuspenseWrapper><FormValidation /></SuspenseWrapper> },
      { path: '/forms/wizard', element: <SuspenseWrapper><Wizard /></SuspenseWrapper> },
      // Invoice
      { path: '/invoice/invoice-add', element: <SuspenseWrapper><InvoiceAdd /></SuspenseWrapper> },
      { path: '/invoice/invoice-edit', element: <SuspenseWrapper><InvoiceEdit /></SuspenseWrapper> },
      { path: '/invoice/invoice-list', element: <SuspenseWrapper><InvoiceList /></SuspenseWrapper> },
      { path: '/invoice/invoice-preview', element: <SuspenseWrapper><InvoicePreview /></SuspenseWrapper> },
      // Settings
      { path: '/settings/company', element: <SuspenseWrapper><Company /></SuspenseWrapper> },
      { path: '/settings/currencies', element: <SuspenseWrapper><Currencies /></SuspenseWrapper> },
      { path: '/settings/language', element: <SuspenseWrapper><Language /></SuspenseWrapper> },
      { path: '/settings/notification', element: <SuspenseWrapper><Notification /></SuspenseWrapper> },
      { path: '/settings/notification-alert', element: <SuspenseWrapper><NotificationAlert /></SuspenseWrapper> },
      { path: '/settings/payment-gateway', element: <SuspenseWrapper><PaymentGateway /></SuspenseWrapper> },
      { path: '/settings/theme', element: <SuspenseWrapper><Theme /></SuspenseWrapper> },
      // Table
      { path: '/table/table-basic', element: <SuspenseWrapper><TableBasic /></SuspenseWrapper> },
      { path: '/table/table-data', element: <SuspenseWrapper><TableData /></SuspenseWrapper> },
      // Users
      { path: '/users/add-user', element: <SuspenseWrapper><AddUser /></SuspenseWrapper> },
      { path: '/users/users-grid', element: <SuspenseWrapper><UsersGrid /></SuspenseWrapper> },
      { path: '/users/users-list', element: <SuspenseWrapper><UsersList /></SuspenseWrapper> },
      { path: '/users/view-profile', element: <SuspenseWrapper><ViewProfile /></SuspenseWrapper> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/authentication/sign-in', element: <SuspenseWrapper><SignIn /></SuspenseWrapper> },
      { path: '/authentication/sign-up', element: <SuspenseWrapper><SignUp /></SuspenseWrapper> },
      { path: '/authentication/forgot-password', element: <SuspenseWrapper><ForgotPassword /></SuspenseWrapper> },
    ],
  },
])
