# LIZZSTAR 账号、云同步、付费与移动端方案（接口先行版）

> 状态：方案与接口设计，未接入真实后端、支付渠道或应用商店。
> 原则：不在静态页面里伪造登录、云同步或付费成功；付费权益必须由服务端判定；核心学习与离线能力保持免费可用。

## 1. 现状与约束

- 站点是纯静态 PWA，无服务器、无账号、无支付。
- 学习数据保存在 `localStorage` 的 `lizzstar-state-v4`（UserV4），已支持 JSON 导出/导入、版本迁移、配额与损坏回滚。
- 现有数据域：收藏、课程进度、测验、观测、故事、摄影清单、能力护照、目标计划、摄影计划、暗夜地点、游戏成绩、偏好、星空设置。
- 现在直接加“登录/付费”只能做前端假状态，无法保证权益与数据安全。账号、云同步、付费、移动端上架都需要独立的后端与合规配置。

## 2. 推荐总体架构

```
静态前端（GitHub Pages / Cloudflare Pages）
  ├─ 本机模式（默认，离线完整可用）
  ├─ 账号适配层（AuthProvider / SyncProvider / EntitlementProvider）
  └─ PWA / Capacitor 外壳
          │ HTTPS
          ▼
后端（推荐 Supabase）
  ├─ Auth：邮箱魔法链接 + Google/Apple 登录
  ├─ Postgres + Row Level Security
  ├─ Edge Functions：同步校验、支付 webhook、权益发放
  └─ 可选 Storage：头像/导出文件
          │
          ▼
支付渠道（Stripe / Paddle / Apple IAP / Google Play / 微信支付宝）
```

推荐 Supabase 的原因：Postgres + Auth + RLS 一体，适合把本机 JSON 数据映射为按用户隔离的记录；Edge Functions 可安全存放支付密钥。Firebase 也可行，但复杂查询与迁移约束更多；自建 Node/Postgres 控制力最强、运维成本最高。

## 3. 账号与认证

### 3.1 账号形态

- 默认仍是**本机模式**，不登录也能使用全部现有免费功能与离线能力。
- 登录方式：邮箱魔法链接优先；后续加 Google / Apple。
- 不强制定位、不强制登录；登录只用于云同步、跨设备与付费权益。
- 支持设备列表、退出登录、删除账号与导出全部数据。

### 3.2 首次登录的数据选择

必须让用户明确选择，不能静默覆盖：

1. **上传本机数据**：以本机为初始云端版本。
2. **下载云端数据**：覆盖本机前先自动导出本机备份。
3. **合并**：按记录 `updatedAt` 合并，冲突进入冲突列表。

### 3.3 会话与安全

- Access token 短期、Refresh token 轮换；前端只持有用户级 token。
- 服务端 service role key 永不进入前端。
- RLS：所有行 `user_id = auth.uid()`；禁止跨用户读写。
- 敏感操作（删除账号、导出全部数据）要求重新认证。

## 4. 云同步数据模型

按“字段”而不是整包同步，减少冲突面：

```sql
profiles(id uuid pk, display_name text, locale text, created_at timestamptz, delete_requested_at timestamptz)
devices(id uuid pk, user_id uuid, name text, last_seen timestamptz)
user_fields(
  user_id uuid,
  field text,              -- favorites / progress / observations / photoPlans ...
  payload jsonb,
  revision bigint,
  updated_at timestamptz,
  primary key (user_id, field)
)
tombstones(user_id uuid, field text, record_id text, deleted_at timestamptz)
entitlements(user_id uuid pk, tier text, features jsonb, source text, expires_at timestamptz, updated_at timestamptz)
purchases(id uuid pk, user_id uuid, provider text, provider_ref text, amount int, currency text, status text, created_at timestamptz)
```

### 4.1 同步算法（离线优先）

