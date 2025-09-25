import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';

export default function AcmeLogo() {
  return (
    <div className={`${lusitana.className} flex items-center space-x-2`}>
      <GlobeAltIcon className="h-6 w-6 text-blue-500" />
      <span className="text-xl font-bold">Acme</span>
    </div>
  );
}
