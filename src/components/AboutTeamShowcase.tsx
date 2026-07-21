'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import type { MouseEvent } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';

type TeamMemberCard = {
  slug: string;
  name: string;
  position: string;
  photo: string;
};

type AboutTeamShowcaseProps = {
  locale: 'en' | 'ar';
  eyebrow: string;
  title: string;
  description: string;
  members: TeamMemberCard[];
};

function TeamCard({
  member,
  locale,
  index,
}: {
  member: TeamMemberCard;
  locale: 'en' | 'ar';
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 22 });

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(x * 10);
    rotateX.set(y * -8);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 48, rotateX: 8 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -12, scale: 1.015 }}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative"
    >
      <Link
        href={`/${locale}/about/team/${member.slug}`}
        className="relative block overflow-hidden rounded-2xl border border-[#ded7c9] bg-white shadow-[0_18px_40px_rgba(20,17,15,0.09)] transition-[border-color,box-shadow] duration-500 group-hover:border-brand-accent/70 group-hover:shadow-[0_30px_65px_rgba(20,17,15,0.18),0_12px_28px_rgba(201,168,76,0.16)]"
      >
        <span
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl bg-gradient-to-br from-white/20 via-transparent to-brand-accent/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <div
          className="relative aspect-[3/4] overflow-hidden bg-brand-paper"
          style={{ transform: 'translateZ(24px)' }}
        >
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.055]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5 opacity-70 transition-opacity duration-500 group-hover:opacity-40" />
          <div className="absolute inset-x-5 bottom-0 h-px origin-start scale-x-0 bg-brand-accent transition-transform duration-700 group-hover:scale-x-100" />
        </div>

        <div
          className="relative border-t border-brand-border px-5 py-5 text-center"
          style={{ transform: 'translateZ(34px)' }}
        >
          <h3
            className={`font-display text-xl font-medium leading-tight text-brand-ink ${
              locale === 'en' ? 'uppercase' : ''
            }`}
          >
            {member.name}
          </h3>
          <p
            className={`mt-1.5 text-xs text-brand-ink-muted ${
              locale === 'en' ? 'uppercase tracking-[0.12em]' : ''
            }`}
          >
            {member.position}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

export default function AboutTeamShowcase({
  locale,
  eyebrow,
  title,
  description,
  members,
}: AboutTeamShowcaseProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="relative overflow-hidden border-y border-brand-border bg-brand-paper py-16 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          className="absolute -start-28 top-8 h-72 w-72 rounded-full bg-brand-accent/[0.08] blur-3xl"
          animate={reduceMotion ? undefined : { y: [0, 24, 0], x: [0, 12, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -end-24 bottom-0 h-80 w-80 rounded-full bg-[#d9bd72]/[0.1] blur-3xl"
          animate={reduceMotion ? undefined : { y: [0, -28, 0], x: [0, -10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-content px-4 md:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
            align="center"
            className="mb-14"
          />
        </motion.div>

        <div
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: '1400px' }}
        >
          {members.map((member, index) => (
            <TeamCard
              key={member.slug}
              member={member}
              locale={locale}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
