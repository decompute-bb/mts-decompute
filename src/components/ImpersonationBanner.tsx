import { AlertCircle, X } from 'lucide-react';
import { useImpersonation } from '../context/ImpersonationContext';

export default function ImpersonationBanner() {
  const { isImpersonating, impersonatedTenant, stopImpersonation } = useImpersonation();

  if (!isImpersonating || !impersonatedTenant) {
    return null;
  }

  return (
    <div className="bg-yellow-50 border-b-2 border-yellow-400 px-6 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600" />
          <div>
            <span className="font-semibold text-yellow-900">
              Viewing as Tenant Admin for: {impersonatedTenant.name}
            </span>
            <span className="text-yellow-700 ml-2 text-sm">
              (READ-ONLY MODE - All destructive actions are disabled)
            </span>
          </div>
        </div>
        <button
          onClick={stopImpersonation}
          className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors font-medium"
        >
          <X className="w-4 h-4" />
          Exit Impersonation
        </button>
      </div>
    </div>
  );
}
