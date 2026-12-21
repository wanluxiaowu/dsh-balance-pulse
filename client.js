window.__ModuleLoader__.load({
  id: 'dsh-balance-pulse',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'balancePulse';
    const REFRESH_MS = 15000;
    const CURRENCY_SYMBOL = { CNY: '¥', USD: '$' };
    const CURRENCY_ORDER = { CNY: 0, USD: 1 };

    const STRINGS = {
      zh: {
        title: 'API 余额',
        total: '总余额',
        recharge: '充值',
        bonus: '赠金',
        updated: '更新于',
        cadence: '每 15 秒',
        refresh: '刷新',
        refreshing: '刷新中',
        loading: '正在读取余额…',
        loadingHint: '连接 DeepSeek 账户',
        signedOut: '账号未登录',
        signedOutHint: '登录 DeepSeek 账号后自动显示余额',
        failed: '余额暂时不可用',
        failedHint: '下一次自动更新时会重试',
        refreshFailed: '刷新失败 · 上次',
        liveHint: '每 15 秒自动更新余额',
        refreshHint: '立即刷新余额（每 15 秒自动更新）',
        rechargeAria: '充值余额',
        bonusAria: '赠金余额',
      },
      en: {
        title: 'API balance',
        total: 'Total balance',
        recharge: 'Topped up',
        bonus: 'Granted',
        updated: 'Updated',
        cadence: 'every 15s',
        refresh: 'Refresh',
        refreshing: 'Refreshing',
        loading: 'Reading balance…',
        loadingHint: 'Connecting to your DeepSeek account',
        signedOut: 'Account not signed in',
        signedOutHint: 'Your balance appears here automatically after sign-in',
        failed: 'Balance temporarily unavailable',
        failedHint: 'The next automatic update will retry',
        refreshFailed: 'Refresh failed · last',
        liveHint: 'Updates your balance automatically every 15 seconds',
        refreshHint: 'Refresh balance now (updates automatically every 15 seconds)',
        rechargeAria: 'Topped-up balance',
        bonusAria: 'Granted balance',
      },
    };

    const CSS = `
.dsh-balance-pulse {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
  min-height: 26px;
  padding: 2px 5px 2px 8px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 82%, transparent);
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 84%, transparent);
  box-shadow: 0 1px 2px rgba(0, 0, 0, .08);
  font-family: inherit;
  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  -webkit-font-smoothing: antialiased;
}
.dsh-balance-pulse * { box-sizing: border-box; }
.dsh-balance-pulse .dbp-lead {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  min-width: 0;
}
.dsh-balance-pulse .dbp-mark {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  color: var(--dsw-alias-brand-primary);
}
.dsh-balance-pulse .dbp-title {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .005em;
}
.dsh-balance-pulse .dbp-live-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 8px;
  height: 8px;
}
.dsh-balance-pulse .dbp-live-dot > i {
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
  animation: dbp-pulse 2.2s ease-out infinite;
}
.dsh-balance-pulse .dbp-live-dot.is-syncing > i { animation-duration: .8s; }
.dsh-balance-pulse .dbp-live-dot.is-stale > i {
  background: var(--dsw-alias-state-warn-primary);
  animation: none;
}
.dsh-balance-pulse .dbp-total {
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  flex: none;
  padding: 1px 7px 1px 6px;
  border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
  font-variant-numeric: tabular-nums;
}
.dsh-balance-pulse .dbp-symbol {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.dsh-balance-pulse .dbp-amount {
  font-size: 13px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: -.01em;
}
.dsh-balance-pulse .dbp-code {
  margin-left: 2px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .02em;
}
.dsh-balance-pulse .dbp-detail {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  font-size: 12px;
  line-height: 20px;
}
.dsh-balance-pulse .dbp-swatch {
  display: inline-block;
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
}
.dsh-balance-pulse .dbp-swatch.is-bonus { background: var(--dsw-alias-state-success-primary); }
.dsh-balance-pulse .dbp-detail-label { color: var(--dsw-alias-label-secondary); }
.dsh-balance-pulse .dbp-detail-value {
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.dsh-balance-pulse .dbp-sep {
  flex: none;
  width: 1px;
  height: 12px;
  background: var(--dsw-alias-border-l2);
  opacity: .72;
}
.dsh-balance-pulse .dbp-updated {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 20px;
}
.dsh-balance-pulse .dbp-updated.is-stale { color: var(--dsw-alias-state-warn-primary); }
.dsh-balance-pulse .dbp-cadence { opacity: .8; }
.dsh-balance-pulse .dbp-spinner {
  display: inline-block;
  flex: none;
  width: 12px;
  height: 12px;
  border: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
  border-top-color: var(--dsw-alias-brand-primary);
  border-radius: 50%;
  animation: dbp-spin .85s linear infinite;
}
.dsh-balance-pulse .dbp-msg {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 20px;
}
.dsh-balance-pulse .dbp-msg.is-error { color: var(--dsw-alias-state-warn-primary); }
.dsh-balance-pulse .dbp-refresh {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex: none;
  height: 24px;
  min-width: 24px;
  padding: 0 6px;
  border: 0;
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  transition: color .16s ease, background-color .16s ease, opacity .16s ease;
}
.dsh-balance-pulse .dbp-refresh:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-balance-pulse .dbp-refresh:active { transform: translateY(1px); }
.dsh-balance-pulse .dbp-refresh:disabled { cursor: default; opacity: .72; }
.dsh-balance-pulse .dbp-refresh svg.is-spinning { animation: dbp-spin .85s linear infinite; }
.dsh-balance-pulse button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
@keyframes dbp-pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, currentColor 46%, transparent); }
  68%, 100% { box-shadow: 0 0 0 4px transparent; }
}
@keyframes dbp-spin { to { transform: rotate(360deg); } }
@media (max-width: 1240px) {
  .dsh-balance-pulse .dbp-code,
  .dsh-balance-pulse .dbp-cadence { display: none; }
}
@media (max-width: 1080px) {
  .dsh-balance-pulse .dbp-updated,
  .dsh-balance-pulse .dbp-sep { display: none; }
}
@media (max-width: 860px) {
  .dsh-balance-pulse .dbp-detail { display: none; }
  .dsh-balance-pulse .dbp-refresh { width: 24px; padding: 0; }
  .dsh-balance-pulse .dbp-refresh-label { display: none; }
}
@media (max-width: 600px) {
  .dsh-balance-pulse {
    padding: 2px 4px;
    border-color: transparent;
    background: transparent;
    box-shadow: none;
  }
  .dsh-balance-pulse .dbp-lead,
  .dsh-balance-pulse .dbp-live-dot,
  .dsh-balance-pulse .dbp-refresh { display: none; }
  .dsh-balance-pulse[data-balance-stale] .dbp-total {
    color: var(--dsw-alias-state-warn-primary);
    background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent);
  }
  .dsh-balance-pulse[data-balance-stale] .dbp-symbol { color: var(--dsw-alias-state-warn-primary); }
}
@media (pointer: coarse) {
  .dsh-balance-pulse .dbp-refresh { height: 28px; min-width: 28px; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-balance-pulse .dbp-live-dot > i,
  .dsh-balance-pulse .dbp-spinner,
  .dsh-balance-pulse .dbp-refresh svg.is-spinning { animation: none; }
  .dsh-balance-pulse .dbp-refresh { transition: none; }
}
`;

    function parseBalance(value) {
      const match = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:e([+-]?\d+))?$/i.exec(String(value).trim());
      if (!match) return 0;
      const sign = match[1] === '-' ? -1 : 1;
      const integer = match[2] || '0';
      const fraction = match[3] ?? match[4] ?? '';
      const exponent = Number(match[5] || 0);
      const parsed = sign * Number(`${integer}.${fraction || '0'}`) * Math.pow(10, exponent);
      return Number.isFinite(parsed) ? parsed : 0;
    }

    function aggregateWallets(detail) {
      const byCurrency = new Map();
      const append = (list, kind) => {
        if (!Array.isArray(list)) return;
        for (const wallet of list) {
          if (!wallet || typeof wallet.balance !== 'string') continue;
          const currency = CURRENCY_SYMBOL[wallet.currency] ? wallet.currency : 'CNY';
          const item = byCurrency.get(currency) || { currency, recharge: 0, bonus: 0 };
          item[kind] += parseBalance(wallet.balance);
          byCurrency.set(currency, item);
        }
      };
      append(detail && detail.value, 'recharge');
      append(detail && detail.bonusWallets, 'bonus');
      const wallets = Array.from(byCurrency.values()).map((item) => ({
        ...item,
        total: item.recharge + item.bonus,
      }));
      if (wallets.length === 0) wallets.push({ currency: 'CNY', recharge: 0, bonus: 0, total: 0 });
      wallets.sort((a, b) => CURRENCY_ORDER[a.currency] - CURRENCY_ORDER[b.currency]);
      return wallets;
    }

    function buildClientMetadata(ctx, locale) {
      const accountUi = ctx.get('accountUi');
      if (accountUi && typeof accountUi.clientMetadata === 'function') {
        try {
          const metadata = accountUi.clientMetadata(locale);
          if (metadata && typeof metadata.version === 'string' && metadata.version.length > 0) return metadata;
        } catch {
          // Fall through to a self-contained metadata record.
        }
      }
      return {
        version: '0.3.0-rc.4',
        locale,
        timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
      };
    }

    function formatAmount(value, locale) {
      const number = Number.isFinite(value) ? Math.abs(value) : 0;
      try {
        return new Intl.NumberFormat(locale, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(number);
      } catch {
        return number.toFixed(2);
      }
    }

    function formatTime(timestamp, locale) {
      try {
        return new Intl.DateTimeFormat(locale, {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date(timestamp));
      } catch {
        return new Date(timestamp).toLocaleTimeString();
      }
    }

    function signedMoney(value, symbol, formatted) {
      return value < 0 ? `-${symbol}${formatted}` : `${symbol}${formatted}`;
    }

    function MarkIcon() {
      return h('svg', {
        width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true,
      },
      h('path', {
        d: 'M5.1 13.1a7.15 7.15 0 0 1 13.55-3.5',
        stroke: 'currentColor', strokeWidth: 2.05, strokeLinecap: 'round',
      }),
      h('path', {
        d: 'M18.9 13.2a7.15 7.15 0 0 1-12.55 4.3',
        stroke: 'currentColor', strokeWidth: 2.05, strokeLinecap: 'round', opacity: .46,
      }),
      h('path', {
        d: 'M12.2 12.55l4.05-3.9',
        stroke: 'currentColor', strokeWidth: 2.15, strokeLinecap: 'round',
      }),
      h('circle', { cx: 12.2, cy: 12.55, r: 1.75, fill: 'currentColor' }));
    }

    function RefreshIcon({ spinning }) {
      return h('svg', {
        className: spinning ? 'is-spinning' : undefined,
        width: 13, height: 13, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true,
      }, h('path', {
        d: 'M20 11a8.1 8.1 0 0 0-14.8-3.7L4 8.6M4 4v4.6h4.6M4 13a8.1 8.1 0 0 0 14.8 3.7L20 15.4M20 20v-4.6h-4.6',
        stroke: 'currentColor', strokeWidth: 2.05, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, STRINGS), 'balance-pulse: dictionaries');
      const t = ctx.locale.bind(NS);

      function BalanceDock() {
        const [snapshot, setSnapshot] = React.useState({
          status: 'loading',
          data: null,
          updatedAt: null,
          error: null,
        });
        const [refreshing, setRefreshing] = React.useState(false);
        const requestSequence = React.useRef(0);
        const mounted = React.useRef(true);

        const refresh = React.useCallback(async () => {
          const sequence = ++requestSequence.current;
          setRefreshing(true);
          let next = null;
          try {
            const locale = ctx.locale.getSnapshot().active || 'zh';
            const result = await ctx.remote.account.getBalance(buildClientMetadata(ctx, locale));
            if (sequence !== requestSequence.current) return;
            if (!result || !result.ok) {
              next = { kind: 'failure' };
            } else if (result.value === null) {
              next = { kind: 'signed-out' };
            } else if (result.value.status === 'ready') {
              next = { kind: 'ready', data: result.value };
            } else {
              next = { kind: 'failure' };
            }
          } catch {
            next = { kind: 'failure' };
          } finally {
            if (sequence === requestSequence.current && mounted.current) setRefreshing(false);
          }
          if (sequence !== requestSequence.current || !mounted.current || next === null) return;
          setSnapshot((previous) => {
            if (next.kind === 'ready') {
              return { status: 'ready', data: next.data, updatedAt: Date.now(), error: null };
            }
            if (next.kind === 'signed-out') {
              return { status: 'signed-out', data: null, updatedAt: null, error: null };
            }
            if (previous.data) {
              return { ...previous, status: 'ready', error: 'stale' };
            }
            return { status: 'error', data: null, updatedAt: null, error: 'query' };
          });
        }, []);

        React.useEffect(() => {
          mounted.current = true;
          refresh();
          const interval = window.setInterval(() => {
            if (document.visibilityState === 'visible') refresh();
          }, REFRESH_MS);
          const onVisibility = () => {
            if (document.visibilityState === 'visible') refresh();
          };
          const onFocus = () => refresh();
          document.addEventListener('visibilitychange', onVisibility);
          window.addEventListener('focus', onFocus);
          return () => {
            mounted.current = false;
            requestSequence.current += 1;
            window.clearInterval(interval);
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('focus', onFocus);
          };
        }, [refresh]);

        const locale = ctx.locale.getSnapshot().active || 'zh';
        const wallets = snapshot.data ? aggregateWallets(snapshot.data) : [];
        const primary = wallets[0] || null;
        const symbol = primary ? CURRENCY_SYMBOL[primary.currency] : '¥';
        const totalText = primary ? formatAmount(primary.total, locale) : '';
        const stale = snapshot.status === 'ready' && snapshot.error === 'stale';
        const multiCurrency = wallets.length > 1;
        const refreshLabel = refreshing ? t('refreshing') : t('refresh');

        const refreshButton = h('button', {
          type: 'button',
          className: 'dbp-refresh',
          onClick: refresh,
          disabled: refreshing || snapshot.status === 'loading',
          'aria-label': refreshLabel,
          title: refreshing ? refreshLabel : t('refreshHint'),
        }, h(RefreshIcon, { spinning: refreshing }), h('span', { className: 'dbp-refresh-label' }, refreshLabel));

        const lead = h('span', { className: 'dbp-lead' },
          h('span', { className: 'dbp-mark' }, h(MarkIcon)),
          h('span', { className: 'dbp-title' }, t('title')));

        let content;
        if (snapshot.status === 'ready' && primary) {
          const details = [];
          wallets.forEach((wallet) => {
            const walletSymbol = CURRENCY_SYMBOL[wallet.currency];
            const suffix = multiCurrency ? ` ${wallet.currency}` : '';
            details.push(h('span', { className: 'dbp-detail dbp-recharge', key: `${wallet.currency}-recharge` },
              h('i', { className: 'dbp-swatch', 'aria-hidden': true }),
              h('span', { className: 'dbp-detail-label' }, `${t('recharge')}${suffix}`),
              h('span', { className: 'dbp-detail-value' },
                signedMoney(wallet.recharge, walletSymbol, formatAmount(wallet.recharge, locale)))));
            details.push(h('span', { className: 'dbp-detail dbp-bonus', key: `${wallet.currency}-bonus` },
              h('i', { className: 'dbp-swatch is-bonus', 'aria-hidden': true }),
              h('span', { className: 'dbp-detail-label' }, `${t('bonus')}${suffix}`),
              h('span', { className: 'dbp-detail-value' },
                signedMoney(wallet.bonus, walletSymbol, formatAmount(wallet.bonus, locale)))));
          });
          const updated = snapshot.updatedAt
            ? `${stale ? t('refreshFailed') : t('updated')} ${formatTime(snapshot.updatedAt, locale)}`
            : t('loading');
          content = h(React.Fragment, null,
            h('span', {
              className: `dbp-live-dot${refreshing ? ' is-syncing' : ''}${stale ? ' is-stale' : ''}`,
              'aria-hidden': true,
            }, h('i', null)),
            h('span', {
              className: 'dbp-total',
              'aria-label': `${t('total')} ${primary.currency} ${totalText}`,
            },
            h('span', { className: 'dbp-symbol' }, primary.total < 0 ? `-${symbol}` : symbol),
            h('span', { className: 'dbp-amount' }, totalText),
            h('span', { className: 'dbp-code' }, primary.currency)),
            details,
            h('span', { className: 'dbp-sep', 'aria-hidden': true }),
            h('span', {
              className: `dbp-updated${stale ? ' is-stale' : ''}`,
              title: stale ? t('failedHint') : t('liveHint'),
            }, updated, !stale && h('span', { className: 'dbp-cadence' }, ` · ${t('cadence')}`)),
            refreshButton);
        } else {
          let state;
          let hint;
          if (snapshot.status === 'loading') {
            state = h('span', { className: 'dbp-spinner', 'aria-hidden': true });
            hint = t('loadingHint');
          } else if (snapshot.status === 'signed-out') {
            state = h('span', { className: 'dbp-live-dot is-stale', 'aria-hidden': true }, h('i', null));
            hint = t('signedOutHint');
          } else {
            state = h('span', { className: 'dbp-live-dot is-stale', 'aria-hidden': true }, h('i', null));
            hint = t('failedHint');
          }
          const message = snapshot.status === 'loading' ? t('loading')
            : snapshot.status === 'signed-out' ? t('signedOut') : t('failed');
          content = h(React.Fragment, null,
            state,
            h('span', {
              className: `dbp-msg${snapshot.status === 'error' ? ' is-error' : ''}`,
              role: 'status',
              title: hint,
            }, message),
            refreshButton);
        }

        return h(React.Fragment, null,
          h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
          h('section', {
            className: 'dsh-balance-pulse',
            'aria-label': t('title'),
            'aria-busy': refreshing,
            'data-balance-status': snapshot.status,
            'data-balance-stale': stale ? 'true' : undefined,
            title: t('liveHint'),
          }, lead, content));
      }

      ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
        name: 'conversation.composer.dock',
        id: 'balance-pulse',
        order: 20,
        label: () => t('title'),
      }, BalanceDock));
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.account'],
      apply,
    };
  },
});
