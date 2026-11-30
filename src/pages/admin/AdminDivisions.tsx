import { DEMO_DIVISIONS } from '../../lib/demoData'
import { Button } from '../../components/ui/Button'

export default function AdminDivisions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#111D20]">Divisions</h1>
        <Button size="sm">+ Add Division</Button>
      </div>

      <div className="border border-[#DCE3E5] rounded-sm divide-y divide-[#DCE3E5]">
        {DEMO_DIVISIONS.map(d => (
          <div key={d.id} className="flex items-center gap-4 px-4 py-3 text-sm">
            <div className="flex-1">
              <p className="font-medium text-[#111D20]">{d.name}</p>
              {d.arabic_name && <p className="font-arabic text-[#526266] text-sm">{d.arabic_name}</p>}
              <p className="text-xs text-[#526266] mt-0.5">{d.description}</p>
            </div>
            <span className="text-xs text-[#526266] tabular-nums">Order: {d.sort_order}</span>
            <Button size="sm" variant="ghost">Edit</Button>
          </div>
        ))}
      </div>
    </div>
  )
}
