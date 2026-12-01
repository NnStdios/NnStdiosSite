import { Link } from 'react-router'
import type { Member } from '@/content/types'
import { gamesByMember } from '@/content'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Cover } from '@/components/common/Cover'
import { LinkButton } from '@/components/common/LinkButton'
import { MemberAvatar } from '@/components/common/MemberAvatar'
import { useI18n } from '@/i18n'
import { useLenisLock } from '@/lib/scroll'

export function MemberDialog({ member, onClose }: { member: Member | null; onClose: () => void }) {
  const { t, tx } = useI18n()
  useLenisLock(Boolean(member))
  const memberGames = member ? gamesByMember(member.id) : []

  return (
    <Dialog open={Boolean(member)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[88dvh] grid-cols-1 overflow-y-auto sm:max-w-xl">
        {member && (
          <>
            <DialogHeader className="flex-row items-center gap-4 text-left">
              <MemberAvatar member={member} className="size-20 rounded-2xl" />
              <div>
                <DialogTitle className="font-display text-2xl font-bold tracking-tight">{member.name}</DialogTitle>
                <DialogDescription className="mt-1 text-brand-ink">{tx(member.role)}</DialogDescription>
              </div>
            </DialogHeader>

            <p className="text-pretty leading-relaxed text-foreground/85">{tx(member.bio)}</p>

            {member.skills && member.skills.length > 0 && (
              <div>
                <h3 className="mb-3 text-sm font-medium text-muted-foreground">{t.team.skills}</h3>
                <ul className="flex flex-wrap gap-2">
                  {member.skills.map(tx).map((skill) => (
                    <li key={skill} className="rounded-full border bg-secondary/50 px-3 py-1 text-sm">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">{t.team.workedOn}</h3>
              {memberGames.length === 0 ? (
                <p className="text-sm text-muted-foreground">{t.team.noGames}</p>
              ) : (
                <ul className="grid grid-cols-1 gap-2">
                  {memberGames.map((game) => (
                    <li key={game.slug}>
                      <Link
                        to={`/games/${game.slug}`}
                        onClick={onClose}
                        className="group flex items-center gap-4 rounded-xl border p-2 pr-4 transition-colors hover:border-brand/40 hover:bg-accent/50"
                      >
                        <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg">
                          <Cover src={game.cover} title={game.title} accent={game.accent} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium">{game.title}</p>
                          <p className="line-clamp-2 text-sm text-pretty text-muted-foreground">{tx(game.tagline)}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {member.links && member.links.length > 0 && (
              <div>
                <h3 className="mb-3 text-sm font-medium text-muted-foreground">{t.team.links}</h3>
                <div className="flex flex-wrap gap-2">
                  {member.links.map((link) => (
                    <LinkButton key={link.url} link={link} size="sm" />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
