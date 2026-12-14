import { defineGkdGlobalGroups } from '@gkd-kit/define';

export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '开屏广告-全局',
    desc: '自动点击开屏广告右上角的“跳过”按钮',
    order: -10,
    fastQuery: true,
    matchTime: 10000,
    actionMaximum: 1,
    resetMatch: 'app',
    actionDelay: 300,
    rules: [
      {
        key: 0,
        name: '文字含“跳过”的按钮',
        matches: [
          '[text^="跳过"][text.length<=10][visibleToUser=true]',
          '[text*="跳过"][text.length<=10][visibleToUser=true]',
        ],
        excludeMatches: ['[text*="跳过片头"]', '[text*="跳过片尾"]'],
        snapshotUrls: [],
      },
      {
        key: 1,
        name: '描述含“跳过”的按钮',
        matches: '[desc^="跳过"][desc.length<=10][visibleToUser=true]',
        snapshotUrls: [],
      },
    ],
    // 不对这些应用生效(桌面、系统界面、输入法、视频类应用的“跳过片头”等)
    apps: [
      { id: 'li.songe.gkd', enable: false },
      { id: 'com.android.systemui', enable: false },
      { id: 'com.android.launcher', enable: false },
      { id: 'com.android.launcher3', enable: false },
    ],
  },
]);
