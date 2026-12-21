# dsh-balance-pulse

**DeepSeek Harness 的实时 API 余额状态栏。** 打开 Harness 后自动出现在输入框下方，每 15 秒刷新当前登录账号的总余额、充值余额与赠金余额。

> Real-time DeepSeek API balance dock for [DeepSeek Harness](https://github.com/deepseek-ai). It appears automatically below the composer, refreshes every 15 seconds, and never overlays chat content.

![dsh-balance-pulse 图标](icon.svg)

## 特性

- **启动即显示**：进入会话后自动挂在输入框下方的 `conversation.composer.dock`，无需点击、无需配置。
- **实时更新**：每 15 秒自动查询；窗口回到前台或页面重新可见时立即更新。
- **明细完整**：总余额为充值余额与赠金余额之和，两项分别展示并带币种标识。
- **手动刷新**：点击“刷新”立即查询，按钮显示旋转与“刷新中”状态。
- **异常可读**：刷新失败时保留上次结果并变为警示色；未登录时显示“账号未登录”；下一次刷新自动重试。
- **零遮挡、自适应**：占用宿主布局自身空间，不覆盖消息、标题栏或按钮；窄窗口逐级收起次要字段。
- **跟随主题**：颜色、圆角与字体使用 Harness 主题变量，适配明暗主题。
- **零第三方依赖**：不需要安装 npm 包，不引入外部脚本或远程资源。

## 效果

正常宽度下，状态栏与宿主自带的生成速度、缓存命中率、上下文占用一起显示在输入框下方：

```text
[仪表图标] API 余额  ●  ¥128.40 CNY  ● 充值 ¥100.00  ● 赠金 ¥28.40  更新于 18:10:24 · 每 15 秒  ↻ 刷新
```

窄窗口会按顺序隐藏次要信息，保留最重要的金额：

| 窗口宽度 | 保留内容 |
|---|---|
| 宽屏 | 全部信息：币种、充值、赠金、更新时间、刷新周期、刷新按钮 |
| 较窄 | 隐藏币种代码与刷新周期 |
| 更窄 | 隐藏更新时间与分隔线 |
| 小窗口 | 隐藏充值/赠金明细，刷新按钮仅保留图标 |
| 极窄 | 仅保留着色后的总余额；刷新失败仍变为警示色 |

## 安装

**环境**：DeepSeek Harness Desktop `0.3.0-rc.4` 已实测；需要已登录的 DeepSeek 账号。

### 从 Release 安装

1. 打开 [Releases](https://github.com/wanluxiaowu/dsh-balance-pulse/releases/latest)，下载 `dsh-balance-pulse-v1.0.0.zip`。
2. 解压，得到 `dsh-balance-pulse` 文件夹。
3. 打开 DeepSeek Harness → 左下角 **插件** → **添加插件**，选择解压后的 `dsh-balance-pulse` 文件夹。
4. 确认 **已安装插件** 中出现“API 余额状态栏”且开关已打开；回到会话即可看到状态栏。

### 从源码安装

```powershell
gh repo clone wanluxiaowu/dsh-balance-pulse C:\Users\$env:USERNAME\.dsh\local-plugins\dsh-balance-pulse
```

然后在 **插件 → 添加插件** 中选择该目录。也可以直接在本仓库目录执行：

```powershell
git clone https://github.com/wanluxiaowu/dsh-balance-pulse.git
```

解压或克隆后的目录本身就是完整插件，无需构建步骤。

## 使用

- 打开 Harness 或进入会话时自动显示，无需点击或配置。
- 每 15 秒自动更新；切换回窗口或标签页可见时立即更新。
- 点击 **刷新** 立即查询。
- 刷新失败会保留上次成功余额，更新时间和圆点变为警示色，并继续自动重试。
- 未登录时显示“账号未登录”，登录 DeepSeek 账号后下一次更新自动显示余额。
- 在 **插件 → 已安装插件 → API 余额状态栏** 中可随时开关；关闭插件后不再查询，也不显示状态栏。

## 数据来源与隐私

- 数据来自 Harness 内置 `account.getBalance` Remote，对应 DeepSeek Platform 的 `normal_wallets`（充值）与 `bonus_wallets`（赠金）。
- 插件复用 Harness 当前已登录的 DeepSeek 账号，**不读取、不保存、不显示 API Key 或登录 token**。
- 授权与网络请求只经过 Harness Host；客户端组件只接收币种与余额字符串。
- 插件只读余额，不发起充值、扣费、模型调用或账户设置变更。
- 插件自身不收集遥测，不连接任何第三方服务器。

## 兼容性与边界

- 已在 DeepSeek Harness Desktop `0.3.0-rc.4`、Windows、深色主题下实测启动加载、自动刷新、手动刷新、窄窗口布局与插件列表显示。
- 状态栏属于会话输入区，仅在会话页显示；插件管理页等非会话界面不会出现，也不会覆盖它们。
- 当前不提供独立桌面窗口或系统托盘图标；余额只在 Harness 内展示。
- 金额按两位小数、千分位显示；原始响应中的高精度字符串不被修改。
- 仅使用 DeepSeek 账号模式；不直接使用 DeepSeek API Key 调用 `/user/balance`。
- 明暗主题均使用宿主变量，亮色主题的视觉效果尚未单独截图验证。

## 工作原理

```text
Harness Client UI
   └─ conversation.composer.dock
        └─ BalanceDock (client.js)
             ├─ ctx.locale                 中英文界面
             ├─ ctx.remote.account.getBalance
             │    └─ Host: dsh-deepseek-account → DeepSeek Platform
             └─ React 状态：loading / ready / signed-out / error / stale
```

- `client.js`：界面、15 秒轮询、并发响应保护、金额聚合、响应式布局。
- `index.js`：Host 侧空入口，用于让包清单作为 bundle 被装载。
- `cordis.patch.yml`：向 profile 插入 `balance-pulse` 行。
- `locale/zh.json`、`locale/en.json`：插件管理器的中文与英文名称及说明。
- `icon.svg`：原创余额仪表图标。

刷新逻辑带请求序号保护：手动刷新、定时刷新和窗口聚焦同时发生时，较早返回的响应不会覆盖较新的结果；组件卸载时清理定时器、监听器与在途请求。

## 开发与检查

```powershell
node --check client.js
node --check index.js
Get-Content -Raw package.json | ConvertFrom-Json | Out-Null
```

包清单只需包含 `client.js`、`index.js`、`cordis.patch.yml`、`icon.svg`、`locale/*.json` 与 `README.md`。修改源码后，在 Harness 中重新加载该插件即可热更新。

## 版本

- `v1.0.0`：首个公开版本。自动显示、15 秒刷新、手动刷新、充值/赠金明细、异常状态、响应式布局、中英文元数据。

## 反馈

问题与建议请提交到 [GitHub Issues](https://github.com/wanluxiaowu/dsh-balance-pulse/issues)。
