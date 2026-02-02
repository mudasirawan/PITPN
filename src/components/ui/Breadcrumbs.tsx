import { Link } from 'react-router-dom'

export type BreadcrumbItem = { label: string; to?: string }

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
  className?: string
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  if (items.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-sm flex-wrap ${className}`}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && (
              <span className="text-gray-600 select-none" aria-hidden>
                /
              </span>
            )}
            {isLast ? (
              <span className="text-gray-300 font-medium">{item.label}</span>
            ) : item.to ? (
              <Link
                to={item.to}
                className="text-gray-500 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-500">{item.label}</span>
            )}
          </span>
        )
      })}
    </nav>
  )
}