- 客户端为每个字段/记录维护 `updatedAt` 与本地 outbox。
- 推送：只发变化的字段，服务端校验 schema/数量上限后递增 `revision`。
- 拉取：按 `revision` 游标增量拉取。
- 合并：
  - 集合类按 `id` 合并；两边都改同一记录时进入冲突。
  - 删除用 tombstone，避免“删了又被旧设备传回来”。
  - 标量设置（语言、偏好、skySettings）默认 last-write-wins，并记录冲突日志。
- 冲突界面：保留本机 / 使用云端 / 逐条选择；不做静默覆盖。
- 首次同步与定期同步都先生成本机备份。
- 离线时本地照常写入；恢复网络后按退避重试；同步失败不影响核心使用。

### 4.2 数据规模与限制

沿用现有 schema 限制（收藏 500、观测 500、故事 100、摄影计划 200、游戏 200 等），服务端再做一次上限与类型校验。单字段 payload 建议上限 1–2 MB，超出提示导出后清理。

## 5. 付费与权益

### 5.1 免费 / 订阅边界（建议）

**免费（保持现有全部能力）**
- 88 星座、亮星/深空档案、课程与测验、术语、文库、物理实验、今晚星图、摄影教程与计算器、全部游戏、本机导出/导入、PWA 离线。

**Plus 订阅（建议）**
- 多设备云同步与冲突合并。
- 学习/观测历史版本与恢复。
- 进阶专题包（例如教师课堂包、进阶摄影包、专题课程）——具体内容需内容团队确认。
- 更完整的打印/PDF 导出（非基础文本导出）。

**Pro / 教师（可选）**
- 班级空间、批量导入学生、课堂任务与汇总；需单独评估隐私与合规。

> 不建议把“核心课程、基础星图、离线可用”放进付费墙；这会破坏站点此前的离线与开放承诺。

### 5.2 权益判定

- 以服务端 `entitlements` 为准；客户端只缓存带签名的权益快照。
- 离线宽限：建议 7 天，超过后付费功能转为只读，不删除用户数据。
- 降级不删除云数据；只限制新建/同步/高级导出。
- 功能开关：`cloudSync`、`advancedExport`、`premiumCourses`、`classroom` 等，前端只读开关，服务端判定。

### 5.3 支付

- 网页端：Stripe Checkout 或 Paddle；webhook 验签 + 幂等处理，成功后由 Edge Function 写 `entitlements` 与 `purchases`。
- 移动端：App Store / Google Play 的数字订阅必须走 IAP；服务端校验收据，Store 抽成需计入定价。
- 中国大陆：微信/支付宝需要国内主体、商户号、备案与合规；iOS 仍受 IAP 规则约束。
- 不接触银行卡数据；提供客户门户处理取消、发票、退款。
- 所有价格、币种、税费与退款政策在支付页明确展示。

## 6. 移动端模式

### 阶段 1：PWA（现在即可继续完善）

- 现有 `manifest.webmanifest` + Service Worker 已支持安装与离线。
- 可补：安装提示、iOS“分享 → 添加到主屏幕”指引、独立窗口、离线状态提示。
- 优点：零审核、即时更新；缺点：iOS 推送/后台同步能力有限。

### 阶段 2：Capacitor 套壳（推荐的上架路径）

- 复用现有网页代码，补原生定位、相机、推送、深链、应用内购买。
- 需要 Apple Developer / Google Play 账号、隐私清单、商店素材与审核。
- 离线同步冲突与后台同步需要原生插件配合。

### 阶段 3：React Native / Flutter 重写

- 只有在对原生性能/体验有硬要求时才考虑；等于第二套客户端，维护成本最高。

## 7. 安全、隐私与合规

- 只收集必要信息：邮箱、显示名、设备名、同步数据；不采集位置历史。
- 提供数据导出、删除账号、撤回同意；删除后服务端在合理期限内清除。
- 隐私政策、服务条款、Cookie/分析说明；如面向中国大陆，需评估 PIPL、数据出境与备案；面向全球需 GDPR/CCPA。
- 支付合规交由 Stripe/Paddle/应用商店处理；站内不存卡号。
- 管理后台最小权限、审计日志、备份与恢复演练。
- 未成年人：建议年龄门槛与监护人说明；不做个性化广告。

