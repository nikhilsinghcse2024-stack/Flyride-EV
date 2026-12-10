import React from 'react';
import { Compass, Shield, Target } from 'lucide-react';
import { BRAND_ASSETS, SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';

export function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="About Flyrides"
      title={SITE_CONFIG.legalName}
      subtitle={SITE_CONFIG.companyDescription}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Aim / Goal / Mission cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <Card className="flex flex-col justify-between gap-4">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#0A0C10] border border-white/10 flex items-center justify-center mb-4">
                <Target className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                Aim
              </h3>
              <p className="mt-2 text-sm text-[#8B94A0] leading-relaxed">
                {SITE_CONFIG.about.aim}
              </p>
            </div>
          </Card>

          <Card className="flex flex-col justify-between gap-4">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#0A0C10] border border-white/10 flex items-center justify-center mb-4">
                <Compass className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                Goal
              </h3>
              <p className="mt-2 text-sm text-[#8B94A0] leading-relaxed">
                {SITE_CONFIG.about.goal}
              </p>
            </div>
          </Card>

          <Card className="flex flex-col justify-between gap-4">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#0A0C10] border border-white/10 flex items-center justify-center mb-4">
                <Shield className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                Mission
              </h3>
              <p className="mt-2 text-sm text-[#8B94A0] leading-relaxed">
                {SITE_CONFIG.about.mission}
              </p>
            </div>
          </Card>
        </div>

        {/* Company Brand Card + As stated by the company highlight notes */}
        <Card className="lg:col-span-4 flex flex-col justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#F4F6F3] p-2 flex items-center justify-center shrink-0">
              <ImageWithFallback
                image={BRAND_ASSETS.logoAlt}
                fallbackLabel="Flyrides"
                imgClassName="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="font-display text-base font-semibold text-[#F4F6F3]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-xs text-[#8B94A0] mt-0.5">
                {SITE_CONFIG.address.display}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08]">
            <p className="text-[11px] font-mono text-[#8B94A0] mb-2.5">
              As stated by the company
            </p>
            <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-[#F4F6F3]/85">
              {SITE_CONFIG.about.highlightClaims.map((claim) => (
                <li key={claim} className="flex items-start gap-1.5">
                  <span className="text-[#C8F24A] mt-0.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{claim}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </Section>
  );
}
