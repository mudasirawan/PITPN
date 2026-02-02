import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { IconUser } from '../../components/ui/Icons'
import { companyProfile } from '../../data/mock'

export function CompanyProfile() {
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h2 className="text-xl font-semibold text-white">Profile Management</h2>
        <p className="mt-1 text-sm text-gray-500">Update your company information visible on PITPN.</p>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-6">Basic information</h3>
        <div className="space-y-5">
          <div className="flex gap-4 items-start">
            <div className="size-16 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl font-bold text-blue-400 shrink-0">
              TV
            </div>
            <div className="flex-1">
              <Input label="Company name" defaultValue={companyProfile.name} icon={<IconUser />} />
            </div>
          </div>
          <Input label="Tagline" defaultValue={companyProfile.tagline} placeholder="One-line description" />
          <Input label="Sector" defaultValue={companyProfile.sector} />
          <Input label="Stage" defaultValue={companyProfile.stage} />
          <Input label="Park" defaultValue={companyProfile.park} />
          <Input label="Employees" defaultValue={companyProfile.employees} />
          <Input label="Funding stage" defaultValue={companyProfile.funding} />
          <Input label="Website" defaultValue={companyProfile.website} placeholder="example.com" />
        </div>
        <Button variant="primary" className="mt-6">Save changes</Button>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">About</h3>
        <textarea
          defaultValue={companyProfile.description}
          rows={4}
          className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          placeholder="Company description..."
        />
        <Button variant="secondary" className="mt-4">Update description</Button>
      </Card>
    </div>
  )
}