## 8. 前端接口契约（待实现）

```ts
type FieldName =
  | 'favorites' | 'progress' | 'quizHistory' | 'observations' | 'stories'
  | 'photoChecklist' | 'abilities' | 'reviews' | 'targets' | 'photoPlans'
  | 'darkSites' | 'games' | 'preferences' | 'skySettings';

interface AuthProvider {
  signInWithEmail(email: string): Promise<void>;
  signInWithOAuth(provider: 'google' | 'apple'): Promise<void>;
  signOut(): Promise<void>;
  session(): Promise<{ userId: string; email?: string } | null>;
  onAuthChange(cb: (session: unknown) => void): () => void;
}

interface SyncProvider {
  pull(cursor?: string): Promise<{ fields: Partial<Record<FieldName, unknown>>; cursor: string }>;
  push(changes: Partial<Record<FieldName, unknown>>): Promise<{ conflicts: Conflict[] }>;
  resolve(conflicts: Conflict[], choices: Record<string, 'local' | 'cloud'>): Promise<void>;
}

interface EntitlementProvider {
  get(): Promise<{ tier: 'free' | 'plus' | 'pro'; features: string[]; expiresAt?: string }>;
  has(feature: string): Promise<boolean>;
}

interface PaymentProvider {
  createCheckout(plan: string): Promise<{ url: string }>;
  openCustomerPortal(): Promise<{ url: string }>;
}
```

本机模式实现：`AuthProvider` 返回本机身份；`SyncProvider` 用现有 UserV4 导出/导入作为手动通道；`EntitlementProvider` 返回 `free`；`PaymentProvider` 不提供。这样未来接后端时不必重写业务界面。

## 9. 分阶段路线与验收

### 阶段 0：方案与决策（当前）

- 产出本文件与接口契约。
- 明确后端、支付、移动端、定价、数据区域。
- 验收：决策清单全部有结论。

### 阶段 1：账号 + 单向备份（1–2 周）

- Supabase Auth、profiles、user_fields；登录后可“上传本机备份”与“下载云端备份”。
- 不做自动双向同步。
- 验收：两设备通过登录完成一次手动迁移；冲突不会静默覆盖；删除账号可清理数据。

### 阶段 2：双向同步 + 冲突处理（1–2 周）

- 增量拉取/推送、tombstone、冲突 UI、离线 outbox。
- 验收：断网修改后恢复网络可合并；同记录双改出现冲突选择；删除不被旧设备复活。

### 阶段 3：权益与免费/付费边界（约 1 周）

- 服务端权益、离线签名快照、降级只读。
- 验收：改前端 localStorage 无法解锁付费功能；到期后数据仍在。

### 阶段 4：支付（约 1 周网页端）

- Stripe/Paddle Checkout、webhook、客户门户、发票/退款流程。
- 验收：测试卡完成订阅→权益即时生效；取消/退款→到期降级；webhook 重放不重复发放。

### 阶段 5：移动端（4–6 周，取决于上架）

- PWA 安装优化；Capacitor 套壳、IAP、推送、商店审核。
- 验收：TestFlight/内部测试通过；离线同步与 IAP 恢复购买可用。

## 10. 需要你确认的决策

1. 后端：Supabase / Firebase / 自建（当前选择：先只做接口与方案）。
2. 支付：Stripe/Paddle / Apple+Google IAP / 微信支付宝；面向中国大陆还是全球。
3. 移动端：PWA / Capacitor / 原生重写。
4. 定价：Plus 月付/年付价格；免费功能边界；是否提供教师/班级版。
5. 数据区域与主体：服务器放在哪；隐私政策与备案主体。
6. 内容：哪些进阶内容进入付费包，需内容团队确认，不能先卖空。

## 11. 明确不做

- 不在纯前端伪造登录成功、同步成功或付费成功。
- 不把权益判断只放在 `localStorage`。
- 不在未征得同意时上传本机学习数据。
- 不因订阅到期删除用户云端数据。
- 不在静态站点里存支付密钥或银行卡信息。
