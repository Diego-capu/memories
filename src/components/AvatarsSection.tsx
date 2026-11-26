import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Sparkles, UserCheck, Pencil } from 'lucide-react';
import {
  fetchRemoteAvatarRoles,
  updateAvatarRoleInSupabase,
} from '../lib/supabase';
import { EditAvatarRoleModal } from './EditAvatarRoleModal';

interface AvatarMember {
  id: string;
  name: string;
  handle: string;
  role: string;
  avatarUrl: string;
  robloxUrl: string;
}

const AVATAR_MEMBERS: AvatarMember[] = [
  {
    id: 'diezos',
    name: 'Diezos',
    handle: '@DIEZOS123',
    role: 'Fundador & Anfitrión',
    avatarUrl: '/images/avatars/diezos.png',
    robloxUrl: 'https://www.roblox.com/es/users/487466764/profile',
  },
  {
    id: 'yaei',
    name: 'Yaei',
    handle: '@Yaei',
    role: 'Noches de Pláticas',
    avatarUrl: '/images/avatars/yaei.png',
    robloxUrl: 'https://www.roblox.com/es/users/2460109619/profile',
  },
  {
    id: 'night',
    name: 'Night',
    handle: '@NightDark',
    role: 'Alas Negras & TV Show',
    avatarUrl: '/images/avatars/night.png',
    robloxUrl: 'https://www.roblox.com/es/users/277523408/profile',
  },
  {
    id: 'jhunrow',
    name: 'Jhunrow',
    handle: '@Jhunrow',
    role: 'El Enigma de la Nevera',
    avatarUrl: '/images/avatars/jhunrow.png',
    robloxUrl: 'https://www.roblox.com/es/users/1609046763/profile',
  },
  {
    id: 'zopas',
    name: 'Zopas',
    handle: '@Z0PaS',
    role: 'Fit Check & Ocurrencias',
    avatarUrl: '/images/avatars/zopas.png',
    robloxUrl: 'https://www.roblox.com/es/users/2755961641/profile',
  },
  {
    id: 'mich',
    name: 'Mich',
    handle: '@Mich',
    role: 'Banda Oficial del Squad',
    avatarUrl: '/images/avatars/mich.png',
    robloxUrl: 'https://www.roblox.com/es/users/412169346/profile',
  },
  {
    id: 'gavi',
    name: 'Gavi',
    handle: '@Gabdiauva',
    role: 'La Babosa de Jalea',
    avatarUrl: '/images/avatars/gavi.png',
    robloxUrl: 'https://www.roblox.com/es/users/2875101206/profile',
  },
  {
    id: 'rango',
    name: 'Rango',
    handle: '@Rango',
    role: 'Compañero de Batallas',
    avatarUrl: '/images/avatars/rango.png',
    robloxUrl: 'https://www.roblox.com/es/users/3080992354/profile',
  },
];

