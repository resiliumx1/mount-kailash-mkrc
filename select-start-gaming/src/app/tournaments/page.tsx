'use client';

import { TournamentsHero } from '@/components/tournaments/TournamentsHero';
import { TournamentSpotlight } from '@/components/tournaments/TournamentSpotlight';
import { FormatRulesTabs } from '@/components/tournaments/FormatRulesTabs';
import { BracketSection } from '@/components/tournaments/BracketSection';
import { UpcomingSchedule } from '@/components/tournaments/UpcomingSchedule';
import { Leaderboard } from '@/components/tournaments/Leaderboard';
import { PastResults } from '@/components/tournaments/PastResults';
import { RegistrationForm } from '@/components/tournaments/RegistrationForm';
import { CommunitySection } from '@/components/tournaments/CommunitySection';

export default function TournamentsPage() {
  return (
    <>
      <TournamentsHero />
      <TournamentSpotlight />
      <FormatRulesTabs />
      <BracketSection />
      <UpcomingSchedule />
      <Leaderboard />
      <PastResults />
      <RegistrationForm />
      <CommunitySection />
    </>
  );
}
