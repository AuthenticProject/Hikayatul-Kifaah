import { DEMO_MEMBERS } from '../../lib/demoData'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'

export default function AdminMembers() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#111D20]">Members</h1>
        <Button size="sm">+ Add Member</Button>
      </div>

      <div className="border border-[#DCE3E5] rounded-sm divide-y divide-[#DCE3E5]">
        {DEMO_MEMBERS.map(m => (
          <div key={m.id} className="flex items-center gap-4 px-4 py-3 text-sm">
            <div className="w-8 h-8 rounded-full bg-[#006071] flex items-center justify-center text-white text-xs font-semibold shrink-0">
              {m.full_name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-[#111D20] truncate">{m.full_name}</p>
              <p className="text-xs text-[#526266]">{m.role_title} · {m.divisions?.map(d => d.name).join(', ')}</p>
            </div>
            {m.is_featured && <Badge variant="orange">Featured</Badge>}
            <Badge variant={m.is_active ? 'published' : 'neutral'}>{m.is_active ? 'Active' : 'Inactive'}</Badge>
            <Button size="sm" variant="ghost">Edit</Button>
          </div>
        ))}
      </div>
    </div>
  )
}
