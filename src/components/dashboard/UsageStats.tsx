import { User, TIER_LIMITS } from '@/types';

interface UsageStatsProps {
  user: User;
  onUpgrade: (tier: 'PRO' | 'AGENCY') => void;
  onManageSubscription: () => void;
}

export default function UsageStats({ user, onUpgrade, onManageSubscription }: UsageStatsProps) {
  const limit = TIER_LIMITS[user.subscription_tier];
  const used = user.generations_used_this_month;
  const remaining = Math.max(0, limit - used);
  const usagePercentage = (used / limit) * 100;

  const tierColors = {
    FREE: 'bg-gray-100 text-gray-800',
    PRO: 'bg-primary-100 text-primary-800',
    AGENCY: 'bg-purple-100 text-purple-800',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tierColors[user.subscription_tier]}`}>
              {user.subscription_tier}
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {user.subscription_tier === 'FREE' 
              ? 'Upgrade to unlock more generations and features'
              : `Your subscription renews on ${user.current_period_end ? new Date(user.current_period_end).toLocaleDateString() : 'N/A'}`
            }
          </p>
        </div>

        <div className="flex items-center gap-3">
          {user.subscription_tier === 'FREE' ? (
            <>
              <button
                onClick={() => onUpgrade('PRO')}
                className="btn-primary text-sm"
              >
                Upgrade to Pro
              </button>
              <button
                onClick={() => onUpgrade('AGENCY')}
                className="btn-secondary text-sm"
              >
                Go Agency
              </button>
            </>
          ) : (
            <button
              onClick={onManageSubscription}
              className="btn-secondary text-sm"
            >
              Manage Subscription
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {/* Generations Used */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Generations Used</span>
            <span className="text-2xl font-bold text-gray-900">{used}</span>
          </div>
          <div className="mt-3">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  usagePercentage >= 90 ? 'bg-red-500' : usagePercentage >= 70 ? 'bg-yellow-500' : 'bg-primary-500'
                }`}
                style={{ width: `${Math.min(usagePercentage, 100)}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-gray-500">{used} of {limit} this month</p>
          </div>
        </div>

        {/* Remaining */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Remaining</span>
            <span className={`text-2xl font-bold ${remaining === 0 ? 'text-red-600' : 'text-green-600'}`}>
              {remaining}
            </span>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            {remaining === 0 
              ? 'Upgrade to get more generations' 
              : `${remaining} generations left this month`
            }
          </p>
        </div>

        {/* Plan Features */}
        <div className="bg-gray-50 rounded-lg p-4">
          <span className="text-sm font-medium text-gray-500">Your Plan Includes</span>
          <ul className="mt-2 space-y-1">
            <li className="flex items-center text-xs text-gray-600">
              <svg className="h-4 w-4 text-green-500 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {limit} generations/month
            </li>
            <li className="flex items-center text-xs text-gray-600">
              <svg className={`h-4 w-4 mr-1.5 ${user.subscription_tier !== 'FREE' ? 'text-green-500' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {user.subscription_tier !== 'FREE' ? 'ZIP Download' : 'No download (FREE)'}
            </li>
            <li className="flex items-center text-xs text-gray-600">
              <svg className={`h-4 w-4 mr-1.5 ${user.subscription_tier !== 'FREE' ? 'text-green-500' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {user.subscription_tier !== 'FREE' ? 'No watermark' : 'Includes watermark'}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
