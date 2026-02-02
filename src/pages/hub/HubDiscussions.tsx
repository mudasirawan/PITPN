import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { hubDiscussionBoards } from '../../data/mock'

export function HubDiscussions() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Discussion boards</h2>
        <p className="mt-1 text-sm text-gray-500">Community forums by topic.</p>
      </div>

      <div className="space-y-4">
        {hubDiscussionBoards.map((board) => (
          <Card key={board.id} hover className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-semibold text-white">{board.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{board.description}</p>
                <div className="flex gap-4 mt-3 text-xs text-gray-500">
                  <span>{board.threads} threads</span>
                  <span>{board.posts} posts</span>
                </div>
              </div>
              <Button variant="secondary" size="sm" className="shrink-0">View</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
