import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'

export function AdminSettings() {
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h2 className="text-xl font-semibold text-white">Settings</h2>
        <p className="mt-1 text-sm text-gray-500">Platform and admin settings.</p>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">General</h3>
        <div className="space-y-4">
          <Input label="Platform name" defaultValue="PITPN" />
          <Input label="Support email" defaultValue="support@pitpn.pk" type="email" />
          <Input label="Public URL" defaultValue="https://pitpn.pk" />
        </div>
        <Button variant="primary" className="mt-6">Save changes</Button>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Moderation</h3>
        <div className="space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded border-white/30 bg-white/5 text-red-500 focus:ring-red-500/50" />
            <span className="text-sm text-gray-300">Require park approval</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="rounded border-white/30 bg-white/5 text-red-500 focus:ring-red-500/50" />
            <span className="text-sm text-gray-300">Require company verification</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded border-white/30 bg-white/5 text-red-500 focus:ring-red-500/50" />
            <span className="text-sm text-gray-300">Moderate discussion posts</span>
          </label>
        </div>
        <Button variant="secondary" className="mt-4">Save</Button>
      </Card>

      <Card className="p-6 border-red-500/20">
        <h3 className="font-semibold text-red-400 mb-2">Danger zone</h3>
        <p className="text-sm text-gray-500 mb-4">Irreversible actions. Use with caution.</p>
        <Button variant="ghost" size="sm" className="text-red-400 hover:bg-red-500/10">
          Export all data
        </Button>
      </Card>
    </div>
  )
}
