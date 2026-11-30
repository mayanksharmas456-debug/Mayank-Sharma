import React, { useState } from 'react';
import {
  ArrowRight,
  Cake,
  Check,
  CheckCircle2,
  Coffee,
  Croissant,
  Gift,
  Sparkles,
  Wheat,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { joinLoyaltyClub } from '../lib/api';
import { Button } from './Button';
import { InputField } from './InputField';

interface LoyaltySectionProps {
  onOrderNow?: () => void;
}

interface RewardTier {
  points: number;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const REWARD_TIERS: RewardTier[] = [
  {
    points: 150,
    title: 'Barista Pour',
    subtitle: 'Free Flat White, V60, or Masala Chai',
    icon: Coffee,
  },
  {
    points: 300,
    title: 'Warm Pastry',
    subtitle: 'Butter Croissant or Cinnamon Brioche',
    icon: Croissant,
  },
  {
    points: 600,
    title: 'Artisan Loaf',
    subtitle: 'Country Sourdough or Basque Cheesecake',
    icon: Wheat,
  },
  {
    points: 1000,
    title: 'Celebration Credit',
    subtitle: '₹500 off any Custom Celebration Cake',
    icon: Cake,
  },
];

const EARN_STEPS = [
  {
    step: '01',
    title: 'Earn 10 Points per ₹100',
    description:
      'Every ₹100 spent on freshly baked loaves, pastries, cakes, sandwiches, or specialty coffee earns 10 Crumb Points—both in-café and online.',
  },
  {
    step: '02',
    title: 'Early Bird & Birthday Boosts',
    description:
      'Collect 2× points (20 pts / ₹100) on weekday bakery pickups before 10:00 AM, plus 150 complimentary bonus points every birthday month.',
  },
  {
    step: '03',
    title: 'Redeem Effortlessly',
    description:
      'Unlock complimentary coffees, warm viennoiserie, and celebration cake credits automatically at checkout or by sharing your mobile number at the counter.',
  },
];

export function LoyaltySection({ onOrderNow }: LoyaltySectionProps) {
  const { subtotal } = useCart();
  const cartPoints = Math.floor((subtotal / 100) * 10);

  const [simulatedPoints, setSimulatedPoints] = useState(320);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [memberProfile, setMemberProfile] = useState<{
    name: string;
    contact: string;
    favourite: string;
    memberCode: string;
  } | null>(null);

  const [joinForm, setJoinForm] = useState({
    name: '',
    contact: '',
    favourite: 'French Butter Croissant',
  });

  const [isJoining, setIsJoining] = useState(false);
  const [joinError, setJoinError] = useState('');

  const welcomeBonus = memberProfile ? 50 : 0;
  const totalDisplayedPoints = Math.min(
    1000,
    simulatedPoints + cartPoints + welcomeBonus
  );
  const progressPercent = Math.min(100, (totalDisplayedPoints / 1000) * 100);

  const nextTier =
    REWARD_TIERS.find((tier) => tier.points > totalDisplayedPoints) || null;
  const unlockedCount = REWARD_TIERS.filter(
    (tier) => totalDisplayedPoints >= tier.points
  ).length;

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinForm.name.trim() || !joinForm.contact.trim()) return;
    setIsJoining(true);
    setJoinError('');
    try {
      const { member } = await joinLoyaltyClub({
        name: joinForm.name.trim(),
        contact: joinForm.contact.trim(),
        favourite: joinForm.favourite,
      });
      setMemberProfile(member);
      setIsJoinModalOpen(false);
    } catch (err) {
      setJoinError(
        err instanceof Error ? err.message : 'Unable to join right now.'
      );
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <section
      id="loyalty-program"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-2">
            Tosty Crumb Club · Loyalty Rewards
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#29221E] leading-tight">
            Baked with warmth,{' '}
            <span className="font-serif italic font-normal text-[#70452F]">
              rewarded with every bite.
            </span>
          </h2>
          <p className="text-base text-[#29221E]/75 mt-3 leading-relaxed">
            Join Tosty’s complimentary loyalty club to turn your morning coffee runs, weekend sourdough loaves, and celebration cakes into freshly baked rewards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {memberProfile ? (
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F5EBDD] border border-[#70452F]/20 px-5 py-2.5 text-sm font-medium text-[#70452F]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Member Active · <span className="tabular-nums">{memberProfile.memberCode}</span>
              </span>
            </div>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={() => setIsJoinModalOpen(true)}
            >
              <span>Join Now</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
          {onOrderNow && (
            <Button variant="outline" size="lg" onClick={onOrderNow}>
              Order &amp; Earn Points
            </Button>
          )}
        </div>
      </div>

      {/* Main Loyalty Grid: Progress Tracker Card + How You Earn Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive Rewards Progress Tracker */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#70452F]/12 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#70452F]/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43]">
                  {memberProfile
                    ? `Welcome, ${memberProfile.name}`
                    : 'Rewards Progress Tracker'}
                </p>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-4xl font-semibold text-[#70452F] tabular-nums">
                    {totalDisplayedPoints}
                  </span>
                  <span className="text-sm text-[#29221E]/65 tabular-nums">
                    / 1,000 Crumb Points
                  </span>
                </div>
                {cartPoints > 0 && (
                  <p className="text-xs text-[#A66B43] font-medium mt-1 tabular-nums">
                    Includes +{cartPoints} pts from your current shopping bag
                    {welcomeBonus > 0 ? ' and +50 welcome bonus pts' : ''}
                  </p>
                )}
                {cartPoints === 0 && welcomeBonus > 0 && (
                  <p className="text-xs text-[#A66B43] font-medium mt-1 tabular-nums">
                    Includes +50 welcome bonus points credited on joining
                  </p>
                )}
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-[#29221E]/60">Current Status</p>
                <p className="text-sm font-semibold text-[#29221E] mt-0.5 tabular-nums">
                  {unlockedCount} of {REWARD_TIERS.length} rewards unlocked
                </p>
                <p className="text-xs text-[#70452F] mt-0.5 tabular-nums">
                  {nextTier
                    ? `${nextTier.points - totalDisplayedPoints} pts to ${nextTier.title}`
                    : 'All reward tiers unlocked!'}
                </p>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="pt-7 pb-6">
              <div className="relative h-3 w-full rounded-full bg-[#F5EBDD] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#A66B43] to-[#70452F] transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Scale Ticks */}
              <div className="flex justify-between text-[11px] font-medium text-[#29221E]/55 tabular-nums mt-2">
                <span>0 pts</span>
                <span>150 pts</span>
                <span>300 pts</span>
                <span>600 pts</span>
                <span>1,000 pts</span>
              </div>
            </div>

            {/* Reward Milestones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {REWARD_TIERS.map((tier) => {
                const Icon = tier.icon;
                const unlocked = totalDisplayedPoints >= tier.points;
                return (
                  <button
                    key={tier.points}
                    type="button"
                    onClick={() =>
                      setSimulatedPoints(
                        Math.max(0, tier.points - cartPoints - welcomeBonus)
                      )
                    }
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-all duration-150 cursor-pointer ${
                      unlocked
                        ? 'bg-[#F5EBDD]/75 border-[#70452F]/30'
                        : 'bg-[#FAF7F1] border-[#70452F]/10 hover:border-[#70452F]/25'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        unlocked
                          ? 'bg-[#70452F] text-[#FAF7F1]'
                          : 'bg-[#F5EBDD] text-[#70452F]/70'
                      }`}
                    >
                      {unlocked ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#A66B43] tabular-nums">
                          {tier.points} pts
                        </span>
                        <span className="text-xs text-[#29221E]/50">·</span>
                        <span className="text-xs font-medium text-[#29221E]/70">
                          {unlocked ? 'Unlocked' : 'Locked'}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#29221E] mt-0.5">
                        {tier.title}
                      </p>
                      <p className="text-xs text-[#29221E]/70 leading-snug mt-0.5">
                        {tier.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Purchase Points Simulator */}
          <div className="mt-6 pt-5 border-t border-[#70452F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <label
                htmlFor="loyalty-points-slider"
                className="block text-xs font-medium text-[#29221E]/75 mb-1.5"
              >
                Preview your monthly bakery spend (click any tier or slide):{' '}
                <strong className="text-[#70452F] tabular-nums">
                  ₹{simulatedPoints * 10}
                </strong>
              </label>
              <input
                id="loyalty-points-slider"
                type="range"
                min={0}
                max={1000}
                step={20}
                value={simulatedPoints}
                onChange={(e) => setSimulatedPoints(Number(e.target.value))}
                className="w-full accent-[#70452F] cursor-pointer"
              />
            </div>

            {!memberProfile && (
              <Button
                variant="caramel"
                size="sm"
                onClick={() => setIsJoinModalOpen(true)}
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Claim +50 Welcome Pts</span>
              </Button>
            )}
          </div>
        </div>

        {/* Right: How Customers Earn Points on Bakery Purchases */}
        <div className="lg:col-span-5 bg-[#F5EBDD] rounded-3xl border border-[#70452F]/12 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#70452F] mb-2">
              <Sparkles className="w-4 h-4 text-[#A66B43]" />
              <span>How You Earn Points</span>
            </div>
            <h3 className="text-2xl font-semibold text-[#29221E] mb-6">
              Simple, generous points on every bakery purchase
            </h3>

            <div className="space-y-5">
              {EARN_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FAF7F1] rounded-2xl border border-[#70452F]/10 p-5"
                >
                  <div className="flex items-baseline gap-2.5 mb-1.5">
                    <span className="text-xs font-semibold text-[#A66B43] tabular-nums">
                      {item.step}.
                    </span>
                    <h4 className="text-sm sm:text-base font-semibold text-[#29221E]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-[#29221E]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#70452F]/15 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#29221E]">
                Free to join · Instant 50-point welcome gift
              </p>
              <p className="text-xs text-[#29221E]/65">
                Points never expire for active guests
              </p>
            </div>
            {!memberProfile && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsJoinModalOpen(true)}
              >
                Join Now
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Join Now Enrollment Modal */}
      {isJoinModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29221E]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Join Tosty Crumb Club"
        >
          <div
            className="fixed inset-0"
            onClick={() => setIsJoinModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#70452F]/15 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43] mb-1">
                  Complimentary Membership
                </p>
                <h3 className="text-2xl font-semibold text-[#29221E]">
                  Join the Tosty Crumb Club
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsJoinModalOpen(false)}
                aria-label="Close membership dialog"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#29221E]/60 hover:bg-[#F5EBDD] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#29221E]/75 mb-5">
              Receive <strong>50 welcome Crumb Points</strong> immediately and start earning 10 points per ₹100 on all bakery &amp; coffee orders.
            </p>

            <form onSubmit={handleJoinSubmit} className="space-y-4">
              <InputField
                label="Full Name"
                required
                value={joinForm.name}
                onChange={(e) =>
                  setJoinForm({ ...joinForm, name: e.target.value })
                }
                placeholder="Ananya Deshmukh"
              />
              <InputField
                label="Mobile Number or Email"
                required
                value={joinForm.contact}
                onChange={(e) =>
                  setJoinForm({ ...joinForm, contact: e.target.value })
                }
                placeholder="+91 98200 12345 or email@example.com"
              />
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="favourite-bake"
                  className="text-xs font-medium tracking-wide text-[#29221E]/80"
                >
                  Favourite Morning Bake
                </label>
                <select
                  id="favourite-bake"
                  value={joinForm.favourite}
                  onChange={(e) =>
                    setJoinForm({ ...joinForm, favourite: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#70452F]/20 bg-[#FAF7F1] px-4 py-2.5 text-sm text-[#29221E] focus:bg-white focus:border-[#70452F] focus:outline-none"
                >
                  <option value="French Butter Croissant">
                    French Butter Croissant
                  </option>
                  <option value="Caramel Cinnamon Brioche">
                    Caramel Cinnamon Brioche
                  </option>
                  <option value="Country Crust Sourdough">
                    Country Crust Sourdough
                  </option>
                  <option value="Artisan Flat White">Artisan Flat White</option>
                  <option value="Berry Basque Cheesecake">
                    Berry Basque Cheesecake
                  </option>
                </select>
              </div>

              {joinError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {joinError}
                </p>
              )}

              <div className="pt-2 flex justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsJoinModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={isJoining}>
                  {isJoining ? 'Joining...' : 'Join Now & Unlock +50 Pts'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
