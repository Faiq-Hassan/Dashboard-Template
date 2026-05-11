import { Link } from 'react-router-dom'

interface BreadcrumbProps {
  title: string
  subTitle: string
}

export function Breadcrumb({ title, subTitle }: BreadcrumbProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
      <h6 className="font-semibold mb-0 dark:text-white">{title}</h6>
      <ul className="flex items-center gap-[6px]">
        <li className="font-medium">
          <Link to="/" className="flex items-center gap-2 hover:text-primary-600 dark:text-white">
            <iconify-icon icon="solar:home-smile-angle-outline" className="icon text-lg"></iconify-icon>
            Dashboard
          </Link>
        </li>
        <li className="dark:text-white">-</li>
        <li className="font-medium dark:text-white">{subTitle}</li>
      </ul>
    </div>
  )
}
