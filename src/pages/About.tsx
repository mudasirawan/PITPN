import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { SITE_NAME } from '../data/mock'

export function About() {
  return (
    <div className="min-h-screen px-8 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-white">About PITPN</h1>
        <p className="mt-2 text-gray-400">{SITE_NAME}</p>
        <Card className="mt-10 p-8">
          <p className="text-gray-300 leading-relaxed">
            A national digital ecosystem that unites technology parks, companies, startups, and investors across Pakistan into one collaborative platform. Inspired by global innovation park networks, PITPN enables discovery, partnership, and growth within Pakistan’s tech ecosystem.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-white">Our mission</h3>
              <p className="mt-1 text-sm text-gray-500">Connect and amplify Pakistan’s innovation ecosystem.</p>
            </div>
            <div>
              <h3 className="font-semibold text-white">Our vision</h3>
              <p className="mt-1 text-sm text-gray-500">One platform for parks, companies, and capital.</p>
            </div>
          </div>
          <Button variant="primary" className="mt-8">Contact us</Button>
        </Card>
      </div>
    </div>
  )
}
