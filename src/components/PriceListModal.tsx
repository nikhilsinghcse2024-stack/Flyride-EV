import React from 'react';
import { Phone } from 'lucide-react';
import {
  RETAIL_BATTERIES,
  RETAIL_CHARGERS,
  SCOOTER_MODELS,
  SITE_CONFIG,
} from '../data/site';
import { Modal } from './ui/Modal';

interface PriceListModalProps {
  open: boolean;
  onClose: () => void;
  onSelectForReserve?: (modelId: string, variantId: string) => void;
}

export function PriceListModal({
  open,
  onClose,
  onSelectForReserve,
}: PriceListModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Retail price list - confirm current prices"
      subtitle={`${SITE_CONFIG.legalName} · ${SITE_CONFIG.address.display}`}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#0A0C10] border border-[#C8F24A]/30 p-3.5 text-xs text-[#F4F6F3]/90 leading-relaxed">
          {SITE_CONFIG.priceDisclaimer}
        </div>

        {/* Electric Scooters Table */}
        <div>
          <h4 className="font-display text-sm font-semibold text-[#F4F6F3] mb-3">
            Electric Scooters (with Lithium-Ion or without battery)
          </h4>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0C10]">
            <table className="w-full min-w-[520px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#151A22] text-[#8B94A0] text-xs">
                  <th className="p-3.5 font-medium">Model</th>
                  <th className="p-3.5 font-medium">Without Battery</th>
                  <th className="p-3.5 font-medium">60V / 26Ah Li-Ion</th>
                  <th className="p-3.5 font-medium">60V / 29Ah Li-Ion</th>
                  <th className="p-3.5 font-medium">63V / 34Ah Li-Ion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {SCOOTER_MODELS.map((model) => (
                  <tr key={model.id} className="hover:bg-white/[0.02]">
                    <th
                      scope="row"
                      className="p-3.5 font-display font-semibold text-[#F4F6F3]"
                    >
                      {model.name}
                    </th>
                    {model.variants.map((variant) => (
                      <td
                        key={variant.id}
                        className="p-3.5 font-mono tabular-nums text-[#F4F6F3]/90"
                      >
                        {onSelectForReserve ? (
                          <button
                            type="button"
                            onClick={() => {
                              onSelectForReserve(model.id, variant.id);
                              onClose();
                            }}
                            className="hover:text-[#C8F24A] underline-offset-4 hover:underline cursor-pointer text-left"
                            title={`Enquire about ${model.name} (${variant.label})`}
                          >
                            {variant.priceDisplay}
                          </button>
                        ) : (
                          variant.priceDisplay
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Standalone Batteries & Chargers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <h4 className="font-display text-sm font-semibold text-[#F4F6F3] mb-3">
              Lithium-Ion Batteries
            </h4>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0C10]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/10 bg-[#151A22] text-[#8B94A0]">
                    <th className="p-3 font-medium">Pack</th>
                    <th className="p-3 font-medium">With Charger</th>
                    <th className="p-3 font-medium">Without Charger</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] font-mono tabular-nums">
                  {RETAIL_BATTERIES.map((bat) => (
                    <tr key={bat.id}>
                      <th scope="row" className="p-3 font-sans font-medium text-[#F4F6F3]">
                        {bat.spec}
                      </th>
                      <td className="p-3 text-[#C8F24A]">
                        ₹{bat.withChargerInr.toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-[#F4F6F3]/85">
                        ₹{bat.withoutChargerInr.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#F4F6F3] mb-3">
              Chargers
            </h4>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0C10]">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/10 bg-[#151A22] text-[#8B94A0]">
                    <th className="p-3 font-medium">Specification</th>
                    <th className="p-3 font-medium">Retail Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] font-mono tabular-nums">
                  {RETAIL_CHARGERS.map((chg) => (
                    <tr key={chg.id}>
                      <th scope="row" className="p-3 font-sans font-medium text-[#F4F6F3]">
                        {chg.spec}
                      </th>
                      <td className="p-3 text-[#C8F24A]">
                        ₹{chg.priceInr.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-[#8B94A0]">
          <span>Confirm showroom stock, battery chemistry, and current price:</span>
          <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#C8F24A] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.contact.secondaryPhoneHref}
              className="inline-flex items-center gap-1.5 text-[#F4F6F3] hover:text-[#C8F24A] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.secondaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