export const AvatarsSection: React.FC = () => {
  const [avatarRoles, setAvatarRoles] = useState<Record<string, string>>(() => {
    try {
      const cached = localStorage.getItem('squad_local_avatar_roles');
      if (cached) return JSON.parse(cached);
    } catch {
      // fallback
    }
    return {};
  });
  const [editingAvatar, setEditingAvatar] = useState<AvatarMember | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Sync with Supabase on mount
  useEffect(() => {
    let isMounted = true;
    fetchRemoteAvatarRoles().then((dict: Record<string, string>) => {
      if (!isMounted || Object.keys(dict).length === 0) return;

      setAvatarRoles((prev) => {
        const next = { ...prev, ...dict };
        try {
          localStorage.setItem('squad_local_avatar_roles', JSON.stringify(next));
        } catch {}
        return next;
      });
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSaveRole = async (avatarId: string, newRole: string) => {
    await updateAvatarRoleInSupabase(avatarId, newRole);
    setAvatarRoles((prev) => {
      const next = { ...prev, [avatarId]: newRole };
      try {
        localStorage.setItem('squad_local_avatar_roles', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <section id="avatares" className="py-20 md:py-28 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-18">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 dark:bg-white/10 border border-sky-200/70 dark:border-white/10 text-sm font-hand text-[#0284c7] dark:text-[#38bdf8] shadow-xs mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38bdf8]" />
            <span>alineación completa del squad</span>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="font-serif font-medium text-[clamp(2rem,4vw,3.25rem)] text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-4"
          >
            Avatares &amp; Perfiles de Roblox
          </motion.h2>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="text-slate-600 dark:text-slate-300 font-normal text-base leading-relaxed"
          >
            Los 8 integrantes reales con sus avatares listos para la partida. Haz clic en cualquiera para visitar su perfil oficial en Roblox.
          </motion.p>
        </div>

        {/* Avatars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {AVATAR_MEMBERS.map((member, index) => {
            const currentRole = avatarRoles[member.id] || member.role;

            return (
              <motion.div
                key={member.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.38,
                  delay: prefersReducedMotion ? 0 : index * 0.04,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="group relative flex flex-col justify-between rounded-3xl liquid-glass p-5 hover:shadow-xl hover:border-sky-300 dark:hover:border-sky-400/50 hover:-translate-y-1 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                {/* Avatar Image Frame */}
                <div className="relative h-56 w-full rounded-2xl bg-gradient-to-b from-sky-100/60 via-sky-50/20 to-transparent dark:from-sky-950/40 dark:via-sky-900/10 dark:to-transparent flex items-center justify-center p-3 overflow-hidden border border-sky-100/60 dark:border-white/5 mb-4">
                  <img
                    src={member.avatarUrl}
                    alt={`Avatar de Roblox de ${member.name}`}
                    width={200}
                    height={200}
                    className="h-full w-auto object-contain filter drop-shadow-[0_8px_16px_rgba(2,132,199,0.18)] dark:drop-shadow-[0_8px_16px_rgba(56,189,248,0.18)] group-hover:scale-[1.03] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                    loading="lazy"
                  />
                </div>

                {/* Member Details */}
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-1.5">
                    <h3 className="font-serif text-2xl text-slate-900 dark:text-white font-medium tracking-tight">
                      {member.name}
                    </h3>
                    <UserCheck className="w-4 h-4 text-[#0284c7] dark:text-[#38bdf8]" />
                  </div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    {member.handle}
                  </p>
                  <div className="flex items-center justify-center gap-1.5 mt-1.5">
                    <p className="font-hand text-base text-[#0284c7] dark:text-[#38bdf8]">
                      «{currentRole}»
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAvatar({
                          ...member,
                          role: currentRole,
                        });
                        setIsModalOpen(true);
                      }}
                      title="Editar apodo"
                      aria-label={`Editar apodo de ${member.name}`}
                      className="p-1.5 rounded-full opacity-75 group-hover:opacity-100 hover:bg-sky-500/10 hover:text-[#0284c7] dark:hover:text-[#38bdf8] text-slate-500 dark:text-slate-400 transition-[opacity,background-color,color,transform] duration-150 active:scale-[0.94] cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Roblox Profile Link Button */}
                <a
                  href={member.robloxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-sky-500/10 hover:bg-[#0284c7] text-[#0284c7] hover:text-white dark:bg-white/5 dark:text-sky-300 dark:hover:bg-sky-500 dark:hover:text-white transition-[background-color,color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] border border-sky-200/60 dark:border-white/10 group-hover:border-[#0284c7] dark:group-hover:border-sky-500 cursor-pointer shadow-xs active:scale-[0.98]"
                >
                  <span>Ver perfil en Roblox</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Edit Avatar Role Modal */}
      <EditAvatarRoleModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAvatar(null);
        }}
        avatar={editingAvatar}
        onSave={handleSaveRole}
      />
    </section>
  );
};
