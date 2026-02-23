import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tournaments | Select Start Gaming - Prove Your Skills',
  description:
    'Compete in the Caribbean\'s most exciting gaming tournaments. Win cash prizes, earn bragging rights, and join our gaming community in Antigua.',
};

export default function TournamentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
