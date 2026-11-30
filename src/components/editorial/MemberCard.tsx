import { Link } from 'react-router-dom'
import type { Member } from '../../types/database'

interface Props { member: Member }

export function MemberCard({ member }: Props) {
  return (
    <Link
      to={`/people/${member.id}`}
      className="group flex flex-col items-center text-center gap-3 p-4 rounded-sm border border-transparent hover:border-[#DCE3E5] transition-colors"
    >
      <div className="w-20 h-20 rounded-full bg-[#DCE3E5] overflow-hidden shrink-0">
        {member.portrait_media?.signed_url ? (
          <img
            src={member.portrait_media.signed_url}
            alt={member.full_name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#006071] text-white font-display text-2xl">
            {member.full_name[0]}
          </div>
        )}
      </div>
      <div>
        <p className="font-medium text-[#111D20] text-sm group-hover:text-[#006071] transition-colors">{member.full_name}</p>
        {member.arabic_name && <p className="font-arabic text-[#526266] text-sm">{member.arabic_name}</p>}
        <p className="text-xs text-[#526266] mt-0.5">{member.role_title}</p>
      </div>
    </Link>
  )
}
